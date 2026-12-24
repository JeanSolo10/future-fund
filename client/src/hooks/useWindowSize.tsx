import { useEffect, useState } from 'react';

const isMobileWidth = () => window.innerWidth < 768;

export const useWindowSize = () => {
  const [isMobile, setIsMobile] = useState(isMobileWidth);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(isMobileWidth());
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return {
    isMobile,
  };
};
