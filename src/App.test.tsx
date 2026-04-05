import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import { ThemeProvider } from './providers/ThemeProvider';
import App from './App';

const renderApp = (initialPath = '/') => {
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </MemoryRouter>,
  );
};

describe('App', () => {
  it('renders layout with header and footer', () => {
    renderApp();
    expect(screen.getByRole('link', { name: 'M.' })).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  it('renders home page on root path', () => {
    renderApp('/');
    expect(screen.getByRole('heading', { name: 'Home' })).toBeInTheDocument();
  });

  it('renders about page', () => {
    renderApp('/about');
    expect(screen.getByRole('heading', { name: 'About' })).toBeInTheDocument();
  });

  it('renders projects page', () => {
    renderApp('/projects');
    expect(
      screen.getByRole('heading', { name: 'Projects' }),
    ).toBeInTheDocument();
  });

  it('renders contact page', () => {
    renderApp('/contact');
    expect(
      screen.getByRole('heading', { name: 'Contact' }),
    ).toBeInTheDocument();
  });
});
