export interface AuditEntry {
  id: number;
  time: string;
  message: string;
  severity: 'info' | 'warning' | 'critical';
}