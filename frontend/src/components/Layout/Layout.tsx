import Sidebar from './Sidebar';
import MainContent from './MainContent';

export default function Layout() {
  return (
    <div className="flex flex-1 overflow-hidden">
      <Sidebar />
      <MainContent />
    </div>
  );
}
