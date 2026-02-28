import { getViolations, getStudents } from '@/lib/data';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Link from 'next/link';
import { Button } from '../ui/button';
import { ArrowUpRight } from 'lucide-react';

export async function RecentViolations() {
  const recentViolations = (await getViolations()).slice(0, 5);
  const allStudents = await getStudents();
  const studentMap = new Map(allStudents.map(s => [s.id, s]));

  return (
    <Card>
      <CardHeader className='flex-row items-center'>
        <div className='grid gap-2'>
            <CardTitle>Recent Violations</CardTitle>
            <CardDescription>A list of the most recent incidents recorded.</CardDescription>
        </div>
        <Button asChild size="sm" className="ml-auto gap-1">
            <Link href="/students">
              View All
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Student</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Officer</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {recentViolations.map(violation => {
              const student = studentMap.get(violation.studentId);
              return (
                <TableRow key={violation.id}>
                  <TableCell>
                    <Link href={`/students/${student?.id}`} className="flex items-center gap-3 group">
                        <Avatar className="h-9 w-9">
                            <AvatarImage src={student?.avatarUrl} alt={student?.name} />
                            <AvatarFallback>{student?.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className='grid gap-0.5'>
                            <p className="font-medium group-hover:underline">{student?.name}</p>
                            <p className="text-xs text-muted-foreground">{student?.id}</p>
                        </div>
                    </Link>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">{violation.category}</Badge>
                  </TableCell>
                  <TableCell>
                    {new Date(violation.timestamp).toLocaleDateString()}
                  </TableCell>
                  <TableCell>{violation.officer}</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
