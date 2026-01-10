import { ProgressTrackerClient } from "@/components/progress-tracker-client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Star, Target } from "lucide-react";

export default function ProgressPage() {
    return (
      <div className="container py-12">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h1 className="text-4xl font-bold font-headline text-primary">Acompanhamento de Progresso</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Acompanhe a evolução do seu filho de forma visual e comemore cada pequena conquista no aprendizado do inglês.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-3 mb-8">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Palavras Aprendidas</CardTitle>
                    <FileText className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">142</div>
                    <p className="text-xs text-muted-foreground">+25 na última semana</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Frases Formadas</CardTitle>
                    <Star className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">58</div>
                     <p className="text-xs text-muted-foreground">+10 na última semana</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Consistência</CardTitle>
                    <Target className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">85%</div>
                     <p className="text-xs text-muted-foreground">Média de prática semanal</p>
                </CardContent>
            </Card>
        </div>
        <ProgressTrackerClient />
      </div>
    );
  }
  