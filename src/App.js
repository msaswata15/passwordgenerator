import React, { useState, useCallback, useEffect } from 'react';
import './App.css';

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [characterAllowed, setCharacterAllowed] = useState(false);
  const [password, setPassword] = useState('');
  const [copySuccess, setCopySuccess] = useState(false);
  
  // Password strength calculation
  const getPasswordStrength = () => {
    let strength = 0;
    if (length >= 8) strength += 1;
    if (length >= 12) strength += 1;
    if (numberAllowed) strength += 1;
    if (characterAllowed) strength += 1;
    if (length >= 16) strength += 1;
    return strength;
  };

  const getStrengthText = () => {
    const strength = getPasswordStrength();
    if (strength <= 1) return { text: 'Weak', color: 'text-red-400' };
    if (strength <= 3) return { text: 'Medium', color: 'text-yellow-400' };
    return { text: 'Strong', color: 'text-green-400' };
  };
  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "qwertyuiopasdfghjklzxcvbnmQWERTYUIOPASDFGHJKLZXCVBNM"
    if (numberAllowed) {
      str += "0123456789"
    }
    if (characterAllowed) {
      str += "!@#$%^&*()_+[]{}|;:,.<>?`~"
    }
    for (let i = 1; i <= length; i++) {
      pass += str.charAt(Math.floor(Math.random() * str.length));
    }
    setPassword(pass);

  }, [length, numberAllowed, characterAllowed, setPassword])

  const handleLengthChange = (e) => {
    setLength(e.target.value);
  };
  const handleNumberToggle = () => {
    setNumberAllowed(!numberAllowed);
  };
  const handleCharacterToggle = () => {
    setCharacterAllowed(!characterAllowed);
  };
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(password);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  // Auto-generate password on component mount
  useEffect(() => {
    passwordGenerator();
  }, [passwordGenerator]);

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900 p-4">
        <div className="flex flex-col w-full max-w-md mx-auto shadow-2xl rounded-2xl px-6 py-8 text-white bg-gray-800/80 backdrop-blur-lg border border-gray-700/50 transform transition-all duration-300 hover:scale-105">
          <h1 className="text-3xl pt-2 font-bold text-center bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-6">Password Generator</h1>
          <div className="flex px-2 py-3 shadow-lg rounded-xl overflow-hidden mb-6 bg-gray-900/50 border border-gray-600/30">
            <input
              type="text"
              value={password}
              className="outline-none text-gray-100 bg-transparent rounded-l-xl w-full py-3 px-4 font-mono text-lg tracking-wider placeholder-gray-400 focus:bg-gray-800/30 transition-all duration-200"
              placeholder="Generated password will appear here..."
              readOnly
            />
            <button 
              className={`${copySuccess 
                ? 'bg-green-500 hover:bg-green-600' 
                : 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700'
              } text-white font-bold py-3 px-6 rounded-r-xl transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl`} 
              onClick={handleCopy}
            >
              {copySuccess ? '✓ Copied!' : 'Copy'}
            </button>
          </div>
          <div className='flex flex-col sm:flex-row text-sm gap-4 mb-6 bg-gray-900/30 p-4 rounded-xl border border-gray-600/20'>
            <div className='flex items-center space-x-2 group'>
              <input 
                type="checkbox" 
                className='w-4 h-4 text-blue-500 bg-gray-700 border-gray-600 rounded focus:ring-blue-500 focus:ring-2 transition-all duration-200' 
                checked={numberAllowed} 
                onChange={handleNumberToggle} 
              />
              <label className='text-gray-300 group-hover:text-blue-400 transition-colors duration-200 cursor-pointer'>Include Numbers</label>
            </div>
            <div className='flex items-center space-x-2 group'>
              <input 
                type="checkbox" 
                className='w-4 h-4 text-purple-500 bg-gray-700 border-gray-600 rounded focus:ring-purple-500 focus:ring-2 transition-all duration-200' 
                checked={characterAllowed} 
                onChange={handleCharacterToggle} 
              />
              <label className='text-gray-300 group-hover:text-purple-400 transition-colors duration-200 cursor-pointer'>Include Special Characters</label>
            </div>
          </div>
          <div className='flex items-center justify-between gap-4 mb-6 bg-gray-900/30 p-4 rounded-xl border border-gray-600/20'>
            <label className='text-sm font-medium text-gray-300'>Password Length:</label>
            <div className='flex items-center gap-3 flex-1'>
              <input
                type="range"
                min="6"
                max="100"
                value={length}
                onChange={handleLengthChange}
                className='flex-1 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider'
                style={{
                  background: `linear-gradient(to right, #3b82f6 0%, #8b5cf6 ${(length-6)/(100-6)*100}%, #374151 ${(length-6)/(100-6)*100}%, #374151 100%)`
                }}
              />
              <span className='text-lg font-bold text-blue-400 bg-gray-800 px-3 py-1 rounded-lg min-w-[3rem] text-center'>{length}</span>
            </div>
          </div>
          
          {/* Password Strength Indicator */}
          <div className="mb-6 bg-gray-900/30 p-4 rounded-xl border border-gray-600/20">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-300">Password Strength:</span>
              <span className={`text-sm font-bold ${getStrengthText().color}`}>
                {getStrengthText().text}
              </span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all duration-300 ${
                  getPasswordStrength() <= 1 ? 'bg-red-500' :
                  getPasswordStrength() <= 3 ? 'bg-yellow-500' :
                  'bg-green-500'
                }`}
                style={{ width: `${(getPasswordStrength() / 5) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="pb-2 w-full flex justify-center">
            <button
              className='bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600 text-white font-bold py-3 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl active:scale-95 shadow-lg'
              onClick={passwordGenerator}
            >
              <span className="flex items-center gap-2">
                🔐 Generate Password
              </span>
            </button>
          </div></div>
      </div>
    </>
  );
}

export default App;
