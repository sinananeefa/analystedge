import { Shield, Search, Bell } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { ResearchSection } from "@/app/page";

interface HeaderProps {
  activeSection: ResearchSection;
  onSectionChange: (section: ResearchSection) => void;
  hasData: boolean;
}

const SECTIONS: ResearchSection[] = [
  'Analysis', 'Chart', 'Peers', 'Quarters', 'Profit & Loss', 'Balance Sheet', 'Cash Flow', 'Ratios', 'Investors', 'Documents', 'Notebook'
];

export function Header({ activeSection, onSectionChange, hasData }: HeaderProps) {
  return (
    <header className="border-b bg-white sticky top-0 z-50">
      <div className="container mx-auto px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-1 rounded-sm">
              <Shield className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg tracking-tight text-slate-900">
              analyst<span className="text-primary">edge</span>
            </span>
          </div>
          
          <nav className="hidden lg:flex items-center gap-6">
            <button className="text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-primary transition-colors">Feed</button>
            <button className="text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-primary transition-colors">Screens</button>
            <button className="text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-primary transition-colors">Tools</button>
          </nav>
        </div>

        <div className="flex-1 max-w-md mx-8 hidden md:block">
          <div className="relative group">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400 group-focus-within:text-primary transition-colors" />
            <Input 
              placeholder="Search for a company..." 
              className="pl-9 h-9 bg-slate-50 border-slate-200 focus-visible:ring-primary text-sm"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="p-2 text-slate-500 hover:text-primary transition-colors">
            <Bell className="w-4 h-4" />
          </button>
          <div className="h-8 w-[1px] bg-slate-200 mx-1" />
          <button className="flex items-center gap-2 pl-2 hover:bg-slate-50 p-1 rounded-md transition-all group">
            <div className="w-7 h-7 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-600 group-hover:border-primary group-hover:text-primary transition-all">
              JD
            </div>
            <span className="text-xs font-bold text-slate-600 group-hover:text-primary uppercase">Research Portal</span>
          </button>
        </div>
      </div>
      
      {/* Sub-Navigation for Analysis Sections */}
      <div className="bg-slate-50/50 border-b overflow-x-auto no-scrollbar">
        <div className="container mx-auto px-4 h-10 flex items-center gap-8">
          {SECTIONS.map((section) => (
            <button
              key={section}
              onClick={() => onSectionChange(section)}
              disabled={!hasData && section !== 'Analysis'}
              className={cn(
                "text-[10px] font-bold uppercase tracking-widest transition-all h-full flex items-center whitespace-nowrap",
                !hasData && section !== 'Analysis' ? "opacity-30 cursor-not-allowed" : "cursor-pointer",
                activeSection === section 
                  ? "text-primary border-b-2 border-primary" 
                  : "text-slate-500 hover:text-primary"
              )}
            >
              {section}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
