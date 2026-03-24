import { useState, useMemo } from 'react';
import * as Icons from 'lucide-react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
import } from 'recharts';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

function ProgressChart({ progressData = {} }) {
  const [activeChart, setActiveChart] = useState('line');
  const [activeMetric, setActiveMetric] = useState('reps');

  const {
    title = 'Progress Overview',
    subtitle = 'Track your calisthenics journey',
    data = [],
    metrics = ['reps', 'sets', 'duration'],
    showLegend = true,
    height = 320
  } = progressData;

  const chartTypes = [
    { id: 'line', icon: 'TrendingUp', label: 'Line' },
    { id: 'area', icon: 'Layers', label: 'Area' },
    { id: 'bar', icon: 'BarChart3', label: 'Bar' }
  ];

  const metricConfig = {
    reps: { color: '#5E6AD2', label: 'Total Reps', icon: 'Repeat' },
    sets: { color: '#FF3621', label: 'Sets Completed', icon: 'ListChecks' },
    duration: { color: '#10B981', label: 'Duration (min)', icon: 'Clock' },
    weight: { color: '#F59E0B', label: 'Body Weight (kg)', icon: 'Scale' },
    streak: { color: '#8B5CF6', label: 'Streak Days', icon: 'Flame' }
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#1a1a1f] border border-white/10 rounded-lg p-3 shadow-[0_4px_24px_rgba(0,0,0,0.6)]">
          <p className="text-white/60 text-xs font-medium mb-2">{label}</p>
          {payload.map((entry, index) => (
            <div key={index} className="flex items-center gap-2 text-sm">
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-white/80">{entry.name}:</span>
              <span className="text-white font-semibold">{entry.value}</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  const renderChart = useMemo(() => {
    const commonProps = {
      data,
      margin: { top: 8, right: 8, left: -16, bottom: 0 }
    };

    const axisProps = {
      axisLine: false,
      tickLine: false,
      tick: { fill: 'rgba(255,255,255,0.4)', fontSize: 11 }
    };

    const gridProps = {
      strokeDasharray: '3 3',
      stroke: 'rgba(255,255,255,0.06)',
      vertical: false
    };

    const currentMetric = metricConfig[activeMetric] || metricConfig.reps;

    switch (activeChart) {
      case 'area':
        return (
          <AreaChart {...commonProps}>
            <defs>
              <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={currentMetric.color} stopOpacity={0.3} />
                <stop offset="95%" stopColor={currentMetric.color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid {...gridProps} />
            <XAxis dataKey="date" {...axisProps} />
            <YAxis {...axisProps} />
            <Tooltip content={<CustomTooltip />} />
            {showLegend && (
              <Legend
                wrapperStyle={{ paddingTop: 16 }}
                formatter={(value) => <span className="text-white/60 text-xs">{value}</span>}
              />
            )}
            <Area
              type="monotone"
              dataKey={activeMetric}
              name={currentMetric.label}
              stroke={currentMetric.color}
              strokeWidth={2}
              fill="url(#colorGradient)"
              dot={false}
              activeDot={{ r: 4, fill: currentMetric.color, strokeWidth: 0 }}
            />
          </AreaChart>
        );

      case 'bar':
        return (
          <BarChart {...commonProps}>
            <CartesianGrid {...gridProps} />
            <XAxis dataKey="date" {...axisProps} />
            <YAxis {...axisProps} />
            <Tooltip content={<CustomTooltip />} />
            {showLegend && (
              <Legend
                wrapperStyle={{ paddingTop: 16 }}
                formatter={(value) => <span className="text-white/60 text-xs">{value}</span>}
              />
            )}
            <Bar
              dataKey={activeMetric}
              name={currentMetric.label}
              fill={currentMetric.color}
              radius={[4, 4, 0, 0]}
              maxBarSize={32}
            />
          </BarChart>
        );

      default:
        return (
          <LineChart {...commonProps}>
            <CartesianGrid {...gridProps} />
            <XAxis dataKey="date" {...axisProps} />
            <YAxis {...axisProps} />
            <Tooltip content={<CustomTooltip />} />
            {showLegend && (
              <Legend
                wrapperStyle={{ paddingTop: 16 }}
                formatter={(value) => <span className="text-white/60 text-xs">{value}</span>}
              />
            )}
            <Line
              type="monotone"
              dataKey={activeMetric}
              name={currentMetric.label}
              stroke={currentMetric.color}
              strokeWidth={2}
              dot={false}
              activeDot={{
                r: 4,
                fill: currentMetric.color,
                strokeWidth: 0,
                style: { filter: `drop-shadow(0 0 6px ${currentMetric.color})` }
              }}
            />
          </LineChart>
        );
    }
  }, [activeChart, activeMetric, data, showLegend]);

  const hasData = data && data.length > 0;

  return (
    <div className="bg-[#141418] border border-white/[0.06] rounded-xl p-6 shadow-[0_1px_0_rgba(255,255,255,0.05),0_4px_24px_rgba(0,0,0,0.6)] transition-all duration-[250ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:translate-y-[-2px] hover:shadow-[0_0_20px_rgba(94,106,210,0.4),0_4px_12px_rgba(0,0,0,0.4)]">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h3 className="text-white text-lg font-semibold tracking-tight">{title}</h3>
          <p className="text-white/50 text-sm mt-0.5">{subtitle}</p>
        </div>

        <div className="flex items-center gap-2">
          {chartTypes.map((chart) => (
            <button
              key={chart.id}
              onClick={() => setActiveChart(chart.id)}
              className={`flex items-center justify-center w-9 h-9 rounded-lg transition-all duration-[250ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                activeChart === chart.id
                  ? 'bg-[#5E6AD2] text-white shadow-[0_0_20px_rgba(94,106,210,0.4)]'
                  : 'bg-white/[0.04] text-white/50 hover:bg-white/[0.08] hover:text-white/80'
              }`}
              aria-label={chart.label}
            >
              <Icon name={chart.icon} size={16} />
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {metrics.map((metric) => {
          const config = metricConfig[metric];
          if (!config) return null;
          return (
            <button
              key={metric}
              onClick={() => setActiveMetric(metric)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-[250ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                activeMetric === metric
                  ? 'bg-white/10 text-white'
                  : 'bg-transparent text-white/40 hover:text-white/70'
              }`}
            >
              <Icon name={config.icon} size={14} />
              <span>{config.label}</span>
            </button>
          );
        })}
      </div>

      {hasData ? (
        <div style={{ height }}>
          <ResponsiveContainer width="100%" height="100%">
            {renderChart}
          </ResponsiveContainer>
        </div>
      ) : (
        <div
          className="flex flex-col items-center justify-center text-center"
          style={{ height }}
        >
          <div className="w-12 h-12 rounded-full bg-white/[0.04] flex items-center justify-center mb-4">
            <Icon name="BarChart3" size={24} className="text-white/30" />
          </div>
          <p className="text-white/50 text-sm">No progress data available</p>
          <p className="text-white/30 text-xs mt-1">Complete workouts to see your progress</p>
        </div>
      )}

      {hasData && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-white/[0.06]">
          {[
            { label: 'Total Sessions', value: data.length, icon: 'Calendar' },
            {
              label: 'Best ' + (metricConfig[activeMetric]?.label || 'Value'),
              value: Math.max(...data.map((d) => d[activeMetric] || 0)),
              icon: 'Trophy'
            },
            {
              label: 'Average',
              value: Math.round(
                data.reduce((sum, d) => sum + (d[activeMetric] || 0), 0) / data.length
              ),
              icon: 'TrendingUp'
            },
            {
              label: 'Latest',
              value: data[data.length - 1]?.[activeMetric] || 0,
              icon: 'Activity'
            }
          ].map((stat, idx) => (
            <div
              key={idx}
              className="bg-white/[0.02] rounded-lg p-3 border border-white/[0.04]"
            >
              <div className="flex items-center gap-1.5 mb-1">
                <Icon name={stat.icon} size={12} className="text-white/40" />
                <span className="text-white/40 text-xs">{stat.label}</span>
              </div>
              <p className="text-white text-lg font-semibold">{stat.value}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProgressChart;