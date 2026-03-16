
import React from 'react';

const Spinner: React.FC<{ fullPage?: boolean }> = ({ fullPage }) => {
  const el = <div className="w-8 h-8 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin" />;
  if (fullPage) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-white/80 backdrop-blur-sm z-50">
        {el}
      </div>
    );
  }
  return <div className="flex items-center justify-center p-8">{el}</div>;
};
export default Spinner;

