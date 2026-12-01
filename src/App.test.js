import { render, screen } from '@testing-library/react';
import App from './App';
import { events } from './data/events';

test('početna stranica prikazuje meni', () => {
  render(<App />);
  expect(screen.getAllByText(/Portfolio/i).length).toBeGreaterThan(0);
});

test('svaki događaj ima jedinstven id, naslovnu i bar jednu fotografiju', () => {
  const ids = events.map((e) => e.id);
  expect(new Set(ids).size).toBe(ids.length);
  events.forEach((e) => {
    expect(e.cover).toBeTruthy();
    expect(e.images.length).toBeGreaterThan(0);
  });
});
