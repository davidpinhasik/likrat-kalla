'use client';

import { usePathname } from 'next/navigation';
import { GoogleTagManager } from '@next/third-parties/google';

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

/**
 * Loads the Google tag (Tag Manager container) on public pages. Renders
 * nothing when NEXT_PUBLIC_GTM_ID is not set (local dev, previews) and skips
 * the admin area so staff activity does not pollute the numbers.
 */
export default function Analytics() {
  const pathname = usePathname();
  if (!GTM_ID || pathname.includes('/admin')) return null;
  return <GoogleTagManager gtmId={GTM_ID} />;
}
