import { Component } from 'react';
import { Button } from '@/components/ui';

export class ErrorBoundary extends Component {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  render() {
    if (this.state.hasError) {
      return <main className="grid min-h-screen place-items-center p-6"><div className="max-w-md text-center"><p className="mb-2 text-sm font-semibold text-violet-600">Something went sideways</p><h1 className="font-display text-3xl font-bold">Your work is still safe.</h1><p className="my-5 text-slate-500">Refresh the app to restore your locally saved resume.</p><Button onClick={() => location.reload()}>Refresh app</Button></div></main>;
    }
    return this.props.children;
  }
}
