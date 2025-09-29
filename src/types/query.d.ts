import '@tanstack/react-query';

interface QueryMeta extends Record<string, unknown> {
  showSuccessToast?: boolean;
  showErrorToast?: boolean;
}

declare module '@tanstack/react-query' {
  interface Register {
    queryMeta: QueryMeta;
    mutationMeta: QueryMeta;
  }
}
