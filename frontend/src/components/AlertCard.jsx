import { AlertTriangle, CheckCircle, X } from 'lucide-react';
import { formatDistanceToNow } from '../utils/dateUtils';

const AlertCard = ({ alert, onMarkAsRead, onResolve, onDelete, showActions = true }) => {
  const severityColors = {
    low: 'bg-blue-100 text-blue-800 border-blue-200',
    medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    high: 'bg-orange-100 text-orange-800 border-orange-200',
    critical: 'bg-red-100 text-red-800 border-red-200',
  };

  const severityIcons = {
    low: '🔵',
    medium: '⚠️',
    high: '🟠',
    critical: '🔴',
  };

  return (
    <div
      className={`card border-l-4 ${
        alert.isRead ? 'opacity-75' : ''
      } ${
        alert.severity === 'critical'
          ? 'border-red-500'
          : alert.severity === 'high'
          ? 'border-orange-500'
          : alert.severity === 'medium'
          ? 'border-yellow-500'
          : 'border-blue-500'
      }`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-2xl">{severityIcons[alert.severity]}</span>
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                severityColors[alert.severity]
              }`}
            >
              {alert.severity.toUpperCase()}
            </span>
            {alert.isResolved && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 border border-green-200">
                <CheckCircle className="h-3 w-3 mr-1" />
                Resolved
              </span>
            )}
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mb-2">{alert.message}</h3>

          {alert.recommendations && alert.recommendations.length > 0 && (
            <div className="mt-3 bg-blue-50 rounded-lg p-3">
              <p className="text-sm font-medium text-blue-900 mb-2">Recommendations:</p>
              <ul className="space-y-1">
                {alert.recommendations.slice(0, 3).map((rec, index) => (
                  <li key={index} className="text-sm text-blue-800 flex items-start">
                    <span className="mr-2">•</span>
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <p className="text-xs text-gray-500 mt-3">
            {formatDistanceToNow(alert.createdAt)} ago
          </p>
        </div>

        {showActions && (
          <div className="flex flex-col space-y-2 ml-4">
            {!alert.isRead && onMarkAsRead && (
              <button
                onClick={() => onMarkAsRead(alert._id)}
                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                title="Mark as read"
              >
                <CheckCircle className="h-5 w-5" />
              </button>
            )}
            {onDelete && (
              <button
                onClick={() => onDelete(alert._id)}
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                title="Delete"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AlertCard;
