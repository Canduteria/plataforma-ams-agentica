import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';

// Register ChartJS modules
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

// Global Chart configurations for premium look
const globalOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'bottom',
      labels: {
        color: 'gray', // Will be dynamic via JS or CSS vars if supported by chartjs-plugin-custom-canvas-background
        font: {
          family: 'Inter',
          size: 11,
          weight: '600',
        },
        padding: 20,
        usePointStyle: true,
        pointStyle: 'circle',
      },
    },
    tooltip: {
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      titleColor: '#fff',
      bodyColor: '#cbd5e1',
      borderColor: 'rgba(255, 255, 255, 0.1)',
      borderWidth: 1,
      padding: 12,
      cornerRadius: 12,
      displayColors: true,
      boxPadding: 6,
      bodyFont: { family: 'Inter' },
      titleFont: { family: 'Inter', weight: 'bold' }
    }
  },
  scales: {
    x: {
      grid: {
        display: false,
        drawBorder: false,
      },
      ticks: {
        color: 'gray',
        font: { size: 10, family: 'Inter', weight: '600' }
      }
    },
    y: {
      grid: {
        color: 'rgba(128, 128, 128, 0.1)',
        drawBorder: false,
      },
      ticks: {
        color: 'gray',
        font: { size: 10, family: 'Inter' },
        padding: 10
      }
    }
  },
  interaction: {
    mode: 'index',
    intersect: false,
  },
  animation: {
    duration: 2000,
    easing: 'easeOutQuart'
  }
};

export const LineChart = ({ data, options = {} }) => {
  const mergedOptions = {
    ...globalOptions,
    ...options,
    plugins: {
      ...globalOptions.plugins,
      ...options.plugins
    }
  };
  return <Line data={data} options={mergedOptions} />;
};

export const BarChart = ({ data, options = {} }) => {
  const mergedOptions = {
    ...globalOptions,
    ...options,
    plugins: {
      ...globalOptions.plugins,
      ...options.plugins
    }
  };
  return <Bar data={data} options={mergedOptions} />;
};

export const DoughnutChart = ({ data, options = {} }) => {
  const doughnutOptions = {
    ...globalOptions,
    cutout: '75%',
    plugins: {
      ...globalOptions.plugins,
      legend: {
        ...globalOptions.plugins.legend,
        position: 'right'
      }
    },
    scales: {
      x: { display: false },
      y: { display: false }
    }
  };
  
  return <Doughnut data={data} options={doughnutOptions} />;
};
