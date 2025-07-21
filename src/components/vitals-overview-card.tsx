import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

type VitalsOverviewCardProps = {
  title: string
  value: string
  icon: React.ReactNode
  status: 'normal' | 'high' | 'low'
  statusText: string
}

export function VitalsOverviewCard({ title, value, icon, status, statusText }: VitalsOverviewCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow duration-300">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold flex items-center gap-2">
            <span className={cn({
                "text-destructive": status === 'high' || status === 'low',
                "text-primary": status === 'normal',
            })}>{value}</span>
        </div>
        <p className="text-xs text-muted-foreground pt-1">{statusText}</p>
      </CardContent>
    </Card>
  )
}
