import { Header } from '@/components/header';
import { VitalsOverview } from '@/components/vitals-overview';
import { ChartCard } from '@/components/chart-card';
import { AiAnalysisCard } from '@/components/ai-analysis-card';
import { ecgData, eegData, ppgData } from '@/lib/mock-data';
import { HeartPulse, BrainCircuit, Activity } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <VitalsOverview />
        <div className="grid gap-4 md:gap-8 lg:grid-cols-7">
          <div className="lg:col-span-4">
             <ChartCard title="ECG Analysis" data={ecgData} icon={<HeartPulse />} dataKey="value" color="hsl(var(--chart-1))" yAxisLabel="mV" thresholds={{ high: 1.5, low: -0.5 }} />
          </div>
          <div className="lg:col-span-3">
             <AiAnalysisCard />
          </div>
        </div>
        <div className="grid gap-4 md:gap-8 md:grid-cols-2">
            <ChartCard title="EEG Analysis" data={eegData} icon={<BrainCircuit />} dataKey="value" color="hsl(var(--chart-2))" yAxisLabel="μV" thresholds={{ high: 50, low: -50 }} />
            <ChartCard title="PPG Analysis" data={ppgData} icon={<Activity />} dataKey="value" color="hsl(var(--chart-3))" yAxisLabel="Amplitude" />
        </div>
      </main>
    </div>
  );
}
