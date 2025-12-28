import React, { useState, useEffect } from 'react';
import { Moon, Sun, Zap, Download } from 'lucide-react';
import PredictionForm from './components/PredictionForm';
import Dashboard from './components/Dashboard';
import HistoryCharts from './components/HistoryCharts';
import { predictRange, trainModel } from './lib/api';
import { saveHistory, getHistory, exportToCSV } from './lib/storage';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [currentPrediction, setCurrentPrediction] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  // Initialize theme and load history
  useEffect(() => {
    // Check system preference
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setDarkMode(true);
    }
    const savedHistory = getHistory();
    setHistory(savedHistory);
  }, []);

  // Toggle Dark Mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleFormSubmit = async (data) => {
    setLoading(true);
    try {
      // 1. Get Prediction
      const prediction = await predictRange({
        battery_percentage: parseFloat(data.battery_percentage),
        displayed_range: parseFloat(data.displayed_range),
        date_timestamp: new Date(data.date).getTime() / 1000
      });

      setCurrentPrediction(prediction);

      // 2. Save to History
      const record = {
        ...data,
        ...prediction,
        error_rate: Math.abs(prediction.predicted_mileage - data.actual_mileage) / data.actual_mileage,
        timestamp: new Date().toISOString()
      };
      
      const updatedHistory = saveHistory(record);
      setHistory(updatedHistory);

      // 3. Train/Update Model (Async, don't block UI)
      // Send accumulated history to retrain model periodically or every time
      // For this demo, we just send the new record to "train" endpoint as a list
      trainModel([{
        battery: parseFloat(data.battery_percentage),
        displayed: parseFloat(data.displayed_range),
        actual: parseFloat(data.actual_mileage)
      }]).catch(err => console.error("Background training failed", err));

    } catch (error) {
      alert("计算失败，请检查网络连接");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300 p-4 md:p-8">
      {/* Header */}
      <header className="max-w-7xl mx-auto mb-8 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-tr from-ev-secondary to-ev-primary p-2 rounded-lg shadow-lg">
            <Zap className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              EV Range<span className="text-ev-primary">Calc</span>
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">智能续航预测系统</p>
          </div>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => window.open('/calculator.html', '_blank')}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 shadow-sm border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all"
            title="简易计算器"
          >
            <Zap className="w-4 h-4" />
            <span className="hidden md:inline">简易计算器</span>
          </button>
          <button 
            onClick={exportToCSV}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 shadow-sm border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all"
            title="导出数据"
          >
            <Download className="w-4 h-4" />
            <span className="hidden md:inline">导出 CSV</span>
          </button>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-lg bg-white dark:bg-slate-800 text-slate-700 dark:text-yellow-400 shadow-sm border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all"
          >
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Form */}
          <div className="lg:col-span-1">
            <PredictionForm onSubmit={handleFormSubmit} isLoading={loading} />
          </div>

          {/* Right Column: Dashboard */}
          <div className="lg:col-span-2">
            <Dashboard prediction={currentPrediction} />
          </div>
        </div>

        {/* Charts Section */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-slate-800 dark:text-white">历史数据分析</h2>
            <span className="text-sm text-slate-500">共 {history.length} 条记录</span>
          </div>
          <HistoryCharts history={history} isDarkMode={darkMode} />
        </section>
      </main>
    </div>
  );
}

export default App;
