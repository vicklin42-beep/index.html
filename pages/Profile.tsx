import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Package, Clock, MapPin, QrCode, X } from 'lucide-react';
import { OrderStatus } from '../types';

const Profile = () => {
  const { user, orders } = useStore();
  const [selectedOrderQr, setSelectedOrderQr] = useState<string | null>(null);

  const myOrders = orders.filter(o => o.buyerId === user?.id).sort((a,b) => b.date.localeCompare(a.date));

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <div className="w-full md:w-1/4">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center sticky top-24">
            <div className="w-24 h-24 bg-primary-100 rounded-full mx-auto mb-4 flex items-center justify-center text-primary-600 text-3xl font-bold">
              {user?.name.charAt(0)}
            </div>
            <h2 className="text-xl font-bold text-gray-900">{user?.name}</h2>
            <p className="text-gray-500 text-sm mb-6">{user?.email}</p>
            
            <div className="space-y-2">
              <button className="w-full text-left px-4 py-2 bg-primary-50 text-primary-700 rounded-lg font-medium">我的訂單</button>
              <button className="w-full text-left px-4 py-2 hover:bg-gray-50 text-gray-600 rounded-lg font-medium">我的收藏</button>
              <button className="w-full text-left px-4 py-2 hover:bg-gray-50 text-gray-600 rounded-lg font-medium">帳號設定</button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Package className="mr-2" /> 我的購買紀錄
          </h2>

          <div className="space-y-4">
            {myOrders.length === 0 ? (
               <div className="text-center py-10 bg-white rounded-xl border border-gray-100 text-gray-400">尚無訂單資料</div>
            ) : (
              myOrders.map(order => (
                <div key={order.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:border-primary-200 transition-colors">
                  <div className="flex flex-col md:flex-row justify-between md:items-center mb-4 border-b border-gray-50 pb-4">
                    <div>
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">訂單編號 #{order.id.slice(-6)}</span>
                      <h3 className="text-lg font-bold text-gray-900 mt-1">{order.bookTitle}</h3>
                    </div>
                    <div className="mt-2 md:mt-0 flex items-center gap-3">
                      <span className={`px-3 py-1 rounded-full text-sm font-bold 
                        ${order.status === OrderStatus.COMPLETED ? 'bg-green-100 text-green-700' 
                        : order.status === OrderStatus.RESERVED ? 'bg-blue-100 text-blue-700' 
                        : 'bg-gray-100 text-gray-700'}`}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600 mb-4">
                    <div className="flex items-center">
                       <Clock className="h-4 w-4 mr-2 text-gray-400" />
                       <span className="font-medium mr-2">取書時間:</span> {order.pickupTime}
                    </div>
                    <div className="flex items-center">
                       <MapPin className="h-4 w-4 mr-2 text-gray-400" />
                       <span className="font-medium mr-2">地點:</span> {order.pickupLocation}
                    </div>
                    <div>
                       <span className="font-medium mr-2">金額:</span> NT$ {order.price}
                    </div>
                    <div>
                       <span className="font-medium mr-2">付款:</span> {order.paymentMethod}
                    </div>
                  </div>

                  {order.status === OrderStatus.RESERVED && (
                    <button 
                      onClick={() => setSelectedOrderQr(order.id)}
                      className="w-full md:w-auto flex items-center justify-center px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors text-sm font-medium"
                    >
                      <QrCode className="h-4 w-4 mr-2" />
                      顯示取貨 QR Code
                    </button>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* QR Code Modal */}
      {selectedOrderQr && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedOrderQr(null)}>
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full text-center relative" onClick={e => e.stopPropagation()}>
            <button 
              onClick={() => setSelectedOrderQr(null)}
              className="absolute right-4 top-4 text-gray-400 hover:text-gray-600"
            >
              <X className="h-6 w-6" />
            </button>
            
            <h3 className="text-xl font-bold text-gray-900 mb-1">取貨憑證</h3>
            <p className="text-sm text-gray-500 mb-6">請向現場工作人員出示此畫面</p>
            
            <div className="bg-gray-100 p-4 rounded-xl inline-block mb-4">
              <img 
                src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${selectedOrderQr}`} 
                alt="QR Code" 
                className="w-48 h-48 mix-blend-multiply"
              />
            </div>
            
            <p className="font-mono text-lg font-bold text-gray-700">#{selectedOrderQr.slice(-6)}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;