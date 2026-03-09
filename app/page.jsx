"use client";
import { useState } from "react";

const workoutData = {
  Segunda: {
    label: "PEITO + TRÍCEPS",
    emoji: "💪",
    color: "#E8572A",
    rest: false,
    focus: "Empurrar — Sobrecarga progressiva no supino",
    exercises: [
      { name: "Supino Reto com Barra", sets: "4", reps: "6–10", obs: "Exercício principal — foco em carga máxima" },
      { name: "Supino Inclinado com Halteres", sets: "3", reps: "8–12", obs: "Enfatiza feixe clavicular" },
      { name: "Crossover / Fly na Polia", sets: "3", reps: "12–15", obs: "Isolamento + pump final" },
      { name: "Tríceps Francês com Halter", sets: "3", reps: "8–12", obs: "Massa na cabeça longa — mais confortável para cotovelo e ombro" },
      { name: "Tríceps Pulley (corda ou barra)", sets: "3", reps: "10–15", obs: "Finalizador com pump" },
    ],
  },
  Terça: {
    label: "COSTAS + BÍCEPS",
    emoji: "🏋️",
    color: "#2A7BE8",
    rest: false,
    focus: "Puxar — Priorizando amplitude e contração",
    exercises: [
      { name: "Remada Baixa na Polia", sets: "4", reps: "8–12", obs: "Espessura das costas com ótima contração no final do movimento" },
      { name: "Remada Curvada com Barra", sets: "4", reps: "6–10", obs: "Espessura das costas" },
      { name: "Pulldown (pegada fechada ou aberta)", sets: "3", reps: "10–12", obs: "Largura do dorsal" },
      { name: "Remada Unilateral com Halter", sets: "3", reps: "10–12", obs: "Correção de assimetrias" },
      { name: "Rosca Direta com Barra", sets: "3", reps: "8–10", obs: "Carga máxima no bíceps" },
      { name: "Rosca Martelo", sets: "3", reps: "10–12", obs: "Braquial + volume do braço" },
    ],
  },
  Quarta: {
    label: "DESCANSO ou CARDIO LEVE",
    emoji: "🧘",
    color: "#5A5A7A",
    rest: true,
    focus: "Recuperação ativa — essencial para hipertrofia",
    exercises: [
      { name: "Caminhada inclinada na esteira", sets: "—", reps: "30–45 min", obs: "Cardio de baixo impacto, preserva massa" },
      { name: "Alongamento e mobilidade", sets: "—", reps: "15–20 min", obs: "Foco em quadril, ombros e torácica" },
    ],
  },
  Quinta: {
    label: "PERNA",
    emoji: "🦵",
    color: "#27AE60",
    rest: false,
    focus: "Adaptado para patela — sem impacto excessivo no joelho",
    exercises: [
      { name: "Leg Press 45°", sets: "4", reps: "8–12", obs: "⚠️ Pés altos e largos — menos stress na patela" },
      { name: "Hack Squat ou Agachamento Goblet", sets: "3", reps: "10–12", obs: "⚠️ Amplitude controlada, joelho estável" },
      { name: "Cadeira Extensora (parcial)", sets: "3", reps: "12–15", obs: "⚠️ Apenas 0–60° de extensão para proteger patela" },
      { name: "Mesa Flexora / Leg Curl", sets: "4", reps: "10–12", obs: "Isquiotibiais — sem restrição" },
      { name: "Stiff com Barra", sets: "3", reps: "10–12", obs: "Posteriores de coxa + glúteo — barra permite maior carga" },
      { name: "Panturrilha no Leg Press ou Smith", sets: "4", reps: "15–20", obs: "Volume alto para hipertrofia de panturrilha" },
    ],
  },
  Sexta: {
    label: "OMBRO + BÍCEPS (Bis)",
    emoji: "🔥",
    color: "#9B59B6",
    rest: false,
    focus: "Deltoide completo + volume extra em bíceps",
    exercises: [
      { name: "Desenvolvimento com Halteres", sets: "4", reps: "8–10", obs: "Base para massa no ombro" },
      { name: "Elevação Lateral (cabo ou halter)", sets: "4", reps: "12–15", obs: "Feixe lateral — largura do ombro" },
      { name: "Elevação Frontal (bilateral)", sets: "3", reps: "12", obs: "Feixe anterior — ambos os braços juntos" },
      { name: "Crucifixo Invertido / Face Pull", sets: "3", reps: "15", obs: "Posterior + saúde do manguito" },
      { name: "Rosca Scott", sets: "3", reps: "8–10", obs: "Pico do bíceps" },
      { name: "Rosca Concentrada", sets: "3", reps: "12", obs: "Isolamento e pump" },
    ],
  },
  Sábado: {
    label: "CARDIO + ABDÔMEN",
    emoji: "⚡",
    color: "#E8A22A",
    rest: false,
    focus: "Condicionamento + core forte",
    exercises: [
      { name: "Cardio moderado (bike, esteira, elíptico)", sets: "—", reps: "40–60 min", obs: "Zona 2 — preserva massa muscular" },
      { name: "Prancha Abdominal", sets: "3", reps: "30–60 seg", obs: "Core estabilizador" },
      { name: "Crunch na Polia (cabo)", sets: "3", reps: "15–20", obs: "Resistência progressiva" },
      { name: "Elevação de Pernas", sets: "3", reps: "12–15", obs: "Região baixa do abdômen" },
      { name: "Oblíquos (prancha lateral ou cabo)", sets: "3", reps: "12 cada lado", obs: "Definição lateral" },
    ],
  },
  Domingo: {
    label: "DESCANSO TOTAL",
    emoji: "😴",
    color: "#3D3D5C",
    rest: true,
    focus: "O músculo cresce no descanso — não pule esse dia!",
    exercises: [],
  },
};

