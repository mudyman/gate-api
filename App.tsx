
import React, { useState } from 'react';
import { type OrderBook } from './types';
import OrderBookDisplay from './components/OrderBookDisplay';
import Spinner from './components/Spinner';
import ErrorDisplay from './components/ErrorDisplay';

// Use a CORS proxy to bypass browser restrictions.
const PROXY_URL = 'https://api.allorigins.win/raw?url=';
const GATEIO_API_URL = 'https://api.gateio.ws/api/v4/spot/order_book';

const App: React.FC = () => {
  const [currencyPair, setCurrencyPair] = useState<string>('BTC_USDT');
  const [limit, setLimit] = useState<string>('15');
  const [interval, setInterval] = useState<string>('');
  const [orderBook, setOrderBook] = useState<OrderBook | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchOrderBook = async () => {
    if (!currencyPair) {
      setError('Please enter a currency pair.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setOrderBook(null);

    try {
      const params = new URLSearchParams({
        currency_pair: currencyPair.toUpperCase(),
      });

      const limitNum = parseInt(limit, 10);
      if (!isNaN(limitNum) && limitNum > 0) {
        params.append('limit', String(limitNum));
      }

      if (interval && parseFloat(interval) >= 0) {
        params.append('interval', interval);
      }
      
      const targetUrl = `${GATEIO_API_URL}?${params.toString()}`;
      const proxiedUrl = `${PROXY_URL}${encodeURIComponent(targetUrl)}`;
      
      const response = await fetch(proxiedUrl);
      
      const responseText = await response.text();
      if (!response.ok) {
           throw new Error(`Proxy error! status: ${response.status}`);
      }

      const data = JSON.parse(responseText);
      
      if (data.label || data.message) {
        throw new Error(data.message || 'Invalid API parameters.');
      }
      
      const orderBookData: OrderBook = data;
      setOrderBook(orderBookData);

    } catch (err: any) {
      console.error("Fetch error:", err);
      if (err instanceof SyntaxError) {
        setError("Failed to parse the server response. The API or proxy may be down.");
      } else {
        setError(err.message || 'An unknown error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchOrderBook();
  };
  
  const inputStyles = "w-full px-4 py-3 bg-gray-900 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200";

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-6xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-white">
            Gate.io <span className="text-blue-400">Order Book Viewer</span>
          </h1>
          <p className="mt-2 text-gray-400">
            获取 Gate.io 现货交易对的实时挂单价格。
          </p>
        </header>

        <main>
          <div className="bg-gray-800/50 p-6 rounded-xl shadow-lg border border-gray-700">
            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
              <div className="sm:col-span-2 lg:col-span-2">
                <label htmlFor="currencyPair" className="block text-sm font-medium text-gray-300 mb-1">交易对</label>
                <input
                  id="currencyPair"
                  type="text"
                  value={currencyPair}
                  onChange={(e) => setCurrencyPair(e.target.value)}
                  placeholder="例如: BTC_USDT"
                  className={inputStyles}
                />
              </div>
              <div>
                <label htmlFor="limit" className="block text-sm font-medium text-gray-300 mb-1">显示数量</label>
                <input
                  id="limit"
                  type="number"
                  value={limit}
                  onChange={(e) => setLimit(e.target.value)}
                  placeholder="15"
                  className={inputStyles}
                />
              </div>
               <div>
                <label htmlFor="interval" className="block text-sm font-medium text-gray-300 mb-1">价格间隔</label>
                <input
                  id="interval"
                  type="text"
                  value={interval}
                  onChange={(e) => setInterval(e.target.value)}
                  placeholder="0.0001 (可不填)"
                  className={inputStyles}
                />
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full px-6 py-3 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 disabled:bg-gray-600 disabled:cursor-not-allowed transition duration-200"
              >
                {isLoading ? '正在获取...' : '获取挂单'}
              </button>
            </form>
          </div>

          <div className="mt-6">
            {isLoading && <Spinner />}
            {error && (
              <ErrorDisplay 
                title="API Request Failed" 
                message={error}
              />
            )}
            
            {orderBook && (
              <OrderBookDisplay data={orderBook} currencyPair={currencyPair} />
            )}
            
            {!isLoading && !error && !orderBook && (
              <div className="text-center mt-10 p-8 bg-gray-800/30 border border-dashed border-gray-700 rounded-xl">
                  <p className="text-gray-400">请输入交易对并点击 "获取挂单" 来查看数据。</p>
              </div>
            )}
          </div>
        </main>

        <footer className="text-center mt-12 text-gray-500 text-sm">
          <p>This is an unofficial tool. Data is fetched from the public Gate.io API via a CORS proxy.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;