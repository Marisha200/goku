/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import {
  Flower2,
  Award,
  GraduationCap,
  Sparkles,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  Download,
  BookOpen,
  Compass
} from "lucide-react";

import {
  CLASS7_BIENVENIDA,
  CLASS7_SHIHAN,
  CLASS7_PEDAGOGIA,
  CLASS7_QUIZ_QUESTIONS
} from "../data/class7Content";
import {
  ClassVideosMaterial,
  ClassVideoItem,
  ClassMaterialItem
} from "./ClassVideosMaterial";

interface Class7SectionProps {
  activeTab: string;
  onNavigateTab: (tabId: string) => void;
}

export const Class7Section: React.FC<Class7SectionProps> = ({
  activeTab,
  onNavigateTab
}) => {
  // Práctica de criterio en El Rol del Shihan
  const [scenarioPicks, setScenarioPicks] = useState<Record<string, number>>({});

  // Lista de verificación interactiva de Pedagogía
  const [checkedPrep, setCheckedPrep] = useState<Record<number, boolean>>({});

  // Videos y Material (administrados desde código para toda la comunidad)
  const c7Videos: ClassVideoItem[] = [];
  const c7Materials: ClassMaterialItem[] = [];

  // Graduación Shihan: Quiz final + compromiso + diploma
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  const [shihanCommitment, setShihanCommitment] = useState<string>("");
  const [diplomaName, setDiplomaName] = useState<string>("");
  const [viewingDiploma, setViewingDiploma] = useState<boolean>(false);

  const quizScore = CLASS7_QUIZ_QUESTIONS.reduce(
    (acc, q) => (quizAnswers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );
  const quizPassed = quizScore >= 5;

  const togglePrepItem = (idx: number) => {
    setCheckedPrep((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <>
      {/* === 1. INICIO — LA CULMINACIÓN DEL CAMINO === */}
      {activeTab === "c7_bienvenida" && (
        <div className="space-y-8 animate-fade-in">
          <div className="flex items-center justify-between border-b pb-4 border-natural-border">
            <div className="flex items-center gap-3">
              <Flower2 className="w-6 h-6 text-natural-primary" />
              <h3 className="text-xl sm:text-2xl font-serif text-natural-dark font-bold">
                {CLASS7_BIENVENIDA.sectionTitle}
              </h3>
            </div>
            <span className="text-[10px] px-2.5 py-0.5 bg-natural-cream text-natural-primary rounded-md uppercase tracking-wider font-mono font-semibold">
              {CLASS7_BIENVENIDA.badge}
            </span>
          </div>

          <div className="bg-natural-sand/40 p-6 rounded-2xl border border-natural-border/80 text-center">
            <p className="font-serif italic text-base sm:text-lg text-natural-dark leading-relaxed">
              &ldquo;{CLASS7_BIENVENIDA.openingQuote}&rdquo;
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-natural-border shadow-3xs space-y-3.5">
            {CLASS7_BIENVENIDA.paragraphs.map((p, idx) => (
              <p
                key={idx}
                className="text-xs sm:text-sm text-natural-text-muted leading-relaxed"
              >
                {p}
              </p>
            ))}
          </div>

          {/* Síntesis del camino recorrido */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-natural-primary" />
              <h4 className="font-serif text-base font-bold text-natural-dark">
                Síntesis del recorrido Gokuikaiden (Clases I a VI)
              </h4>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {CLASS7_BIENVENIDA.journeySummary.map((step) => (
                <div
                  key={step.clase}
                  className="bg-natural-eggshell/60 p-4 rounded-2xl border border-natural-border space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-natural-primary">
                      {step.clase}
                    </span>
                    <span className="text-xs font-serif font-bold text-natural-dark">
                      {step.title}
                    </span>
                  </div>
                  <p className="text-xs text-natural-text-muted leading-relaxed">
                    {step.essence}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end items-center pt-4 border-t border-natural-border">
            <button
              onClick={() => onNavigateTab("c7_shihan")}
              className="inline-flex items-center space-x-1.5 px-5 py-2.5 bg-natural-primary text-white rounded-xl text-xs font-semibold hover:bg-natural-primary/95 transition-colors shadow-sm"
            >
              <span>El Rol del Shihan</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* === 2. EL ROL DEL SHIHAN === */}
      {activeTab === "c7_shihan" && (
        <div className="space-y-8 animate-fade-in">
          <div className="flex items-center justify-between border-b pb-4 border-natural-border">
            <div className="flex items-center gap-3">
              <Award className="w-6 h-6 text-natural-primary" />
              <h3 className="text-xl sm:text-2xl font-serif text-natural-dark font-bold">
                {CLASS7_SHIHAN.sectionTitle}
              </h3>
            </div>
            <span className="text-[10px] px-2.5 py-0.5 bg-natural-cream text-natural-primary rounded-md uppercase tracking-wider font-mono font-semibold">
              {CLASS7_SHIHAN.badge}
            </span>
          </div>

          <div className="bg-natural-sand/40 p-6 rounded-2xl border border-natural-border/80 text-center">
            <p className="font-serif italic text-base sm:text-lg text-natural-dark leading-relaxed">
              &ldquo;{CLASS7_SHIHAN.quote}&rdquo;
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {CLASS7_SHIHAN.blocks.map((block, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-3xl border border-natural-border shadow-3xs space-y-2.5"
              >
                <h4 className="font-serif text-base font-bold text-natural-dark">
                  {block.title}
                </h4>
                {block.paragraphs.map((p, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-xs sm:text-sm text-natural-text-muted leading-relaxed"
                  >
                    {p}
                  </p>
                ))}
              </div>
            ))}
          </div>

          {/* Práctica de criterio */}
          <div className="bg-gradient-to-br from-natural-eggshell to-natural-cream/60 p-6 rounded-3xl border border-natural-border space-y-4 shadow-3xs">
            <div className="space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-widest font-bold text-natural-primary">
                Práctica de Criterio
              </span>
              <h4 className="font-serif text-base font-bold text-natural-dark">
                {CLASS7_SHIHAN.activityTitle}
              </h4>
              <p className="text-xs text-natural-text-muted leading-relaxed">
                {CLASS7_SHIHAN.activityIntro}
              </p>
            </div>

            <div className="space-y-4">
              {CLASS7_SHIHAN.scenarios.map((sc) => {
                const picked = scenarioPicks[sc.id];
                return (
                  <div
                    key={sc.id}
                    className="bg-white p-4 rounded-2xl border border-natural-border space-y-3"
                  >
                    <p className="text-xs font-semibold text-natural-dark leading-relaxed">
                      {sc.situation}
                    </p>
                    <div className="space-y-2">
                      {sc.options.map((opt, oIdx) => {
                        const selected = picked === oIdx;
                        return (
                          <button
                            key={oIdx}
                            type="button"
                            onClick={() =>
                              setScenarioPicks((prev) => ({ ...prev, [sc.id]: oIdx }))
                            }
                            className={`w-full text-left p-3 rounded-xl border text-xs leading-relaxed transition-all ${
                              selected
                                ? opt.isAligned
                                  ? "bg-green-50 border-green-400 text-natural-dark font-medium"
                                  : "bg-red-50 border-red-300 text-natural-dark font-medium"
                                : "bg-natural-bg/40 border-natural-border hover:bg-natural-cream/60 text-natural-dark"
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                    {picked !== undefined && (
                      <p className="text-[11px] text-natural-dark bg-natural-eggshell/80 p-3 rounded-xl border border-natural-border/60 leading-relaxed animate-fade-in">
                        {sc.options[picked].isAligned ? "✅ " : "⚠️ "}
                        {sc.options[picked].feedback}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex justify-between items-center pt-4 border-t border-natural-border">
            <button
              onClick={() => onNavigateTab("c7_bienvenida")}
              className="inline-flex items-center space-x-1 px-4 py-2 bg-natural-cream hover:bg-natural-sand rounded-xl text-xs font-semibold text-natural-dark transition shadow-2xs"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Volver</span>
            </button>
            <button
              onClick={() => onNavigateTab("c7_ensenar")}
              className="inline-flex items-center space-x-1.5 px-5 py-2.5 bg-natural-primary text-white rounded-xl text-xs font-semibold hover:bg-natural-primary/95 transition-colors shadow-sm"
            >
              <span>Pedagogía Reiki</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* === 3. PEDAGOGÍA REIKI === */}
      {activeTab === "c7_ensenar" && (
        <div className="space-y-8 animate-fade-in">
          <div className="flex items-center justify-between border-b pb-4 border-natural-border">
            <div className="flex items-center gap-3">
              <GraduationCap className="w-6 h-6 text-natural-primary" />
              <h3 className="text-xl sm:text-2xl font-serif text-natural-dark font-bold">
                {CLASS7_PEDAGOGIA.sectionTitle}
              </h3>
            </div>
            <span className="text-[10px] px-2.5 py-0.5 bg-natural-cream text-natural-primary rounded-md uppercase tracking-wider font-mono font-semibold">
              {CLASS7_PEDAGOGIA.badge}
            </span>
          </div>

          <div className="bg-natural-sand/40 p-6 rounded-2xl border border-natural-border/80 text-center">
            <p className="font-serif italic text-base sm:text-lg text-natural-dark leading-relaxed">
              &ldquo;{CLASS7_PEDAGOGIA.quote}&rdquo;
            </p>
          </div>

          <p className="text-xs sm:text-sm text-natural-text-muted leading-relaxed">
            {CLASS7_PEDAGOGIA.intro}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CLASS7_PEDAGOGIA.levels.map((lvl) => (
              <div
                key={lvl.level}
                className="bg-white p-6 rounded-3xl border border-natural-border shadow-3xs space-y-3"
              >
                <div className="space-y-0.5 border-b border-natural-border/60 pb-3">
                  <span className="text-[10px] font-mono uppercase tracking-widest font-bold text-natural-primary">
                    {lvl.level}
                  </span>
                  <h4 className="font-serif text-base font-bold text-natural-dark">
                    {lvl.japaneseName}
                  </h4>
                  <p className="text-xs text-natural-text-muted italic">{lvl.focus}</p>
                </div>
                <ul className="space-y-2">
                  {lvl.keyElements.map((item, i) => (
                    <li
                      key={i}
                      className="text-xs text-natural-dark flex items-start gap-2 leading-relaxed"
                    >
                      <span className="text-natural-primary font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Lista interactiva de preparación */}
          <div className="bg-natural-cream/60 p-6 rounded-3xl border border-natural-border space-y-4">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-natural-primary" />
              <h4 className="font-serif text-base font-bold text-natural-dark">
                {CLASS7_PEDAGOGIA.checklistTitle}
              </h4>
            </div>
            <div className="space-y-2.5">
              {CLASS7_PEDAGOGIA.checklistItems.map((item, idx) => {
                const checked = !!checkedPrep[idx];
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => togglePrepItem(idx)}
                    className={`w-full text-left p-3.5 rounded-2xl border flex items-start gap-3 text-xs leading-relaxed transition-all ${
                      checked
                        ? "bg-green-50/70 border-green-300 text-natural-dark"
                        : "bg-white border-natural-border hover:bg-natural-eggshell text-natural-dark"
                    }`}
                  >
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        checked ? "text-green-600" : "text-natural-text-muted/40"
                      }`}
                    />
                    <span className={checked ? "line-through opacity-75" : ""}>{item}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex justify-between items-center pt-4 border-t border-natural-border">
            <button
              onClick={() => onNavigateTab("c7_shihan")}
              className="inline-flex items-center space-x-1 px-4 py-2 bg-natural-cream hover:bg-natural-sand rounded-xl text-xs font-semibold text-natural-dark transition shadow-2xs"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Volver</span>
            </button>
            <button
              onClick={() => onNavigateTab("c7_videos")}
              className="inline-flex items-center space-x-1.5 px-5 py-2.5 bg-natural-primary text-white rounded-xl text-xs font-semibold hover:bg-natural-primary/95 transition-colors shadow-sm"
            >
              <span>Videos y Material</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* === 4. VIDEOS Y MATERIAL === */}
      {activeTab === "c7_videos" && (
        <ClassVideosMaterial
          classTitle="Clase VII"
          badge="Sintonía Audiovisual"
          introText="Acompañá el Grado del Shihan con los recursos audiovisuales, documentos PDF y lecturas seleccionadas para la Clase VII."
          defaultVideos={c7Videos}
          defaultMaterials={c7Materials}
          onBack={() => onNavigateTab("c7_ensenar")}
          onNext={() => onNavigateTab("c7_graduacion")}
          nextLabel="Grado de Maestro"
        />
      )}

      {/* === 5. GRADO DE MAESTRO (EVALUACIÓN FINAL + DIPLOMA DE SHIHAN) === */}
      {activeTab === "c7_graduacion" && (
        <div className="space-y-6 animate-fade-in print:p-0">
          {viewingDiploma ? (
            <div className="bg-[#FAF8F5] border-8 border-double border-[#C29B38] p-8 md:p-16 rounded-3xl text-center shadow-lg relative max-w-2xl mx-auto my-4 animate-fade-in print:border-8 print:shadow-none print:my-0">
              <div className="absolute inset-4 border border-[#C29B38]/30 pointer-events-none" />

              <div className="absolute top-6 left-6 right-6 flex justify-between text-xs font-mono text-[#C29B38]/70 print:hidden">
                <span>REIKI TRADICIONAL JAPONÉS</span>
                <span>GRADO SHIHAN · GOKUIKAIDEN</span>
              </div>

              <div className="space-y-6 relative z-10">
                <Flower2 className="w-14 h-14 text-[#C29B38] mx-auto opacity-80" />

                <div className="space-y-2">
                  <span className="font-serif text-[11px] tracking-widest text-[#C29B38] font-bold block uppercase">
                    Diploma Oficial de Graduación
                  </span>
                  <h2 className="text-3xl md:text-4xl font-serif text-natural-dark font-bold italic tracking-tight">
                    Shihan · Maestro de Reiki
                  </h2>
                </div>

                <p className="font-serif text-xs italic text-natural-text-muted leading-relaxed max-w-md mx-auto">
                  Se certifica con profundo honor y gratitud que:
                </p>

                <p className="text-2xl sm:text-3xl font-serif text-natural-dark font-extrabold border-b border-[#C29B38]/30 pb-2 inline-block px-8">
                  {diplomaName || "Estudiante de Rincón Zen"}
                </p>

                <p className="text-xs text-natural-text-muted leading-relaxed max-w-md mx-auto">
                  Ha completado íntegramente las siete clases de la formación{" "}
                  <strong className="text-natural-dark">
                    Gokuikaiden: Maestría en Reiki Tradicional Japonés
                  </strong>
                  , acreditando comprensión de los cinco principios (Gokai), los símbolos sagrados, el arte de la presencia, la pedagogía responsable y la ética del Shihan.
                </p>

                {shihanCommitment.trim() && (
                  <div className="bg-white/80 border border-[#C29B38]/25 rounded-2xl p-4 max-w-md mx-auto text-left">
                    <span className="text-[9px] font-mono uppercase tracking-wider text-[#C29B38] font-bold block mb-1">
                      Propósito del Shihan:
                    </span>
                    <p className="text-xs italic text-natural-dark leading-relaxed">
                      &ldquo;{shihanCommitment.trim()}&rdquo;
                    </p>
                  </div>
                )}

                <div className="pt-8 grid grid-cols-2 gap-8 border-t border-[#C29B38]/20 max-w-sm mx-auto">
                  <div className="text-center space-y-1">
                    <span className="text-[10px] font-mono text-natural-text-muted/65 uppercase tracking-wider block">
                      Maestra Transmisora
                    </span>
                    <span className="text-xs font-serif font-bold text-natural-dark block">
                      Marina
                    </span>
                    <span className="text-[9px] text-[#5ba27f] font-bold block">
                      Rincón Zen
                    </span>
                  </div>
                  <div className="text-center space-y-1">
                    <span className="text-[10px] font-mono text-natural-text-muted/65 uppercase tracking-wider block">
                      Graduación
                    </span>
                    <span className="text-xs font-serif font-bold text-natural-dark block">
                      2026
                    </span>
                    <span className="text-[9px] text-[#5ba27f] font-bold block">
                      Gokuikaiden Tradicional
                    </span>
                  </div>
                </div>

                <div className="pt-6 flex flex-col sm:flex-row justify-center gap-3 print:hidden">
                  <button
                    onClick={() => window.print()}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-natural-primary text-white hover:bg-natural-primary/95 font-semibold text-xs rounded-xl shadow transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Imprimir Diploma</span>
                  </button>
                  <button
                    onClick={() => setViewingDiploma(false)}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-natural-cream text-natural-dark hover:bg-natural-sand font-semibold text-xs rounded-xl transition shadow-2xs"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                    <span>Volver a Evaluación</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b pb-4 border-natural-border print:hidden">
                <div className="flex items-center gap-3">
                  <Award className="w-6 h-6 text-natural-primary" />
                  <h3 className="text-xl sm:text-2xl font-serif text-natural-dark font-bold">
                    Grado de Maestro — Evaluación Final de Maestría
                  </h3>
                </div>
                <span className="text-[10px] px-2.5 py-0.5 bg-[#5ba27f]/10 text-natural-primary rounded-md uppercase tracking-wider font-mono font-semibold">
                  Graduación Shihan
                </span>
              </div>

              <div className="bg-gradient-to-br from-natural-eggshell to-natural-cream/50 p-6 rounded-3xl border border-natural-border shadow-3xs space-y-2">
                <h4 className="font-serif text-sm font-bold text-natural-primary flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-natural-secondary" />
                  <span>Cierre Integral de Gokuikaiden</span>
                </h4>
                <p className="text-xs text-natural-text-muted leading-relaxed">
                  Completá esta evaluación integradora sobre el rol del Shihan, la pedagogía por niveles, la presencia y la ética de la enseñanza para habilitar tu Diploma Oficial de Graduación.
                </p>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-natural-border shadow-3xs space-y-6">
                {quizSubmitted ? (
                  <div className="space-y-6 animate-fade-in">
                    <div className="p-6 rounded-3xl border text-center space-y-3 bg-natural-eggshell/60 border-natural-border">
                      <p className="text-xs uppercase tracking-widest font-mono font-bold text-natural-primary">
                        TU RESULTADO FINAL
                      </p>
                      <div className="text-4xl font-serif font-extrabold text-natural-dark">
                        {quizScore} de {CLASS7_QUIZ_QUESTIONS.length} correctas
                      </div>
                      <p className="text-xs text-natural-text-muted leading-relaxed max-w-md mx-auto">
                        {quizPassed
                          ? "¡Felicitaciones! Completaste el camino de Gokuikaiden. Escribí tu propósito como Shihan y tu nombre completo para emitir tu Diploma Oficial."
                          : "Necesitás al menos 5 respuestas correctas para habilitar el diploma oficial. Revisá las explicaciones e intentá nuevamente."}
                      </p>
                    </div>

                    <div className="space-y-4">
                      {CLASS7_QUIZ_QUESTIONS.map((q) => {
                        const ansIdx = quizAnswers[q.id];
                        const isCorrect = ansIdx === q.correctIndex;
                        return (
                          <div
                            key={q.id}
                            className={`p-4 rounded-2xl border text-xs leading-relaxed space-y-2 ${
                              isCorrect
                                ? "bg-green-50/40 border-green-200"
                                : "bg-red-50/40 border-red-200"
                            }`}
                          >
                            <div className="flex items-start gap-2">
                              <span className="text-base">{isCorrect ? "✅" : "❌"}</span>
                              <div>
                                <p className="font-bold text-natural-dark">{q.question}</p>
                                <p className="text-natural-text-muted mt-1">
                                  Tu respuesta:{" "}
                                  <strong className="text-natural-dark">
                                    {q.options[ansIdx] || "Ninguna"}
                                  </strong>
                                </p>
                                {!isCorrect && (
                                  <p className="text-natural-text-muted">
                                    Respuesta correcta:{" "}
                                    <strong className="text-green-700">
                                      {q.options[q.correctIndex]}
                                    </strong>
                                  </p>
                                )}
                                <p className="text-[11px] text-natural-primary italic mt-2">
                                  💡 Explicación: {q.explanation}
                                </p>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {quizPassed && (
                      <div className="bg-gradient-to-br from-natural-cream/70 to-natural-sand/50 p-6 rounded-3xl border border-natural-border space-y-4">
                        <div className="text-center space-y-1">
                          <h5 className="font-serif text-sm font-bold text-natural-dark">
                            Compromiso del Shihan y Diploma Oficial
                          </h5>
                          <p className="text-xs text-natural-text-muted max-w-lg mx-auto">
                            Podés escribir una frase personal sobre cómo querés honrar la enseñanza de Reiki, junto con tu nombre completo para el diploma.
                          </p>
                        </div>

                        <div className="max-w-lg mx-auto space-y-3">
                          <textarea
                            rows={2}
                            value={shihanCommitment}
                            onChange={(e) => setShihanCommitment(e.target.value)}
                            placeholder="Propósito personal como Shihan (opcional, aparecerá en tu diploma)..."
                            className="w-full p-2.5 rounded-xl border border-natural-border text-xs bg-white text-natural-dark focus:outline-none focus:border-natural-primary"
                          />
                          <div className="flex flex-col sm:flex-row gap-2">
                            <input
                              type="text"
                              placeholder="Tu Nombre Completo"
                              value={diplomaName}
                              onChange={(e) => setDiplomaName(e.target.value)}
                              className="flex-1 p-2.5 rounded-xl border border-natural-border text-xs bg-white text-natural-dark focus:outline-none focus:border-natural-primary"
                            />
                            <button
                              type="button"
                              onClick={() => setViewingDiploma(true)}
                              className="px-4 py-2.5 bg-natural-primary text-white rounded-xl text-xs font-bold hover:bg-natural-primary/95 transition-colors"
                            >
                              Ver Diploma Oficial
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="flex justify-start border-t border-natural-border/60 pt-4">
                      <button
                        type="button"
                        onClick={() => {
                          setQuizAnswers({});
                          setQuizSubmitted(false);
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 bg-natural-cream hover:bg-natural-sand rounded-xl text-xs font-semibold text-natural-dark transition shadow-2xs"
                      >
                        <RotateCw className="w-3.5 h-3.5" />
                        <span>Volver a Intentar Evaluación</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <p className="text-xs text-natural-text-muted leading-relaxed">
                      Respondé estas 6 preguntas finales de integración para recibir tu Diploma de Grado Shihan:
                    </p>

                    <div className="space-y-6">
                      {CLASS7_QUIZ_QUESTIONS.map((q, qIdx) => (
                        <div key={q.id} className="space-y-2.5">
                          <div className="flex items-start gap-2">
                            <span className="w-5 h-5 rounded-full bg-natural-cream text-natural-primary text-[10px] font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                              {qIdx + 1}
                            </span>
                            <h5 className="text-xs font-bold text-natural-dark leading-snug">
                              {q.question}
                            </h5>
                          </div>
                          <div className="grid grid-cols-1 gap-2 pl-7">
                            {q.options.map((option, oIdx) => {
                              const isSelected = quizAnswers[q.id] === oIdx;
                              return (
                                <button
                                  type="button"
                                  key={oIdx}
                                  onClick={() =>
                                    setQuizAnswers((prev) => ({ ...prev, [q.id]: oIdx }))
                                  }
                                  className={`w-full text-left p-3 rounded-xl border text-xs leading-normal transition-all ${
                                    isSelected
                                      ? "bg-natural-secondary/15 text-natural-primary border-natural-primary font-medium"
                                      : "bg-natural-bg/50 border-natural-border hover:bg-natural-cream hover:border-natural-primary/30 text-natural-dark/90"
                                  }`}
                                >
                                  {option}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-end border-t border-natural-border/60 pt-4">
                      <button
                        type="button"
                        disabled={CLASS7_QUIZ_QUESTIONS.some(
                          (q) => quizAnswers[q.id] === undefined
                        )}
                        onClick={() => setQuizSubmitted(true)}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-natural-primary text-white rounded-xl text-xs font-semibold hover:bg-natural-primary/95 transition-colors shadow-sm disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        <span>Enviar Evaluación Final</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex justify-start items-center pt-4 border-t border-natural-border print:hidden">
                <button
                  onClick={() => onNavigateTab("c7_videos")}
                  className="inline-flex items-center space-x-1 px-4 py-2 bg-natural-cream hover:bg-natural-sand rounded-xl text-xs font-semibold text-natural-dark transition shadow-2xs"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Volver</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
};
