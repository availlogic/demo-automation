import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import EmailInbox from '../../src/components/EmailInbox';
import { SAMPLE_EMAILS } from '../../src/data/sampleEmails';

describe('EmailInbox component', () => {
  const defaultProps = {
    selectedScenario: SAMPLE_EMAILS[0],
    onSelectScenario: vi.fn(),
    customEmail: { sender: '', subject: '', body: '' },
    onCustomEmailChange: vi.fn(),
    activeTab: 'sample' as const,
    onTabChange: vi.fn(),
    onRunAutomation: vi.fn(),
    isLoading: false,
  };

  it('renders pre-loaded scenario list and selection state', () => {
    render(<EmailInbox {...defaultProps} />);

    expect(screen.getByText('Sample Scenarios (6)')).toBeInTheDocument();
    expect(screen.getByText('Write Custom Email')).toBeInTheDocument();
    expect(screen.getByText('Refund Request - Broken product ASAP')).toBeInTheDocument();
    expect(screen.getByText('Product Inquiry - Enterprise Licensing')).toBeInTheDocument();
  });

  it('calls onSelectScenario when a scenario card is clicked', () => {
    const onSelectScenario = vi.fn();
    render(<EmailInbox {...defaultProps} onSelectScenario={onSelectScenario} />);

    const secondScenarioCard = screen.getByText('Product Inquiry - Enterprise Licensing');
    fireEvent.click(secondScenarioCard);

    expect(onSelectScenario).toHaveBeenCalledWith(SAMPLE_EMAILS[1]);
  });

  it('switches to custom email tab when tab is clicked', () => {
    const onTabChange = vi.fn();
    render(<EmailInbox {...defaultProps} onTabChange={onTabChange} />);

    const customTab = screen.getByText('Write Custom Email');
    fireEvent.click(customTab);

    expect(onTabChange).toHaveBeenCalledWith('custom');
  });

  it('renders custom email form and character counter when custom tab is active', () => {
    render(
      <EmailInbox
        {...defaultProps}
        activeTab="custom"
        customEmail={{ sender: 'user@test.com', subject: 'Help', body: 'Short text' }}
      />
    );

    expect(screen.getByPlaceholderText(/Enter customer email body text.../i)).toBeInTheDocument();
    expect(screen.getByText('10 / 2000 chars')).toBeInTheDocument();
  });

  it('disables "Run AI Automation" button when custom email body is empty in custom tab', () => {
    render(
      <EmailInbox
        {...defaultProps}
        activeTab="custom"
        customEmail={{ sender: '', subject: '', body: '' }}
      />
    );

    const button = screen.getByRole('button', { name: /Run AI Automation/i });
    expect(button).toBeDisabled();
  });

  it('shows loading state on "Run AI Automation" button during execution', () => {
    render(<EmailInbox {...defaultProps} isLoading={true} />);

    const button = screen.getByRole('button', { name: /Analysing.../i });
    expect(button).toBeDisabled();
  });
});
