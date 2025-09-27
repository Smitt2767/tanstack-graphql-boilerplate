import { createFileRoute } from '@tanstack/react-router';

import { requireAuth } from '@/lib/route-guards';

export const Route = createFileRoute('/(main)/')({
  beforeLoad: requireAuth(),
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello!</div>;
}
