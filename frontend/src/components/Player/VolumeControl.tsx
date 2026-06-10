import { Volume, Volume1, Volume2, VolumeX } from 'lucide-react';
import { usePlayerStore } from '../../store/playerStore';

export default function VolumeControl() {
  const { volume, setVolume } = usePlayerStore();

  const VolumeIcon = volume === 0 ? VolumeX : volume < 0.4 ? Volume : volume < 0.7 ? Volume1 : Volume2;

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => setVolume(volume === 0 ? 0.7 : 0)}
        className="text-zinc-400 hover:text-white transition-colors"
      >
        <VolumeIcon size={16} />
      </button>
      <input
        type="range"
        min={0}
        max={1}
        step={0.01}
        value={volume}
        onChange={(e) => setVolume(parseFloat(e.target.value))}
        className="w-20 accent-violet-500 cursor-pointer"
        style={{ height: '4px' }}
      />
    </div>
  );
}
