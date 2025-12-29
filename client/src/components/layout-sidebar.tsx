import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { 
  BookUser, 
  Calendar, 
  Calculator, 
  RefreshCw, 
  AlarmClock, 
  LogOut,
  LayoutDashboard 
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface SidebarProps {
  currentApp: string;
  onAppChange: (app: string) => void;
}

export function Sidebar({ currentApp, onAppChange }: SidebarProps) {
  const { logout, user } = useAuth();

  const navItems = [
    { id: "agenda", label: "Address Book", icon: BookUser },
    { id: "calendar", label: "Calendar", icon: Calendar },
    { id: "calculator", label: "Calculator", icon: Calculator },
    { id: "converter", label: "Currency Converter", icon: RefreshCw },
    { id: "alarm", label: "Alarm Clock", icon: AlarmClock },
  ];

  return (
    <div className="w-64 bg-white border-r border-border h-screen flex flex-col shadow-sm">
      <div className="p-6 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
            <LayoutDashboard className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-display font-bold text-xl text-foreground tracking-tight">Agenda</h1>
            <p className="text-xs text-muted-foreground">Pro Edition</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onAppChange(item.id)}
            className={`w-full nav-item ${currentApp === item.id ? "active" : ""}`}
          >
            <item.icon className={`w-5 h-5 ${currentApp === item.id ? "text-primary" : "text-muted-foreground"}`} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-border/50">
        <div className="mb-4 px-3 flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold text-xs">
            {user?.username.substring(0, 2).toUpperCase()}
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-medium truncate">{user?.username}</p>
            <p className="text-xs text-muted-foreground truncate">Online</p>
          </div>
        </div>
        <Button 
          variant="outline" 
          className="w-full justify-start text-muted-foreground hover:text-destructive hover:bg-destructive/5"
          onClick={() => logout()}
        >
          <LogOut className="w-4 h-4 mr-2" />
          Sign Out
        </Button>
      </div>
    </div>
  );
}
