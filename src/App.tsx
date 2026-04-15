/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { 
  BookOpen, 
  Download, 
  ExternalLink, 
  Info, 
  Maximize2, 
  Minimize2, 
  Moon, 
  Sun, 
  Share2,
  ChevronLeft,
  Heart,
  Volume2,
  VolumeX
} from "lucide-react";
import { useState, useEffect } from "react";

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Google Drive ID from the user's link
  const fileId = "1YRnLnz9FGGrqYUBB6iuskdUDYe5fKmcB";
  const embedUrl = `https://drive.google.com/file/d/${fileId}/preview`;
  const directUrl = `https://drive.google.com/file/d/${fileId}/view?usp=drivesdk`;

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
        setIsFullscreen(false);
      }
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-700 ${isDarkMode ? 'bg-stone-950 text-stone-100' : 'bg-[#fdfbf7] text-[#2d2926]'} flex flex-col overflow-hidden`}>
      
      {/* Top Navigation / Header */}
      <header className={`h-12 flex items-center justify-between px-4 border-b transition-colors ${isDarkMode ? 'border-stone-800 bg-stone-900/50' : 'border-stone-200 bg-white/50'} backdrop-blur-md z-50`}>
        <div className="flex items-center gap-3">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 cursor-pointer"
          >
            <div className="w-8 h-8 bg-[#b59b6d] rounded-md flex items-center justify-center shadow-inner">
              <BookOpen size={16} className="text-white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="font-display text-sm font-bold leading-none">فیوض الحرمین</h1>
              <p className="text-[8px] uppercase tracking-widest opacity-60 mt-0.5">Imam Shah Waliullah Dehlawi</p>
            </div>
          </motion.div>
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          <button 
            onClick={() => setShowInfo(!showInfo)}
            className={`p-1.5 rounded-full transition-colors ${showInfo ? 'bg-[#b59b6d] text-white' : 'hover:bg-stone-200/50'}`}
            title="Book Information"
          >
            <Info size={18} />
          </button>
          
          <div className="w-px h-4 bg-stone-300/50 mx-0.5" />

          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-1.5 rounded-full hover:bg-stone-200/50 transition-colors"
            title="Toggle Theme"
          >
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button 
            onClick={toggleFullscreen}
            className="p-1.5 rounded-full hover:bg-stone-200/50 transition-colors hidden sm:block"
            title="Toggle Fullscreen"
          >
            {isFullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
          </button>

          <a 
            href={directUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-[#b59b6d] text-white px-3 py-1.5 rounded-md text-[10px] font-bold tracking-widest flex items-center gap-1.5 hover:bg-[#a38a5d] transition-all shadow-md"
          >
            <Download size={12} />
            <span className="hidden sm:inline">DOWNLOAD</span>
          </a>
        </div>
      </header>

      {/* Main Viewer Area */}
      <main className="flex-1 relative bg-stone-100 dark:bg-stone-900 flex flex-col items-center justify-start overflow-auto">
        {/* Background Texture */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '30px 30px' }} />

        {/* PDF Container - Set to 85% of viewport height as requested */}
        <div className="w-full h-[85vh] relative z-10 shadow-2xl">
          <iframe 
            src={embedUrl}
            className="w-full h-full border-none"
            allow="autoplay"
            title="Fuyuz al-Haramayn PDF Viewer"
          />
        </div>

        {/* Info Sidebar Overlay */}
        <AnimatePresence>
          {showInfo && (
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className={`absolute top-0 right-0 w-full sm:w-80 h-full z-50 border-l shadow-2xl p-8 overflow-y-auto ${isDarkMode ? 'bg-stone-900 border-stone-800' : 'bg-white border-stone-200'}`}
            >
              <button 
                onClick={() => setShowInfo(false)}
                className="absolute top-6 left-6 p-2 rounded-full hover:bg-stone-200/50 transition-colors"
              >
                <ChevronLeft size={20} />
              </button>

              <div className="mt-12 space-y-8">
                <div className="text-center">
                  <div className="w-24 h-32 bg-[#b59b6d]/10 rounded-lg mx-auto mb-6 flex items-center justify-center border border-[#b59b6d]/20">
                    <BookOpen size={48} className="text-[#b59b6d]" />
                  </div>
                  <h2 className="font-display text-2xl font-bold mb-2">فیوض الحرمین</h2>
                  <p className="text-sm opacity-60 italic">Urdu Translation</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#b59b6d] mb-1">Author</h3>
                    <p className="text-sm font-medium">Imam Shah Waliullah Dehlawi (RA)</p>
                  </div>
                  <div>
                    <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#b59b6d] mb-1">Publisher</h3>
                    <p className="text-sm font-medium">MIANA LIBRARY</p>
                  </div>
                  <div>
                    <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#b59b6d] mb-1">Website</h3>
                    <a href="https://ibnyousaf.blogspot.com" target="_blank" className="text-sm font-medium hover:text-[#b59b6d] transition-colors">ibnyousaf.blogspot.com</a>
                  </div>
                </div>

                <div className="pt-8 border-t border-stone-200 dark:border-stone-800">
                  <p className="text-xs leading-relaxed opacity-70">
                    "Fuyuz al-Haramayn" is a profound work by the great scholar Imam Shah Waliullah, documenting his spiritual experiences and insights during his stay in Makkah and Madinah.
                  </p>
                </div>

                <div className="flex flex-col gap-3 pt-4">
                  <button className="w-full py-3 rounded-lg border border-[#b59b6d] text-[#b59b6d] text-xs font-bold tracking-widest flex items-center justify-center gap-2 hover:bg-[#b59b6d] hover:text-white transition-all">
                    <Share2 size={14} />
                    SHARE READER
                  </button>
                  <a 
                    href={directUrl}
                    target="_blank"
                    className="w-full py-3 rounded-lg bg-stone-200 dark:bg-stone-800 text-xs font-bold tracking-widest flex items-center justify-center gap-2 hover:opacity-80 transition-all"
                  >
                    <ExternalLink size={14} />
                    OPEN IN DRIVE
                  </a>
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>
      </main>

      {/* Footer / Status Bar */}
      <footer className={`h-6 flex items-center justify-between px-6 text-[8px] uppercase tracking-[0.2em] font-medium transition-colors ${isDarkMode ? 'bg-stone-900 text-stone-500 border-t border-stone-800' : 'bg-stone-100 text-stone-400 border-t border-stone-200'}`}>
        <div className="flex items-center gap-4">
          <span>Copyright © MIANA LIBRARY</span>
          <span className="opacity-30">|</span>
          <a href="https://ibnyousaf.blogspot.com" target="_blank" className="hover:text-[#b59b6d] transition-colors">ibnyousaf.blogspot.com</a>
        </div>
        <div className="hidden sm:block">
          Reflecting the Wisdom of the Haramayn
        </div>
      </footer>
    </div>
  );
}
