import React from 'react';
import { render } from '@testing-library/react';
import App from './App';

test('renders the resume page', () => {
  const { getByRole } = render(<App />);
  expect(getByRole('heading', { name: 'Ben Ahlander' })).toBeInTheDocument();
});
