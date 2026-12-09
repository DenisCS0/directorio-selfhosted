import { createClient } from '@supabase/supabase-js';

export interface SiteAffiliate {
  clave: string;
  activo: boolean;
  nombre: string;
  url: string;
  nota_es?: string | null;
  nota_en?: string | null;
}

const SUPABASE_URL = 'https://lffmkpexmtjwtvlgvkcj.supabase.co';
const SUPABASE_KEY = 'sb_publishable_2GbOzXCVwdEOeZj62jhTPA_cuWUn2Bs';

let cachedActiveAffiliates: Promise<SiteAffiliate[]> | null = null;

export function getActiveAffiliates(): Promise<SiteAffiliate[]> {
  if (!cachedActiveAffiliates) {
    cachedActiveAffiliates = (async () => {
      try {
        const client = createClient(SUPABASE_URL, SUPABASE_KEY);
        const { data, error } = await client
          .from('site_affiliates')
          .select('*')
          .eq('activo', true);

        if (error || !Array.isArray(data)) {
          return [];
        }

        return data.filter(
          (row): row is SiteAffiliate =>
            Boolean(row && row.activo === true && typeof row.clave === 'string' && typeof row.url === 'string' && row.url.trim().length > 0)
        );
      } catch {
        return [];
      }
    })();
  }

  return cachedActiveAffiliates;
}
