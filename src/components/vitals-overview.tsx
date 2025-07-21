
"use client";

import { VitalsOverviewCard } from './vitals-overview-card';
import { Thermometer, HeartPulse, Droplets } from 'lucide-react';
import { BloodPressureIcon } from './icons';
import { vitalSigns } from '@/lib/mock-data';
import { useAuth } from '@/context/auth-context';
import { useState, useEffect } from 'react';
import { CriticalAlert } from './critical-alert';
import { useNotifications } from '@/context/notification-context';

export function VitalsOverview() {
  const { user } = useAuth();
  const [showAlert, setShowAlert] = useState(false);
  const { addNotification } = useNotifications();

  useEffect(() => {
    if (user?.role === 'doctor' || user?.role === 'caretaker') {
      const isCritical = Object.values(vitalSigns).some(vital => vital.status !== 'normal');
      if (isCritical) {
        setShowAlert(true);
        addNotification({
            id: `crit-${Date.now()}`,
            title: "Critical Patient Alert",
            description: "A patient's vital signs are outside the normal range. Please check immediately.",
        })
      }
    }
  }, [user?.role, addNotification]);

  const handleCloseAlert = () => {
    setShowAlert(false);
  }

  return (
    <>
      {showAlert && <CriticalAlert onClose={handleCloseAlert} />}
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <VitalsOverviewCard 
          title="Body Temperature" 
          value={`${vitalSigns.bodyTemperature.value}${vitalSigns.bodyTemperature.unit}`} 
          icon={<Thermometer className="h-5 w-5 text-muted-foreground" />} 
          status={vitalSigns.bodyTemperature.status}
          statusText={`Normal range: 97°F - 99°F`}
        />
        <VitalsOverviewCard 
          title="Heart Rate" 
          value={`${vitalSigns.heartRate.value} ${vitalSigns.heartRate.unit}`} 
          icon={<HeartPulse className="h-5 w-5 text-muted-foreground" />} 
          status={vitalSigns.heartRate.status}
          statusText={`Normal range: 60 - 100 bpm`}
        />
        <VitalsOverviewCard 
          title="Blood Pressure" 
          value={`${vitalSigns.bloodPressure.systolic}/${vitalSigns.bloodPressure.diastolic} ${vitalSigns.bloodPressure.unit}`} 
          icon={<BloodPressureIcon className="h-5 w-5 text-muted-foreground" />} 
          status={vitalSigns.bloodPressure.status}
          statusText={`Normal: <120/80 mmHg`}
        />
        <VitalsOverviewCard 
          title="SpO2" 
          value={`${vitalSigns.spo2.value}${vitalSigns.spo2.unit}`} 
          icon={<Droplets className="h-5 w-5 text-muted-foreground" />} 
          status={vitalSigns.spo2.status}
          statusText={`Normal range: 95% - 100%`}
        />
      </div>
    </>
  );
}
