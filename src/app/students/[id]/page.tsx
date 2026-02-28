import { getStudentById, getViolationsByStudentId } from "@/lib/data";
import { notFound } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDistanceToNow } from "date-fns";
import { History, Tag, FileText, CalendarDays, Shield } from "lucide-react";

export default async function StudentDetailPage({ params }: { params: { id: string } }) {
  const student = await getStudentById(params.id);
  if (!student) {
    notFound();
  }
  
  const violations = await getViolationsByStudentId(params.id);
  const violationCount = violations.length;

  let status: 'Good Standing' | 'Warning' | 'Disciplinary Action' = 'Good Standing';
  if (violationCount > 0 && violationCount < 3) status = 'Warning';
  if (violationCount >= 3) status = 'Disciplinary Action';
  
  let statusVariant: "secondary" | "destructive" | "default" = "default";
  if (status === 'Warning') statusVariant = "secondary";
  if (status === 'Disciplinary Action') statusVariant = "destructive";

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
        <Avatar className="h-24 w-24 border-2 border-primary">
          <AvatarImage src={student.avatarUrl} alt={student.name} />
          <AvatarFallback className="text-3xl">{student.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
        </Avatar>
        <div className="grid gap-1">
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">{student.name}</h1>
            <p className="text-muted-foreground">{student.id} &bull; {student.class}</p>
            <div className="flex items-center gap-2 mt-2">
                <span className="font-medium">Status:</span>
                <Badge variant={statusVariant}>{status}</Badge>
            </div>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><History className="w-6 h-6" />Violation History</CardTitle>
          <CardDescription>
            This student has {violationCount} recorded {violationCount === 1 ? 'violation' : 'violations'}.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead><div className="flex items-center gap-2"><Tag className="w-4 h-4" />Category</div></TableHead>
                <TableHead><div className="flex items-center gap-2"><FileText className="w-4 h-4" />Notes</div></TableHead>
                <TableHead><div className="flex items-center gap-2"><CalendarDays className="w-4 h-4" />Date</div></TableHead>
                <TableHead><div className="flex items-center gap-2"><Shield className="w-4 h-4" />Reporting Officer</div></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {violations.length > 0 ? (
                violations.map(violation => (
                  <TableRow key={violation.id}>
                    <TableCell>
                      <Badge variant="secondary">{violation.category}</Badge>
                    </TableCell>
                    <TableCell className="max-w-xs">{violation.notes}</TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span>{new Date(violation.timestamp).toLocaleDateString()}</span>
                        <span className="text-xs text-muted-foreground">
                            {formatDistanceToNow(new Date(violation.timestamp), { addSuffix: true })}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>{violation.officer}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} className="h-24 text-center">
                    No violations recorded.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
