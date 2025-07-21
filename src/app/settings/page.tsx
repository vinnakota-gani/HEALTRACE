"use client";

import { Header } from '@/components/header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/context/auth-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useState } from 'react';

export default function SettingsPage() {
  const { user, updateUser } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [location, setLocation] = useState(user?.location || '');

  if (!user) {
    return null; // Or a loading/redirect component
  }

  const handleSaveChanges = (e: React.FormEvent) => {
    e.preventDefault();
    if(user) {
        updateUser({
            ...user,
            name,
            email,
            location
        });
        alert('Changes saved!');
    }
  }

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="mx-auto grid w-full max-w-6xl gap-2">
          <h1 className="text-3xl font-semibold">Settings</h1>
        </div>
        <div className="mx-auto grid w-full max-w-6xl items-start gap-6 md:grid-cols-[180px_1fr] lg:grid-cols-[250px_1fr]">
          <nav className="grid gap-4 text-sm text-muted-foreground">
            <a href="#" className="font-semibold text-primary">
              Profile
            </a>
            <a href="#">Notifications</a>
            <a href="#">Account</a>
            <a href="#">Appearance</a>
          </nav>
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Profile Information</CardTitle>
                <CardDescription>
                  Update your personal details here.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form className="grid gap-4" onSubmit={handleSaveChanges}>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="full-name">Full Name</Label>
                      <Input id="full-name" value={name} onChange={e => setName(e.target.value)} />
                    </div>
                     <div className="grid gap-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} />
                    </div>
                  </div>
                   <div className="grid gap-2">
                      <Label htmlFor="location">Location</Label>
                      <Input id="location" value={location} onChange={e => setLocation(e.target.value)} placeholder="e.g., San Francisco, CA" />
                    </div>
                   <div className="grid gap-2">
                      <Label htmlFor="role">Role</Label>
                      <Input id="role" defaultValue={user.role} readOnly disabled />
                    </div>
                  <Button type="submit">Save Changes</Button>
                </form>
              </CardContent>
            </Card>
             <Card>
              <CardHeader>
                <CardTitle>Notification Settings</CardTitle>
                <CardDescription>
                  Manage how you receive notifications.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6">
                 <div className="flex items-center justify-between space-x-2">
                    <Label htmlFor="email-notifications" className="flex flex-col space-y-1">
                      <span>Email Notifications</span>
                       <span className="font-normal leading-snug text-muted-foreground">
                        Receive email updates and alerts.
                      </span>
                    </Label>
                    <Switch id="email-notifications" defaultChecked />
                 </div>
                 <div className="flex items-center justify-between space-x-2">
                    <Label htmlFor="push-notifications" className="flex flex-col space-y-1">
                      <span>Push Notifications</span>
                       <span className="font-normal leading-snug text-muted-foreground">
                        Get real-time alerts on your device.
                      </span>
                    </Label>
                    <Switch id="push-notifications" />
                 </div>
                 <div className="flex items-center justify-between space-x-2">
                    <Label htmlFor="alert-level" className="flex flex-col space-y-1">
                      <span>Critical Alert Level</span>
                       <span className="font-normal leading-snug text-muted-foreground">
                        Choose the priority for critical alerts.
                      </span>
                    </Label>
                    <Select defaultValue="high">
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Select level" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="high">High</SelectItem>
                            <SelectItem value="medium">Medium</SelectItem>
                            <SelectItem value="low">Low</SelectItem>
                        </SelectContent>
                    </Select>
                 </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
