import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

const VitalCard = ({ icon: Icon, title, value, unit, status, trend, color = 'blue' }) => {
  const statusColors = {
    normal: 'bg-green-100 text-green-800 border-green-200',
    warning: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    danger: 'bg-red-100 text-red-800 border-red-200',
  };

  const iconColors = {
    blue: 'text-blue-600 bg-blue-100',
    red: 'text-red-600 bg-red-100',
    green: 'text-green-600 bg-green-100',
    purple: 'text-purple-600 bg-purple-100',
    orange: 'text-orange-600 bg-orange-100',
  };

  const getTrendIcon = () => {
    if (trend === 'up') return <TrendingUp className="h-4 w-4" />;
    if (trend === 'down') return <TrendingDown className="h-4 w-4" />;
    return <Minus className="h-4 w-4" />;
  };

  return (
    <div className="card hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-3">
            <div className={`p-3 rounded-lg ${iconColors[color]}`}>
              <Icon className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-gray-600 font-medium">{title}</p>
              <div className="flex items-baseline space-x-1">
                <span className="text-2xl font-bold text-gray-900">{value}</span>
                <span className="text-sm text-gray-500">{unit}</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                statusColors[status] || statusColors.normal
              }`}
            >
              {status === 'normal' ? '✓ Normal' : status === 'warning' ? '⚠ Warning' : '⚠ Alert'}
            </span>
            
            {trend && (
              <div className="flex items-center text-gray-500 text-xs">
                {getTrendIcon()}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VitalCard;
