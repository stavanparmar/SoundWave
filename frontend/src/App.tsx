import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Layout from './components/Layout/Layout';
import Player from './components/Player/Player';
import { useAudio } from './hooks/useAudio';
import { AudioProvider } from './context/AudioContext';

function AudioController() {
  useAudio();
  return null;
}

export default function App() {
  return (
    <AudioProvider>
      <AudioController />
      <div className="flex flex-col h-screen overflow-hidden bg-zinc-950">
        <Layout />
        <Player />
      </div>
      <ToastContainer
        position="top-right"
        theme="dark"
        autoClose={2500}
        hideProgressBar
        toastStyle={{ background: '#27272a', border: '1px solid #3f3f46', borderRadius: '12px' }}
      />
    </AudioProvider>
  );
}
