import type { Student, Violation, User } from '@/lib/types';

export const mockUser: User = {
  name: 'Officer K. Daniels',
  email: 'k.daniels@schoolpd.edu',
  avatarUrl: 'https://picsum.photos/seed/user/100/100',
  role: 'Officer',
};

export const students: Student[] = [
  { id: 'STU-001', name: 'Alice Johnson', avatarUrl: 'https://picsum.photos/seed/1/100/100', class: 'Grade 10' },
  { id: 'STU-002', name: 'Bob Williams', avatarUrl: 'https://picsum.photos/seed/2/100/100', class: 'Grade 11' },
  { id: 'STU-003', name: 'Charlie Brown', avatarUrl: 'https://picsum.photos/seed/3/100/100', class: 'Grade 9' },
  { id: 'STU-004', name: 'Diana Miller', avatarUrl: 'https://picsum.photos/seed/4/100/100', class: 'Grade 12' },
  { id: 'STU-005', name: 'Ethan Davis', avatarUrl: 'https://picsum.photos/seed/5/100/100', class: 'Grade 10' },
  { id: 'STU-006', name: 'Fiona Garcia', avatarUrl: 'https://picsum.photos/seed/6/100/100', class: 'Grade 11' },
];

export let violations: Violation[] = [
  { id: 'VIO-001', studentId: 'STU-003', category: 'Tardy', timestamp: '2024-05-01T08:05:00Z', notes: 'Student arrived 5 minutes late to first period.', officer: 'Mr. Smith' },
  { id: 'VIO-002', studentId: 'STU-005', category: 'Electronic Device', timestamp: '2024-05-03T10:22:00Z', notes: 'Student was using a mobile phone during class instruction.', officer: 'Ms. Jones' },
  { id: 'VIO-003', studentId: 'STU-001', category: 'Dress Code', timestamp: '2024-05-03T12:30:00Z', notes: 'Student wearing a hat indoors, which is against school policy.', officer: 'Mr. Smith' },
  { id: 'VIO-004', studentId: 'STU-003', category: 'Disruption', timestamp: '2024-05-08T11:00:00Z', notes: 'Student was talking loudly and distracting others during a test.', officer: 'Mrs. Davis' },
  { id: 'VIO-005', studentId: 'STU-002', category: 'Tardy', timestamp: '2024-05-10T09:03:00Z', notes: 'Late for morning assembly.', officer: 'Mr. Lee' },
  { id: 'VIO-006', studentId: 'STU-005', category: 'Dress Code', timestamp: '2024-05-12T13:00:00Z', notes: 'Inappropriate graphics on t-shirt.', officer: 'Ms. Jones' },
  { id: 'VIO-007', studentId: 'STU-003', category: 'Tardy', timestamp: '2024-05-15T08:07:00Z', notes: 'Arrived 7 minutes late to first period, again.', officer: 'Mr. Smith' },
];

export const violationCategories = [
  "Dress Code",
  "Tardy",
  "Electronic Device",
  "Disruption",
  "Academic Dishonesty",
  "Property Damage",
  "Verbal Altercation",
  "Physical Altercation",
  "Unauthorized Area",
  "Other"
];

// --- Data Access Functions ---

export async function getStudents(): Promise<Student[]> {
  return students;
}

export async function getStudentById(id: string): Promise<Student | undefined> {
  return students.find(s => s.id === id);
}

export async function getViolations(): Promise<Violation[]> {
  return violations.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
}

export async function getViolationsByStudentId(studentId: string): Promise<Violation[]> {
  return violations
    .filter(v => v.studentId === studentId)
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
}

export async function addViolation(violationData: Omit<Violation, 'id' | 'timestamp'>): Promise<Violation> {
  const newViolation: Violation = {
    ...violationData,
    id: `VIO-${String(violations.length + 1).padStart(3, '0')}`,
    timestamp: new Date().toISOString(),
  };
  violations.unshift(newViolation);
  return newViolation;
}
