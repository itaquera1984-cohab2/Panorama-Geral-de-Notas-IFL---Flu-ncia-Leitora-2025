import React, { useState, useMemo } from 'react';
import { INITIAL_SCHOOL_DATA } from './constants';
import { SchoolData, EvolutionStatus } from './types';
import { analyzeImage } from './services/geminiService';
import { DashboardCharts } from './components/DashboardCharts';
import { InterventionPlan } from './components/InterventionPlan';
import { SchoolList } from './components/SchoolList';

type FilterMode = 'ALL' | 'HIGH_GAIN' | 'PRIORITY';

const App: React.FC = () => {
  const [data, setData] = useState<SchoolData[]>(INITIAL_SCHOOL_DATA);
  const [loading, setLoading] = useState(false);
  const [apiKey, setApiKey] = useState(process.env.API_KEY || '');
  const [showApiKeyInput, setShowApiKeyInput] = useState(false);
  const [filterMode, setFilterMode] = useState<FilterMode>('ALL');
  
  // State for Critical Alert Modal
  const [showCriticalModal, setShowCriticalModal] = useState(false);

  // Key Performance Indicators (KPIs)
  const metrics = useMemo(() => {
    const totalSchools = data.length;
    const avgGain = data.reduce((acc, curr) => acc + curr.gainPercent, 0) / totalSchools;
    const criticalCount = data.filter(s => s.status === EvolutionStatus.CRITICAL).length;
    const excellenceCount = data.filter(s => s.status === EvolutionStatus.EXCELLENCE).length;
    
    // Agora monitora oscilação interna negativa (quedas entre simulados)
    const negativeOscillationCount = data.filter(s => (s.internalOscillation || 0) < 0).length;

    return { totalSchools, avgGain, criticalCount, excellenceCount, negativeOscillationCount };
  }, [data]);

  // Filter Logic
  const filteredData = useMemo(() => {
    let filtered = [...data];
    
    if (filterMode === 'HIGH_GAIN') {
      // "Aumento significativo": Gain > 15% and sorted descending
      return filtered
        .filter(s => s.gainPercent >= 15)
        .sort((a, b) => b.gainPercent - a.gainPercent);
    }
    
    if (filterMode === 'PRIORITY') {
      // "Prioritárias": Lowest Exit Score (IFL)
      return filtered
        .sort((a, b) => a.exit - b.exit)
        .slice(0, 10); // Show top 10 worst performers
    }

    return filtered; // Default order
  }, [data, filterMode]);

  // Critical List Logic: Bottom 4 schools based on IFL (Exit score)
  const criticalSchoolsList = useMemo(() => {
    return [...data]
      .sort((a, b) => a.exit - b.exit) // Sort ascending by Exit score
      .slice(0, 4); // Take the bottom 4
  }, [data]);

  const getListTitle = () => {
    switch (filterMode) {
      case 'HIGH_GAIN': return 'Escolas com Evolução Significativa (Entrada vs Saída)';
      case 'PRIORITY': return 'Escolas Prioritárias (Menor Índice de Fluência)';
      default: return 'Visão Geral de Todas as Escolas';
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    // If no hardcoded env key, and user hasn't input one, prompt
    if (!apiKey) {
      alert("Please provide a Gemini API Key to use the upload feature.");
      setShowApiKeyInput(true);
      return;
    }

    setLoading(true);
    try {
      const newData = await analyzeImage(file, apiKey);
      setData(newData);
    } catch (error) {
      alert("Erro ao analisar a imagem. Verifique o console ou sua chave API.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20 relative">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
            </div>
            <div>
               <h1 className="text-xl font-bold text-gray-900 leading-tight">Monitoramento ADE</h1>
               <p className="text-xs text-gray-500">Analista de Dados Educacionais - Fluência Leitora</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
             {showApiKeyInput ? (
                <input 
                  type="password" 
                  placeholder="Paste Gemini API Key" 
                  className="border rounded px-2 py-1 text-sm"
                  onChange={(e) => setApiKey(e.target.value)}
                  value={apiKey}
                />
             ) : (
                <button onClick={() => setShowApiKeyInput(true)} className="text-xs text-gray-400 hover:text-gray-600">
                  Update API Key
                </button>
             )}
            <label className="cursor-pointer bg-indigo-50 hover:bg-indigo-100 text-indigo-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-150 flex items-center">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
              {loading ? 'Analisando...' : 'Carregar Nova Planilha (OCR)'}
              <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} disabled={loading} />
            </label>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* KPI Cards (30-second decision making) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <p className="text-sm font-medium text-gray-500">Total de Escolas</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">{metrics.totalSchools}</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <p className="text-sm font-medium text-gray-500">Ganho Médio Geral</p>
            <div className="flex items-end mt-2">
                <p className={`text-3xl font-bold ${metrics.avgGain >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    +{metrics.avgGain.toFixed(2)}%
                </p>
                {metrics.negativeOscillationCount > 0 && (
                     <span className="ml-2 mb-1 text-xs font-medium text-orange-600 bg-orange-50 px-2 py-0.5 rounded-full" title="Escolas com queda no simulado intermediário">
                         {metrics.negativeOscillationCount} instáveis
                     </span>
                )}
            </div>
          </div>
          
          {/* Botão Interativo: Alerta Crítico */}
          <button 
            onClick={() => setShowCriticalModal(true)}
            className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 border-l-4 border-l-red-500 text-left hover:bg-red-50 transition-colors duration-200 cursor-pointer group focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50"
          >
            <div className="flex justify-between items-start">
                <p className="text-sm font-medium text-gray-500 group-hover:text-red-700">Alerta Crítico</p>
                <svg className="w-5 h-5 text-gray-300 group-hover:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
            </div>
            <div className="flex justify-between items-end mt-2">
                 {/* Exibe o número de escolas na lista crítica baseada no IFL (Bottom 4) */}
                 <p className="text-3xl font-bold text-red-600">{criticalSchoolsList.length}</p>
                 <span className="text-xs text-red-400 font-semibold underline group-hover:text-red-600">Ver lista (Baixo IFL)</span>
            </div>
          </button>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 border-l-4 border-l-emerald-500">
            <p className="text-sm font-medium text-gray-500">Excelência</p>
            <div className="flex justify-between items-end mt-2">
                <p className="text-3xl font-bold text-emerald-600">{metrics.excellenceCount}</p>
                <span className="text-xs text-gray-400">Escolas</span>
            </div>
          </div>
        </div>

        {/* Action Plan */}
        <InterventionPlan data={data} />

        {/* Visualizations */}
        <DashboardCharts data={data} />

        {/* Filter Buttons */}
        <div className="flex flex-col sm:flex-row justify-between items-end sm:items-center mb-4 gap-4">
          <div>
             <h2 className="text-lg font-bold text-gray-800">Filtros Rápidos</h2>
             <p className="text-xs text-gray-500">Selecione uma visão para a tabela abaixo</p>
          </div>
          <div className="inline-flex rounded-md shadow-sm" role="group">
            <button 
              type="button" 
              onClick={() => setFilterMode('ALL')}
              className={`px-4 py-2 text-sm font-medium border border-gray-200 rounded-l-lg hover:bg-gray-100 focus:z-10 focus:ring-2 focus:ring-indigo-700 focus:text-indigo-700 ${filterMode === 'ALL' ? 'bg-indigo-100 text-indigo-700 border-indigo-200 hover:bg-indigo-200' : 'bg-white text-gray-900'}`}
            >
              Todas as Escolas
            </button>
            <button 
              type="button" 
              onClick={() => setFilterMode('HIGH_GAIN')}
              className={`px-4 py-2 text-sm font-medium border-t border-b border-r border-gray-200 hover:bg-gray-100 focus:z-10 focus:ring-2 focus:ring-indigo-700 focus:text-indigo-700 ${filterMode === 'HIGH_GAIN' ? 'bg-green-100 text-green-700 border-green-200 hover:bg-green-200' : 'bg-white text-gray-900'}`}
            >
              Maior Evolução (+15%)
            </button>
            <button 
              type="button" 
              onClick={() => setFilterMode('PRIORITY')}
              className={`px-4 py-2 text-sm font-medium border-t border-b border-r border-gray-200 rounded-r-lg hover:bg-gray-100 focus:z-10 focus:ring-2 focus:ring-indigo-700 focus:text-indigo-700 ${filterMode === 'PRIORITY' ? 'bg-red-100 text-red-700 border-red-200 hover:bg-red-200' : 'bg-white text-gray-900'}`}
            >
              Prioritárias (Baixo IFL)
            </button>
          </div>
        </div>

        {/* Detailed Data */}
        <SchoolList data={filteredData} title={getListTitle()} />
        
      </main>

      {/* Critical Alert Modal */}
      {showCriticalModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden transform transition-all">
            <div className="bg-red-600 px-6 py-4 flex justify-between items-center">
              <h3 className="text-lg font-bold text-white flex items-center">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                Escolas em Alerta Crítico (Menor IFL)
              </h3>
              <button 
                onClick={() => setShowCriticalModal(false)}
                className="text-red-200 hover:text-white transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <div className="p-6">
              <p className="text-sm text-gray-600 mb-4">
                As escolas abaixo apresentam os menores índices de fluência na avaliação de saída, indicando alta concentração de pré-leitores.
              </p>
              <div className="space-y-3">
                {criticalSchoolsList.length > 0 ? (
                  criticalSchoolsList.map((school, idx) => (
                    <div key={idx} className="flex justify-between items-center p-3 bg-red-50 border border-red-100 rounded-lg hover:bg-red-100 transition-colors">
                      <span className="font-semibold text-gray-800">{school.name}</span>
                      <div className="text-right">
                        <span className="block text-xs text-red-500 uppercase font-bold">IFL (Saída)</span>
                        <span className="block text-lg font-bold text-red-700">{school.exit.toFixed(1)}</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-center text-gray-500 italic">Nenhuma escola crítica encontrada.</p>
                )}
              </div>
            </div>
            <div className="bg-gray-50 px-6 py-3 border-t border-gray-100 flex justify-end">
              <button 
                onClick={() => setShowCriticalModal(false)}
                className="px-4 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;