'use client'
import type { Key } from "react";
import toast from "react-hot-toast";
import { useQuery } from '@tanstack/react-query';

export function Servidores() {
  const { data: serverInfo = [], isLoading, error } = useQuery({
    queryKey: ['serverStatus'],
    queryFn: () => fetch('/api/server-status').then(res => res.json()),
    refetchInterval: 10000
  });

  console.log(serverInfo);

  return (
    <div className="pt-40 md:pt-16 px-4 pb-10 max-w-7xl mx-auto">
      {isLoading && <h1 className="text-center text-letra animate-pulse">Cargando servidores...</h1>}
      {error && <h1 className="text-red-500 text-center font-bold">Error al conectar con la API</h1>}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 transition-colors duration-500">
        {serverInfo.length > 0 && serverInfo.map((e: any, i: Key) => {
          const isFull = e.players / e.maxPlayers > 0.8; 
          
          return e.online ? (
            <div key={i} className="transition-all duration-300">
              <div className={`p-6 md:p-8 outline outline-2 rounded-2xl bg-fondoclaro shadow-2xl backdrop-blur-sm opacity-70 hover:opacity-100 transition-all duration-500
                ${isFull ? 'outline-red-600 shadow-red-900/40' : 'outline-letra shadow-black/50'}`}>

                <h1 className={`text-2xl md:text-3xl font-black mb-2 transition-colors duration-500 
                  ${isFull ? 'text-red-500 text-shadow-lg shadow-red-500' : 'text-letra'}`}>
                  {e.name}
                </h1>

                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <h4 
                    className="cursor-pointer hover:text-white transition-colors bg-black/30 px-3 py-1 rounded-lg border border-white/10" 
                    onClick={() => {
                      const text = e.host + ":" + e.port;
                      navigator.clipboard.writeText(text);
                      toast.success('IP Copiada', { 
                        style: { borderRadius: '10px', background: '#222', color: '#fff' } 
                      });
                    }}
                  >
                    <span className="opacity-50 text-xs mr-1 uppercase font-bold text-white">IP:</span> 
                    <span className={`font-mono transition-colors duration-500 ${isFull ? 'text-red-500 text-shadow-lg shadow-red-500' : 'text-letra'}`}>{e.host}:{e.port}</span>
                  </h4>
                  
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-letra/10 border border-letra/20">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                    </span>
                    <span className="text-green-500 text-xs font-black tracking-widest">ONLINE</span>
                  </div>

                  {e.password && (
                    <span className="text-yellow-500 text-xs font-bold px-2 py-1 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                      MANTENIMIENTO
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                  <div className="bg-black/20 p-3 rounded-xl border border-white/5">
                    <p className="opacity-50 uppercase text-[10px] font-bold mb-1">Mapa Actual</p>
                    <p className={`font-bold text-letra truncate transition-colors duration-500 ${isFull ? 'text-red-500 text-shadow-lg shadow-red-500' : 'text-letra'}`}>{e.map}</p>
                  </div>
                  <div className={`p-3 rounded-xl border transition-colors duration-500 ${isFull ? 'bg-red-500/10 border-red-500/30' : 'bg-black/20 border-white/5'}`}>
                    <p className="opacity-50 uppercase text-[10px] font-bold mb-1">Jugadores</p>
                    <p className={`font-black text-lg transition-colors duration-500 ${isFull ? 'text-red-500' : 'text-letra'}`}>
                      {e.players} / {e.maxPlayers}
                    </p>
                  </div>
                </div>

                {e.playerList.length > 0 ? (
                  <div className="overflow-hidden rounded-xl border border-white/5 shadow-inner">
                    <table className="w-full border-collapse bg-black/10 text-letra">
                      <thead className={`uppercase text-[10px] font-black tracking-tighter transition-colors duration-500 
                        ${isFull ? 'bg-red-600 text-white' : 'bg-letra text-fondo'}`}>
                        <tr>
                          <th className="py-2.5 px-4 text-left">Jugador</th>
                          <th className="py-2.5 px-4 text-center">Score</th>
                          <th className="py-2.5 px-4 text-center">Tiempo</th>
                        </tr>
                      </thead>
                      <tbody className="text-xs">
                        {e.playerList.map((element: any) => (
                          <tr key={element.name} className="border-b border-white/5 hover:bg-white/5">
                            <td className={`py-2 px-4 font-bold transition-colors duration-500 ${isFull ? 'text-red-500 text-shadow-lg shadow-red-500' : 'text-letra'}`}>
                              {element.name}
                            </td>
                            <td className="py-2 px-4 text-center">
                              <span className={`px-2 py-0.5 rounded font-mono font-bold transition-colors duration-500 
                                ${isFull ? 'bg-red-500/20 text-red-400' : 'bg-green-500/10 text-green-400'}`}>
                                {element.raw.score}
                              </span>
                            </td>
                            <td className={`py-2 px-4 text-center italic transition-colors duration-500 ${isFull ? 'text-red-500 text-shadow-lg shadow-red-500' : 'text-letra'}`}>
                              {Math.floor(element.raw.time / 60)}m
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="py-6 text-center border-2 border-dashed border-white/5 rounded-xl text-gray-200 opacity-30 text-sm">
                    Servidor vacío
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* SERVER OFFLINE */
            <div key={i} className="group transition-all">
              <div className="p-8 outline outline-2 outline-gray-800 rounded-2xl bg-fondoclaro/40 backdrop-blur-sm opacity-70 hover:opacity-100 transition-all duration-500">
                <h1 className="text-gray-500 text-2xl font-bold">{e.name}</h1>
                
                <div className="pt-2 flex flex-wrap items-center gap-2 mb-4">
                  <h4 
                    className="cursor-pointer hover:text-white transition-colors bg-black/30 px-3 py-1 rounded-lg border border-white/10" 
                    onClick={() => {
                      toast.error('El server esta caido', { 
                        style: { borderRadius: '10px', background: '#222', color: '#fff' } 
                      });
                    }}
                  >
                    <span className="opacity-50 text-xs mr-1 uppercase font-bold text-white">IP:</span> 
                    <span className="font-mono text-red-500">{e.host}:{e.port}</span>
                  </h4>

                  <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-red-500/10 border border-red-500/20">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
                    </span>
                    <h3 className="text-red-500 font-black uppercase text-sm">
                      OFFLINE
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {serverInfo.length > 0 ? 
        <p className="pt-6 text-center mb-8 text-black">
          La información no es en tiempo real, tiene unos segundos de recarga
        </p>
      :
        <p className="pt-6 text-center mb-8 text-black">
          No hay servidores para mostrar
        </p>
      }
    </div>
  );
}