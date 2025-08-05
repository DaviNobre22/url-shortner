import * as React from 'react';
import axios from 'axios';
import { serverUrl } from '../../helpers/Constants';

interface IFormContainerProps {
  updateReloadState: () => void;
}

const FormContainer: React.FunctionComponent<IFormContainerProps> = ({ updateReloadState }) => {
  const [fullUrl, setFullUrl] = React.useState<string>('');
  const [isLoading, setIsLoading] = React.useState<boolean>(false);
  const [isSuccess, setIsSuccess] = React.useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      await axios.post(`${serverUrl}/shortUrl`, { fullUrl });
      setFullUrl('');
      setIsSuccess(true);
      updateReloadState();
      
      // Reset success state after 3 seconds
      setTimeout(() => setIsSuccess(false), 3000);
    } catch (error) {
      console.error('Error shortening URL:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-slate-900 py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
            URL Shortner
          </h1>
          <p className="text-lg text-slate-300 mb-2 max-w-2xl mx-auto">
            Paste your long URL below to shorten it
          </p>
          <p className="text-sm text-slate-400 max-w-xl mx-auto">
            Free tool to shorten a URL or reduce link, making it easier to share
          </p>
        </div>

        {/* Main Form Card */}
        <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* URL Input Section */}
            <div>
              <label htmlFor="url-input" className="block text-sm font-medium text-slate-200 mb-3">
                Enter your URL to shorten
              </label>
              
              <div className="flex items-center bg-slate-700 rounded-lg border border-slate-600 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500 transition-colors">
                {/* URL prefix */}
                <div className="flex items-center px-4 py-3 text-slate-400 text-sm font-medium border-r border-slate-600 bg-slate-750 rounded-l-lg">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                  urlshortner.link/
                </div>
                
                {/* Input */}
                <input
                  id="url-input"
                  type="url"
                  placeholder="https://example.com/very-long-url-that-needs-shortening"
                  required
                  className="flex-1 py-3 px-4 text-white placeholder-slate-400 bg-transparent border-none focus:outline-none focus:ring-0 text-sm"
                  value={fullUrl}
                  onChange={(e) => setFullUrl(e.target.value)}
                  disabled={isLoading}
                />
                
                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading || !fullUrl.trim()}
                  className="py-3 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 text-white font-medium rounded-r-lg disabled:cursor-not-allowed transition-colors text-sm w-32"
                >
                  {isLoading ? (
                    <div className="flex items-center">
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Shortening...
                    </div>
                  ) : (
                    'Shorten URL'
                  )}
                </button>
              </div>
            </div>

            {/* Success Message */}
            {isSuccess && (
              <div className="bg-green-900/50 border border-green-600 rounded-lg p-4 flex items-center">
                <div className="flex-shrink-0">
                  <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-green-300">
                    URL shortened successfully! Check the table below for your new short link.
                  </p>
                </div>
              </div>
            )}
          </form>

          {/* Feature highlights */}
          <div className="mt-8 pt-8 border-t border-slate-700">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-3">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-sm font-semibold text-white mb-1">Lightning Fast</h3>
                <p className="text-xs text-slate-400">Instant URL shortening</p>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-3">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3 className="text-sm font-semibold text-white mb-1">Click Tracking</h3>
                <p className="text-xs text-slate-400">Monitor your link performance</p>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-3">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <h3 className="text-sm font-semibold text-white mb-1">100% Free</h3>
                <p className="text-xs text-slate-400">No limits, no signup required</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormContainer;