import React from 'react';
import { SchoolData, EvolutionStatus } from '../types';

interface InterventionPlanProps {
  data: SchoolData[];
}

export const InterventionPlan: React.FC<InterventionPlanProps> = ({ data }) => {
  // Logic to find critical schools
  const criticalSchools = data.filter(s => s.status === EvolutionStatus.CRITICAL || s.isCritical);
  const dipSchools = data.filter(s => s.sim2 < s.sim1);
  const excelenceSchools = data.filter(s => s.status === EvolutionStatus.EXCELLENCE);

  // Take top 3 critical names
  const focusNames = criticalSchools.slice(0, 3).map(s => s.name).join(', ');
  const modelSchool = excelenceSchools[0]?.name || "Arthur de Andrade";

  return (
    <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-r-xl shadow-sm mb-8">
      <h2 className="text-xl font-bold text-indigo-900 mb-4 flex items-center">
        <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>
        Plano de Intervenção Pedagógica Imediata
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Action 1 */}
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <div className="flex items-center mb-2">
            <span className="bg-red-100 text-red-700 text-xs font-bold px-2 py-1 rounded uppercase tracking-wide">Ação 1: Mentoria</span>
          </div>
          <h3 className="font-bold text-gray-800 mb-2">Mentorias de Gestão Pedagógica (Parceiros)</h3>
          <p className="text-sm text-gray-600 mb-2">
            Realizar pareamento entre escolas com <strong>Queda de Desempenho</strong> ({focusNames}) e escolas de <strong>Excelência</strong> ({modelSchool}).
          </p>
          <p className="text-xs text-indigo-600 font-semibold mt-2">Meta: Transferência de boas práticas de gestão de sala de aula.</p>
        </div>

        {/* Action 2 */}
        <div className="bg-white p-4 rounded-lg shadow-sm">
           <div className="flex items-center mb-2">
            <span className="bg-orange-100 text-orange-700 text-xs font-bold px-2 py-1 rounded uppercase tracking-wide">Ação 2: Diagnóstico</span>
          </div>
          <h3 className="font-bold text-gray-800 mb-2">Reforço Focado no "Vale do 2º Simulado"</h3>
          <p className="text-sm text-gray-600 mb-2">
            {dipSchools.length} escolas apresentaram regressão no 2º simulado. Realizar visitas técnicas para identificar se houve troca de professores ou descontinuidade metodológica neste período.
          </p>
          <p className="text-xs text-indigo-600 font-semibold mt-2">Meta: Estabilizar o ritmo entre avaliações intermediárias.</p>
        </div>

        {/* Action 3 */}
        <div className="bg-white p-4 rounded-lg shadow-sm">
           <div className="flex items-center mb-2">
            <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded uppercase tracking-wide">Ação 3: Formação</span>
          </div>
          <h3 className="font-bold text-gray-800 mb-2">Intensivão de Fluência Leitora</h3>
          <p className="text-sm text-gray-600 mb-2">
            Implementar oficinas quinzenais para as escolas com <strong>Índice Base Baixo</strong>, focando em decodificação e automatismo de leitura.
          </p>
          <p className="text-xs text-indigo-600 font-semibold mt-2">Meta: Aumentar o piso de entrada em 15% no próximo ciclo.</p>
        </div>
      </div>
    </div>
  );
};
