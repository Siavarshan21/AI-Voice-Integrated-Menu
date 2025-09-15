import React from 'react';
import { motion } from 'framer-motion';

const Menu = () => {
  const menuItems = ["Pizza", "Burger", "Pasta", "Salad"];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.2 }}
      className="mb-6"
    >
      <h2 className="text-xl font-semibold text-gray-800 mb-3">Menu</h2>
      <ul className="grid grid-cols-2 gap-3">
        {menuItems.map((item, index) => (
          <motion.li
            key={index}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-gray-100 p-3 rounded-lg shadow-sm text-gray-700"
          >
            {item}
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
};

export default Menu;
