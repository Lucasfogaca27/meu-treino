"use client";
import { useState } from "react";

const workoutData = {
  Segunda: {
    label: "PEITO + TRÍCEPS",
    emoji: "💪",
    color: "#FF4D1C",
    tag: "Empurrar",
    rest: false,
    duration: "~1h20",
    focus: "Sobrecarga progressiva no supino — sinergia de empurrar",
    cardio: null,
    exercises: [
      { name: "Voador", sets: "4", reps: "15-12-10-8", method: "Pirâmide", obs: "Aquecimento ativo do peitoral" },
      { name: "Supino Reto com Barra", sets: "4", reps: "6–8", method: "Carga máxima", obs: "Exercício principal — máxima tensão mecânica" },
      { name: "Supino Inclinado com Halteres", sets: "4", reps: "8–10", method: "Carga máxima", obs: "Feixe clavicular — volume de massa" },
      { name: "Supino Declinado Máquina", sets: "3", reps: "10–12", method: "Carga máxima", obs: "Feixe esternal inferior" },
      { name: "Paralelas com Carga", sets: "3", reps: "Falha controlada", method: "Intensidade", obs: "Finalizador de peito + ativação de tríceps" },
      { name: "Tríceps Pulley Corda", sets: "4", reps: "10–12", method: "Carga máxima", obs: "Cabeça lateral — pump e definição" },
      { name: "Tríceps Francês Máquina", sets: "3", reps: "8–10", method: "Carga máxima", obs: "Cabeça longa — massa do tríceps" },
    ],
  },
  Terça: {
    label: "COSTAS + BÍCEPS",
    emoji: "🏋️",
    color: "#1C8FFF",
    tag: "Puxar",
    rest: false,
    duration: "~1h15",
    focus: "Amplitude + contração — espessura e largura das costas",
    cardio: "Opcional 20–30 min zona 2 após o treino",
    exercises: [
      { name: "Barra Fixa com Carga", sets: "4", reps: "6–8", method: "Carga máxima", obs: "Largura do dorsal — exercício rei de costas" },
      { name: "Remada Curvada com Barra", sets: "4", reps: "8–10", method: "Carga máxima", obs: "Espessura das costas" },
      { name: "Pulley Frente Pegada Aberta", sets: "4", reps: "8–10", method: "Carga máxima", obs: "Dorsais + bíceps como auxiliar" },
      { name: "Remada Unilateral Halter", sets: "3", reps: "10 cada lado", method: "Carga máxima", obs: "Correção de assimetrias" },
      { name: "Rosca Direta Barra W", sets: "3", reps: "8–10", method: "Carga máxima", obs: "Base de massa do bíceps" },
      { name: "Rosca Scott", sets: "3", reps: "8–10", method: "Carga máxima", obs: "Pico do bíceps — isolamento total" },
      { name: "Rosca Martelo Alternada", sets: "3", reps: "8–10", method: "Carga máxima", obs: "Braquial + volume do braço" },
    ],
  },
  Quarta: {
    label: "DESCANSO ou CARDIO",
    emoji: "🧘",
    color: "#6B7280",
    tag: "Recuperação",
    rest: true,
    duration: "~1h",
    focus: "O músculo cresce no descanso — não subestime esse dia",
    cardio: null,
    exercises: [
      { name: "Caminhada inclinada ou Bike leve", sets: "—", reps: "30–60 min", method: "Zona 2", obs: "Cardio de baixo impacto — preserva massa muscular" },
      { name: "Alongamento e Mobilidade", sets: "—", reps: "15–20 min", method: "Ativo", obs: "Foco em quadril, ombros e coluna torácica" },
    ],
  },
  Quinta: {
    label: "PERNA",
    emoji: "🦵",
    color: "#10B981",
    tag: "⚠️ Patela adaptado",
    rest: false,
    duration: "~1h25",
    focus: "Adaptado para patela — sem agachamento livre e avanço",
    cardio: null,
    patela: true,
    exercises: [
      { name: "Leg Press 45°", sets: "4", reps: "10–12", method: "Carga máxima", obs: "⚠️ Pés altos e largos — reduz stress na patela" },
      { name: "Hack Squat ou Agachamento Goblet", sets: "3", reps: "10–12", method: "Carga máxima", obs: "⚠️ Amplitude controlada — joelho estável" },
      { name: "Cadeira Extensora (0–60° apenas)", sets: "3", reps: "12–15 + parcial", method: "Carga máxima", obs: "⚠️ Nunca estenda além de 60° — protege a patela" },
      { name: "Stiff com Barra", sets: "4", reps: "8–10", method: "Carga máxima", obs: "Posteriores + glúteo — sem restrição" },
      { name: "Mesa Flexora", sets: "3", reps: "12–15", method: "Carga máxima", obs: "Isquiotibiais — sem restrição" },
      { name: "Cadeira Abdutora", sets: "3", reps: "15–20", method: "Carga máxima", obs: "Glúteo médio + estabilidade do joelho" },
      { name: "Panturrilha em Pé", sets: "4", reps: "15–20", method: "Carga máxima", obs: "Volume alto para hipertrofia de panturrilha" },
    ],
  },
  Sexta: {
    label: "OMBRO + TRAPÉZIO",
    emoji: "🔥",
    color: "#A855F7",
    tag: "Membros superiores",
    rest: false,
    duration: "~1h15",
    focus: "Deltoide completo — foco em largura e volume dos ombros",
    cardio: "Opcional 20–30 min zona 2 após o treino",
    exercises: [
      { name: "Desenvolvimento com Halteres", sets: "4", reps: "8–10", method: "Carga máxima", obs: "Base de massa do ombro" },
      { name: "Elevação Lateral Cross (triângulo)", sets: "4", reps: "12–15", method: "Carga máxima", obs: "Feixe lateral — largura do ombro" },
      { name: "Elevação Lateral Halteres", sets: "3", reps: "12–15", method: "Carga máxima", obs: "Volume extra no feixe lateral" },
      { name: "Crucifixo Invertido Máquina", sets: "3", reps: "12–15", method: "Carga máxima", obs: "Deltoide posterior + saúde do manguito" },
      { name: "Encolhimento Barra ou Halteres", sets: "3", reps: "15", method: "Carga máxima", obs: "Trapézio — espessura do pescoço e ombro" },
    ],
  },
  Sábado: {
    label: "CARDIO + ABDÔMEN",
    emoji: "⚡",
    color: "#F59E0B",
    tag: "Condicionamento",
    rest: false,
    duration: "~1h",
    focus: "Zona 2 preserva massa — core forte estabiliza todos os exercícios",
    cardio: null,
    exercises: [
      { name: "Cardio Zona 2 (bike, esteira, elíptico)", sets: "—", reps: "40–60 min", method: "Moderado", obs: "Frequência cardíaca 60–70% — preserva massa muscular" },
      { name: "Prancha Abdominal", sets: "3", reps: "30–60 seg", method: "Isométrico", obs: "Core estabilizador" },
      { name: "Abdominal Paralela", sets: "3", reps: "15–20", method: "Controlado", obs: "Região baixa do abdômen" },
      { name: "Oblíquo Solo", sets: "3", reps: "15–20", method: "Cada lado", obs: "Definição lateral do core" },
    ],
  },
  Domingo: {
    label: "DESCANSO TOTAL",
    emoji: "😴",
    color: "#374151",
    tag: "Recuperação",
    rest: true,
    duration: "—",
    focus: "Síntese proteica acontece no repouso — esse dia é parte do treino",
    cardio: null,
    exercises: [],
  },
};

