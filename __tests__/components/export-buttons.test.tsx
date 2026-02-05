/**
 * @jest-environment jsdom
 */

import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ExportButtons } from '@/components/ui/export-buttons';

// Mock URL.createObjectURL
global.URL.createObjectURL = vi.fn(() => 'mock-url');
global.URL.revokeObjectURL = vi.fn();

describe('ExportButtons', () => {
  const mockData = [
    { nome: 'repo1', score: 80 },
    { nome: 'repo2', score: 60 },
  ];

  it('renders CSV and JSON buttons', () => {
    render(<ExportButtons data={mockData} filename="test" />);
    
    expect(screen.getByText('CSV')).toBeDefined();
    expect(screen.getByText('JSON')).toBeDefined();
  });

  it('disables buttons when data is empty', () => {
    render(<ExportButtons data={[]} filename="test" />);
    
    const csvButton = screen.getByText('CSV').closest('button');
    const jsonButton = screen.getByText('JSON').closest('button');
    
    expect(csvButton?.disabled).toBe(true);
    expect(jsonButton?.disabled).toBe(true);
  });

  it('enables buttons when data is provided', () => {
    render(<ExportButtons data={mockData} filename="test" />);
    
    const csvButton = screen.getByText('CSV').closest('button');
    const jsonButton = screen.getByText('JSON').closest('button');
    
    expect(csvButton?.disabled).toBe(false);
    expect(jsonButton?.disabled).toBe(false);
  });
});
