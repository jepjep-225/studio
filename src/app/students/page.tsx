import { getStudents, getViolations } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";

export default async function StudentsPage() {
  const students = await getStudents();
  const violations = await getViolations();

  const studentViolationCounts = violations.reduce((acc, violation) => {
    acc[violation.studentId] = (acc[violation.studentId] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Students</h1>
        <p className="text-muted-foreground">
          Browse and manage student records.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Students</CardTitle>
          <CardDescription>A list of all students currently enrolled.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {students.map(student => {
              const violationCount = studentViolationCounts[student.id] || 0;
              let status: 'good' | 'warning' | 'action' = 'good';
              if (violationCount > 0 && violationCount < 3) status = 'warning';
              if (violationCount >= 3) status = 'action';
              
              return (
                <Card key={student.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4 flex flex-col items-center text-center">
                    <Link href={`/students/${student.id}`} className="flex flex-col items-center gap-4 w-full">
                      <Avatar className="h-20 w-20 border">
                        <AvatarImage src={student.avatarUrl} alt={student.name} />
                        <AvatarFallback>{student.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div className="space-y-1">
                        <p className="font-semibold">{student.name}</p>
                        <p className="text-sm text-muted-foreground">{student.class}</p>
                      </div>
                    </Link>
                    <div className="mt-2 flex items-center justify-center gap-1.5 text-sm text-muted-foreground">
                        <ShieldAlert className="h-4 w-4" />
                        <span>{violationCount} {violationCount === 1 ? 'violation' : 'violations'}</span>
                    </div>
                     {status === 'warning' && <Badge variant="secondary" className="mt-2">Warning</Badge>}
                     {status === 'action' && <Badge variant="destructive" className="mt-2">Action Required</Badge>}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
