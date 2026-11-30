import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App.jsx';

describe('Proyecto base', () => {
  it('muestra el título de la página', () => {
    render(<App />);
    expect(screen.getByRole('heading').textContent).toBe('Proyecto base');
  });
});
