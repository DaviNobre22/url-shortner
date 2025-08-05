import * as React from 'react';

interface IHeaderProps {}

const Header: React.FunctionComponent<IHeaderProps> = () => {
  return (
      <div className='bg-slate-900 border-b border-slate-800'>
    <nav className="py-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3 pl-6">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
            </svg>
          </div>
          <div className='text-xl font-semibold text-white'>URLShortner</div>
        </div>
      </div>
    </nav>
  </div>
  );
};

export default Header;
