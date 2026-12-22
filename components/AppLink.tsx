import NextLink from 'next/link';
import type { ComponentProps } from 'react';

type AppLinkProps = ComponentProps<typeof NextLink>;

/**
 * Next.js Link with prefetch disabled.
 *
 * This site is a fully static export. Next 16's RSC prefetch requests point at
 * dotted segment payload files that static hosts do not serve, which causes
 * 404 noise in the console. Navigation still fetches the route's index.txt on
 * click, so disabling speculative prefetch keeps the static build clean.
 */
export function AppLink({ prefetch = false, ...props }: AppLinkProps) {
  return <NextLink prefetch={prefetch} {...props} />;
}
