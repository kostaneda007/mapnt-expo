import { useExpoStore } from '../../stores/useExpoStore';
import { Map, List, Maximize, Eye } from 'lucide-react';
import { standsData } from '../../data/stands';
export const HUD = () => {
  const { toggleMinimap, toggleCatalog, cameraMode, setCameraMode, showCatalog, selectStand } = useExpoStore();
  return (
    <>
      <div className="absolute top-4 left-4 flex flex-col gap-2 z-40">
        <button onClick={toggleMinimap} className="p-3 bg-expo-panel border border-expo-border rounded-lg hover:bg-expo-bg text-expo-ivory"><Map size={20}/></button>
        <button onClick={toggleCatalog} className="p-3 bg-expo-panel border border-expo-border rounded-lg hover:bg-expo-bg text-expo-ivory"><List size={20}/></button>
        <button onClick={() => setCameraMode(cameraMode==='fps'?'topdown':'fps')} className="p-3 bg-expo-panel border border-expo-border rounded-lg hover:bg-expo-bg text-expo-ivory"><Eye size={20}/></button>
        <button onClick={() => document.documentElement.requestFullscreen?.()} className="p-3 bg-expo-panel border border-expo-border rounded-lg hover:bg-expo-bg text-expo-ivory"><Maximize size={20}/></button>
      </div>
      {showCatalog && (
        <div className="absolute inset-0 bg-black/80 z-50 flex items-center justify-center p-4" onClick={toggleCatalog}>
          <div className="bg-expo-panel border border-expo-border rounded-xl w-full max-w-4xl max-h-[80vh] overflow-y-auto p-6" onClick={e=>e.stopPropagation()}>
            <h2 className="text-2xl font-bold text-expo-ivory mb-6">Каталог участников</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {standsData.map(s => (
                <div key={s.id} className="bg-expo-bg border border-expo-border rounded-lg p-4 hover:border-expo-accent cursor-pointer"
                     onClick={() => { selectStand(s); toggleCatalog(); }}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-expo-silver text-sm">{s.number}</span>
                    <span className="w-3 h-3 rounded-full" style={{backgroundColor:s.color}}></span>
                  </div>
                  <h3 className="font-bold text-expo-ivory">{s.company}</h3>
                  <p className="text-sm text-expo-silver mt-1">{s.category}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-expo-ivory/50 pointer-events-none z-30"/>
    </>
  );
};
