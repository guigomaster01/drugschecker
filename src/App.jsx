
import React, { useState, useMemo } from 'react';
import { AlertTriangle, CheckCircle, Search, X, Info, Syringe, Beaker, Plus } from 'lucide-react';
import dbData from './data/database.json';

const DrugChecker = () => {
  const [query, setQuery] = useState('');
  const [selectedDrugs, setSelectedDrugs] = useState([]);

  // --- LÓGICA (Mantida igual, só a visualização muda) ---
  const interactionMap = useMemo(() => {
    const map = {};
    dbData.interactions.forEach(item => {
      map[item.key] = item;
    });
    return map;
  }, []);

  const filteredDrugs = useMemo(() => {
    if (query.trim() === '') return [];
    return dbData.drugs.filter(d => 
      d.name.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 8); // Reduzi para 8 para caber melhor na tela
  }, [query]);

  const addDrug = (drug) => {
    if (!selectedDrugs.find(d => d.id === drug.id)) {
      setSelectedDrugs([...selectedDrugs, drug]);
    }
    setQuery('');
  };

  const removeDrug = (id) => {
    setSelectedDrugs(selectedDrugs.filter(d => d.id !== id));
  };

  const checkInteractions = () => {
    const results = [];
    for (let i = 0; i < selectedDrugs.length; i++) {
      for (let j = i + 1; j < selectedDrugs.length; j++) {
        const drugA = selectedDrugs[i];
        const drugB = selectedDrugs[j];
        const ids = [drugA.id, drugB.id].sort();
        const key = `${ids[0]}-${ids[1]}`;
        const rule = interactionMap[key];

        if (rule) {
          results.push({
            drugA: drugA.name,
            drugB: drugB.name,
            status: rule.status,
            message: rule.message
          });
        } else {
          results.push({
            drugA: drugA.name,
            drugB: drugB.name,
            status: 'neutral',
            message: 'Compatível neste manual.'
          });
        }
      }
    }
    return results;
  };

  const interactions = checkInteractions();
  // -------------------------------------------------------

  return (
  
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 font-sans text-slate-800 selection:bg-blue-200">
      
      {/* Navbar Minimalista */}
      <nav className="w-full bg-white/70 backdrop-blur-md border-b border-white/20 sticky top-0 z-40 shadow-sm">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg shadow-lg shadow-blue-500/30">
              <Syringe className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-indigo-600">
              DrugCheck <span className="font-light text-slate-400 text-sm">| UPA Votorantim</span>
            </h1>
          </div>
          <span className="text-xs font-medium text-slate-400 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
            v1.2 Beta
          </span>
        </div>
      </nav>
		
      <div className="max-w-3xl mx-auto p-6 md:p-10">

        {/* Hero Section (Texto de Entrada) */}
        <div className="text-center mb-10 transition-all duration-700 animate-in fade-in slide-in-from-bottom-4">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 tracking-tight">
            Verificador de <span className="text-blue-600">Compatibilidade em Y</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-lg mx-auto leading-relaxed">
            Consulte rapidamente a segurança de infusões simultâneas baseado no protocolo local.
          </p>
        </div>

        {/* Search Box Flutuante com Sombra Suave */}
        <div className="relative mb-8 group z-30">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
          <div className="relative flex items-center bg-white rounded-xl p-4 shadow-xl shadow-slate-200/50 border border-slate-100">
            <Search className="w-6 h-6 text-slate-400 mr-4" />
            <input 
              type="text" 
              className="w-full outline-none text-lg text-slate-700 placeholder:text-slate-300 bg-transparent"
              placeholder="Ex: Ceftriaxona, Dipirona..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          
          {/* Dropdown com Animação */}
          {filteredDrugs.length > 0 && (
            <div className="absolute w-full bg-white/90 backdrop-blur-xl mt-3 rounded-2xl shadow-2xl border border-white/50 overflow-hidden animate-in fade-in zoom-in-95 duration-200 origin-top">
              {filteredDrugs.map((drug, idx) => (
                <button 
                  key={drug.id} 
                  onClick={() => addDrug(drug)}
                  className="w-full text-left px-5 py-4 hover:bg-blue-50/80 border-b border-slate-100 last:border-0 flex justify-between items-center group transition-all duration-200"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xs">
                      {drug.name.substring(0,2).toUpperCase()}
                    </div>
                    <span className="font-medium text-slate-700 group-hover:text-blue-700 transition-colors">
                      {drug.name}
                    </span>
                  </div>
                  <Plus className="w-5 h-5 text-slate-300 group-hover:text-blue-500 transform group-hover:rotate-90 transition-all" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Área de Seleção (Chips) */}
        <div className="min-h-[100px] mb-8">
          {selectedDrugs.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-32 border-2 border-dashed border-slate-300/60 rounded-2xl bg-slate-50/50 text-slate-400">
              <Beaker className="w-8 h-8 mb-2 opacity-50" />
              <p className="text-sm font-medium">Adicione medicamentos para começar</p>
            </div>
          ) : (
            <div className="flex flex-wrap gap-3">
              {selectedDrugs.map(drug => (
                <div 
                  key={drug.id} 
                  className="pl-4 pr-2 py-2 bg-white rounded-full border border-slate-200 shadow-sm flex items-center gap-2 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 animate-in fade-in zoom-in-90"
                >
                  <span className="font-semibold text-slate-700 text-sm">{drug.name}</span>
                  <button 
                    onClick={() => removeDrug(drug.id)}
                    className="p-1 bg-slate-100 hover:bg-red-100 text-slate-400 hover:text-red-500 rounded-full transition-colors"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Resultados (Cards Modernos) */}
        <div className="space-y-4">
          {interactions.map((res, idx) => {
            // Definição de estilos baseados no status
            const styles = {
              danger: "bg-red-50/80 border-red-200 text-red-900 shadow-red-100",
              warning: "bg-amber-50/80 border-amber-200 text-amber-900 shadow-amber-100",
              neutral: "bg-emerald-50/80 border-emerald-200 text-emerald-900 shadow-emerald-100"
            }[res.status];

            const Icon = {
              danger: AlertTriangle,
              warning: Info,
              neutral: CheckCircle
            }[res.status];

            const iconColor = {
              danger: "text-red-600",
              warning: "text-amber-600",
              neutral: "text-emerald-600"
            }[res.status];

            return (
              <div 
                key={idx} 
                className={`relative overflow-hidden rounded-2xl border ${styles} p-5 shadow-lg backdrop-blur-sm transition-all duration-500 hover:scale-[1.02] animate-in slide-in-from-bottom-2 fade-in`}
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                {/* Efeito de brilho no fundo */}
                <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white opacity-20 rounded-full blur-2xl"></div>

                <div className="flex items-start gap-4 relative z-10">
                  <div className={`p-2 rounded-xl bg-white/60 shadow-sm ${iconColor}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-lg">{res.drugA}</span>
                      <span className="text-xs opacity-60 font-mono">+</span>
                      <span className="font-bold text-lg">{res.drugB}</span>
                    </div>
                    <p className="text-sm opacity-90 leading-relaxed font-medium">
                      {res.message}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Footer */}
        <div className="mt-12 text-center border-t border-slate-200 pt-6">
          <p className="text-xs text-slate-400">
            Desenvolvido por <span className="font-semibold text-slate-600">Rodrigo Rodrigues</span> | Analista de Sistemas
          </p>
          <p className="text-[10px] text-slate-300 mt-2">
            Uso exclusivo para referência. Consulte sempre o farmacêutico em caso de dúvida.
          </p>
        </div>

      </div>
    </div>
  );
};

export default DrugChecker;