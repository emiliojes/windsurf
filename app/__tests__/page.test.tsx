import { render, screen } from '@testing-library/react';
import Home from '../page';

describe('Homepage', () => {
  it('renders the page correctly', () => {
    render(<Home />);
    
    expect(screen.getByRole('heading', { name: 'About me' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Blog' })).toBeInTheDocument();
    expect(screen.getByText('MiLogo')).toBeInTheDocument();
  });
});
