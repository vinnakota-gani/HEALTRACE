"use client";

import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { User, Stethoscope, Activity, HeartHandshake } from 'lucide-react';
import Link from 'next/link';

export default function SignupOptions() {
  const router = useRouter();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
        <div className="flex items-center gap-2 text-2xl font-semibold mb-8">
            <Activity className="h-8 w-8 text-primary" />
            <span className="font-bold">HEALTRACE</span>
        </div>
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Create an Account</CardTitle>
          <CardDescription>Please select your role to get started.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <Button
            size="lg"
            className="w-full"
            onClick={() => router.push('/signup/patient')}
          >
            <User className="mr-2" />
            I am a Patient
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="w-full"
            onClick={() => router.push('/signup/doctor')}
          >
            <Stethoscope className="mr-2" />
            I am a Doctor
          </Button>
           <Button
            size="lg"
            variant="outline"
            className="w-full"
            onClick={() => router.push('/signup/caretaker')}
          >
            <HeartHandshake className="mr-2" />
            I am a Caretaker
          </Button>
        </CardContent>
        <div className="p-6 pt-0 text-center text-sm">
            Already have an account?{' '}
            <Link href="/login-options" className="underline">
              Login
            </Link>
          </div>
      </Card>
    </div>
  );
}
