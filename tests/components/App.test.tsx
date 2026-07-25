import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from '../../src/App';

describe('App component iframe embed mode', () => {
  it('does not render the header topbar (nav-logo and main site links)', () => {
    render(<App />);

    expect(screen.queryByTestId('nav-logo')).not.toBeInTheDocument();
    expect(screen.queryByText('Transform Your Operational Workflows')).not.toBeInTheDocument();
    expect(screen.queryByRole('banner')).not.toBeInTheDocument();
    expect(screen.queryByText('Book a Free Consultation')).not.toBeInTheDocument();
  });
});
