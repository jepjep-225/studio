export interface Violation {
  id: string;
  studentId: string;
  category: string;
  timestamp: string;
  notes: string;
  officer: string;
}

export interface Student {
  id: string;
  name: string;
  avatarUrl: string;
  class: string;
}

export type User = {
  name: string;
  email: string;
  avatarUrl: string;
  role: 'Officer' | 'Administrator';
};
