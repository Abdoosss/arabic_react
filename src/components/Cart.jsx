import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Modal from './Modal';

const Cart = () => {
  const { 
    cartItems, 
    isCartOpen, 
    setIsCartOpen, 
    removeFromCart, 
    updateQuantity, 
    clearCart,
    getTotalItems,
    getTotalPrice 
  } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    message: '',
    address: ''
  });

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    
    if (!user) {
      toast.error('يجب تسجيل الدخول أولاً للحجز');
      navigate('/login');
      return;
    }

    if (!bookingForm.name.trim() || !bookingForm.phone.trim() || !bookingForm.address.trim()) {
      toast.error('يرجى ملء جميع الحقول المطلوبة');
      return;
    }

    // Validate Egyptian phone number
    const phoneRegex = /^(01)[0-9]{9}$/;
    if (!phoneRegex.test(bookingForm.phone.replace(/\s+/g, ''))) {
      toast.error('يرجى إدخال رقم هاتف مصري صحيح (مثال: 01234567890)');
      return;
    }

    // Save booking to localStorage
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    const newBooking = {
      id: Date.now(),
      items: cartItems.map(item => ({
        productId: item.id,
        productName: item.name,
        quantity: item.quantity,
        price: item.price
      })),
      customerName: bookingForm.name,
      customerEmail: user.email,
      phone: bookingForm.phone,
      address: bookingForm.address,
      message: bookingForm.message,
      totalItems: getTotalItems(),
      totalPrice: getTotalPrice(),
      status: 'pending',
      createdAt: new Date().toISOString(),
      userId: user.id
    };
    
    bookings.push(newBooking);
    localStorage.setItem('bookings', JSON.stringify(bookings));

    toast.success('تم إرسال طلب الحجز بنجاح! سنتواصل معك قريباً');
    setShowBookingModal(false);
    clearCart();
    setIsCartOpen(false);
    setBookingForm({ 
      name: user.name || '', 
      phone: user.phone || '', 
      message: '',
      address: ''
    });
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('ar-EG').format(price);
  };

  return (
    <>
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            {/* Background overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50"
              onClick={() => setIsCartOpen(false)}
            />

            {/* Cart panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-xl flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b">
                <h2 className="text-lg font-semibold text-gray-900">
                  عربة التسوق ({getTotalItems()})
                </h2>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Cart items */}
              <div className="flex-1 overflow-y-auto p-4">
                {cartItems.length === 0 ? (
                  <div className="text-center py-8">
                    <div className="text-4xl text-gray-300 mb-4">🛒</div>
                    <p className="text-gray-500">عربة التسوق فارغة</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cartItems.map((item) => (
                      <div key={item.id} className="flex items-center space-x-4 space-x-reverse bg-gray-50 rounded-lg p-3">
                        <img
                          src={item.images[0]}
                          alt={item.name}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h3 className="font-medium text-gray-900 text-sm">{item.name}</h3>
                          <p className="text-primary font-semibold">{item.price} جنيه</p>
                          <div className="flex items-center mt-2">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-300"
                            >
                              -
                            </button>
                            <span className="mx-3 font-medium">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-300"
                            >
                              +
                            </button>
                          </div>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-red-500 hover:text-red-700 transition-colors"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer */}
              {cartItems.length > 0 && (
                <div className="border-t p-4 space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold text-gray-900">المجموع:</span>
                    <span className="text-lg font-bold text-primary">
                      {formatPrice(getTotalPrice())} جنيه
                    </span>
                  </div>
                  
                  <div className="space-y-2">
                    <button
                      onClick={() => {
                        if (!user) {
                          toast.error('يجب تسجيل الدخول أولاً للحجز');
                          navigate('/login');
                          return;
                        }
                        setShowBookingModal(true);
                      }}
                      className="w-full btn-primary"
                    >
                      {user ? 'إتمام الحجز' : 'سجل دخول للحجز'}
                    </button>
                    
                    <button
                      onClick={clearCart}
                      className="w-full btn-secondary"
                    >
                      إفراغ العربة
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Booking Modal */}
      <Modal
        isOpen={showBookingModal}
        onClose={() => setShowBookingModal(false)}
        title="إتمام الحجز"
      >
        <form onSubmit={handleBookingSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              الاسم *
            </label>
            <input
              type="text"
              value={bookingForm.name}
              onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })}
              className="input-field"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              رقم الهاتف *
            </label>
            <input
              type="tel"
              value={bookingForm.phone}
              onChange={(e) => setBookingForm({ ...bookingForm, phone: e.target.value })}
              className="input-field"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              العنوان *
            </label>
            <textarea
              value={bookingForm.address}
              onChange={(e) => setBookingForm({ ...bookingForm, address: e.target.value })}
              className="input-field h-20 resize-none"
              placeholder="العنوان الكامل للتوصيل..."
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              ملاحظات إضافية
            </label>
            <textarea
              value={bookingForm.message}
              onChange={(e) => setBookingForm({ ...bookingForm, message: e.target.value })}
              className="input-field h-20 resize-none"
              placeholder="أي تفاصيل إضافية أو استفسارات..."
            />
          </div>

          {/* Order Summary */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-medium text-gray-900 mb-3">ملخص الطلب:</h3>
            <div className="space-y-2 text-sm">
              {cartItems.map((item) => (
                <div key={item.id} className="flex justify-between">
                  <span>{item.name} × {item.quantity}</span>
                  <span>{formatPrice(parseFloat(item.price.replace(/,/g, '')) * item.quantity)} جنيه</span>
                </div>
              ))}
              <div className="border-t pt-2 font-semibold flex justify-between">
                <span>المجموع الكلي:</span>
                <span className="text-primary">{formatPrice(getTotalPrice())} جنيه</span>
              </div>
            </div>
          </div>
          
          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              className="btn-primary flex-1"
            >
              تأكيد الحجز
            </button>
            <button
              type="button"
              onClick={() => setShowBookingModal(false)}
              className="btn-secondary flex-1"
            >
              إلغاء
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
};

export default Cart;