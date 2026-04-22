/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, LayoutGrid, FileSpreadsheet } from "lucide-react";
import { greList, getGreData } from "./data";
import { cn } from "./lib/utils";

export default function App() {
  const [selectedGreId, setSelectedGreId] = useState("total");
  const selectedGre = getGreData(selectedGreId);

  if (!selectedGre) return (
    <div className="flex items-center justify-center min-h-screen">
      <p className="font-semibold text-slate-400">Carregando dados do Dashboard...</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F0F2F5] font-sans text-slate-900 overflow-x-hidden">
      {/* Sidebar Accent Strips */}
      <div className="fixed left-0 top-0 bottom-0 w-1 lg:w-4 flex flex-col z-50">
        <div className="flex-1 bg-[#EE3124]" />
        <div className="flex-1 bg-[#00923F]" />
        <div className="flex-1 bg-[#FDB913]" />
        <div className="flex-1 bg-[#0054A6]" />
      </div>

      {/* Main Container */}
      <div className="ml-1 lg:ml-4 flex flex-col min-h-screen">
        {/* Header Section */}
        <header className="bg-[#102C57] text-white p-4 lg:p-8 pb-16 lg:pb-20 relative flex flex-col lg:flex-row justify-between items-start gap-8 lg:gap-0">
          <div className="flex flex-col gap-6 w-full lg:w-auto">
            {/* Filter Section */}
            <div className="relative w-fit z-40 group">
              <select
                value={selectedGreId}
                onChange={(e) => setSelectedGreId(e.target.value)}
                className="appearance-none bg-white/10 hover:bg-white/20 border border-white/30 text-white pl-4 pr-10 py-2 rounded-lg backdrop-blur-sm cursor-pointer transition-all focus:outline-none focus:ring-2 focus:ring-white/50 w-full text-sm lg:text-base"
              >
                {greList.map((gre) => (
                  <option key={gre.id} value={gre.id} className="text-slate-900">
                    {gre.name}
                  </option>
                ))}
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center">
                <ChevronDown className="w-4 h-4 text-white opacity-60 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>

            {/* Title */}
            <motion.h1 
              key={selectedGre.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-3xl md:text-5xl lg:text-6xl font-bold font-mono tracking-tighter flex items-center gap-2"
            >
              <span className="opacity-80">{"</"}</span>
              <span className="truncate">{selectedGre.name}</span>
              <span className="opacity-80">{">"}</span>
            </motion.h1>
          </div>

          {/* Stats Bar */}
          <motion.div 
            key={`${selectedGre.id}-stats`}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-4 lg:gap-8 text-center w-full lg:w-auto justify-between lg:justify-end"
          >
            <div className="flex flex-col">
              <span className="text-3xl md:text-4xl lg:text-5xl font-bold leading-none tracking-tighter">{selectedGre.inscritos}</span>
              <span className="text-[10px] lg:text-xs font-semibold tracking-[0.2em] opacity-80 mt-1 uppercase">Inscritos</span>
            </div>
            <div className="w-[2px] h-10 lg:h-16 bg-white/30" />
            <div className="flex flex-col">
              <span className="text-3xl md:text-4xl lg:text-5xl font-bold leading-none tracking-tighter">{selectedGre.salas}</span>
              <span className="text-[10px] lg:text-xs font-semibold tracking-[0.2em] opacity-80 mt-1 uppercase">Salas</span>
            </div>
          </motion.div>
        </header>

        {/* Data Section */}
        <main className="flex-1 -mt-10 lg:-mt-12 rounded-tl-[2rem] lg:rounded-tl-[4rem] bg-[#F0F2F5] p-3 lg:p-8 z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedGre.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              {selectedGreId === "total" ? (
                <div className="p-1 lg:p-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
                    {greList.filter(g => g.id !== "total").map((gre) => (
                      <motion.button
                        key={gre.id}
                        whileHover={{ y: -5, transition: { duration: 0.2 } }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setSelectedGreId(gre.id)}
                        className="bg-white p-6 rounded-2xl shadow-lg shadow-slate-200/50 border border-slate-100 hover:border-[#102C57]/20 flex flex-col gap-5 text-left group transition-all"
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex flex-col">
                            <span className="text-[10px] font-bold text-[#102C57]/40 uppercase tracking-widest">{gre.id}ª Regional</span>
                            <span className="font-bold text-2xl tracking-tighter text-[#102C57] group-hover:text-[#EE3124] transition-colors">{gre.name}</span>
                          </div>
                          <div className="p-3 bg-slate-50 rounded-xl group-hover:bg-[#102C57] group-hover:text-white transition-colors">
                            <FileSpreadsheet className="w-5 h-5" />
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-50">
                          <div className="flex flex-col">
                            <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Inscritos</span>
                            <span className="font-bold text-xl text-slate-800 tracking-tighter">{gre.inscritos}</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Salas</span>
                            <span className="font-bold text-xl text-slate-800 tracking-tighter">{gre.salas}</span>
                          </div>
                        </div>
                        
                        <div className="mt-2 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: "100%" }}
                            transition={{ duration: 1, delay: 0.2 }}
                            className="h-full bg-gradient-to-r from-[#102C57] to-[#0054A6]" 
                          />
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </div>
              ) : selectedGre.schools.length > 0 ? (
                <div className="bg-white shadow-xl shadow-slate-200/50 rounded-2xl overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse min-w-[800px]">
                      <thead>
                        <tr className="bg-[#102C57] text-white">
                          <th className="px-4 lg:px-6 py-4 lg:py-5 text-sm lg:text-lg font-semibold border-r border-white/10 w-1/4">Município</th>
                          <th className="px-4 lg:px-6 py-4 lg:py-5 text-sm lg:text-lg font-semibold border-r border-white/10 w-1/3 text-center">Escola</th>
                          <th colSpan={3} className="text-center bg-[#102C57]">
                            <div className="pt-4 pb-2 border-b border-white/10 text-[10px] lg:text-xs tracking-widest uppercase font-bold opacity-80">Modalidades</div>
                            <div className="grid grid-cols-3 divide-x divide-white/10">
                              <div className="py-2 lg:py-3 px-2 lg:px-4 text-[10px] lg:text-sm font-semibold">Total</div>
                              <div className="py-2 lg:py-3 px-2 lg:px-4 text-[10px] lg:text-sm font-semibold truncate">Empreendedorismo</div>
                              <div className="py-2 lg:py-3 px-2 lg:px-4 text-[10px] lg:text-sm font-semibold">TI</div>
                            </div>
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {selectedGre.schools.map((school, idx) => {
                          const isFirstOfMunicipio = idx === 0 || selectedGre.schools[idx - 1].municipio !== school.municipio;
                          const municipioSchools = selectedGre.schools.filter(s => s.municipio === school.municipio);
                          
                          return (
                            <tr key={idx} className="group hover:bg-slate-50 transition-colors text-[10px] lg:text-sm">
                              {isFirstOfMunicipio ? (
                                <td 
                                  className="px-4 lg:px-6 py-3 lg:py-4 font-semibold border-r border-slate-100 uppercase text-slate-600 bg-slate-50/30 align-top"
                                  rowSpan={municipioSchools.length}
                                >
                                  {school.municipio}
                                </td>
                              ) : null}
                              <td className="px-4 lg:px-6 py-3 lg:py-4 font-semibold border-r border-slate-100 uppercase text-slate-800">
                                {school.escola}
                              </td>
                              <td className="px-4 lg:px-6 py-3 lg:py-4 border-r border-slate-100 text-center font-semibold text-[#102C57] bg-slate-50/20">
                                {school.total}
                              </td>
                              <td className="px-4 lg:px-6 py-3 lg:py-4 border-r border-slate-100 text-center font-medium text-slate-600">
                                {school.empreendedorismo}
                              </td>
                              <td className="px-4 lg:px-6 py-3 lg:py-4 text-center font-medium text-slate-600">
                                {school.ti}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
                <div className="bg-white shadow-xl shadow-slate-200/50 rounded-2xl p-10 lg:p-20 flex flex-col items-center justify-center text-slate-400 gap-4">
                  <LayoutGrid className="w-12 h-12 opacity-20" />
                  <p className="font-medium italic text-center text-sm lg:text-base">Dados detalhados para {selectedGre.name} em processamento...</p>
                  <button 
                    onClick={() => setSelectedGreId("total")}
                    className="bg-[#102C57] text-white px-6 py-2 rounded-lg font-semibold text-sm hover:scale-105 transition-transform"
                  >
                    Voltar para Visão Geral
                  </button>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <footer className="p-4 lg:p-8 pb-12 flex flex-col lg:flex-row justify-between items-center lg:items-end gap-4 lg:gap-0 opacity-20">
          <div className="flex flex-col gap-1 text-[8px] lg:text-[10px] font-bold uppercase tracking-widest text-center lg:text-left">
            <span>Seduc Piauí</span>
            <span className="font-medium normal-case tracking-normal">Sistema de Monitoramento v3.0</span>
          </div>
          <div className="flex items-center gap-2">
            <LayoutGrid className="w-3 h-3 lg:w-4 lg:h-4" />
            <span className="text-[8px] lg:text-[10px] font-bold uppercase tracking-tighter">Real-time Data Sync</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
