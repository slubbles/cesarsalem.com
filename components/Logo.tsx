import Image from 'next/image';
import { site } from '@/lib/site';

export function LogoPhoto({ size = 32, priority = false }: { size?: number; priority?: boolean }) {
  return (
    <Image
      src={site.logo}
      alt=""
      width={size}
      height={size}
      className="logo-photo"
      priority={priority}
      aria-hidden="true"
    />
  );
}
