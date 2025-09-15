import React from 'react';
import { motion } from 'framer-motion';

const Cart = ({ cartItems }) => {
  // Count occurrences of each item
  const itemCounts = cartItems.reduce((acc, item) => {
    acc[item] = (acc[item] || 0) + 1;
    return acc;
  }, {});

  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-800 mb-3">Your Cart 🛒</h2>
      {Object.keys(itemCounts).length === 0 ? (
        <p className="text-gray-500 text-center">Your cart is empty.</p>
      ) : (
        <ul className="space-y-2">
          {Object.entries(itemCounts).map(([item, count], index) => (
            <motion.li
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-indigo-50 p-2 rounded-lg text-gray-700 flex justify-between items-center"
            >
              <span>{item}</span>
              <span className="bg-indigo-200 text-indigo-800 px-2 py-0.5 rounded text-sm">
                {count}
              </span>
            </motion.li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Cart;
