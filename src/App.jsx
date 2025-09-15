import React, { useState } from 'react';
import { motion } from 'framer-motion';
import VoiceOrderButton from './components/VoiceOrderButton';
import Menu from './components/Menu';
import Cart from './components/Cart';

const App = () => {
  const [cartItems, setCartItems] = useState([]);
  const [output, setOutput] = useState("");

  const handleVoiceResult = (transcript) => {
    setOutput(transcript);
    const menuItems = ["pizza", "burger", "pasta", "salad"];

    // Check for "clear cart" or "remove all" commands
    if (transcript.includes("clear") && transcript.includes("cart") ||
        transcript.includes("remove all") ||
        transcript.includes("delete all")) {
      setCartItems([]);
      return;
    }

    menuItems.forEach(item => {
      if (transcript.includes(item)) {
        // Extract quantity (default to 1)
        const quantityRegex = new RegExp(`(\\d+|one|two|three|four|five|six|seven|eight|nine|ten)\\s+${item}`, 'i');
        const quantityMatch = transcript.match(quantityRegex);
        let quantity = 1;

        if (quantityMatch) {
          const num = quantityMatch[1];
          quantity = isNaN(num) ? wordToNumber(num) : parseInt(num, 10);
        }

        // Add the item with the specified quantity
        for (let i = 0; i < quantity; i++) {
          setCartItems(prevItems => [
            ...prevItems,
            item.charAt(0).toUpperCase() + item.slice(1)
          ]);
        }
      }
    });
  };

  const handleVoiceDelete = (transcript) => {
    const menuItems = ["pizza", "burger", "pasta", "salad"];

    // Check for "clear cart" or "remove all" commands
    if (transcript.includes("clear") && transcript.includes("cart") ||
        transcript.includes("remove all") ||
        transcript.includes("delete all")) {
      setCartItems([]);
      return;
    }

    menuItems.forEach(item => {
      if (transcript.includes(item)) {
        // Extract quantity (default to 1)
        const quantityRegex = new RegExp(`(\\d+|one|two|three|four|five|six|seven|eight|nine|ten)\\s+${item}`, 'i');
        const quantityMatch = transcript.match(quantityRegex);
        let quantity = 1;

        if (quantityMatch) {
          const num = quantityMatch[1];
          quantity = isNaN(num) ? wordToNumber(num) : parseInt(num, 10);
        }

        // Remove the specified quantity of the item
        setCartItems(prevItems => {
          const newItems = [...prevItems];
          let removed = 0;
          for (let i = newItems.length - 1; i >= 0 && removed < quantity; i--) {
            if (newItems[i].toLowerCase() === item) {
              newItems.splice(i, 1);
              removed++;
            }
          }
          return newItems;
        });
      }
    });
  };

  // Helper function to convert words to numbers
  const wordToNumber = (word) => {
    const wordMap = {
      one: 1, two: 2, three: 3, four: 4, five: 5,
      six: 6, seven: 7, eight: 8, nine: 9, ten: 10
    };
    return wordMap[word.toLowerCase()] || 1;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-4 md:p-8">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-6 relative">
        {/* Main Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl shadow-xl p-6 md:p-8 flex-1"
        >
          <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
            Voice Ordering Demo 🍽️
          </h1>
          <p className="text-center text-gray-600 mb-6">
            Say something like: <span className="font-semibold text-indigo-600">"Add one pizza"</span>, <span className="font-semibold text-indigo-600">"Remove one pizza"</span>, or <span className="font-semibold text-red-600">"Clear my cart"</span>
          </p>
          <div className="flex justify-center mb-6">
            <VoiceOrderButton onVoiceResult={handleVoiceResult} onVoiceDelete={handleVoiceDelete} />
          </div>
          {output && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center text-lg font-medium text-gray-700 mb-6"
            >
              <span className="font-semibold">You said:</span> <span className="text-indigo-600">{output}</span>
            </motion.p>
          )}
          <Menu />
        </motion.div>

        {/* Cart Card (Separate) */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl shadow-xl p-4 border border-gray-200 w-full md:w-72 md:mt-24"
        >
          <Cart cartItems={cartItems} />
        </motion.div>
      </div>
    </div>
  );
};

export default App;