const days = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"];

export default function WorkoutPlan() {
  const [active, setActive] = useState("Segunda");
  const day = workoutData[active];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0D0D14",
      fontFamily: "'Segoe UI', system-ui, sans-serif",
      color: "#E8E8F0",
      padding: "0 0 60px 0",
    }}>
      {/* Header */}
      <div style={{
        background: `linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)`,
        borderBottom: "1px solid #2a2a3e",
        padding: "32px 24px 24px",
        textAlign: "center",
      }}>
        <div style={{ fontSize: 13, letterSpacing: 4, color: "#888", textTransform: "uppercase", marginBottom: 8 }}>
          Plano de Treino
        </div>
        <h1 style={{
          fontSize: 28,
          fontWeight: 800,
          margin: 0,
          background: "linear-gradient(90deg, #E8572A, #E8A22A)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          letterSpacing: -1,
        }}>
          HIPERTROFIA & GANHO DE MASSA
        </h1>
        <p style={{ color: "#777", fontSize: 13, margin: "8px 0 0", letterSpacing: 1 }}>
          Intermediário · Patela adaptado · 6 dias/semana
        </p>
      </div>

      {/* Day Selector */}
      <div style={{
        display: "flex",
        overflowX: "auto",
        padding: "16px 16px 0",
        gap: 8,
        scrollbarWidth: "none",
      }}>
        {days.map((d) => {
          const isActive = d === active;
          const c = workoutData[d].color;
          return (
            <button
              key={d}
              onClick={() => setActive(d)}
              style={{
                flexShrink: 0,
                padding: "8px 16px",
                borderRadius: 99,
                border: isActive ? `2px solid ${c}` : "2px solid #2a2a3e",
                background: isActive ? `${c}22` : "transparent",
                color: isActive ? c : "#666",
                fontWeight: isActive ? 700 : 500,
                fontSize: 13,
                cursor: "pointer",
                transition: "all 0.2s",
                whiteSpace: "nowrap",
              }}
            >
              {workoutData[d].emoji} {d}
            </button>
          );
        })}
      </div>

      {/* Day Card */}
      <div style={{ padding: "20px 16px 0" }}>
        {/* Day Header */}
        <div style={{
          background: "#16162a",
          borderRadius: 16,
          padding: "20px 20px 16px",
          marginBottom: 12,
          borderLeft: `4px solid ${day.color}`,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
            <span style={{ fontSize: 28 }}>{day.emoji}</span>
            <div>
              <div style={{ fontSize: 11, color: "#666", letterSpacing: 3, textTransform: "uppercase" }}>{active}-feira</div>
              <div style={{ fontSize: 18, fontWeight: 800, color: day.color, letterSpacing: -0.5 }}>{day.label}</div>
            </div>
          </div>
          <div style={{
            background: "#0D0D1A",
            borderRadius: 8,
            padding: "8px 12px",
            fontSize: 12,
            color: "#aaa",
            borderLeft: `2px solid ${day.color}55`,
          }}>
            🎯 {day.focus}
          </div>
        </div>

        {/* Exercises */}
        {day.exercises.length > 0 ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {day.exercises.map((ex, i) => (
              <div key={i} style={{
                background: "#13132280",
                borderRadius: 12,
                padding: "14px 16px",
                border: "1px solid #2a2a3e",
                display: "flex",
                gap: 14,
                alignItems: "flex-start",
              }}>
                <div style={{
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  background: `${day.color}22`,
                  color: day.color,
                  fontWeight: 800,
                  fontSize: 14,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}>
                  {i + 1}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>{ex.name}</div>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 4 }}>
                    {ex.sets !== "—" && (
                      <span style={{
                        background: "#1e1e30",
                        padding: "2px 10px",
                        borderRadius: 99,
                        fontSize: 12,
                        color: "#bbb",
                      }}>
                        {ex.sets} séries
                      </span>
                    )}
                    <span style={{
                      background: `${day.color}22`,
                      padding: "2px 10px",
                      borderRadius: 99,
                      fontSize: 12,
                      color: day.color,
                      fontWeight: 600,
                    }}>
                      {ex.reps} reps
                    </span>
                  </div>
                  <div style={{ fontSize: 12, color: "#666" }}>{ex.obs}</div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{
            textAlign: "center",
            padding: "48px 24px",
            color: "#555",
            fontSize: 15,
          }}>
            😴 Descanso total — sono e alimentação são parte do treino!
          </div>
        )}

        {/* Tips */}
        {!day.rest && (
          <div style={{
            marginTop: 16,
            background: "#1a1a0a",
            borderRadius: 12,
            padding: "14px 16px",
            border: "1px solid #3a3a1a",
          }}>
            <div style={{ fontSize: 12, color: "#E8A22A", fontWeight: 700, marginBottom: 6, letterSpacing: 1 }}>
              💡 DICAS PARA HIPERTROFIA
            </div>
            <div style={{ fontSize: 12, color: "#888", lineHeight: 1.7 }}>
              • Descanso entre séries: <strong style={{ color: "#ccc" }}>90s–2min</strong> para compostos, <strong style={{ color: "#ccc" }}>60s</strong> para isolados<br />
              • Progrida carga a cada semana (+1–2kg quando completar todas as reps)<br />
              • Última série sempre próxima da falha muscular<br />
              • Hidratação: mínimo <strong style={{ color: "#ccc" }}>35ml/kg</strong> de peso corporal
            </div>
          </div>
        )}

        {active === "Quinta" && (
          <div style={{
            marginTop: 12,
            background: "#1a0a0a",
            borderRadius: 12,
            padding: "14px 16px",
            border: "1px solid #4a1a1a",
          }}>
            <div style={{ fontSize: 12, color: "#E85757", fontWeight: 700, marginBottom: 6, letterSpacing: 1 }}>
              ⚠️ ATENÇÃO — PATELA
            </div>
            <div style={{ fontSize: 12, color: "#888", lineHeight: 1.7 }}>
              • Evite agachamento livre com barra e leg press com pés muito baixos<br />
              • Na cadeira extensora: limite a amplitude a 0–60° (não estenda totalmente)<br />
              • Aqueça bem o joelho antes: 5–10 min de bike leve<br />
              • Ao sentir dor no joelho, pare o exercício imediatamente<br />
              • Consulte um fisioterapeuta para ajuste individual dos exercícios
            </div>
          </div>
        )}
      </div>
    </div>
  );
}