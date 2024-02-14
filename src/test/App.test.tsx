import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from '../App';

// Mock Convex
vi.mock('convex/react', () => ({
  ConvexProvider: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  useQuery: () => null,
  useMutation: () => () => Promise.resolve(),
}));

// Mock React Router
vi.mock('react-router-dom', () => ({
  BrowserRouter: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  Routes: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  Route: () => null,
  Navigate: () => null,
  useLocation: () => ({ pathname: '/' }),
}));

describe('App', () => {
  it('renders without crashing', () => {
    render(<App />);
    // Basic smoke test
    expect(document.body).toBeTruthy();
  });
});

