export type Category = 'road' | 'water' | 'electricity' | 'waste' | 'other';
export type Status = 'pending' | 'in_progress' | 'resolved';
export type Severity = 'low' | 'medium' | 'high';

export interface Report {
  id: string;
  description: string;
  category: Category;
  location: { lat: number; lng: number };
  severity: Severity;
  status: Status;
  createdAt: string;
}
