import { getViolations, getStudents } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, ShieldAlert, UserCheck } from 'lucide-react';

export async function StatsCards() {
  const allViolations = await getViolations();
  const allStudents = await getStudents();

  const totalViolations = allViolations.length;
  
  const studentViolationCounts = allViolations.reduce((acc, violation) => {
    acc[violation.studentId] = (acc[violation.studentId] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const disciplinaryActionCount = Object.values(studentViolationCounts).filter(count => count >= 3).length;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Violations</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalViolations}</div>
          <p className="text-xs text-muted-foreground">All recorded incidents</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            Disciplinary Action
          </CardTitle>
          <ShieldAlert className="h-4 w-4 text-muted-foreground text-destructive" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{disciplinaryActionCount}</div>
          <p className="text-xs text-muted-foreground">Students with 3+ violations</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Students</CardTitle>
          <UserCheck className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{allStudents.length}</div>
          <p className="text-xs text-muted-foreground">Currently enrolled</p>
        </CardContent>
      </Card>
    </div>
  );
}
