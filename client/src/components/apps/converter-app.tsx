import { useState } from "react";
import { AppHeader } from "../app-header";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowRightLeft, RefreshCw } from "lucide-react";

const RATES = {
  USD: 1,
  EUR: 0.92,
  RON: 4.60,
  GBP: 0.79,
  JPY: 151.4
};

type Currency = keyof typeof RATES;

export function ConverterApp() {
  const [amount, setAmount] = useState<string>("100");
  const [from, setFrom] = useState<Currency>("USD");
  const [to, setTo] = useState<Currency>("EUR");

  const convert = (val: string, fromCurr: Currency, toCurr: Currency) => {
    const num = parseFloat(val);
    if (isNaN(num)) return "0.00";
    
    // Convert to USD first (base), then to target
    const inUSD = num / RATES[fromCurr];
    const result = inUSD * RATES[toCurr];
    
    return result.toFixed(2);
  };

  const result = convert(amount, from, to);

  const swap = () => {
    setFrom(to);
    setTo(from);
  };

  return (
    <div className="h-full flex flex-col items-center">
      <div className="w-full max-w-4xl">
        <AppHeader 
          title="Currency Converter" 
          description="Real-time exchange rate simulation."
        />
      </div>

      <div className="w-full max-w-2xl mt-10">
        <Card className="border-0 shadow-2xl shadow-primary/5 bg-gradient-to-br from-white to-slate-50">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-center gap-6">
              
              <div className="flex-1 w-full space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Amount</label>
                <div className="relative">
                  <Input 
                    type="number" 
                    value={amount} 
                    onChange={(e) => setAmount(e.target.value)}
                    className="text-2xl font-mono h-16 pl-4 pr-20 shadow-inner bg-white"
                  />
                  <div className="absolute right-2 top-1/2 -translate-y-1/2">
                    <Select value={from} onValueChange={(v) => setFrom(v as Currency)}>
                      <SelectTrigger className="w-20 border-0 bg-slate-100 h-12 font-bold text-slate-700">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.keys(RATES).map(c => (
                          <SelectItem key={c} value={c}>{c}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div className="flex justify-center -my-3 md:my-0 z-10">
                <button 
                  onClick={swap}
                  className="bg-white border border-border p-3 rounded-full shadow-lg hover:rotate-180 transition-all duration-300 text-primary hover:text-primary/80 hover:border-primary/50"
                >
                  <ArrowRightLeft className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 w-full space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Converted Amount</label>
                <div className="relative">
                  <div className="flex items-center text-2xl font-mono h-16 pl-4 pr-20 w-full rounded-md border border-input bg-primary/5 text-primary">
                    {result}
                  </div>
                  <div className="absolute right-2 top-1/2 -translate-y-1/2">
                    <Select value={to} onValueChange={(v) => setTo(v as Currency)}>
                      <SelectTrigger className="w-20 border-0 bg-primary/10 h-12 font-bold text-primary">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.keys(RATES).map(c => (
                          <SelectItem key={c} value={c}>{c}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

            </div>

            <div className="mt-8 pt-6 border-t border-border flex items-center justify-between text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <RefreshCw className="w-4 h-4 animate-spin-slow" />
                <span>Simulated Exchange Rates</span>
              </div>
              <div className="font-mono">
                1 {from} = {(RATES[to] / RATES[from]).toFixed(4)} {to}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
