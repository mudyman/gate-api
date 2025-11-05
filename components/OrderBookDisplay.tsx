
import React from 'react';
import { type OrderBook } from '../types';

interface OrderBookDisplayProps {
  data: OrderBook;
  currencyPair: string;
}

const OrderBookDisplay: React.FC<OrderBookDisplayProps> = ({ data, currencyPair }) => {
  const [base, quote] = currencyPair.split('_');

  const renderRows = (orders: [string, string][], isBid: boolean) => {
    const sortedOrders = isBid 
      ? orders.sort((a, b) => parseFloat(b[0]) - parseFloat(a[0])) 
      : orders.sort((a, b) => parseFloat(a[0]) - parseFloat(b[0]));
      
    return sortedOrders.map(([price, amount], index) => (
      <tr key={index} className={`text-sm ${isBid ? 'bg-green-900/20' : 'bg-red-900/20'}`}>
        <td className={`px-4 py-1.5 ${isBid ? 'text-green-400' : 'text-red-400'}`}>{parseFloat(price).toFixed(4)}</td>
        <td className="px-4 py-1.5 text-right text-gray-300">{parseFloat(amount).toFixed(4)}</td>
        <td className="px-4 py-1.5 text-right text-gray-300">{(parseFloat(price) * parseFloat(amount)).toFixed(4)}</td>
      </tr>
    ));
  };

  return (
    <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-8 bg-gray-900/50 p-4 rounded-lg">
      <div>
        <h3 className="text-lg font-semibold text-red-400 mb-2">Asks (卖单)</h3>
        <table className="w-full text-right">
          <thead>
            <tr className="text-xs text-gray-400">
              <th className="text-left px-4 py-1.5 font-normal">Price ({quote})</th>
              <th className="px-4 py-1.5 font-normal">Amount ({base})</th>
              <th className="px-4 py-1.5 font-normal">Total ({quote})</th>
            </tr>
          </thead>
          <tbody>
            {renderRows(data.asks, false)}
          </tbody>
        </table>
      </div>
      <div>
        <h3 className="text-lg font-semibold text-green-400 mb-2">Bids (买单)</h3>
        <table className="w-full text-right">
          <thead>
            <tr className="text-xs text-gray-400">
              <th className="text-left px-4 py-1.5 font-normal">Price ({quote})</th>
              <th className="px-4 py-1.5 font-normal">Amount ({base})</th>
              <th className="px-4 py-1.5 font-normal">Total ({quote})</th>
            </tr>
          </thead>
          <tbody>
            {renderRows(data.bids, true)}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderBookDisplay;