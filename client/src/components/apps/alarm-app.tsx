import { useState, useEffect } from "react";
import { AppHeader } from "../app-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AlarmClock, Bell, BellOff } from "lucide-react";

export function AlarmApp() {
  const [time, setTime] = useState("");
  const [alarmTime, setAlarmTime] = useState<string | null>(null);
  const [isRinging, setIsRinging] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setCurrentTime(now);

      if (alarmTime) {
        const currentFormatted = now.toLocaleTimeString('en-US', { 
          hour12: false, 
          hour: '2-digit', 
          minute: '2-digit' 
        });
        
        if (currentFormatted === alarmTime && !isRinging) {
          setIsRinging(true);
        }
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [alarmTime, isRinging]);

  const setAlarm = () => {
    if (time) {
      setAlarmTime(time);
    }
  };

  const cancelAlarm = () => {
    setAlarmTime(null);
    setIsRinging(false);
  };

  return (
    <div className="h-full flex flex-col items-center">
      <div className="w-full max-w-4xl">
        <AppHeader 
          title="Alarm Clock" 
          description="Set alarms and reminders."
        />
      </div>

      <div className="flex flex-col items-center gap-8 mt-12 w-full max-w-md">
        {/* Digital Clock Display */}
        <div className="relative">
          <div className="text-8xl font-mono font-bold text-slate-800 tracking-tighter">
            {currentTime.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' })}
          </div>
          <div className="text-center text-2xl text-muted-foreground font-light mt-2">
            {currentTime.toLocaleTimeString('en-US', { second: '2-digit' })}
          </div>
        </div>

        {/* Alarm Card */}
        <Card className={`w-full transition-all duration-500 ${isRinging ? 'ring-4 ring-destructive animate-pulse shadow-destructive/50' : 'shadow-xl'}`}>
          <CardContent className="p-8 flex flex-col items-center text-center">
            {isRinging ? (
              <div className="space-y-6">
                <Bell className="w-16 h-16 text-destructive mx-auto animate-bounce" />
                <h3 className="text-2xl font-bold text-destructive">WAKE UP!</h3>
                <p className="text-muted-foreground">It's {alarmTime}</p>
                <Button 
                  size="lg" 
                  variant="destructive" 
                  onClick={cancelAlarm}
                  className="w-full shadow-lg shadow-destructive/20"
                >
                  Stop Alarm
                </Button>
              </div>
            ) : alarmTime ? (
              <div className="space-y-6 w-full">
                <div className="flex items-center justify-center gap-2 text-primary">
                  <AlarmClock className="w-8 h-8" />
                  <span className="text-2xl font-bold">{alarmTime}</span>
                </div>
                <p className="text-sm text-muted-foreground">Alarm is set and active.</p>
                <Button 
                  variant="outline" 
                  onClick={cancelAlarm}
                  className="w-full border-dashed"
                >
                  <BellOff className="w-4 h-4 mr-2" />
                  Cancel Alarm
                </Button>
              </div>
            ) : (
              <div className="space-y-6 w-full">
                <div className="text-center space-y-1">
                  <h4 className="font-semibold text-foreground">Set New Alarm</h4>
                  <p className="text-sm text-muted-foreground">Choose a time to be notified</p>
                </div>
                
                <div className="flex gap-2">
                  <Input 
                    type="time" 
                    value={time} 
                    onChange={(e) => setTime(e.target.value)}
                    className="text-center font-mono text-lg h-12"
                  />
                  <Button onClick={setAlarm} disabled={!time} className="h-12 px-6">
                    Set
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
