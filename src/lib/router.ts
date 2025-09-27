import { createRouter } from '@tanstack/react-router';

import { queryClient } from '@/providers/query-provider';

import Error from '../components/error';
import Loader from '../components/loader';
import NotFound from '../components/not-found';
import { routeTree } from '../routeTree.gen';

// Create a new router instance
export const router = createRouter({
  routeTree,
  context: {
    queryClient,
    auth: undefined!,
    permissions: undefined!,
  },
  defaultPreload: 'intent',
  scrollRestoration: true,
  defaultStructuralSharing: true,
  defaultPreloadStaleTime: 0,
  defaultPendingMs: 500,

  defaultPendingComponent: Loader,
  defaultNotFoundComponent: NotFound,
  defaultErrorComponent: Error,
});

export type AppRouter = typeof router;

// Register the router instance for type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: AppRouter;
  }
}
