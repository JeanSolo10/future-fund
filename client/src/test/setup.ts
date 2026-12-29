import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// Testing Library only does this by itself when the test functions are globals
afterEach(cleanup);
