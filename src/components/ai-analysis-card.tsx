"use client"

import { useState } from "react"
import { Wand2, BotMessageSquare, AlertTriangle, Sparkles, LoaderCircle } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { getAnalysis, getRecommendations } from "@/app/actions"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { allVitalsForAnalysis } from "@/lib/mock-data"
import { Badge } from "./ui/badge"
import { ScrollArea } from "./ui/scroll-area"

type Anomaly = {
  summary: string;
  anomalies: string[];
}

type Recommendation = {
    recommendations: string
}

export function AiAnalysisCard() {
  const { toast } = useToast()
  const [analysisResult, setAnalysisResult] = useState<Anomaly | null>(null)
  const [recommendations, setRecommendations] = useState<any | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [isRecommending, setIsRecommending] = useState(false)

  const handleAnalyze = async () => {
    setIsAnalyzing(true)
    setAnalysisResult(null)
    setRecommendations(null)
    try {
      const result = await getAnalysis({
        vitalSignsData: JSON.stringify(allVitalsForAnalysis),
      })
      setAnalysisResult(result)
    } catch (error) {
      console.error("Analysis failed:", error)
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: "Could not analyze vital signs. Please try again.",
      })
    } finally {
      setIsAnalyzing(false)
    }
  }
  
  const handleRecommend = async () => {
    if (!analysisResult) return
    setIsRecommending(true)
    try {
      const result = await getRecommendations({
        vitalSignsData: JSON.stringify(allVitalsForAnalysis),
        detectedAnomalies: JSON.stringify(analysisResult),
      });

      const parsedRecommendations = JSON.parse(result.recommendations);
      setRecommendations(parsedRecommendations);

    } catch (error) {
      console.error("Recommendation generation failed:", error)
      toast({
        variant: "destructive",
        title: "Recommendation Failed",
        description: "Could not generate recommendations. Please try again.",
      })
    } finally {
      setIsRecommending(false)
    }
  }


  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
         <div className="flex items-center gap-2">
            <div className="bg-primary/10 p-2 rounded-lg text-primary">
                <Wand2 />
            </div>
            <CardTitle>AI-Powered Insights</CardTitle>
        </div>
        <CardDescription>
          Use AI to detect anomalies in your vital signs and get personalized recommendations.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <ScrollArea className="h-[200px] pr-4">
            {!analysisResult && !isAnalyzing && (
                 <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
                    <Wand2 className="h-10 w-10 mb-4" />
                    <p>Click "Analyze Vitals" to start.</p>
                </div>
            )}
            {isAnalyzing && (
                <div className="flex flex-col items-center justify-center h-full text-center">
                    <LoaderCircle className="h-10 w-10 animate-spin text-primary mb-4" />
                    <p>Analyzing your data...</p>
                </div>
            )}
            {analysisResult && (
                <div className="space-y-4">
                    <div>
                        <h3 className="font-semibold flex items-center gap-2"><BotMessageSquare className="h-5 w-5 text-primary" /> AI Summary</h3>
                        <p className="text-sm mt-1">{analysisResult.summary}</p>
                    </div>
                     <div>
                        <h3 className="font-semibold flex items-center gap-2"><AlertTriangle className="h-5 w-5 text-destructive" /> Detected Anomalies</h3>
                        <div className="flex flex-wrap gap-2 mt-2">
                            {analysisResult.anomalies.map((anomaly, index) => (
                                <Badge key={index} variant="destructive">{anomaly}</Badge>
                            ))}
                        </div>
                    </div>
                </div>
            )}
            {isRecommending && (
                <div className="flex flex-col items-center justify-center h-full text-center mt-4">
                    <LoaderCircle className="h-10 w-10 animate-spin text-primary mb-4" />
                    <p>Generating recommendations...</p>
                </div>
            )}
            {recommendations && (
                 <div className="space-y-4 mt-4">
                    <div>
                        <h3 className="font-semibold flex items-center gap-2"><Sparkles className="h-5 w-5 text-accent-foreground" /> Recommendations</h3>
                        <ul className="list-disc pl-5 mt-2 text-sm space-y-1">
                          {recommendations.map((rec: string, index: number) => (
                            <li key={index}>{rec}</li>
                          ))}
                        </ul>
                    </div>
                </div>
            )}

        </ScrollArea>
      </CardContent>
      <CardFooter className="flex-col sm:flex-row gap-2">
        <Button onClick={handleAnalyze} disabled={isAnalyzing || isRecommending} className="w-full sm:w-auto">
          {isAnalyzing ? <LoaderCircle className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
          Analyze Vitals
        </Button>
        {analysisResult && (
            <Button onClick={handleRecommend} disabled={isRecommending || isAnalyzing} variant="outline" className="w-full sm:w-auto">
                {isRecommending ? <LoaderCircle className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                Get Recommendations
            </Button>
        )}
      </CardFooter>
    </Card>
  )
}
