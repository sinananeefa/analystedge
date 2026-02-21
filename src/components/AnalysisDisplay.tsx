"use client";

import { type EarningsCallSummaryOutput } from "@/ai/flows/earnings-call-summary-flow";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend
} from "recharts";
import { 
  Activity, BookOpen, PieChart, TrendingUp, CheckCircle2, XCircle, ArrowRightCircle, Users, Scale, FileText, LayoutDashboard, Database
} from "lucide-react";
import { ResearchSection } from "@/app/page";

interface AnalysisDisplayProps {
  data: EarningsCallSummaryOutput;
  activeSection: ResearchSection;
}

export function AnalysisDisplay({ data, activeSection }: AnalysisDisplayProps) {
  const getToneColor = (tone: string) => {
    switch (tone) {
      case 'optimistic': return 'text-emerald-600 bg-emerald-50 border-emerald-200';
      case 'pessimistic': return 'text-rose-600 bg-rose-50 border-rose-200';
      case 'cautious': return 'text-amber-600 bg-amber-50 border-amber-200';
      default: return 'text-indigo-600 bg-indigo-50 border-indigo-200';
    }
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'Analysis':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fade-in">
            <div className="lg:col-span-8 space-y-6">
              <div className="report-section p-6">
                <div className="flex items-center gap-2 mb-6 border-b pb-3">
                  <BookOpen className="w-4 h-4 text-primary" />
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700">Analyst Highlights</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-emerald-600 text-xs font-bold uppercase tracking-widest">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Positives
                    </div>
                    <ul className="space-y-4">
                      {data.keyPositives.map((item, i) => (
                        <li key={i} className="text-sm text-slate-600 leading-relaxed flex gap-3">
                          <span className="font-bold text-emerald-500 mt-0.5">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-rose-600 text-xs font-bold uppercase tracking-widest">
                      <XCircle className="w-3.5 h-3.5" /> Concerns
                    </div>
                    <ul className="space-y-4">
                      {data.keyConcerns.map((item, i) => (
                        <li key={i} className="text-sm text-slate-600 leading-relaxed flex gap-3">
                          <span className="font-bold text-rose-400 mt-0.5">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              <div className="report-section p-6">
                <div className="flex items-center gap-2 mb-4 border-b pb-3">
                  <Activity className="w-4 h-4 text-primary" />
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700">Operational Trends</h3>
                </div>
                <div className="bg-slate-50 p-4 rounded-md border border-slate-100 border-l-4 border-l-primary">
                  <p className="text-sm text-slate-700 leading-relaxed italic">"{data.capacityUtilizationTrends}"</p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-4 space-y-6">
              <Card className="shadow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                    <PieChart className="w-3 h-3" /> Forward Outlook
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Revenue</span>
                    <p className="text-sm font-medium text-slate-800">{data.forwardGuidance.revenueOutlook}</p>
                  </div>
                  <Separator />
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Margins</span>
                    <p className="text-sm font-medium text-slate-800">{data.forwardGuidance.marginOutlook}</p>
                  </div>
                  <Separator />
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Capex</span>
                    <p className="text-sm font-medium text-slate-800">{data.forwardGuidance.capexOutlook}</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      case 'Chart':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
            <Card className="p-6">
              <CardTitle className="text-sm font-bold mb-6 text-slate-700 uppercase tracking-wider">Revenue & Profit Trend</CardTitle>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.financials.pnl}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="period" fontSize={10} axisLine={false} tickLine={false} />
                    <YAxis fontSize={10} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ fontSize: '10px', borderRadius: '8px' }} />
                    <Legend iconType="circle" wrapperStyle={{ fontSize: '10px' }} />
                    <Bar dataKey="revenue" fill="#778DA9" radius={[4, 4, 0, 0]} name="Revenue" />
                    <Bar dataKey="netProfit" fill="#D3B079" radius={[4, 4, 0, 0]} name="Net Profit" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>
            <Card className="p-6">
              <CardTitle className="text-sm font-bold mb-6 text-slate-700 uppercase tracking-wider">EBITDA Performance</CardTitle>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data.financials.pnl}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="period" fontSize={10} axisLine={false} tickLine={false} />
                    <YAxis fontSize={10} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ fontSize: '10px', borderRadius: '8px' }} />
                    <Line type="monotone" dataKey="ebitda" stroke="#778DA9" strokeWidth={3} dot={{ r: 4 }} name="EBITDA" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </div>
        );

      case 'Profit & Loss':
        return (
          <Card className="animate-fade-in">
            <Table>
              <TableHeader>
                <TableRow className="bg-slate-50">
                  <TableHead className="w-[200px] text-[10px] font-bold uppercase">Metric (In Millions)</TableHead>
                  {data.financials.pnl.map((p, i) => (
                    <TableHead key={i} className="text-center text-[10px] font-bold uppercase">{p.period}</TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-bold text-slate-700 text-xs">Total Revenue</TableCell>
                  {data.financials.pnl.map((p, i) => <TableCell key={i} className="text-center text-xs">{p.revenue.toLocaleString()}</TableCell>)}
                </TableRow>
                <TableRow>
                  <TableCell className="font-bold text-slate-700 text-xs">EBITDA</TableCell>
                  {data.financials.pnl.map((p, i) => <TableCell key={i} className="text-center text-xs">{p.ebitda.toLocaleString()}</TableCell>)}
                </TableRow>
                <TableRow>
                  <TableCell className="font-bold text-slate-700 text-xs">Net Profit</TableCell>
                  {data.financials.pnl.map((p, i) => <TableCell key={i} className="text-center text-xs">{p.netProfit.toLocaleString()}</TableCell>)}
                </TableRow>
                <TableRow>
                  <TableCell className="font-bold text-slate-700 text-xs">Margin %</TableCell>
                  {data.financials.pnl.map((p, i) => <TableCell key={i} className="text-center text-xs text-primary">{p.margin}</TableCell>)}
                </TableRow>
              </TableBody>
            </Table>
          </Card>
        );

      case 'Balance Sheet':
      case 'Cash Flow':
        const list = activeSection === 'Balance Sheet' ? data.financials.balanceSheet : data.financials.cashFlow;
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
            <Card>
              <Table>
                <TableHeader>
                  <TableRow className="bg-slate-50">
                    <TableHead className="text-[10px] font-bold uppercase">Key Metric</TableHead>
                    <TableHead className="text-right text-[10px] font-bold uppercase">Value/Details</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {list.map((item, i) => (
                    <TableRow key={i}>
                      <TableCell className="text-xs font-medium text-slate-700">{item.item}</TableCell>
                      <TableCell className="text-right text-xs text-slate-500">{item.value}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
            <div className="bg-primary/5 p-8 rounded-lg border border-primary/10 flex flex-col items-center justify-center text-center gap-4">
              <Database className="w-12 h-12 text-primary/30" />
              <p className="text-sm text-primary/60 max-w-xs italic">
                These figures are extracted directly from management commentary and may represent condensed data points.
              </p>
            </div>
          </div>
        );

      case 'Ratios':
        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">
            {data.ratios.map((ratio, i) => (
              <Card key={i} className="p-6 flex flex-col items-center text-center gap-2 hover:border-primary/50 transition-colors">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{ratio.name}</div>
                <div className="text-3xl font-bold text-primary">{ratio.value}</div>
                <div className="text-[10px] text-slate-500 font-medium">Period: {ratio.period}</div>
              </Card>
            ))}
          </div>
        );

      case 'Peers':
        return (
          <div className="space-y-4 animate-fade-in">
            {data.peers.map((peer, i) => (
              <Card key={i} className="p-4 flex items-center justify-between group">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-50 border flex items-center justify-center font-bold text-slate-400 group-hover:text-primary transition-colors">
                    {peer.name[0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">{peer.name}</h4>
                    <p className="text-xs text-slate-500">{peer.context}</p>
                  </div>
                </div>
                <Badge variant="outline" className="text-[10px] uppercase">Competitor</Badge>
              </Card>
            ))}
          </div>
        );

      case 'Investors':
        return (
          <div className="grid gap-4 animate-fade-in">
            {data.investors.map((inv, i) => (
              <div key={i} className="flex items-center gap-4 p-4 border rounded-lg bg-white shadow-sm">
                <Users className="w-5 h-5 text-primary/40" />
                <div className="flex-1">
                  <div className="text-sm font-bold text-slate-800">{inv.name}</div>
                  <p className="text-xs text-slate-500">{inv.mention}</p>
                </div>
                <Badge className="bg-muted text-slate-600">Mentioned</Badge>
              </div>
            ))}
          </div>
        );

      case 'Quarters':
        return (
          <div className="report-section p-8 text-center animate-fade-in">
            <div className="max-w-md mx-auto space-y-4">
              <LayoutDashboard className="w-16 h-16 text-slate-100 mx-auto" />
              <h3 className="font-bold text-slate-800">Quarterly Breakdown</h3>
              <p className="text-sm text-slate-500">
                Detailed quarterly segmentation of revenue, margin, and volume growth is being calculated for the next update.
              </p>
            </div>
          </div>
        );

      case 'Documents':
        return (
          <div className="report-section p-6 animate-fade-in">
            <div className="flex items-center gap-3 p-4 border rounded-lg bg-slate-50 border-l-4 border-l-primary">
              <FileText className="w-8 h-8 text-primary" />
              <div>
                <p className="text-sm font-bold text-slate-800">Source Transcript.pdf</p>
                <p className="text-xs text-slate-500">Processed via AI Extraction Engine 4.0</p>
              </div>
            </div>
          </div>
        );

      case 'Notebook':
        return (
          <Card className="p-6 animate-fade-in">
            <CardTitle className="text-sm font-bold mb-4 text-slate-700 uppercase tracking-wider">Analyst Notes</CardTitle>
            <textarea 
              className="w-full h-64 p-4 border rounded-md text-sm font-mono focus:ring-1 focus:ring-primary outline-none"
              placeholder="Start drafting your research note here..."
            />
          </Card>
        );

      default:
        return <div className="p-20 text-center text-slate-400">Section content loading...</div>;
    }
  };

  return (
    <div className="animate-fade-in max-w-7xl mx-auto space-y-6">
      {/* Dynamic Section Header */}
      <div className="bg-white border rounded-lg p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-900">{activeSection}</h1>
            <Badge variant="outline" className="text-[10px] uppercase font-bold tracking-tighter bg-slate-50">Deep Analysis</Badge>
          </div>
          <p className="text-slate-500 text-sm">Real-time intelligence dashboard.</p>
        </div>
        
        <div className="flex gap-4 md:border-l md:pl-6">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Management Tone</span>
            <div className={`text-sm font-bold flex items-center gap-2 px-3 py-1 rounded-md border ${getToneColor(data.managementTone)}`}>
              <div className={`w-2 h-2 rounded-full ${data.managementTone === 'optimistic' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
              <span className="capitalize">{data.managementTone}</span>
            </div>
          </div>
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Confidence</span>
            <div className="text-sm font-bold flex items-center gap-2 px-3 py-1 rounded-md border bg-slate-50 text-slate-700">
              <span className="capitalize">{data.confidenceLevel} Level</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="min-h-[500px]">
        {renderSection()}
      </div>
    </div>
  );
}
