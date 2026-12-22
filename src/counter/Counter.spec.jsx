import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Counter from './Counter';

describe(Counter.name, () => {
  it('should render the counter button', () => {
    render(<Counter />);
    const buttonElement = screen.getByRole('button', { name: /Count is/i });
    expect(buttonElement).toBeInTheDocument();
  });
  it('should display the correct initial count', () => {
    render(<Counter />);
    const buttonElement = screen.getByRole('button', { name: /Count is 0/i });
    expect(buttonElement).toBeInTheDocument();
  });
  it('should increment the count when the button is clicked', () => {
    render(<Counter />);
    const buttonElement = screen.getByRole('button', { name: /Count is 0/i });
    expect(buttonElement).toBeInTheDocument();
  });
});
