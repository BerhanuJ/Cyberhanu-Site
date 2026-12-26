import Image from "next/image";

/**
 * Placeholder logo, shown on staging only.
 *
 * The artwork isn't cleared for public use, and this repository is public, so the
 * image is not committed. It comes from the NEXT_PUBLIC_STAGING_LOGO variable (a
 * data URL), set in Vercel for the staging branch. Without it, only the name shows.
 */
const stagingLogo = process.env.NEXT_PUBLIC_STAGING_LOGO;

export function LogoTile() {
  if (!stagingLogo) return null;
  // Decorative: the name always sits right beside it.
  return (
    <Image className="logo-tile" src={stagingLogo} alt="" width={44} height={44} unoptimized />
  );
}
