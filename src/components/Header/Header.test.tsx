import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Header from './Header';
import { ThemeContext } from '../../contexts/ThemeContext';

const renderHeader = (
  theme: 'light' | 'dark' = 'light',
  toggleTheme = vi.fn(),
) => {
  return render(
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    </ThemeContext.Provider>,
  );
};

describe('Header', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders logo', () => {
    renderHeader();
    expect(screen.getByText('M.')).toBeInTheDocument();
  });

  it('renders all nav links', () => {
    renderHeader();
    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'About' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Projects' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Contact' })).toBeInTheDocument();
  });

  it('renders theme toggle button', () => {
    renderHeader();
    expect(
      screen.getByRole('button', { name: /switch to dark theme/i }),
    ).toBeInTheDocument();
  });

  it('calls toggleTheme on button click', () => {
    const toggleTheme = vi.fn();
    renderHeader('light', toggleTheme);
    fireEvent.click(
      screen.getByRole('button', { name: /switch to dark theme/i }),
    );
    expect(toggleTheme).toHaveBeenCalledTimes(1);
  });

  it('shows sun icon when theme is dark', () => {
    renderHeader('dark');
    expect(
      screen.getByRole('button', { name: /switch to light theme/i }),
    ).toBeInTheDocument();
  });

  it('opens mobile menu on burger click', () => {
    renderHeader();
    const burger = screen.getByTestId('burger');
    expect(burger).toHaveAttribute('aria-expanded', 'false');
    expect(burger).toHaveAttribute('aria-label', 'Open menu');
    fireEvent.click(burger);
    expect(burger).toHaveAttribute('aria-expanded', 'true');
    expect(burger).toHaveAttribute('aria-label', 'Close menu');
  });
});