const days = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"];

const methodColors = {
  "Pirâmide": "#FF4D1C",
  "Carga máxima": "#1C8FFF",
  "Intensidade": "#A855F7",
  "Zona 2": "#10B981",
  "Moderado": "#10B981",
  "Isométrico": "#F59E0B",
  "Controlado": "#F59E0B",
  "Cada lado": "#F59E0B",
  "Ativo": "#6B7280",
  "—": "#374151",
};

export default function WorkoutPlan() {
  const [active, setActive] = useState("Segunda");
  const day = workoutData[active];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#080810",
      fontFamily: "'DM Sans', 'Segoe UI', system-ui, sans-serif",
      color: "#E8E8F0",
      paddingBottom: 80,
    }}>
      {/* Header */}
      <div style={{
        padding: "40px 20px 28px",
        textAlign: "center",
        borderBottom: "1px solid #ffffff08",
        background: "linear-gradient(180deg, #0f0f1e 0%, #080810 100%)",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
          background: `radial-gradient(ellipse at 50% 0%, ${day.color}18 0%, transparent 70%)`,
          transition: "background 0.5s ease",
          pointerEvents: "none",
        }} />
        <div style={{ position: "relative" }}>
          <div style={{
            display: "inline-block",
            fontSize: 11, letterSpacing: 4,
            color: "#444", textTransform: "uppercase",
            marginBottom: 10, fontWeight: 600,
          }}>
            Plano de Treino · Hipertrofia
          </div>
          <h1 style={{
            fontSize: 26, fontWeight: 900,
            margin: "0 0 6px", letterSpacing: -1, color: "#fff",
          }}>
            GANHO DE MASSA
          </h1>
          <p style={{ color: "#444", fontSize: 12, margin: 0, letterSpacing: 2, textTransform: "uppercase" }}>
            Intermediário · Foco membros superiores · Patela adaptado
          </p>
        </div>
      </div>

      {/* Day Tabs */}
      <div style={{
        display: "flex", overflowX: "auto",
        padding: "16px 16px 0", gap: 6,
        scrollbarWidth: "none", msOverflowStyle: "none",
      }}>
        {days.map((d) => {
          const isActive = d === active;
          const c = workoutData[d].color;
          return (
            <button key={d} onClick={() => setActive(d)} style={{
              flexShrink: 0, padding: "7px 14px", borderRadius: 99,
              border: isActive ? `1.5px solid ${c}` : "1.5px solid #1a1a2a",
              background: isActive ? `${c}18` : "transparent",
              color: isActive ? c : "#444",
              fontWeight: isActive ? 700 : 500,
              fontSize: 12, cursor: "pointer",
              transition: "all 0.2s", whiteSpace: "nowrap", letterSpacing: 0.5,
            }}>
              {workoutData[d].emoji} {d}
            </button>
          );
        })}
      </div>

      <div style={{ padding: "16px 16px 0" }}>

        {/* Day Hero */}
        <div style={{
          borderRadius: 20, padding: "20px", marginBottom: 12,
          background: `linear-gradient(135deg, ${day.color}14 0%, #0f0f1e 100%)`,
          border: `1px solid ${day.color}25`,
          position: "relative", overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", right: -20, top: -20,
            fontSize: 80, opacity: 0.07, lineHeight: 1,
          }}>{day.emoji}</div>
          <div style={{ position: "relative" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10, flexWrap: "wrap", gap: 8 }}>
              <div>
                <div style={{ fontSize: 11, color: day.color, letterSpacing: 3, textTransform: "uppercase", fontWeight: 700, marginBottom: 4 }}>
                  {active}-feira
                </div>
                <div style={{ fontSize: 20, fontWeight: 900, color: "#fff", letterSpacing: -0.5 }}>
                  {day.label}
                </div>
              </div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                <span style={{
                  background: `${day.color}20`, color: day.color,
                  padding: "4px 10px", borderRadius: 99, fontSize: 11, fontWeight: 700,
                }}>{day.tag}</span>
                {day.duration !== "—" && (
                  <span style={{
                    background: "#ffffff08", color: "#666",
                    padding: "4px 10px", borderRadius: 99, fontSize: 11,
                  }}>⏱ {day.duration}</span>
                )}
              </div>
            </div>
            <div style={{
              fontSize: 12, color: "#666", lineHeight: 1.5,
              paddingTop: 10, borderTop: `1px solid ${day.color}15`,
            }}>
              🎯 {day.focus}
            </div>
          </div>
        </div>

        {/* Cardio optional banner */}
        {day.cardio && (
          <div style={{
            background: "#0f1a10", border: "1px solid #10B98130",
            borderRadius: 12, padding: "10px 14px", marginBottom: 12,
            display: "flex", alignItems: "center", gap: 8,
            fontSize: 12, color: "#10B981",
          }}>
            <span>🏃</span>
            <span><strong>Cardio opcional:</strong> {day.cardio}</span>
          </div>
        )}

        {/* Exercises */}
        {day.exercises.length > 0 ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {day.exercises.map((ex, i) => (
              <div key={i} style={{
                background: "#0f0f1a", borderRadius: 14,
                padding: "14px 16px", border: "1px solid #1a1a2a",
                display: "flex", gap: 14, alignItems: "flex-start",
              }}>
                <div style={{
                  width: 30, height: 30, borderRadius: 8,
                  background: `${day.color}15`, color: day.color,
                  fontWeight: 800, fontSize: 13,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  flexShrink: 0, border: `1px solid ${day.color}25`,
                }}>
                  {ex.sets === "—" ? "→" : i + 1}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 6, color: "#e0e0f0" }}>
                    {ex.name}
                  </div>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 6 }}>
                    {ex.sets !== "—" && (
                      <span style={{
                        background: "#1a1a2a", padding: "2px 9px",
                        borderRadius: 99, fontSize: 11, color: "#888",
                      }}>{ex.sets} séries</span>
                    )}
                    <span style={{
                      background: `${day.color}18`, color: day.color,
                      padding: "2px 9px", borderRadius: 99, fontSize: 11, fontWeight: 700,
                    }}>{ex.reps}</span>
                    <span style={{
                      background: `${methodColors[ex.method] || "#333"}15`,
                      color: methodColors[ex.method] || "#888",
                      padding: "2px 9px", borderRadius: 99, fontSize: 11,
                    }}>{ex.method}</span>
                  </div>
                  <div style={{ fontSize: 11, color: "#555", lineHeight: 1.4 }}>{ex.obs}</div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: "center", padding: "48px 24px", color: "#333", fontSize: 15 }}>
            😴 Descanso total — sono e alimentação fazem parte do treino
          </div>
        )}

        {/* Rest protocol tips */}
        {!day.rest && day.exercises.length > 0 && (
          <div style={{
            marginTop: 12, background: "#0e0e0a",
            borderRadius: 14, padding: "14px 16px", border: "1px solid #2a2a10",
          }}>
            <div style={{ fontSize: 11, color: "#F59E0B", fontWeight: 700, marginBottom: 8, letterSpacing: 2, textTransform: "uppercase" }}>
              💡 Protocolo de Descanso
            </div>
            <div style={{ fontSize: 12, color: "#666", lineHeight: 1.8 }}>
              • Compostos pesados (supino, remada, desenvolvimento): <strong style={{ color: "#aaa" }}>2–3 min</strong><br />
              • Isolados (rosca, elevação lateral, extensora): <strong style={{ color: "#aaa" }}>60–90 seg</strong><br />
              • Progrida carga quando completar todas as reps do intervalo<br />
              • Última série sempre próxima da falha muscular
            </div>
          </div>
        )}

        {/* Patela warning */}
        {active === "Quinta" && (
          <div style={{
            marginTop: 10, background: "#1a0808",
            borderRadius: 14, padding: "14px 16px", border: "1px solid #4a1a1a",
          }}>
            <div style={{ fontSize: 11, color: "#EF4444", fontWeight: 700, marginBottom: 8, letterSpacing: 2, textTransform: "uppercase" }}>
              ⚠️ Protocolo Patela
            </div>
            <div style={{ fontSize: 12, color: "#666", lineHeight: 1.8 }}>
              • Aqueça o joelho: <strong style={{ color: "#aaa" }}>5–10 min de bike leve</strong> antes de qualquer exercício<br />
              • Leg press: pés sempre na parte alta da plataforma<br />
              • Cadeira extensora: amplitude máxima de 60° — nunca estenda totalmente<br />
              • Ao sentir dor ou desconforto no joelho, pare imediatamente<br />
              • Consulte um fisioterapeuta para ajuste individual
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
