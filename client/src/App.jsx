import { AppRouter } from '@/app/router';
import { ErrorBoundary } from '@/components/shared';

export default function App() {
  return (
    <ErrorBoundary>
      <AppRouter />
    </ErrorBoundary>
  );
}
