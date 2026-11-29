export const getImageUrl = (path) => {
  if (!path) return "";
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  // When running behind dev server or relative static server
  return path.startsWith("/") ? path : `/${path}`;
};

export default getImageUrl;
