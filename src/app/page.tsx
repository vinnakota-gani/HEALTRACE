"use client";

import { Header } from '@/components/header';
import { VitalsOverview } from '@/components/vitals-overview';
import { ChartCard } from '@/components/chart-card';
import { AiAnalysisCard } from '@/components/ai-analysis-card';
import { ecgData as initialEcgData, eegData as initialEegData, ppgData as initialPpgData, generateEcgData, generateSinusoidalData } from '@/lib/mock-data';
import { HeartPulse, BrainCircuit, Activity, MapPin } from 'lucide-react';
import { useAuth } from '@/context/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function Home() {
  const { user, loading } = useAuth();
  const router = useRouter();

  // State for real-time data simulation
  const [ecgData, setEcgData] = useState(initialEcgData);
  const [eegData, setEegData] = useState(initialEegData);
  const [ppgData, setPpgData] = useState(initialPpgData);


  useEffect(() => {
    if (!loading && !user) {
      router.push('/login-options');
    }
  }, [user, loading, router]);

  useEffect(() => {
    if(!user) return;

    const interval = setInterval(() => {
        setEcgData(generateEcgData(500));
        setEegData(generateSinusoidalData(100, 10, 30, 10, 0));
        setPpgData(generateSinusoidalData(100, 20, 1, 0.1, 1.5));
    }, 5000); // Refresh data every 5 seconds

    return () => clearInterval(interval);
  }, [user]);


  if (loading || !user) {
    return (
      <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background">
        <Activity className="h-12 w-12 animate-pulse text-primary" />
        <p className="mt-4 text-muted-foreground">Loading Your Dashboard...</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <VitalsOverview />
        <div className="grid gap-4 md:gap-8 lg:grid-cols-7">
          <div className="lg:col-span-4">
             <ChartCard title="ECG Analysis (Live)" data={ecgData} icon={<HeartPulse />} dataKey="value" color="hsl(var(--chart-1))" yAxisLabel="mV" thresholds={{ high: 1.5, low: -0.5 }} />
          </div>
          <div className="lg:col-span-3 grid grid-rows-2 gap-4 md:gap-8">
             <AiAnalysisCard />
             {(user.role === 'doctor' || user.role === 'caretaker') && (
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Patient Location</CardTitle>
                        <MapPin className="h-5 w-5 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {user.location || "Not specified"}
                        </div>
                        <p className="text-xs text-muted-foreground pt-1">Last known location of the patient.</p>
                    </CardContent>
                </Card>
             )}
          </div>
        </div>
        <div className="grid gap-4 md:gap-8 md:grid-cols-2">
            <ChartCard title="EEG Analysis (Live)" data={eegData} icon={<BrainCircuit />} dataKey="value" color="hsl(var(--chart-2))" yAxisLabel="μV" thresholds={{ high: 50, low: -50 }} />
            <ChartCard title="PPG Analysis (Live)" data={ppgData} icon={<Activity />} dataKey="value" color="hsl(var(--chart-3))" yAxisLabel="Amplitude" />
        </div>
      </main>
    </div>
  );
}
