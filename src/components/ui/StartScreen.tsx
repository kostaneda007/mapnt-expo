import { useExpoStore } from '../../stores/useExpoStore';
export const StartScreen = () => {
  const start = useExpoStore(s => s.startExpo);
  return (
    <div className="absolute inset-0 bg-expo-bg flex flex-col items-center justify-center z-50">
      <div className="text-center space-y-6 p-8">
        <h1 className="text-5xl md:text-7xl font-bold text-expo-ivory tracking-tight">.mapnt <span className="text-expo-accent">EXPO</span></h1>
        <p className="text-xl text-expo-silver">Виртуальная строительная выставка</p>
        <p className="text-sm text-expo-silver/70">16 выставочных точек • Архитектурный реализм</p>
        <button onClick={start} className="mt-8 px-8 py-4 bg-expo-ivory text-expo-bg font-bold rounded-lg hover:bg-expo-silver transition-colors text-lg shadow-xl">
          Посетить выставку
        </button>
        <div className="mt-12 text-xs text-expo-silver/50 max-w-md mx-auto">
          WASD — движение, Мышь — обзор, Shift — бег, M — карта
        </div>
      </div>
    </div>
  );
};
