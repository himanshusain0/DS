import Image from "next/image";
import Link from "next/link";

export function BrandLogo({ priority = false }: { priority?: boolean }) {
  return <Link href="/" aria-label="DIOMIR Professional home" className="inline-flex items-center"><Image src="/images/Images/Logo.png" alt="DIOMIR Professional" width={240} height={80} className="h-12 w-auto object-contain" priority={priority} /></Link>;
}
