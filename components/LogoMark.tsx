import Image from "next/image";
import { stagingLogo } from "@/lib/staging-logo";

/** Staging shows the placeholder logo. Elsewhere, only the name shows. */
export function LogoMark() {
  if (!stagingLogo) return null;
  // Decorative: the name always sits right beside it.
  return (
    <Image className="logo-mark" src={stagingLogo} alt="" width={44} height={44} unoptimized />
  );
}
