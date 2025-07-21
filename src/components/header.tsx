"use client"
import Link from "next/link"
import { Activity, Download, FileSpreadsheet, FileText, User, LogOut, Settings, MessageSquare, LayoutDashboard, Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { allVitalsForAnalysis } from "@/lib/mock-data"
import { useAuth } from "@/context/auth-context"
import { useRouter } from "next/navigation"
import { useNotifications } from "@/context/notification-context"
import { Badge } from "./ui/badge"

export function Header() {
    const { user, logout } = useAuth();
    const router = useRouter();
    const { notifications } = useNotifications();

    const exportToCsv = (data: object, filename: string) => {
        let csvContent = "data:text/csv;charset=utf-8,";
        if(Array.isArray(data)) {
            const header = Object.keys(data[0]).join(",");
            const rows = data.map(obj => Object.values(obj).join(","));
            csvContent += header + "\r\n" + rows.join("\r\n");
        } else {
             const rows = Object.entries(data).map(([key, value]) => {
                if(typeof value === 'object' && value !== null) {
                    return `${key},${Object.values(value).join(',')}`;
                }
                return `${key},${value}`
             });
             csvContent += "key,value\r\n" + rows.join("\r\n");
        }
    
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", filename);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleExport = (format: 'csv' | 'pdf') => {
        if(format === 'csv') {
            exportToCsv(allVitalsForAnalysis.ecg, "healtrace_ecg_data.csv");
            exportToCsv(allVitalsForAnalysis.eeg, "healtrace_eeg_data.csv");
            exportToCsv(allVitalsForAnalysis.ppg, "healtrace_ppg_data.csv");
            exportToCsv(allVitalsForAnalysis.vitals, "healtrace_vitals_data.csv");
        } else {
            // PDF export logic would go here
            alert("PDF export functionality is not yet implemented.");
        }
    }


  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-card px-4 md:px-6">
      <nav className="hidden flex-col gap-6 text-lg font-medium md:flex md:flex-row md:items-center md:gap-5 md:text-sm lg:gap-6">
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold md:text-base">
          <Activity className="h-6 w-6 text-primary" />
          <span className="font-bold">HEALTRACE</span>
        </Link>
        {user && (
            <>
                <Link href="/" className="text-muted-foreground transition-colors hover:text-foreground">
                    Dashboard
                </Link>
                <Link href="/messages" className="text-muted-foreground transition-colors hover:text-foreground">
                    Messages
                </Link>
            </>
        )}
      </nav>
      <div className="flex w-full items-center justify-end gap-4 md:ml-auto md:gap-2 lg:gap-4">
        {user ? (
          <>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="relative rounded-full">
                        <Bell className="h-5 w-5" />
                        {notifications.length > 0 && (
                            <Badge variant="destructive" className="absolute -top-1 -right-1 h-5 w-5 justify-center p-0">{notifications.length}</Badge>
                        )}
                        <span className="sr-only">Toggle notifications</span>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-80">
                    <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {notifications.length > 0 ? (
                        notifications.map(n => (
                            <DropdownMenuItem key={n.id} className="flex flex-col items-start gap-1 whitespace-normal">
                                <p className="font-semibold">{n.title}</p>
                                <p className="text-xs text-muted-foreground">{n.description}</p>
                            </DropdownMenuItem>
                        ))
                    ) : (
                         <DropdownMenuItem disabled>No new notifications</DropdownMenuItem>
                    )}
                </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="secondary" size="icon" className="rounded-full">
                  <User className="h-5 w-5" />
                  <span className="sr-only">Toggle user menu</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>My Account ({user.role})</DropdownMenuLabel>
                <DropdownMenuSeparator />
                 <DropdownMenuItem onClick={() => router.push('/')}>
                  <LayoutDashboard className="mr-2 h-4 w-4" />
                  Dashboard
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => router.push('/messages')}>
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Messages
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => router.push('/settings')}>
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button>
                  <Download className="mr-2 h-4 w-4" />
                  Export Data
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => handleExport('csv')}>
                    <FileSpreadsheet className="mr-2 h-4 w-4" />
                    Export as CSV
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleExport('pdf')}>
                    <FileText className="mr-2 h-4 w-4" />
                    Export as PDF
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </>
        ) : (
          <Button onClick={() => router.push('/login-options')}>Login</Button>
        )}
      </div>
    </header>
  )
}
