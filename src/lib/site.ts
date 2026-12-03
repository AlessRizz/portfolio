const rawBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const basePath = rawBasePath
  ? `/${rawBasePath.replace(/^\/|\/$/g, "")}`
  : "";

export const siteOrigin = "https://alessrizz.github.io";
export const siteUrl = `${siteOrigin}${basePath}`;
