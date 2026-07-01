import React from 'react';
import { ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';

interface ZoomControlsProps {
  scale: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetZoom: () => void;
}

export const ZoomControls: React.FC<ZoomControlsProps> = ({
  scale,
  onZoomIn,
  onZoomOut,
  onResetZoom,
}) => {
  return (
    <div className="flex items-center gap-1.5 bg-white/60 dark:bg-white/[0.04] border border-gray-250 dark:border-white/10 p-1.5 rounded-2xl shadow-sm backdrop-blur-md">
      {/* Zoom Out */}
      <button
        onClick={onZoomOut}
        className="p-2 rounded-xl text-gray-500 hover:text-petrol hover:bg-gray-100 dark:hover:bg-white/5 transition-all cursor-pointer border-none bg-transparent"
        title="Zoom arrière"
      >
        <ZoomOut className="w-4 h-4" />
      </button>

      {/* Value */}
      <span className="text-[11px] font-bold text-petrol dark:text-gray-300 w-12 text-center select-none">
        {Math.round(scale * 100)}%
      </span>

      {/* Zoom In */}
      <button
        onClick={onZoomIn}
        className="p-2 rounded-xl text-gray-500 hover:text-petrol hover:bg-gray-100 dark:hover:bg-white/5 transition-all cursor-pointer border-none bg-transparent"
        title="Zoom avant"
      >
        <ZoomIn className="w-4 h-4" />
      </button>

      <div className="w-[1px] h-4 bg-gray-200 dark:bg-white/10 mx-1" />

      {/* Adjust / Reset */}
      <button
        onClick={onResetZoom}
        className="p-2 rounded-xl text-gray-500 hover:text-petrol hover:bg-gray-100 dark:hover:bg-white/5 transition-all cursor-pointer border-none bg-transparent flex items-center gap-1"
        title="Ajuster la largeur"
      >
        <Maximize2 className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
export default ZoomControls;
