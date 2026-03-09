import React, { useState } from 'react';
import { Character, INAZUMA_CHARACTERS } from '../data/characters';
import { Search, Check, Plus } from 'lucide-react';

interface CharacterSelectProps {
  selectedCharacters: Character[];
  onChange: (characters: Character[]) => void;
}

export const CharacterSelect: React.FC<CharacterSelectProps> = ({ selectedCharacters, onChange }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [customName, setCustomName] = useState('');

  const filteredCharacters = INAZUMA_CHARACTERS.filter(char => 
    char.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const displayedCharacters = filteredCharacters.slice(0, 100);

  const toggleCharacter = (character: Character) => {
    const isSelected = selectedCharacters.some(c => c.id === character.id);
    if (isSelected) {
      onChange(selectedCharacters.filter(c => c.id !== character.id));
    } else {
      if (selectedCharacters.length >= 100) {
        alert("You can only select up to 100 characters for the roulette.");
        return;
      }
      onChange([...selectedCharacters, character]);
    }
  };

  const addCustomCharacter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim()) return;
    
    if (selectedCharacters.length >= 100) {
      alert("You can only select up to 100 characters for the roulette.");
      return;
    }

    const newChar: Character = {
      id: `custom-${Date.now()}`,
      name: customName.trim()
    };
    
    onChange([...selectedCharacters, newChar]);
    setCustomName('');
  };

  const selectAll = () => {
    // Add all displayed characters that aren't already selected
    const newSelection = [...selectedCharacters];
    let added = 0;
    for (const char of displayedCharacters) {
      if (!newSelection.some(c => c.id === char.id)) {
        if (newSelection.length >= 100) {
          alert("You can only select up to 100 characters for the roulette.");
          break;
        }
        newSelection.push(char);
        added++;
      }
    }
    if (added > 0) {
      onChange(newSelection);
    }
  };

  const clearAll = () => {
    onChange([]);
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-4 border-b border-slate-100 bg-slate-50">
        <h2 className="text-lg font-bold text-slate-800 mb-4">Select Characters</h2>
        
        <div className="relative mb-4">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-xl leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors"
            placeholder="Search characters..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <form onSubmit={addCustomCharacter} className="flex gap-2 mb-4">
          <input
            type="text"
            className="flex-1 px-3 py-2 border border-slate-200 rounded-xl leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors"
            placeholder="Add custom name..."
            value={customName}
            onChange={(e) => setCustomName(e.target.value)}
          />
          <button
            type="submit"
            disabled={!customName.trim()}
            className="p-2 bg-indigo-100 text-indigo-600 rounded-xl hover:bg-indigo-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Plus className="h-5 w-5" />
          </button>
        </form>

        <div className="flex justify-between items-center text-sm">
          <span className="text-slate-500 font-medium">
            {selectedCharacters.length} selected
          </span>
          <div className="space-x-2">
            <button 
              onClick={selectAll}
              className="text-indigo-600 hover:text-indigo-800 font-medium transition-colors"
            >
              Select All
            </button>
            <span className="text-slate-300">|</span>
            <button 
              onClick={clearAll}
              className="text-slate-500 hover:text-slate-700 font-medium transition-colors"
            >
              Clear
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-2">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {/* Custom selected characters that aren't in the main list */}
          {selectedCharacters
            .filter(c => c.id.startsWith('custom-'))
            .map(char => (
              <button
                key={char.id}
                onClick={() => toggleCharacter(char)}
                className="flex items-center p-3 rounded-xl border-2 border-indigo-500 bg-indigo-50 text-left transition-all"
              >
                <div className="flex-1 font-medium text-indigo-900 truncate">
                  {char.name}
                </div>
                <div className="w-5 h-5 rounded-full bg-indigo-500 flex items-center justify-center ml-2 shrink-0">
                  <Check className="w-3 h-3 text-white" />
                </div>
              </button>
            ))}

          {/* Main list */}
          {displayedCharacters.map(char => {
            const isSelected = selectedCharacters.some(c => c.id === char.id);
            return (
              <button
                key={char.id}
                onClick={() => toggleCharacter(char)}
                className={`flex items-center p-3 rounded-xl border-2 text-left transition-all ${
                  isSelected 
                    ? 'border-indigo-500 bg-indigo-50' 
                    : 'border-transparent hover:bg-slate-50'
                }`}
              >
                {char.imageUrl ? (
                  <img 
                    src={char.imageUrl} 
                    alt={char.name} 
                    className="w-10 h-10 rounded-full object-cover mr-3 border border-slate-200 bg-white"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-slate-200 mr-3 flex items-center justify-center text-slate-500 font-bold text-sm">
                    {char.name.charAt(0)}
                  </div>
                )}
                <div className={`flex-1 font-medium truncate ${isSelected ? 'text-indigo-900' : 'text-slate-700'}`}>
                  {char.name}
                </div>
                <div className={`w-5 h-5 rounded-full flex items-center justify-center ml-2 shrink-0 transition-colors ${
                  isSelected ? 'bg-indigo-500' : 'border-2 border-slate-300'
                }`}>
                  {isSelected && <Check className="w-3 h-3 text-white" />}
                </div>
              </button>
            );
          })}
          
          {filteredCharacters.length === 0 && (
            <div className="col-span-full py-8 text-center text-slate-500">
              No characters found matching "{searchTerm}"
            </div>
          )}

          {filteredCharacters.length > 100 && (
            <div className="col-span-full py-4 text-center text-slate-500 text-sm bg-slate-50 rounded-xl border border-slate-200">
              Showing 100 of {filteredCharacters.length} characters. Use search to find more.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
