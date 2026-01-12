'use client';

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from '@/components/ui/chart';

const chartData = [
  { week: 'Semana 1', words: 15, phrases: 4 },
  { week: 'Semana 2', words: 25, phrases: 8 },
  { week: 'Semana 3', words: 42, phrases: 15 },
  { week: 'Semana 4', words: 58, phrases: 22 },
  { week: 'Semana 5', words: 71, phrases: 30 },
  { week: 'Semana 6', words: 85, phrases: 41 },
];

const chartConfig = {
  words: {
    label: "Palavras",
    color: "hsl(var(--secondary))",
  },
  phrases: {
    label: "Frases",
    color: "hsl(var(--accent))",
  }
} satisfies ChartConfig

export function ProgressTrackerClient() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Evolução Semanal</CardTitle>
        <CardDescription>Palavras e frases aprendidas ao longo do tempo.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="week"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              stroke="hsl(var(--muted-foreground))"
            />
            <YAxis stroke="hsl(var(--muted-foreground))" />
            <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
            <Bar dataKey="words" fill="var(--color-words)" radius={4} />
            <Bar dataKey="phrases" fill="var(--color-phrases)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
