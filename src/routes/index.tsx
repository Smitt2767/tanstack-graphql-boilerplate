import { createFileRoute } from '@tanstack/react-router';

import { requireAuth } from '@/lib/route-guards';

export const Route = createFileRoute('/')({
  beforeLoad: requireAuth(),
  component: RouteComponent,
});

function RouteComponent() {
  return null;
}
