import React from 'react';
import { Info, X, ExternalLink } from 'lucide-react';
import { Button } from './button';

interface NetworkNotificationProps {
  isVisible: boolean;
  onClose: () => void;
  networkType: 'devnet' | 'mainnet';
}

export const NetworkNotification: React.FC<NetworkNotificationProps> = ({
  isVisible,
  onClose,
  networkType
}) => {
  if (!isVisible) return null;

  const getNetworkInfo = () => {
    switch (networkType) {
      case 'devnet':
        return {
          title: 'Devnet Coming Soon! 🚀',
          description: 'We are currently developing our development network. Please wait for official updates.',
          color: 'bg-blue-50 border-blue-200 dark:bg-blue-900 dark:border-blue-800'
        };
      case 'mainnet':
        return {
          title: 'Mainnet Launching Soon! 🌟',
          description: 'Our main network is in final preparation phase. Please wait for the official launch announcement.',
          color: 'bg-purple-50 border-purple-200 dark:bg-purple-900 dark:border-purple-800'
        };
      default:
        return {
          title: 'Network Update',
          description: 'This network is coming soon!',
          color: 'bg-gray-50 border-gray-200 dark:bg-gray-900 dark:border-gray-800'
        };
    }
  };

  const networkInfo = getNetworkInfo();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className={`max-w-md w-full mx-4 p-6 rounded-xl border shadow-2xl ${networkInfo.color}`}>
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0">
            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center">
              <Info className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
          </div>

          <div className="flex-1">
            <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-2">
              {networkInfo.title}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
              {networkInfo.description}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">
              Continue using <strong>Testnet</strong> for now to explore all features and functionality.
            </p>

            <div className="flex gap-2">
              <Button
                onClick={onClose}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
              >
                Got it!
              </Button>
              <Button
                variant="outline"
                onClick={() => window.open('https://docs.artha.com', '_blank')}
                className="flex items-center gap-1"
              >
                <ExternalLink className="w-3 h-3" />
                Docs
              </Button>
            </div>
          </div>

          <button
            onClick={onClose}
            className="flex-shrink-0 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
