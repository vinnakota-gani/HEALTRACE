
"use client";

import { useEffect, useRef } from 'react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { AlertTriangle } from "lucide-react"

type CriticalAlertProps = {
  onClose: () => void;
}

export function CriticalAlert({ onClose }: CriticalAlertProps) {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    // Play the sound when the component mounts
    audioRef.current?.play().catch(error => {
      // Autoplay might be blocked by the browser, user interaction is required.
      // This is a common browser policy.
      console.error("Audio autoplay failed:", error);
    });
  }, []);

  return (
    <AlertDialog open={true} onOpenChange={onClose}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="flex items-center gap-2">
            <AlertTriangle className="h-8 w-8 text-destructive" />
            <span className="text-2xl">Critical Alert!</span>
          </AlertDialogTitle>
          <AlertDialogDescription className="text-lg pt-2">
            A patient's vital signs are outside the normal range. Please check their status immediately.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogAction onClick={onClose} className="text-lg px-6 py-4">Acknowledge</AlertDialogAction>
        </AlertDialogFooter>
        <audio ref={audioRef} src="https://www.soundjay.com/transportation/sounds/ambulance-siren-01.mp3" preload="auto" />
      </AlertDialogContent>
    </AlertDialog>
  );
}
