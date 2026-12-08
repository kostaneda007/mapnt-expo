import { useExpoStore } from './stores/useExpoStore';
import { Scene } from './engine/Scene';
import { StartScreen } from './components/ui/StartScreen';
import { HUD } from './components/ui/HUD';
import { Minimap } from './features/minimap/Minimap';
import { StandCard } from './components/ui/StandCard';
function App() {
  const isStarted = useExpoStore(s => s.isStarted);
  return (
    <div className="w-full h-full relative bg-expo-bg">
      {isStarted ? (<><Scene/><HUD/><Minimap/><StandCard/></>) : (<StartScreen/>)}
    </div>
  );
}
export default App;
