import * as React from 'react';
import type { UrlData } from '../../interface/UrlData';
import { Link } from 'react-router-dom';
import { serverUrl } from '../../helpers/Constants';
import axios from 'axios';

interface IDataTableProps {
  data: UrlData[];
  updateReloadState: () => void;
}

const DataTable: React.FunctionComponent<IDataTableProps> = ({ data, updateReloadState }) => {
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const [deletingId, setDeletingId] = React.useState<string | null>(null);

  const copyToClipboard = async (url: string, id: string) => {
    try {
      const fullShortUrl = `${serverUrl}/shortUrl/${url}`;
      await navigator.clipboard.writeText(fullShortUrl);
      setCopiedId(id);
      
      // Reset copied state after 2 seconds
      setTimeout(() => setCopiedId(null), 2000);
    } catch (error) {
      console.log('Failed to copy URL:', error);
    }
  };

  const deleteUrl = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this URL? This action cannot be undone.')) {
      return;
    }

    setDeletingId(id);
    try {
      await axios.delete(`${serverUrl}/shortUrl/${id}`);
      updateReloadState();
    } catch (error) {
      console.error('Error deleting URL:', error);
    } finally {
      setDeletingId(null);
    }
  };

  const formatUrl = (url: string, maxLength: number = 50) => {
    if (url.length <= maxLength) return url;
    return `${url.substring(0, maxLength)}...`;
  };

  const renderTableData = () => {
    if (data.length === 0) {
      return (
        <tr>
          <td colSpan={4} className="px-6 py-12 text-center">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-white mb-2">No URLs shortened yet</h3>
              <p className="text-sm text-slate-400">Your shortened URLs will appear here once you create them.</p>
            </div>
          </td>
        </tr>
      );
    }

    return data.map((item) => (
      <tr 
        key={item._id} 
        className="hover:bg-slate-700/50 transition-colors border-b border-slate-700 last:border-b-0"
      >
        <td className="px-6 py-4">
          <Link 
            to={item.fullUrl} 
            target="_blank" 
            rel="noreferrer noopener"
            className="text-sm text-white hover:text-blue-400 transition-colors break-all hover:underline"
            title={item.fullUrl}
          >
            {formatUrl(item.fullUrl, 60)}
          </Link>
        </td>
        
        <td className="px-6 py-4">
          <Link 
            to={`${serverUrl}/shortUrl/${item.shortUrl}`} 
            target="_blank" 
            rel="noreferrer noopener"
            className="text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors break-all hover:underline"
          >
            {item.shortUrl}
          </Link>
        </td>
        
        <td className="px-6 py-4">
          <span className="text-sm text-white font-medium">{item.clicks}</span>
        </td>
        
        <td className="px-6 py-4">
          <div className="flex items-center space-x-2">
            {/* Copy Button */}
            <button
              onClick={() => copyToClipboard(item.shortUrl, item._id)}
              className="cursor-pointer p-2 text-slate-400 hover:text-white hover:bg-slate-600 rounded-lg transition-all duration-200"
              title="Copy short URL"
            >
              {copiedId === item._id ? (
                <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              )}
            </button>
            
            {/* Delete Button */}
            <button
              onClick={() => deleteUrl(item._id)}
              disabled={deletingId === item._id}
              className="cursor-pointer p-2 text-slate-400 hover:text-red-400 hover:bg-red-900/20 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              title="Delete URL"
            >
              {deletingId === item._id ? (
                <svg className="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              )}
            </button>
          </div>
        </td>
      </tr>
    ));
  };

  return (
    <div className="bg-slate-900 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-2">Your Shortened URLs</h2>
          <p className="text-slate-400">Manage and track your shortened links</p>
        </div>

        {/* Table Container */}
        <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-700 border-b border-slate-600">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-200 uppercase tracking-wider">
                    Full URL
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-200 uppercase tracking-wider">
                    Short URL
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-200 uppercase tracking-wider">
                    Clicks
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-200 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-slate-800">
                {renderTableData()}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer Stats */}
        {data.length > 0 && (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 text-center">
              <div className="text-2xl font-bold text-white mb-1">
                {data.length}
              </div>
              <div className="text-sm text-slate-400">Total URLs</div>
            </div>
            
            <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 text-center">
              <div className="text-2xl font-bold text-white mb-1">
                {data.reduce((total, item) => total + item.clicks, 0)}
              </div>
              <div className="text-sm text-slate-400">Total Clicks</div>
            </div>
            
            <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 text-center">
              <div className="text-2xl font-bold text-white mb-1">
                {data.length > 0 ? Math.round(data.reduce((total, item) => total + item.clicks, 0) / data.length) : 0}
              </div>
              <div className="text-sm text-slate-400">Avg. Clicks</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DataTable;