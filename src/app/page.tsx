"use client";

import { useState } from "react";
import { Header } from "@/components/Header";
import { DocumentUpload } from "@/components/DocumentUpload";
import { AnalysisDisplay } from "@/components/AnalysisDisplay";
import { summarizeEarningsCall, type EarningsCallSummaryOutput } from "@/ai/flows/earnings-call-summary-flow";
import { useToast } from "@/hooks/use-toast";
import { Loader2, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

export type ResearchSection = 'Analysis' | 'Chart' | 'Peers' | 'Quarters' | 'Profit & Loss' | 'Balance Sheet' | 'Cash Flow' | 'Ratios' | 'Investors' | 'Documents' | 'Notebook';

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<EarningsCallSummaryOutput | null>(null);
  const [activeSection, setActiveSection] = useState<ResearchSection>('Analysis');
  const { toast } = useToast();

  const handleProcess = async (content: string) => {
    if (!content.trim()) return;
    
    setIsLoading(true);
    try {
      const result = await summarizeEarningsCall({ transcriptContent: content });
      setAnalysisResult(result);
      setActiveSection('Analysis');
      toast({
        title: "Analysis Complete",
        description: "Deep financial extraction and strategic summary finalized.",
      });
    } catch (error) {
      console.error("Analysis error:", error);
      toast({
        title: "Analysis Failed",
        description: "There was an error processing the transcript.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setAnalysisResult(null);
    setActiveSection('Analysis');
  };

  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-accent/30">
      <Header 
        activeSection={activeSection} 
        onSectionChange={setActiveSection} 
        hasData={!!analysisResult} 
      />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        {!analysisResult ? (
          <DocumentUpload onProcess={handleProcess} isLoading={isLoading} />
        ) : (
          <div className="space-y-6">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center min-h-[400px] gap-4 animate-pulse">
                <Loader2 className="w-12 h-12 text-primary animate-spin" />
                <p className="text-lg font-medium text-muted-foreground">Recalculating Models...</p>
              </div>
            ) : (
              <AnalysisDisplay data={analysisResult} activeSection={activeSection} />
            )}
            
            <div className="fixed bottom-8 right-8">
              <Button onClick={handleReset} variant="destructive" className="shadow-2xl rounded-full h-12 px-6">
                Clear Analysis
              </Button>
            </div>
          </div>
        )}

        {isLoading && !analysisResult && (
          <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-[100] flex flex-col items-center justify-center gap-6">
            <Loader2 className="w-20 h-20 text-primary animate-spin" />
            <div className="text-center space-y-2">
              <h3 className="text-2xl font-bold text-primary">Parsing Financial Statements</h3>
              <p className="text-muted-foreground animate-pulse">Extracting P&L, Peer Context, and Ratios...</p>
            </div>
          </div>
        )}
      </main>

      <footer className="border-t bg-white/50 py-6 text-center text-xs text-muted-foreground font-medium tracking-wide">
        <div className="container mx-auto px-4">
          <p>© 2024 AnalystEdge Research Portal. High-fidelity financial intelligence.</p>
        </div>
      </footer>
    </div>
  );
}
