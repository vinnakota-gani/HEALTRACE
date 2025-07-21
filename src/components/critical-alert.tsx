
"use client";

import { useEffect, useRef, useState } from 'react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { AlertTriangle, VolumeX, Volume2 } from "lucide-react"
import { Button } from './ui/button';

type CriticalAlertProps = {
  onClose: () => void;
}

export function CriticalAlert({ onClose }: CriticalAlertProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.loop = true;
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.error("Audio autoplay was prevented. User interaction might be required.", error);
        });
      }
    }

    return () => {
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
      }
    };
  }, []);

  const handleAcknowledge = () => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
    }
    onClose();
  }
  
  const toggleMute = () => {
      if(audioRef.current) {
          audioRef.current.muted = !audioRef.current.muted;
          setIsMuted(audioRef.current.muted);
      }
  }

  return (
    <AlertDialog open={true} onOpenChange={handleAcknowledge}>
      <AlertDialogContent onPointerDownOutside={(e) => e.preventDefault()}>
        <AlertDialogHeader>
          <AlertDialogTitle className="flex items-center gap-2">
            <AlertTriangle className="h-8 w-8 text-destructive animate-pulse" />
            <span className="text-2xl">Critical Alert!</span>
          </AlertDialogTitle>
          <AlertDialogDescription className="text-lg pt-2">
            A patient's vital signs are outside the normal range. Please check their status immediately.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="sm:justify-between">
           <Button variant="ghost" size="icon" onClick={toggleMute}>
            {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
            <span className="sr-only">Mute/Unmute</span>
          </Button>
          <AlertDialogAction onClick={handleAcknowledge} className="text-lg px-6 py-4">Acknowledge</AlertDialogAction>
        </AlertDialogFooter>
         <audio ref={audioRef} src="https://www.soundjay.com/transportation/sounds/ambulance-siren-01.mp3" preload="auto" />
      </AlertDialogContent>
    </AlertDialog>
  );
}
