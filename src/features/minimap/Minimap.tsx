import { useExpoStore } from '../../stores/useExpoStore';
import { standsData } from '../../data/stands';
export const Minimap = () => {
  const playerPos = useExpoStore(s => s.playerPosition);
  const playerRot = useExpoStore(s => s.playerRotation);
  const show = useExpoStore(s => s.showMinimap);
  if (!show) return null;
  const scale = 5, ox = 100, oy = 75;
  const px = playerPos[0]*scale + ox;
  const py = playerPos[2]*scale + oy;
  return (
    <div className="absolute top-4 right-4 w-[200px] h-[150px] bg-expo-panel border border-expo-border rounded-lg p-2 pointer-events-none">
      <svg width="100%" height="100%" viewBox="0 0 200 150">
        <rect x="0" y="0" width="200" height="150" fill="none" stroke="#444" strokeWidth="2"/>
        {standsData.map(s => (
          <rect key={s.id}
            x={s.position[0]*scale+ox-(s.size.width*scale)/2}
            y={s.position[2]*scale+oy-(s.size.depth*scale)/2}
            width={s.size.width*scale} height={s.size.depth*scale}
            fill={s.color} opacity={0.6}/>
        ))}
        <circle cx={px} cy={py} r="4" fill="#F5F5F0"/>
        <line x1={px} y1={py}
          x2={px+Math.sin(playerRot)*10}
          y2={py-Math.cos(playerRot)*10}
          stroke="#D4AF37" strokeWidth="2"/>
      </svg>
    </div>
  );
};
