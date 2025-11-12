import { redirect } from 'next/navigation';

export default function DashboardPage() {
  // Default to user dashboard, real app would check role
  redirect('/dashboard/user');
}
