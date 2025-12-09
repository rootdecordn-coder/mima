
import React from 'react';
import { ThemeType } from '../types';

interface HeaderProps {
  currentTheme: ThemeType;
  onToggleTheme: (theme: ThemeType) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentTheme, onToggleTheme }) => {
  return (
    <header className={`relative w-full transition-all duration-700 overflow-hidden shadow-xl ${
      currentTheme === 'noel' 
        ? 'bg-gradient-to-b from-[#0f172a] via-[#1e3a8a] to-[#3b82f6]' 
        : 'bg-gradient-to-b from-[#7f1d1d] via-[#b91c1c] to-[#ef4444]'
    }`}>
      
      {/* Background Decorations Layer */}
      <div className="absolute inset-0 w-full h-full pointer-events-none select-none overflow-hidden">
        {currentTheme === 'noel' ? (
          <>
            {/* Static Stars */}
            <div className="absolute top-4 left-10 text-yellow-200 text-xs opacity-70">✦</div>
            <div className="absolute top-12 left-1/4 text-white text-xs opacity-60">✦</div>
            <div className="absolute top-8 right-20 text-yellow-100 text-sm opacity-80">✦</div>
            <div className="absolute top-16 right-1/3 text-white text-xs opacity-50">✦</div>
            <div className="absolute top-24 left-10 text-white text-xs opacity-40">✦</div>
            <div className="absolute top-5 right-5 text-white text-xs opacity-70">✦</div>
            
            {/* Static Santa Sleigh */}
            <div className="absolute top-10 right-[10%] text-6xl md:text-8xl opacity-80 z-10 filter drop-shadow-lg transform -rotate-6">
              🎅🦌🛷
            </div>

            {/* Static Pine Trees */}
            <div className="absolute bottom-0 left-0 w-full flex items-end justify-between opacity-40 px-4">
               <div className="text-emerald-900 text-8xl transform translate-y-4">🎄</div>
               <div className="text-emerald-900 text-6xl transform translate-y-2">🎄</div>
               <div className="text-emerald-900 text-9xl transform translate-y-6">🎄</div>
               <div className="text-emerald-900 text-7xl transform translate-y-3">🎄</div>
               <div className="text-emerald-900 text-8xl transform translate-y-5">🎄</div>
            </div>
            
            {/* Snow Overlay on Bottom */}
            <div className="absolute bottom-0 w-full h-8 bg-gradient-to-t from-white/30 to-transparent"></div>
          </>
        ) : (
          <>
            {/* Tet Decorations */}
            <div className="absolute top-0 left-0 p-4 opacity-20">
               <span className="text-8xl text-yellow-400">💮</span>
            </div>
            <div className="absolute top-10 right-10 opacity-20">
               <span className="text-9xl text-yellow-400">🏵️</span>
            </div>
            
            {/* Hanging Lanterns - Static */}
            <div className="absolute top-0 w-full flex justify-around px-10">
               <div className="flex flex-col items-center">
                  <div className="h-12 w-0.5 bg-yellow-400/50"></div>
                  <span className="text-5xl drop-shadow-lg text-red-100">🏮</span>
               </div>
               <div className="flex flex-col items-center mt-4">
                  <div className="h-20 w-0.5 bg-yellow-400/50"></div>
                  <span className="text-6xl drop-shadow-lg text-red-100">🧧</span>
               </div>
               <div className="flex flex-col items-center">
                  <div className="h-16 w-0.5 bg-yellow-400/50"></div>
                  <span className="text-5xl drop-shadow-lg text-red-100">🏮</span>
               </div>
            </div>

            {/* Apricot Blossom Bottom */}
            <div className="absolute bottom-0 w-full h-24 bg-gradient-to-t from-yellow-500/20 to-transparent flex items-end justify-center">
            </div>
          </>
        )}
      </div>

      {/* Main Content Content */}
      <div className="relative z-20 max-w-7xl mx-auto flex flex-col justify-center items-center px-4 text-center py-10">
        <div className={`p-6 rounded-2xl backdrop-blur-sm border transition-all duration-500 ${currentTheme === 'noel' ? 'bg-blue-900/30 border-blue-400/30' : 'bg-red-900/30 border-yellow-400/30'}`}>
          <div className="flex items-center justify-center gap-4 mb-2">
             <span className="text-5xl">
               {currentTheme === 'noel' ? '❄️' : '🎆'}
             </span>
             <h1 className="text-3xl md:text-5xl font-bold tracking-wide text-white drop-shadow-lg">
                TẠO ẢNH TẾT <br className="md:hidden" />
                <span className={`${currentTheme === 'noel' ? 'text-cyan-300' : 'text-yellow-400'}`}>2026 CÙNG MIMA</span>
             </h1>
             <span className="text-5xl">
               {currentTheme === 'noel' ? '❄️' : '🎆'}
             </span>
          </div>
          
          <p className="text-white/90 text-lg font-light mb-2 drop-shadow-md">
            {currentTheme === 'noel' ? 'Lưu giữ khoảnh khắc Giáng Sinh diệu kỳ' : 'Rực rỡ sắc xuân - Đón chào năm mới Bính Ngọ'}
          </p>

          <p className="text-yellow-200 text-sm font-semibold mb-6 drop-shadow-md italic">
            Nếu ứng dụng hay và hữu ích thì hãy mời người viết 1 ly cafe theo số: VIB: 961222179 . (Made by Trần Nhiệm)
          </p>

          <div className="inline-flex bg-white/20 p-1 rounded-xl backdrop-blur-md border border-white/10">
            <button
              onClick={() => onToggleTheme('noel')}
              className={`px-6 py-2 rounded-lg text-sm font-bold transition-all duration-300 ${
                currentTheme === 'noel' 
                  ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg' 
                  : 'text-white hover:bg-white/10'
              }`}
            >
              🎄 Noel Giáng Sinh
            </button>
            <button
              onClick={() => onToggleTheme('tet')}
              className={`px-6 py-2 rounded-lg text-sm font-bold transition-all duration-300 ${
                currentTheme === 'tet' 
                  ? 'bg-gradient-to-r from-red-500 to-yellow-500 text-white shadow-lg' 
                  : 'text-white hover:bg-white/10'
              }`}
            >
              🧧 Tết Bính Ngọ
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
