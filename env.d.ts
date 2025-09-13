interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL?: string;
  readonly VITE_SUPABASE_ANON_KEY?: string;
  // Vite environment flags
  readonly MODE?: 'development' | 'production' | string;
  readonly DEV?: boolean;
  readonly PROD?: boolean;
  // add other VITE_ variables here as needed
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
