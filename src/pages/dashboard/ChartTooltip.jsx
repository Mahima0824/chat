import React from 'react';

export default function ChartTooltip({ active, payload, showIndicator = false, labelPrefix = '', unitMap = {} }) {
  if (!active || !payload || !payload.length) return null;
  // const label = payload[0].payload.d || payload[0].name;
  const label = payload[0].payload.day || payload[0].payload.d || payload[0].name || '';
  const value = payload[0].value;
  return (
    <div className="border border-gray-200 dark:border-gray-600 relative dark:bg-gray-700/50 bg-white/50 backdrop-blur-xl py-2 px-3 rounded-lg min-w-[100px]">
      {/* Name / Category */}
      <p className="text-sm text-gray-500 dark:text-gray-300">{labelPrefix ? `${labelPrefix} ${label}` : label}</p>

      {/* Value and Indicator */}
      {payload.map((item, index) => {
        // Handle different chart types with their specific color requirements
        let dotColor;
        
        if (payload[0].payload.strokeT && payload[0].payload.stroke) {
          // AreaChart with multiple series (v and t)
          dotColor = item.dataKey === 't' ? payload[0].payload.strokeT : payload[0].payload.stroke;
        } else if (payload[0].payload.colorInbound || payload[0].payload.colorOutbound) {
          // BarChart with inbound/outbound series
          dotColor = item.dataKey === 'inbound' ? payload[0].payload.colorInbound : 
                     item.dataKey === 'outbound' ? payload[0].payload.colorOutbound : 
                     payload[0].payload.stroke;
        } else if (payload[0].payload.colorTrips || payload[0].payload.colorDistance || payload[0].payload.colorFuel) {
          // Fleet BarChart with trips/distance/fuel series
          dotColor = item.dataKey === 'trips' ? payload[0].payload.colorTrips : 
                     item.dataKey === 'distance' ? payload[0].payload.colorDistance : 
                     item.dataKey === 'fuel' ? payload[0].payload.colorFuel : 
                     payload[0].payload.stroke;
        } else if (payload[0].payload.colorOrders || payload[0].payload.colorDeliveries || payload[0].payload.colorFulfillment) {
          // ComposedChart with multiple series
          dotColor = item.dataKey === 'orders' ? payload[0].payload.colorOrders : 
                     item.dataKey === 'deliveries' ? payload[0].payload.colorDeliveries : 
                     item.dataKey === 'fulfillment' ? payload[0].payload.colorFulfillment : 
                     payload[0].payload.stroke;
        } else {
          // Simple charts (Inventory, etc.)
          dotColor = payload[0].payload.stroke || 'var(--color-primary)';
        }
        
        return (
          <div key={index} className={`mt-1 ${showIndicator ? 'flex items-center gap-2' : ''}`}>
            {showIndicator && (
              <div className="w-2.5 h-2.5 rounded-full"
                style={{ 
                  backgroundColor: dotColor
                }}
              />
            )}
            <p className="text-md font-bold text-gray-900 dark:text-white">
              {/* {value}{unitMap[item.name] || ''} */}
              {item.value.toLocaleString()} {unitMap[item.name] || ''}
            </p>
          </div>
        );
      })}
    </div>
  );
}
