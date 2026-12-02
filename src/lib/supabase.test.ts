import { afterEach, describe, expect, it, vi } from 'vitest';

describe('supabase client configuration', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it('does not throw when Supabase environment variables are missing', async () => {
    vi.stubEnv('VITE_SUPABASE_URL', '');
    vi.stubEnv('VITE_SUPABASE_ANON_KEY', '');
    vi.resetModules();

    const { supabase } = await import('./supabase');

    expect(supabase).toBeNull();
  });
});
