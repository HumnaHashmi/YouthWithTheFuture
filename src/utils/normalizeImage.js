import { BASE_URL } from "../components/config/env";

const normalizeImage = path => {
  if (!path) return null;
  if (path === 'string') return null;
  if (path === BASE_URL) return null;
  if (path.startsWith('http')) return path;
  return `${BASE_URL}${path.replace(/\\/g, '/')}`;
};
export default normalizeImage;