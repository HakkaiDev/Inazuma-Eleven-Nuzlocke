import React, { useState } from 'react';
import { Character, INAZUMA_CHARACTERS } from './data/characters';
import { Roulette } from './components/Roulette';
import { CharacterSelect } from './components/CharacterSelect';
import { Trophy, RefreshCw, History, Trash2, Users } from 'lucide-react';

export default function App() {
  const [selectedCharacters, setSelectedCharacters] = useState<Character[]>(
    INAZUMA_CHARACTERS.slice(0, 8) // Select first 8 by default
  );
  const [winners, setWinners] = useState<Character[]>([]);
  const [history, setHistory] = useState<{char: Character, time: Date}[]>([]);
  const [drawCount, setDrawCount] = useState(3);

  const handleWinner = (char: Character) => {
    setWinners([char]);
    setHistory(prev => [{char, time: new Date()}, ...prev]);
  };

  const clearHistory = () => {
    setHistory([]);
  };

  const drawMultiple = () => {
    if (selectedCharacters.length === 0) return;
    
    const count = Math.min(drawCount, selectedCharacters.length);
    const shuffled = [...selectedCharacters].sort(() => 0.5 - Math.random());
    const drawnWinners = shuffled.slice(0, count);
    
    setWinners(drawnWinners);
    const newHistoryItems = drawnWinners.map(char => ({ char, time: new Date() }));
    setHistory(prev => [...newHistoryItems, ...prev]);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-indigo-200">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between relative">
          <div className="flex items-center gap-3">
            <img 
              src="https://static.wikia.nocookie.net/liberproeliis/images/4/40/IE.png/revision/latest?cb=20190121091147&path-prefix=pt-br" 
              alt="Inazuma Eleven" 
              className="h-10 object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <h1 
              className="text-3xl tracking-widest bg-clip-text text-transparent bg-gradient-to-b from-orange-400 to-orange-600 drop-shadow-sm uppercase"
              style={{ fontFamily: "'Russo One', sans-serif" }}
            >
              Nuzlocke
            </h1>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column - Roulette & History */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="flex flex-col items-center justify-center bg-white p-8 rounded-3xl shadow-sm border border-slate-200 min-h-[600px] relative overflow-hidden">
              {/* Background decoration */}
              <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-indigo-50 to-transparent opacity-50 pointer-events-none" />
              
              <div className="relative z-10 w-full flex flex-col items-center">
                <h2 className="text-3xl font-bold text-slate-800 mb-12 text-center">
                  Spin for your next player!
                </h2>
                
                <Roulette 
                  characters={selectedCharacters} 
                  onWinner={handleWinner} 
                />

                <div className="mt-12 w-full max-w-sm bg-slate-50 p-4 rounded-2xl border border-slate-200 flex flex-col items-center gap-4">
                  <div className="flex items-center gap-2 text-slate-600 font-medium">
                    <Users className="w-5 h-5" />
                    <span>Quick Draw Multiple</span>
                  </div>
                  <div className="flex items-center gap-3 w-full">
                    <input 
                      type="number" 
                      min="1" 
                      max={selectedCharacters.length || 1}
                      value={drawCount}
                      onChange={(e) => setDrawCount(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-20 px-3 py-2 border border-slate-300 rounded-xl text-center font-bold text-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <button
                      onClick={drawMultiple}
                      disabled={selectedCharacters.length === 0}
                      className="flex-1 py-2 bg-slate-800 text-white font-bold rounded-xl hover:bg-slate-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Draw Now
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* History Section */}
            {history.length > 0 && (
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-slate-800">
                    <History className="w-5 h-5" />
                    <h3 className="text-lg font-bold">History</h3>
                  </div>
                  <button 
                    onClick={clearHistory}
                    className="flex items-center gap-1 text-sm text-red-500 hover:text-red-700 transition-colors px-3 py-1.5 rounded-lg hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                    Clear
                  </button>
                </div>
                
                <div className="flex gap-3 overflow-x-auto pb-2 snap-x">
                  {history.map((item, index) => (
                    <div 
                      key={`${item.char.id}-${item.time.getTime()}`}
                      className="flex flex-col items-center min-w-[80px] snap-start"
                    >
                      <div className="w-16 h-16 rounded-full border-2 border-slate-200 bg-slate-50 overflow-hidden mb-2 shadow-sm relative">
                        {item.char.imageUrl ? (
                          <img 
                            src={item.char.imageUrl} 
                            alt={item.char.name} 
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-slate-400 font-bold text-xl">
                            {item.char.name.charAt(0)}
                          </div>
                        )}
                      </div>
                      <span className="text-xs font-medium text-slate-600 text-center line-clamp-2 w-full px-1">
                        {item.char.name}
                      </span>
                      <span className="text-[10px] text-slate-400 mt-0.5">
                        {item.time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Character Selection */}
          <div className="lg:col-span-5 h-[600px] lg:h-auto">
            <CharacterSelect 
              selectedCharacters={selectedCharacters}
              onChange={setSelectedCharacters}
            />
          </div>
        </div>
      </main>

      {/* Winner Modal */}
      {winners.length > 0 && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm transition-opacity">
          <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full p-8 text-center relative overflow-hidden transform transition-all scale-100 opacity-100 max-h-[90vh] overflow-y-auto">
            {/* Confetti decoration */}
            <div className="absolute -top-24 -left-24 w-48 h-48 bg-yellow-300 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob" />
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000" />
            <div className="absolute -bottom-24 left-1/2 w-48 h-48 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-4000" />
            
            <div className="relative z-10">
              <h3 className="text-sm font-bold tracking-widest text-slate-400 uppercase mb-6">
                {winners.length > 1 ? 'The Winners Are' : 'The Winner Is'}
              </h3>
              
              <div className="flex flex-wrap justify-center gap-6 mb-8">
                {winners.map(winner => (
                  <div key={winner.id} className="flex flex-col items-center w-28">
                    {winner.imageUrl ? (
                      <div className="w-24 h-24 rounded-full flex items-center justify-center shadow-lg mb-4 border-4 border-white overflow-hidden bg-white">
                        <img 
                          src={winner.imageUrl} 
                          alt={winner.name} 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    ) : (
                      <div className="w-20 h-20 bg-gradient-to-tr from-amber-400 to-yellow-300 rounded-full flex items-center justify-center shadow-lg mb-4">
                        <Trophy className="w-10 h-10 text-white" />
                      </div>
                    )}
                    <p className="text-lg font-black text-slate-800 leading-tight">
                      {winner.name}
                    </p>
                  </div>
                ))}
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <button
                  onClick={() => setWinners([])}
                  className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold text-lg hover:bg-slate-800 hover:shadow-xl transition-all active:scale-95"
                >
                  Awesome!
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
