/**
 * The moving blue background is being tried on staging first.
 * To show it on cyberhanu.com too, set this to true.
 */
export const blueLook = process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV === "development";
