import { useEffect } from 'react';
export default function OwnersRedirect() {
  useEffect(() => { window.location.href = 'https://lake-shadroe-owners.vercel.app'; }, []);
  return null;
}
