'use client';

import { useState } from 'react';

export default function Home() {
  const [inputText, setInputText] = useState('');
  const [epicText, setEpicText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    setIsLoading(true);
    setError('');
    setEpicText('');

    try {
      const response = await fetch('/api/epic', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: inputText }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to transform text');
      }

      setEpicText(data.epic);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Parchment Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50"></div>
      <div className="absolute inset-0 opacity-30 bg-gradient-to-br from-amber-100/20 to-orange-100/20"></div>
      
      {/* Corinthian Columns */}
      <div className="fixed left-0 top-0 h-full w-16 bg-gradient-to-b from-gray-300 via-gray-200 to-gray-300 shadow-xl border-r-4 border-blue-800/60 animate-column-rise">
        {/* Column details */}
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full border-2 border-blue-700 animate-pulse-gentle">
          <div className="absolute inset-2 bg-gradient-to-br from-red-500 to-red-700 rounded-full animate-spin-slow"></div>
        </div>
        <div className="absolute top-20 left-0 right-0 h-2 bg-gradient-to-r from-blue-700 via-purple-700 to-blue-700"></div>
        <div className="absolute top-24 left-2 right-2 h-px bg-yellow-500 animate-shimmer"></div>
        
        {/* Repeating column pattern */}
        {Array.from({length: 8}).map((_, i) => (
          <div key={i} className="absolute left-1 right-1 bg-gradient-to-r from-gray-400 via-gray-300 to-gray-400 h-1 animate-shimmer-delayed" 
               style={{top: `${120 + i * 80}px`}}></div>
        ))}
        
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full border-2 border-blue-700 animate-pulse-gentle-delayed">
          <div className="absolute inset-2 bg-gradient-to-br from-green-500 to-green-700 rounded-full animate-spin-very-slow-reverse"></div>
        </div>
      </div>
      
      <div className="fixed right-0 top-0 h-full w-16 bg-gradient-to-b from-gray-300 via-gray-200 to-gray-300 shadow-xl border-l-4 border-blue-800/60 animate-column-rise-delayed">
        {/* Column details */}
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full border-2 border-blue-700 animate-pulse-gentle-delayed">
          <div className="absolute inset-2 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full animate-spin-very-slow"></div>
        </div>
        <div className="absolute top-20 left-0 right-0 h-2 bg-gradient-to-r from-blue-700 via-red-700 to-blue-700"></div>
        <div className="absolute top-24 left-2 right-2 h-px bg-yellow-500 animate-shimmer-delayed"></div>
        
        {/* Repeating column pattern */}
        {Array.from({length: 8}).map((_, i) => (
          <div key={i} className="absolute left-1 right-1 bg-gradient-to-r from-gray-400 via-gray-300 to-gray-400 h-1 animate-shimmer" 
               style={{top: `${120 + i * 80}px`}}></div>
        ))}
        
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full border-2 border-blue-700 animate-pulse-gentle">
          <div className="absolute inset-2 bg-gradient-to-br from-purple-500 to-purple-700 rounded-full animate-spin-slow"></div>
        </div>
      </div>
      
      {/* Illuminated Border */}
      <div className="absolute inset-3 pointer-events-none">
        <div className="absolute inset-0 border-4 border-blue-800/80 rounded-lg shadow-inner"></div>
        
        {/* Corner Medallions with Scrollwork */}
        <div className="absolute -top-2 -left-2 w-16 h-16 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 rounded-full shadow-lg flex items-center justify-center">
          <div className="text-yellow-300 text-2xl font-bold">🌀</div>
        </div>
        <div className="absolute -top-2 -right-2 w-16 h-16 bg-gradient-to-br from-red-600 via-red-700 to-red-800 rounded-full shadow-lg flex items-center justify-center">
          <div className="text-yellow-300 text-2xl font-bold">🌀</div>
        </div>
        <div className="absolute -bottom-2 -left-2 w-16 h-16 bg-gradient-to-br from-green-600 via-green-700 to-green-800 rounded-full shadow-lg flex items-center justify-center">
          <div className="text-yellow-300 text-2xl font-bold">🌀</div>
        </div>
        <div className="absolute -bottom-2 -right-2 w-16 h-16 bg-gradient-to-br from-purple-600 via-purple-700 to-purple-800 rounded-full shadow-lg flex items-center justify-center">
          <div className="text-yellow-300 text-2xl font-bold">🌀</div>
        </div>
      </div>
      
      <div className="relative max-w-6xl mx-auto px-20 py-8 animate-fade-in">
        {/* Floating Decorative Elements */}
        <div className="absolute -top-4 left-1/4 text-3xl text-green-700/40 animate-float-slow">🌿</div>
        <div className="absolute -top-4 right-1/4 text-3xl text-green-700/40 animate-float-delayed">🌿</div>
        <div className="absolute top-1/3 -left-8 text-2xl text-red-600/30 animate-spin-very-slow">🌀</div>
        <div className="absolute top-1/3 -right-8 text-2xl text-blue-600/30 animate-spin-very-slow-reverse">🌀</div>
        <div className="absolute bottom-1/4 left-1/6 text-amber-700/40 text-2xl animate-sway">🏺</div>
        <div className="absolute bottom-1/4 right-1/6 text-blue-700/40 text-2xl animate-sway-delayed">📜</div>
        
        {/* Elaborate Header */}
        <div className="text-center mb-12 pt-8 animate-slide-down">
          <div className="relative inline-block mb-8">
            {/* Illuminated E */}
            <div className="inline-block relative mr-6">
              <div className="w-32 h-40 bg-gradient-to-br from-blue-600 via-purple-700 to-blue-800 rounded-2xl shadow-2xl relative border-4 border-yellow-400 animate-glow">
                <div className="absolute inset-2 border-3 border-yellow-300 rounded-xl animate-pulse-gentle"></div>
                <div className="absolute inset-4 border-2 border-red-500/50 rounded-lg animate-pulse-slow"></div>
                <div className="absolute inset-6 border border-green-500/30 rounded-md"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-6xl font-black text-yellow-200 drop-shadow-2xl animate-title-glow relative z-10">E</span>
                  <span className="absolute inset-0 text-6xl font-black text-red-400/30 blur-sm animate-pulse-slow">E</span>
                </div>
                
                {/* Corner decorations */}
                <div className="absolute -top-3 -left-3 w-10 h-10 bg-gradient-to-br from-red-600 to-red-800 rounded-full flex items-center justify-center border-2 border-yellow-400 shadow-lg animate-pulse-gentle">
                  <span className="text-yellow-200 text-lg animate-spin-slow">🌀</span>
                </div>
                <div className="absolute -top-3 -right-3 w-10 h-10 bg-gradient-to-br from-green-600 to-green-800 rounded-full flex items-center justify-center border-2 border-yellow-400 shadow-lg animate-pulse-gentle-delayed">
                  <span className="text-yellow-200 text-lg animate-spin-very-slow-reverse">🌀</span>
                </div>
                <div className="absolute -bottom-3 -left-3 w-10 h-10 bg-gradient-to-br from-purple-600 to-purple-800 rounded-full flex items-center justify-center border-2 border-yellow-400 shadow-lg animate-pulse-gentle">
                  <span className="text-yellow-200 text-lg animate-bounce-gentle">🌀</span>
                </div>
                <div className="absolute -bottom-3 -right-3 w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center border-2 border-yellow-400 shadow-lg animate-pulse-gentle-delayed">
                  <span className="text-yellow-200 text-lg animate-float">🌀</span>
                </div>
                
                {/* Vine extensions */}
                <div className="absolute -right-4 top-1/4 text-green-600 text-2xl animate-sway">🌿</div>
                <div className="absolute -left-4 bottom-1/4 text-green-600 text-2xl animate-sway-delayed">🌿</div>
                <div className="absolute -top-2 left-1/3 text-red-600 text-lg animate-float">🌀</div>
                <div className="absolute -bottom-2 right-1/3 text-blue-600 text-lg animate-float-delayed">🌀</div>
              </div>
            </div>
            
            <div className="inline-block align-bottom">
              <h1 className="text-6xl font-serif font-bold text-blue-900 tracking-wider drop-shadow-lg animate-title-reveal">
                pic Diction-ator
              </h1>
              {/* Floating ornaments around title */}
              <div className="absolute -top-4 -left-8 text-2xl text-red-600/50 animate-float-slow">🌀</div>
              <div className="absolute -top-4 -right-8 text-2xl text-blue-600/50 animate-float-delayed">🌀</div>
              <div className="absolute -bottom-4 -left-8 text-2xl text-green-600/50 animate-bounce-gentle">🌀</div>
              <div className="absolute -bottom-4 -right-8 text-2xl text-purple-600/50 animate-bounce-gentle-delayed">🌀</div>
            </div>
          </div>
          
          <div className="relative max-w-4xl mx-auto mb-8">
            <div className="absolute -left-4 -top-2 w-8 h-8 bg-gradient-to-br from-red-600 to-red-800 rounded-full border border-yellow-400 flex items-center justify-center animate-pulse-gentle">
              <span className="text-yellow-200 text-sm animate-spin-slow">🌀</span>
            </div>
            <div className="absolute -right-4 -top-2 w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full border border-yellow-400 flex items-center justify-center animate-pulse-gentle-delayed">
              <span className="text-yellow-200 text-sm animate-spin-very-slow-reverse">🌀</span>
            </div>
            
            <p className="text-2xl text-blue-900 font-serif italic leading-relaxed drop-shadow-sm relative bg-gradient-to-r from-amber-50/80 via-yellow-50/60 to-amber-50/80 p-6 rounded-lg border-2 border-blue-700/30 shadow-lg">
              <span className="text-4xl text-red-700 animate-glow">&ldquo;</span>
              Sing, O Muse, of words transformed by digital artifice
              <span className="text-4xl text-red-700 animate-glow">&rdquo;</span>
              
              {/* Decorative vine border */}
              <div className="absolute -bottom-1 left-8 right-8 h-1 bg-gradient-to-r from-transparent via-green-600/40 to-transparent animate-shimmer"></div>
            </p>
          </div>
        </div>

        {/* Input Section */}
        <div className="flex justify-center mb-16 animate-slide-right">
          <div className="relative">
            {/* Decorative corners for input box */}
            <div className="absolute -top-2 -left-2 w-8 h-8 bg-gradient-to-br from-red-600 to-red-800 rounded-full border border-yellow-400 flex items-center justify-center animate-pulse-gentle">
              <span className="text-yellow-200 text-sm">🌀</span>
            </div>
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full border border-yellow-400 flex items-center justify-center animate-pulse-gentle-delayed">
              <span className="text-yellow-200 text-sm">🌀</span>
            </div>
            <div className="absolute -bottom-2 -left-2 w-8 h-8 bg-gradient-to-br from-green-600 to-green-800 rounded-full border border-yellow-400 flex items-center justify-center animate-bounce-gentle">
              <span className="text-yellow-200 text-sm">🌀</span>
            </div>
            <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-br from-purple-600 to-purple-800 rounded-full border border-yellow-400 flex items-center justify-center animate-bounce-gentle-delayed">
              <span className="text-yellow-200 text-sm">🌀</span>
            </div>
            
            <div className="relative bg-gradient-to-br from-amber-50 to-yellow-50 border-3 border-blue-700/60 rounded-xl shadow-xl p-8 max-w-md mx-auto animate-glow">
              <h2 className="text-xl font-serif text-blue-800 mb-6 text-center border-b-2 border-blue-600/30 pb-3">
                Inscribe Thy Words
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Enter thy humble thoughts to be transformed..."
                  className="w-full h-32 p-4 bg-white/90 border-2 border-blue-500/40 rounded-lg resize-none focus:outline-none focus:ring-3 focus:ring-purple-500 focus:border-purple-500 font-serif text-gray-800 placeholder-blue-700/60 text-sm leading-relaxed shadow-inner"
                  disabled={isLoading}
                />
                
                <button
                  type="submit"
                  disabled={isLoading || !inputText.trim()}
                  className="w-full bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 hover:from-blue-700 hover:via-purple-700 hover:to-blue-800 disabled:from-gray-400 disabled:to-gray-500 text-white font-serif py-3 px-6 rounded-lg border-2 border-yellow-400 transition-all duration-300 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  {isLoading ? 'Invoking the Nine Muses...' : 'Transform to Epic Verse'}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Output Codex */}
        <div className="relative max-w-7xl mx-auto mb-16 animate-fade-in-up">
          {/* Floating manuscript elements */}
          <div className="absolute -top-8 left-1/6 text-4xl text-amber-700/30 animate-float-slow">📜</div>
          <div className="absolute -top-8 right-1/6 text-4xl text-blue-700/30 animate-float-delayed">🌀</div>
          <div className="absolute -left-8 top-1/4 text-3xl text-red-600/30 animate-spin-very-slow">🌀</div>
          <div className="absolute -right-8 top-1/4 text-3xl text-green-600/30 animate-spin-very-slow-reverse">🌀</div>
          <div className="absolute -bottom-8 left-1/4 text-2xl text-purple-600/30 animate-sway">🏺</div>
          <div className="absolute -bottom-8 right-1/4 text-2xl text-blue-600/30 animate-sway-delayed">🌀</div>
          
          <div className="bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 border-4 border-blue-800/80 rounded-2xl shadow-2xl p-12 relative">
            {/* Corner embellishments */}
            <div className="absolute -top-4 -left-4 w-16 h-16 bg-gradient-to-br from-red-600 via-red-700 to-red-800 rounded-full shadow-lg flex items-center justify-center border-3 border-yellow-400 animate-pulse-gentle">
              <div className="text-yellow-300 text-2xl font-bold animate-spin-slow">🌀</div>
            </div>
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 rounded-full shadow-lg flex items-center justify-center border-3 border-yellow-400 animate-pulse-gentle-delayed">
              <div className="text-yellow-300 text-2xl font-bold animate-spin-very-slow-reverse">🌀</div>
            </div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-br from-green-600 via-green-700 to-green-800 rounded-full shadow-lg flex items-center justify-center border-3 border-yellow-400 animate-bounce-gentle">
              <div className="text-yellow-300 text-2xl font-bold animate-float">🌀</div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-gradient-to-br from-purple-600 via-purple-700 to-purple-800 rounded-full shadow-lg flex items-center justify-center border-3 border-yellow-400 animate-bounce-gentle-delayed">
              <div className="text-yellow-300 text-2xl font-bold animate-sway">🌀</div>
            </div>
            <div className="text-center mb-8">
              <h2 className="text-4xl font-serif font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-800 via-red-700 to-purple-800 mb-2 tracking-wide drop-shadow-lg">
                EPIC VERSE DIVINE
              </h2>
              <div className="text-blue-700/70 font-serif italic">~ Illuminated by the Nine Muses ~</div>
            </div>
            
            <div className="bg-white/95 border-4 border-blue-700/60 rounded-xl shadow-inner p-8 min-h-96">
              {error ? (
                <div className="text-red-700 font-serif italic text-lg">
                  <span className="text-2xl">⚠</span> Alas! The Muses have withdrawn their favor: {error}
                </div>
              ) : epicText ? (
                <div className="font-serif text-blue-900 leading-relaxed whitespace-pre-wrap text-lg">
                  {epicText.split('\n').map((line, index) => (
                    <div key={index} className="mb-3 relative animate-fade-in-line" style={{ animationDelay: (index * 150) + 'ms' }}>
                      {index === 0 && (
                        <div className="float-left w-16 h-16 bg-gradient-to-br from-purple-600 via-purple-700 to-purple-800 rounded-lg border-3 border-yellow-500 flex items-center justify-center text-yellow-200 text-3xl font-black shadow-xl mr-4 mt-1 relative animate-pulse-gentle">
                          <div className="absolute inset-1 border-2 border-red-500/50 rounded-md animate-pulse-slow"></div>
                          <div className="absolute inset-2 border border-green-500/30 rounded-sm"></div>
                          <span className="relative z-10 animate-title-glow">{line.charAt(0).toUpperCase()}</span>
                          <span className="absolute inset-0 text-3xl font-black text-red-400/20 blur-sm animate-pulse-slow">{line.charAt(0).toUpperCase()}</span>
                          
                          {/* Corner decorations for drop cap */}
                          <div className="absolute -top-2 -left-2 w-4 h-4 bg-gradient-to-br from-red-500 to-red-700 rounded-full border border-yellow-400 animate-spin-slow"></div>
                          <div className="absolute -top-2 -right-2 w-4 h-4 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full border border-yellow-400 animate-spin-very-slow-reverse"></div>
                          <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-gradient-to-br from-green-500 to-green-700 rounded-full border border-yellow-400 animate-bounce-gentle"></div>
                          <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-gradient-to-br from-purple-500 to-purple-700 rounded-full border border-yellow-400 animate-float"></div>
                        </div>
                      )}
                      <span className="drop-shadow-sm text-blue-800 hover:text-blue-900 transition-colors duration-300">{index === 0 ? line.substring(1) : line}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-blue-700/70 font-serif italic text-lg text-center pt-8">
                  {isLoading ? (
                    <div className="space-y-4">
                      <div className="flex items-center justify-center space-x-3">
                        <div className="text-2xl text-blue-600">✠</div>
                        <span className="text-lg text-blue-800">The Muses craft thy verse...</span>
                      </div>
                      <div className="text-sm opacity-70 space-y-1">
                        <div className="text-red-700">Invoking Homer&apos;s voice...</div>
                        <div className="text-blue-700">Channeling Virgil&apos;s art...</div>
                        <div className="text-purple-700">Weaving epic splendor...</div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4 pt-12">
                      <div className="text-5xl">📜</div>
                      <div className="text-lg text-blue-800">Thy epic verse shall appear herein</div>
                      <div className="text-sm opacity-70 text-blue-700">when the Muses grant their blessing</div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
        </div>
    </div>
  );
}
