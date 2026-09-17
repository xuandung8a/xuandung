import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function HelpCenter() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="bg-white min-h-screen pt-24 pb-20 font-sans">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Content cleared as requested */}
      </div>
    </div>
  );
}
