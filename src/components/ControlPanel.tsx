import { Download, FileText, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react';

interface ControlPanelProps {
  onDownload: () => void;
  onSinglePageMode: () => void;
  onGotoFirstPage: () => void;
  onGotoLastPage: () => void;
  onToggleSound: () => void;
  isSinglePageMode: boolean;
  soundEnabled: boolean;
  onClose: () => void;
}

export function ControlPanel({
  onDownload,
  onSinglePageMode,
  onGotoFirstPage,
  onGotoLastPage,
  onToggleSound,
  isSinglePageMode,
  soundEnabled,
}: ControlPanelProps) {
  return (
    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-green-900/95 backdrop-blur-sm rounded-lg shadow-2xl p-4 space-y-2 z-40 min-w-[250px] border border-green-700/50">
      <button
        onClick={onDownload}
        className="w-full flex items-center gap-3 px-4 py-3 bg-green-800 hover:bg-green-700 text-white rounded-lg transition-colors text-left"
      >
        <Download className="w-5 h-5" />
        <span>Download PDF File</span>
      </button>

      <button
        onClick={onSinglePageMode}
        className="w-full flex items-center gap-3 px-4 py-3 bg-green-800 hover:bg-green-700 text-white rounded-lg transition-colors text-left"
      >
        <FileText className="w-5 h-5" />
        <span>{isSinglePageMode ? 'Dual Page Mode' : 'Single Page Mode'}</span>
      </button>

      <button
        onClick={onGotoFirstPage}
        className="w-full flex items-center gap-3 px-4 py-3 bg-green-800 hover:bg-green-700 text-white rounded-lg transition-colors text-left"
      >
        <SkipBack className="w-5 h-5" />
        <span>Goto First Page</span>
      </button>

      <button
        onClick={onGotoLastPage}
        className="w-full flex items-center gap-3 px-4 py-3 bg-green-800 hover:bg-green-700 text-white rounded-lg transition-colors text-left"
      >
        <SkipForward className="w-5 h-5" />
        <span>Goto Last Page</span>
      </button>

      <button
        onClick={onToggleSound}
        className="w-full flex items-center gap-3 px-4 py-3 bg-green-800 hover:bg-green-700 text-white rounded-lg transition-colors text-left"
      >
        {soundEnabled ? (
          <>
            <Volume2 className="w-5 h-5" />
            <span>Turn off Sound</span>
          </>
        ) : (
          <>
            <VolumeX className="w-5 h-5" />
            <span>Turn on Sound</span>
          </>
        )}
      </button>
    </div>
  );
}