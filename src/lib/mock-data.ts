export type VitalSignDataPoint = {
  time: number;
  value: number;
};

export const generateSinusoidalData = (count: number, period: number, amplitude: number, noise: number, offset: number): VitalSignDataPoint[] => {
  return Array.from({ length: count }, (_, i) => ({
    time: i,
    value: parseFloat((Math.sin(i / period) * amplitude + (Math.random() - 0.5) * noise + offset).toFixed(2)),
  }));
};

export const generateEcgData = (count: number): VitalSignDataPoint[] => {
    const data: VitalSignDataPoint[] = [];
    const heartRate = 60 + Math.random() * 10 - 5; // Add some variability
    const sampleRate = 250; // Hz
    const duration = count / sampleRate;
    const numBeats = Math.floor(duration * (heartRate / 60));

    for (let beat = 0; beat < numBeats; beat++) {
        const t0 = beat * (60 / heartRate);
        const pWave = (t: number) => 0.1 * Math.exp(-Math.pow((t - t0 - 0.1) / 0.03, 2));
        const qrsComplex = (t: number) => (1.0 + (Math.random() - 0.5) * 0.1) * Math.exp(-Math.pow((t - t0 - 0.25) / 0.04, 2)) - 0.2 * Math.exp(-Math.pow((t - t0 - 0.22) / 0.05, 2));
        const tWave = (t: number) => 0.2 * Math.exp(-Math.pow((t - t0 - 0.45) / 0.08, 2));
        
        for (let i = 0; i < sampleRate * (60/heartRate); i++) {
            const t = t0 + i / sampleRate;
            if (data.length >= count) break;
            const value = pWave(t) + qrsComplex(t) + tWave(t) + (Math.random() - 0.5) * 0.05;
            data.push({ time: t, value: parseFloat(value.toFixed(2)) });
        }
    }
    return data.slice(0, count);
};


export const ecgData: VitalSignDataPoint[] = generateEcgData(500);
export const eegData: VitalSignDataPoint[] = generateSinusoidalData(100, 10, 30, 10, 0);
export const ppgData: VitalSignDataPoint[] = generateSinusoidalData(100, 20, 1, 0.1, 1.5);

export const vitalSigns = {
  bodyTemperature: { value: 99.8, unit: "°F", status: "high" },
  heartRate: { value: 105, unit: "bpm", status: "high" },
  bloodPressure: { systolic: 125, diastolic: 82, unit: "mmHg", status: "normal" },
  spo2: { value: 96, unit: "%", status: "normal" },
};

export const allVitalsForAnalysis = {
    ecg: ecgData,
    eeg: eegData,
    ppg: ppgData,
    vitals: vitalSigns
}
