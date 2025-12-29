import { useState } from "react";
import { Sidebar } from "@/components/layout-sidebar";
import { AgendaApp } from "@/components/apps/agenda-app";
import { CalendarApp } from "@/components/apps/calendar-app";
import { CalculatorApp } from "@/components/apps/calculator-app";
import { ConverterApp } from "@/components/apps/converter-app";
import { AlarmApp } from "@/components/apps/alarm-app";
import { motion, AnimatePresence } from "framer-motion";

export default function Dashboard() {
  const [currentApp, setCurrentApp] = useState("agenda");

  const renderApp = () => {
    switch (currentApp) {
      case "agenda": return <AgendaApp />;
      case "calendar": return <CalendarApp />;
      case "calculator": return <CalculatorApp />;
      case "converter": return <ConverterApp />;
      case "alarm": return <AlarmApp />;
      default: return <AgendaApp />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar currentApp={currentApp} onAppChange={setCurrentApp} />
      
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-7xl mx-auto h-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentApp}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              {renderApp()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
