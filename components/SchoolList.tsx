import React from 'react';
import { SchoolData, EvolutionStatus } from '../types';

interface SchoolListProps {
  data: SchoolData[];
  title?: string;
}

const getStatusColor = (status: string) => {
  switch (status) {
    case EvolutionStatus.EXCELLENCE: return 'bg-emerald-100 text-emerald-800 border border-emerald-200';
    case EvolutionStatus.SOLID: return 'bg-blue-100 text-blue-800 border border-blue-200';
    case EvolutionStatus.STABLE: return 'bg-yellow-100 text-yellow-800 border border-yellow-200';
    case EvolutionStatus.CRITICAL: return 'bg-red-100 text-red-800 border border-red-200';
    default: return 'bg-gray-100 text-gray-800';
  }
};

export const SchoolList: React.FC<SchoolListProps> = ({ data, title }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col">
      <div className="p-6 border-b border-gray-100">
        <h3 className="text-lg font-bold text-gray-800">{title || 'Detalhamento por Escola'}</h3>
      </div>
      
      {/* Container com overflow-visible para permitir que tooltips 'vazem' se necessário, 
          mas o table-container interno precisa de auto para rolagem horizontal em mobile */}
      <div className="overflow-x-auto relative min-h-[400px]"> 
        <table className="w-full text-sm text-left border-collapse">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50">
            <tr>
              <th className="px-6 py-3 sticky left-0 bg-gray-50 z-10">Escola</th>
              <th className="px-6 py-3 text-center">Entrada</th>
              <th className="px-6 py-3 text-center">1º Sim</th>
              <th className="px-6 py-3 text-center">2º Sim</th>
              
              {/* Coluna: RITMO DE SIMULADO (Oscilação Interna) */}
              <th className="px-6 py-3 text-center relative group z-20">
                 <div className="flex items-center justify-center space-x-1 cursor-help hover:text-indigo-600 transition-colors">
                    <span className="border-b border-dotted border-gray-400">Ritmo (Sim)</span>
                    {/* Ícone (i) Information Circle */}
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-indigo-500">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
                    </svg>
                 </div>
                 
                 {/* Tooltip Ritmo */}
                 <div className="hidden group-hover:block absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-72 p-0 z-50">
                    <div className="bg-gray-900 text-white text-xs rounded-xl shadow-2xl p-4 text-left relative border border-gray-700">
                        {/* Seta do Tooltip */}
                        <div className="absolute -top-1.5 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-gray-900 rotate-45 border-l border-t border-gray-700"></div>
                        
                        <p className="font-bold text-indigo-300 mb-2 border-b border-gray-700 pb-1">Monitoramento de Constância</p>
                        
                        <p className="mb-2 leading-relaxed text-gray-300">
                          O <strong>Ritmo de Simulado</strong> mede a consistência do aprendizado entre avaliações intermediárias. É essencial para detectar "perda de fôlego" antes do final do ano.
                        </p>
                        
                        <div className="bg-gray-800 p-2 rounded border border-gray-600 mb-3 font-mono text-center text-[10px] text-gray-200">
                          ((2º Sim - 1º Sim) / 1º Sim) x 100
                        </div>
                        
                        <div className="space-y-1 bg-gray-800/50 p-2 rounded">
                            <p className="text-gray-400 font-semibold text-[10px] uppercase">Análise de Dados:</p>
                            <p className="text-gray-300 flex justify-between">
                                <span>Rachel de Aguiar:</span> 
                                <span className="text-red-400 font-bold">-4,27% (Queda)</span>
                            </p>
                            <p className="text-gray-300 flex justify-between">
                                <span>Francisco de Assis:</span> 
                                <span className="text-orange-400 font-bold">0,00% (Estável)</span>
                            </p>
                        </div>
                    </div>
                 </div>
              </th>

              <th className="px-6 py-3 text-center">Saída (IFL)</th>
              
              {/* Coluna: GANHO REAL % (Evolução Total) */}
              <th className="px-6 py-3 text-center relative group z-20">
                <div className="flex items-center justify-center space-x-1 cursor-help hover:text-indigo-600 transition-colors">
                  <span className="border-b border-dotted border-gray-400">Ganho Real %</span>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-indigo-500">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
                  </svg>
                </div>
                
                {/* Tooltip Ganho Real */}
                <div className="hidden group-hover:block absolute top-full right-0 mt-2 w-80 p-0 z-50">
                    <div className="bg-gray-900 text-white text-xs rounded-xl shadow-2xl p-4 text-left relative border border-gray-700">
                        <div className="absolute -top-1.5 right-6 w-3 h-3 bg-gray-900 rotate-45 border-l border-t border-gray-700"></div>

                        <p className="font-bold text-emerald-300 mb-2 border-b border-gray-700 pb-1">Crescimento Pedagógico Total</p>
                        <p className="leading-relaxed text-gray-300 mb-3">
                          Mede a evolução total do aluno desde o início do ano letivo. Reflete o alcance efetivo da meta anual de alfabetização/fluência.
                        </p>
                        
                        <div className="bg-gray-800 p-2 rounded border border-gray-600 mb-3 font-mono text-center text-[10px] text-gray-200">
                          ((Saída - Entrada) / Entrada) x 100
                        </div>
                        
                        <div className="border-t border-gray-700 pt-2 bg-gray-800/30 p-2 rounded">
                          <p className="text-gray-400 mb-1 font-bold text-[10px] uppercase">Estudo de Caso: Rachel de Aguiar</p>
                          <div className="grid grid-cols-2 gap-2 text-[11px] mb-1">
                              <div className="text-center bg-gray-800 p-1 rounded">
                                  <span className="block text-gray-500 text-[9px]">Meio do Ano</span>
                                  <span className="text-red-400 font-bold">-4,27%</span>
                              </div>
                              <div className="text-center bg-gray-800 p-1 rounded border border-emerald-900">
                                  <span className="block text-gray-500 text-[9px]">Final do Ano</span>
                                  <span className="text-emerald-400 font-bold text-sm">+28,26%</span>
                              </div>
                          </div>
                          <p className="text-gray-500 italic text-[10px] mt-1 text-center">
                              Mesmo com oscilação negativa no simulado, a intervenção garantiu ganho real positivo no final.
                          </p>
                        </div>
                    </div>
                </div>
              </th>

              {/* Coluna: STATUS DE EVOLUÇÃO (Atualizado para Tooltip) */}
              <th className="px-6 py-3 text-center relative group z-20">
                 <div className="flex items-center justify-center space-x-1 cursor-help hover:text-indigo-600 transition-colors">
                    <span className="border-b border-dotted border-gray-400">Status</span>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-indigo-500">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
                    </svg>
                 </div>

                 {/* Tooltip Status */}
                 <div className="hidden group-hover:block absolute top-full right-0 mt-2 w-80 p-0 z-50">
                     <div className="bg-gray-900 text-white text-xs rounded-xl shadow-2xl p-4 text-left relative border border-gray-700">
                        <div className="absolute -top-1.5 right-6 w-3 h-3 bg-gray-900 rotate-45 border-l border-t border-gray-700"></div>

                        <p className="font-bold text-white mb-2 border-b border-gray-700 pb-1">Regra de Classificação</p>
                        <p className="leading-relaxed text-gray-300">
                           Métrica de Desempenho: Prioridade para <strong>Notas ≤ 5,9 (Alerta Crítico)</strong>.
                           Para notas &gt; 5,9, o status reflete a evolução percentual:
                           <br/>• <strong>Excelência</strong> (&gt;45%)
                           <br/>• <strong>Avanço Sólido</strong> (25-44%)
                           <br/>• <strong>Estabilidade</strong> (&lt;25%)
                        </p>
                     </div>
                 </div>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {data.length > 0 ? (
              data.map((school, index) => (
                <tr key={index} className="bg-white hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">
                    {school.name}
                    {school.isCritical && <span className="ml-2 inline-block w-2 h-2 bg-red-500 rounded-full animate-pulse" title="Atenção Prioritária"></span>}
                  </td>
                  <td className="px-6 py-4 text-center text-gray-500">{school.entry.toFixed(1)}</td>
                  <td className="px-6 py-4 text-center text-gray-500">{school.sim1.toFixed(1)}</td>
                  <td className="px-6 py-4 text-center text-gray-500">{school.sim2.toFixed(1)}</td>
                  
                  {/* Célula Oscilação Interna */}
                  <td className="px-6 py-4 text-center">
                    <span className={`px-2 py-1 rounded text-xs font-bold inline-block min-w-[60px] ${
                        (school.internalOscillation || 0) < 0 
                        ? 'bg-red-50 text-red-600 border border-red-100' 
                        : 'bg-gray-50 text-gray-400 border border-gray-100'
                    }`}>
                        {(school.internalOscillation || 0) > 0 ? '+' : ''}
                        {(school.internalOscillation || 0).toFixed(1)}%
                    </span>
                  </td>

                  <td className="px-6 py-4 text-center font-bold text-gray-900">{school.exit.toFixed(1)}</td>
                  
                  {/* Célula Ganho % */}
                  <td className={`px-6 py-4 text-center font-bold ${school.gainPercent < 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                    {school.gainPercent > 0 ? '+' : ''}{school.gainPercent.toFixed(2)}%
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs font-semibold flex items-center justify-center gap-1 ${getStatusColor(school.status)}`}>
                      {school.status === EvolutionStatus.CRITICAL && (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                      )}
                      {school.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className="px-6 py-8 text-center text-gray-500">
                  Nenhuma escola encontrada para este filtro.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};