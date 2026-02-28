'use client';

import { Bar, BarChart, XAxis, YAxis, Tooltip } from 'recharts';
import { violations } from '@/lib/data';
import { CardDescription } from '../ui/card';
import { ChartContainer, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';

const getMonthlyViolations = () => {
  const monthlyData: { [key: string]: number } = {};
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  violations.forEach(violation => {
    const date = new Date(violation.timestamp);
    const month = date.getMonth();
    const year = date.getFullYear();
    const monthKey = `${monthNames[month]} ${year}`;

    if (!monthlyData[monthKey]) {
      monthlyData[monthKey] = 0;
    }
    monthlyData[monthKey]++;
  });

  // Ensure we have data for the last 6 months, even if it's 0
  const today = new Date();
  for (let i = 5; i >= 0; i--) {
    const d = new Date(today.getFullYear(), today.getMonth() - i, 1);
    const monthKey = `${monthNames[d.getMonth()]} ${d.getFullYear()}`;
    if (!monthlyData[monthKey]) {
      monthlyData[monthKey] = 0;
    }
  }

  return Object.entries(monthlyData)
    .map(([name, total]) => ({ name, total }))
    .slice(-6); // Get last 6 months
};

const chartConfig = {
  total: {
    label: "Violations",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;


export function OverviewChart() {
  const data = getMonthlyViolations();

  return (
    <>
    <CardDescription>Violations recorded over the last 6 months.</CardDescription>
    <ChartContainer config={chartConfig} className="w-full h-[300px]">
      <BarChart data={data}>
        <XAxis
          dataKey="name"
          stroke="hsl(var(--muted-foreground))"
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          stroke="hsl(var(--muted-foreground))"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          allowDecimals={false}
        />
        <Tooltip
            cursor={{ fill: 'hsl(var(--muted))' }}
            content={<ChartTooltipContent />}
          />
        <Bar dataKey="total" fill="var(--color-total)" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ChartContainer>
    </>
  );
}
