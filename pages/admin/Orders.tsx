import React from 'react';
import { useStore } from '../../context/StoreContext';
import { OrderStatus } from '../../types';

const Orders = () => {
  const { orders } = useStore();

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.COMPLETED: return 'bg-green-100 text-green-700';
      case OrderStatus.RESERVED: return 'bg-blue-100 text-blue-700';
      case OrderStatus.CANCELLED: return 'bg-gray-100 text-gray-500';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">訂單管理</h1>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-500 font-medium">
              <tr>
                <th className="px-6 py-4">訂單編號</th>
                <th className="px-6 py-4">買家</th>
                <th className="px-6 py-4">書籍</th>
                <th className="px-6 py-4">金額</th>
                <th className="px-6 py-4">面交時間</th>
                <th className="px-6 py-4">狀態</th>
                <th className="px-6 py-4">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.map(order => (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-mono text-xs text-gray-500">#{order.id.slice(-6)}</td>
                  <td className="px-6 py-4 font-medium text-gray-900">{order.buyerName}</td>
                  <td className="px-6 py-4 text-gray-600 truncate max-w-xs">{order.bookTitle}</td>
                  <td className="px-6 py-4 font-bold text-gray-700">NT$ {order.price}</td>
                  <td className="px-6 py-4 text-gray-500">
                    <div className="text-xs">{order.date}</div>
                    <div className="text-xs font-medium text-primary-600">{order.pickupTime}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                     {order.status === OrderStatus.RESERVED && (
                        <button className="text-xs bg-primary-600 text-white px-3 py-1 rounded hover:bg-primary-700">
                           完成訂單
                        </button>
                     )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Orders;