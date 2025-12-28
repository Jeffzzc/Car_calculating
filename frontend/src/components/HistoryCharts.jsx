import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const HistoryCharts = ({ history, isDarkMode }) => {
  if (!history || history.length === 0) return null;

  // Sort history by date/time for charts
  const sortedHistory = [...history].reverse(); 
  const labels = sortedHistory.map(item => item.date);

  const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: isDarkMode ? '#cbd5e1' : '#334155'
        }
      },
    },
    scales: {
      y: {
        grid: {
          color: isDarkMode ? '#334155' : '#e2e8f0'
        },
        ticks: {
          color: isDarkMode ? '#94a3b8' : '#64748b'
        }
      },
      x: {
        grid: {
          color: isDarkMode ? '#334155' : '#e2e8f0'
        },
        ticks: {
          color: isDarkMode ? '#94a3b8' : '#64748b'
        }
      }
    }
  };

  const batteryVsRangeData = {
    labels,
    datasets: [
      {
        label: '表显电量 (%)',
        data: sortedHistory.map(item => item.battery_percentage),
        borderColor: '#00d4ff',
        backgroundColor: 'rgba(0, 212, 255, 0.5)',
        yAxisID: 'y',
      },
      {
        label: '实际里程 (km)',
        data: sortedHistory.map(item => item.actual_mileage),
        borderColor: '#10b981',
        backgroundColor: 'rgba(16, 185, 129, 0.5)',
        yAxisID: 'y1',
      },
    ],
  };

  const batteryOptions = {
    ...commonOptions,
    scales: {
      ...commonOptions.scales,
      y: {
        ...commonOptions.scales.y,
        type: 'linear',
        display: true,
        position: 'left',
        title: { display: true, text: '电量 (%)' }
      },
      y1: {
        type: 'linear',
        display: true,
        position: 'right',
        grid: {
          drawOnChartArea: false,
        },
        title: { display: true, text: '里程 (km)' },
        ticks: {
            color: isDarkMode ? '#94a3b8' : '#64748b'
        }
      },
    },
  };

  const predictVsActualData = {
    labels,
    datasets: [
      {
        label: '预测里程',
        data: sortedHistory.map(item => item.predicted_mileage),
        borderColor: '#007acc',
        borderDash: [5, 5],
        tension: 0.4
      },
      {
        label: '实际里程',
        data: sortedHistory.map(item => item.actual_mileage),
        borderColor: '#10b981',
        tension: 0.4
      }
    ]
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
      <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 h-80">
        <h3 className="text-lg font-semibold mb-4 text-slate-800 dark:text-white">电量 vs 实际里程趋势</h3>
        <Line options={batteryOptions} data={batteryVsRangeData} />
      </div>
      <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 h-80">
        <h3 className="text-lg font-semibold mb-4 text-slate-800 dark:text-white">预测 vs 实际对比</h3>
        <Line options={commonOptions} data={predictVsActualData} />
      </div>
    </div>
  );
};

export default HistoryCharts;
