import '@testing-library/jest-dom/vitest';
import { vi } from 'vitest';

// `server-only` melempar error di luar React Server environment; netralkan di tes.
vi.mock('server-only', () => ({}));
