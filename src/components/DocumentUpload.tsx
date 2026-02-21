"use client";

import { useState } from "react";
import { Upload, FileText, Trash2, ArrowRight, Loader2, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Progress } from "@/components/ui/progress";

interface DocumentUploadProps {
  onProcess: (content: string) => void;
  isLoading: boolean;
}

export function DocumentUpload({ onProcess, isLoading }: DocumentUploadProps) {
  const [content, setContent] = useState("");
  const [fileName, setFileName] = useState<string | null>(null);
  const [isIngesting, setIsIngesting] = useState(false);
  const [ingestionStatus, setIngestionStatus] = useState<string>("");
  const [ocrProgress, setOcrProgress] = useState<number>(0);
  const { toast } = useToast();

  const extractTextFromPdf = async (file: File): Promise<string> => {
    setIngestionStatus("Loading PDF engine...");
    const pdfjs = await import('pdfjs-dist');
    const pdfjsVersion = pdfjs.version;
    pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsVersion}/build/pdf.worker.min.mjs`;

    const arrayBuffer = await file.arrayBuffer();
    const loadingTask = pdfjs.getDocument({ 
      data: arrayBuffer,
      cMapUrl: `https://unpkg.com/pdfjs-dist@${pdfjsVersion}/cmaps/`,
      cMapPacked: true,
      standardFontDataUrl: `https://unpkg.com/pdfjs-dist@${pdfjsVersion}/standard_fonts/`,
    });
    
    try {
      const pdf = await loadingTask.promise;
      let fullText = "";
      
      setIngestionStatus(`Scanning ${pdf.numPages} pages...`);
      
      for (let i = 1; i <= pdf.numPages; i++) {
        try {
          const page = await pdf.getPage(i);
          const textContent = await page.getTextContent();
          const pageText = textContent.items
            .map((item: any) => item.str || "")
            .join(" ");
          
          if (pageText.trim()) {
            fullText += pageText + "\n\n";
          }
        } catch (pageErr) {
          console.warn(`Failed text extraction on page ${i}:`, pageErr);
        }
      }
      
      const finalContent = fullText.trim();
      
      // If standard extraction fails (likely a scanned image), trigger Deep Scan (OCR)
      if (!finalContent || finalContent.length < 100) {
        return performDeepScan(pdf);
      }
      
      return finalContent;
    } catch (err: any) {
      console.error("PDF extraction error:", err);
      throw err;
    }
  };

  const performDeepScan = async (pdf: any): Promise<string> => {
    setIngestionStatus("Detected scanned document. Starting Deep Scan (OCR)...");
    const { createWorker } = await import('tesseract.js');
    const worker = await createWorker('eng');
    
    let ocrText = "";
    const totalPages = pdf.numPages;

    try {
      for (let i = 1; i <= totalPages; i++) {
        const progress = Math.round((i / totalPages) * 100);
        setOcrProgress(progress);
        setIngestionStatus(`Deep Scanning Page ${i} of ${totalPages}...`);

        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale: 2.0 }); // High scale for better OCR accuracy
        
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        if (!context) continue;

        canvas.height = viewport.height;
        canvas.width = viewport.width;

        await page.render({ canvasContext: context, viewport }).promise;
        
        const { data: { text } } = await worker.recognize(canvas);
        ocrText += text + "\n\n";
      }

      await worker.terminate();
      return ocrText.trim();
    } catch (err) {
      await worker.terminate();
      throw new Error("Deep Scan failed. Please ensure the PDF is not password protected.");
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 30 * 1024 * 1024) {
      toast({
        title: "File too large",
        description: "Please upload a file smaller than 30MB for deep analysis.",
        variant: "destructive",
      });
      return;
    }

    setIsIngesting(true);
    setOcrProgress(0);
    try {
      if (file.type === "application/pdf") {
        const text = await extractTextFromPdf(file);
        setContent(text);
        setFileName(file.name);
        toast({
          title: "Document Analyzed",
          description: `Successfully extracted content from ${file.name}.`,
        });
      } else {
        setIngestionStatus("Reading text file...");
        const reader = new FileReader();
        reader.onload = (event) => {
          const text = event.target?.result as string;
          setContent(text);
          setFileName(file.name);
          toast({
            title: "Document Ingested",
            description: `Successfully loaded ${file.name}.`,
          });
        };
        reader.readAsText(file);
      }
    } catch (error: any) {
      console.error("Ingestion error:", error);
      toast({
        title: "Ingestion Failed",
        description: error.message || "Could not process the file. Please try again or paste text directly.",
        variant: "destructive",
      });
    } finally {
      setIsIngesting(false);
      setIngestionStatus("");
      setOcrProgress(0);
      if (e.target) e.target.value = '';
    }
  };

  const handleClear = () => {
    setContent("");
    setFileName(null);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-10 animate-fade-in">
      <div className="text-center space-y-3">
        <h1 className="text-4xl font-headline font-bold text-primary tracking-tight">
          Research Workflow
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Upload earnings call transcripts (PDF/Text). Deep Scan OCR automatically handles scanned or image-heavy documents.
        </p>
      </div>

      <Card className="border-2 border-dashed border-primary/20 bg-white/50 shadow-sm overflow-hidden">
        <CardContent className="p-0">
          <div className="flex flex-col md:flex-row h-full min-h-[450px]">
            <div className="w-full md:w-1/3 p-8 bg-slate-50 border-r flex flex-col items-center justify-center text-center gap-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary border border-primary/20 shadow-inner">
                {isIngesting ? <Loader2 className="w-8 h-8 animate-spin" /> : <Upload className="w-8 h-8" />}
              </div>
              <div className="space-y-1">
                <p className="font-bold text-sm text-primary">Ingest Document</p>
                <p className="text-xs text-muted-foreground">Supported: .pdf, .txt, .md</p>
              </div>
              <label className="w-full">
                <Button variant="outline" className="w-full bg-white cursor-pointer" asChild disabled={isLoading || isIngesting}>
                  <span>{isIngesting ? "Processing..." : "Browse Files"}</span>
                </Button>
                <input
                  type="file"
                  className="hidden"
                  accept=".pdf,.txt,.md"
                  onChange={handleFileUpload}
                  disabled={isLoading || isIngesting}
                />
              </label>
              
              {isIngesting && (
                <div className="w-full space-y-2 mt-4">
                  <p className="text-[10px] font-bold text-primary uppercase tracking-widest">{ingestionStatus}</p>
                  {ocrProgress > 0 && (
                    <div className="space-y-1">
                      <Progress value={ocrProgress} className="h-1" />
                      <p className="text-[9px] text-muted-foreground font-medium">{ocrProgress}% Complete</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="flex-1 p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                  <FileText className="w-4 h-4" />
                  {fileName ? `Loaded: ${fileName}` : "Raw Text Input"}
                </div>
                {content && (
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={handleClear}
                    className="text-muted-foreground hover:text-destructive transition-colors"
                  >
                    <Trash2 className="w-4 h-4 mr-1" /> Clear
                  </Button>
                )}
              </div>
              <Textarea
                placeholder="Paste the transcript content here or upload a file..."
                className="flex-1 min-h-[300px] font-mono text-sm resize-none bg-white border-primary/10 focus-visible:ring-primary shadow-inner"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                disabled={isLoading || isIngesting}
              />
              <div className="flex items-center justify-between gap-4 mt-2">
                <div className="flex items-center gap-2 text-[10px] text-muted-foreground uppercase tracking-widest font-bold">
                  <Zap className="w-3 h-3 text-accent" /> Tool: AI Research Engine 4.0
                </div>
                <Button 
                  onClick={() => onProcess(content)} 
                  disabled={!content.trim() || isLoading || isIngesting}
                  className="px-8 shadow-lg hover:shadow-xl transition-all"
                >
                  {isLoading ? "Analyzing..." : "Analyze Transcript"}
                  {!isLoading && <ArrowRight className="w-4 h-4 ml-2" />}
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 text-center">
        <div className="space-y-2">
          <div className="text-primary font-bold text-xs uppercase tracking-widest">Deep Extraction</div>
          <p className="text-xs text-muted-foreground">AI-OCR fallback automatically handles scanned or image-heavy PDF documents.</p>
        </div>
        <div className="space-y-2">
          <div className="text-primary font-bold text-xs uppercase tracking-widest">Scalable Parsing</div>
          <p className="text-xs text-muted-foreground">Optimized for high-volume financial documents up to 50 pages in length.</p>
        </div>
        <div className="space-y-2">
          <div className="text-primary font-bold text-xs uppercase tracking-widest">Zero Latency</div>
          <p className="text-xs text-muted-foreground">Client-side processing ensures data remains secure and private within your browser.</p>
        </div>
      </div>
    </div>
  );
}
