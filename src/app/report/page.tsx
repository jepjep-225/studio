import { ViolationForm } from "@/components/report/violation-form";
import { getStudents, violationCategories } from "@/lib/data";

export default async function ReportPage() {
  const students = await getStudents();

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex flex-col gap-1 mb-6">
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Report a Violation</h1>
        <p className="text-muted-foreground">
          Fill out the form below to document a student violation incident.
        </p>
      </div>
      <ViolationForm students={students} categories={violationCategories} />
    </div>
  );
}
