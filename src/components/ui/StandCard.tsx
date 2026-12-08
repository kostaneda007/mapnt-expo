import { useExpoStore } from '../../stores/useExpoStore';
import { X, Package, Building2 } from 'lucide-react';
export const StandCard = () => {
  const stand = useExpoStore(s => s.selectedStand);
  const close = useExpoStore(s => s.selectStand);
  if (!stand) return null;
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black/60 z-50 p-4" onClick={() => close(null)}>
      <div className="bg-expo-panel border border-expo-border rounded-xl w-full max-w-2xl max-h-[80vh] overflow-y-auto text-expo-ivory shadow-2xl" onClick={e=>e.stopPropagation()}>
        <div className="p-6 border-b border-expo-border flex justify-between items-start">
          <div>
            <div className="flex items-center gap-2 text-expo-silver text-sm mb-1">
              <Building2 size={16}/><span>Стенд {stand.number}</span>
              <span className="px-2 py-0.5 bg-expo-bg rounded text-xs">{stand.category}</span>
            </div>
            <h2 className="text-2xl font-bold">{stand.company}</h2>
            <p className="text-expo-silver mt-1">{stand.name}</p>
          </div>
          <button onClick={() => close(null)} className="p-2 hover:bg-expo-bg rounded-lg"><X size={24} className="text-expo-silver"/></button>
        </div>
        <div className="p-6 space-y-6">
          <div><h3 className="text-lg font-semibold mb-2">О компании</h3><p className="text-expo-silver">{stand.description}</p></div>
          {stand.products.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2"><Package size={18}/>Продукция</h3>
              <div className="grid gap-3">
                {stand.products.map(p => (
                  <div key={p.id} className="bg-expo-bg border border-expo-border rounded-lg p-4">
                    <h4 className="font-bold">{p.name}</h4>
                    <p className="text-sm text-expo-silver mt-1">{p.description}</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {Object.entries(p.specifications).map(([k,v]) => (
                        <span key={k} className="text-xs bg-expo-panel px-2 py-1 rounded border border-expo-border text-expo-silver">{k}: {v}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          <div className="pt-4 border-t border-expo-border text-xs text-expo-silver/60 text-center">* Данные демонстрационные</div>
        </div>
      </div>
    </div>
  );
};
