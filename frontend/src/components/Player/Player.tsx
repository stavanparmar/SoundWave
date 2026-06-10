import { usePlayerStore } from '../../store/playerStore';
import Controls from './Controls';
import ProgressBar from './ProgressBar';
import VolumeControl from './VolumeControl';
import NowPlaying from './NowPlaying';
import QueuePanel from '../Queue/QueuePanel';
import { ListOrdered } from 'lucide-react';

export default function Player() {
  const { currentTrack, isQueueOpen, setQueueOpen } = usePlayerStore();

  return (
    <>
      {isQueueOpen && <QueuePanel />}
      <div className="h-20 bg-zinc-900/95 backdrop-blur-lg border-t border-zinc-800 flex items-center px-4 gap-4 flex-shrink-0 z-50">
        {/* Now playing */}
        <div className="w-64 flex-shrink-0">
          <NowPlaying />
        </div>

        {/* Center: controls + progress */}
        <div className="flex-1 flex flex-col items-center gap-1 max-w-xl mx-auto">
          <Controls />
          <ProgressBar />
        </div>

        {/* Right: volume + queue */}
        <div className="w-64 flex-shrink-0 flex items-center justify-end gap-3">
          <VolumeControl />
          <button
            onClick={() => setQueueOpen(!isQueueOpen)}
            title="Queue"
            className={`p-2 rounded-lg transition-colors ${isQueueOpen ? 'text-violet-400 bg-violet-600/20' : 'text-zinc-400 hover:text-white'}`}
          >
            <ListOrdered size={18} />
          </button>
        </div>

        {!currentTrack && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <p className="text-zinc-600 text-sm">Search for music and hit play ♪</p>
          </div>
        )}
      </div>
    </>
  );
}
