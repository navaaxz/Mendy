import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Lock, Heart } from "lucide-react";
import TextHeart from "./components/TextHeart";
import mendy from "./assets/mendy.jpg";


const Typewriter = ({ text, delay = 35, onComplete }: {
  text: string; delay?: number; onComplete?: () => void;
}) => {
  const [out, setOut] = useState("");
  useEffect(() => {
    if (out.length < text.length) {
      const t = setTimeout(() => setOut(text.slice(0, out.length + 1)), delay);
      return () => clearTimeout(t);
    } else onComplete?.();
  }, [out, text, delay, onComplete]);
  return <span className="font-mono">{out}</span>;
};

export default function App() {
  const [stage, setStage] = useState<"console" | "reveal">("console");
  const [done, setDone] = useState(false);
  const [session, setSession] = useState(0);

  const reveal = useCallback(() => {
    if (done) setStage("reveal");
  }, [done]);

  return (
    <div onClick={reveal}
      className="relative min-h-screen overflow-hidden bg-gradient-to-b from-black via-[#09050b] to-[#14050d] flex items-center justify-center text-white">
      <div className="absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-500/10 blur-[180px]" />
      </div>

      {Array.from({ length: 40 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-pink-400/20"
          style={{
            width: 2 + Math.random() * 4,
            height: 2 + Math.random() * 4,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`
          }}
          animate={{ y: [0, -20, 0], opacity: [0.2, 1, 0.2] }}
          transition={{ repeat: Infinity, duration: 2 + Math.random() * 4 }}
        />
      ))}

      <AnimatePresence mode="wait">
        {stage === "console" ? (
          <motion.div
            key="c"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="relative z-10 w-full max-w-2xl rounded-3xl border border-pink-500/20 bg-white/5 backdrop-blur-xl p-10 shadow-2xl">
            <h1 className="font-mono text-pink-300 text-xl mb-8">De tu navita</h1>

            <div className="space-y-3 text-sm">
              <div>{">"} <Typewriter
                key={stage}
                text="Inicializando protocolo de recuerdos..."
              /></div>

              <div>{">"} <Typewriter key={stage} text="Buscando momentos felices..." /></div>

              <div>{">"} <Typewriter key={stage} text="Verificando sentimientos..." /></div>

              <div className="text-green-400">
                {">"} <Typewriter
                  text="Acceso concedido."
                  onComplete={() => setDone(true)}
                />
              </div>
            </div>

            {done && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-10">
                <button
                  onClick={(e) => { e.stopPropagation(); setStage("reveal"); }}
                  className="group px-8 py-4 rounded-xl border border-pink-400/30 bg-pink-500/10 hover:bg-pink-500/20 transition flex items-center gap-3 shadow-lg">
                  <Lock size={18} />
                  <span className="uppercase tracking-[0.2em] text-xs">Abrir mi corazón</span>
                </button>
              </motion.div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="r"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative w-full h-screen flex items-center justify-center">
            <TextHeart />

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 5, y: 0 }}
              transition={{ delay: 6, duration: 1 }}
              className="mt-3
w-[90%]
max-w-4xl
max-h-[80vh]
overflow-y-auto
mx-auto
rounded-2xl
border border-pink-400/30
bg-black/35
backdrop-blur-md
px-8
py-6
text-center
text-base
md:text-lg
leading-8
font-medium
text-white
shadow-[0_0_40px_rgba(255,20,147,.35)]">
              <Heart className="mx-auto text-pink-400 mb-4" size={42} />
              <h2 className="text-4xl font-bold text-pink-300">Para Mi Mendy </h2>
              <p className="mt-8 max-w-3xl mx-auto text-left text-white/90 leading-9">
                Gracias por aparecer en mi vida. Cada momento contigo hace que incluso los días más normales sean especiales. Te amo con cada letra de la palabra y no hay un solo día en el que no agradezca por tenerte a mi lado...Eres lo mejor que me ha pasado y no quiero que te vayas nunca..En este corto tiempo que estamos juntos me he dado cuenta de lo enamorado que estoy de ti, de lo feliz que me siento con solo verte, abrazarte y acariciar tus cachetitos que te dije que me encantan..Me encantas como no tienes idea, me haces sentir una tranquilidad y una felicidad que nunca antes había sentido..claro eso siempre cuando no me haces drama jajaja..Quiero que sepas que no quiero buscar a alguien más, porque yo quiero intentarlo contigo hasta que nos salga bien..Quiero que seas tú con quien viva los momentos más bonitos, con quien supere los difíciles y con quien construya un montón de recuerdos que duren toda la vida..Gracias por escucharme, por hacerme sonreír incluso cuando no tengo el mejor día, por apoyarme y por demostrarme que el amor también se encuentra en los pequeños detalles..Contigo aprendí que sentirse amado es una de las sensaciones más bonitas que existen..Prometo seguir esforzándome por hacerte feliz, cuidarte, respetarte y darte siempre lo mejor de mí..Quiero estar contigo en tus mejores momentos, pero también en los más difíciles, porque una relación se construye estando presentes en cada etapa.A veces me pongo a pensar en todo lo que hemos vivido en tan poco tiempo y me emociona imaginar todo lo que aún nos falta por vivir..Sueño con seguir celebrando muchos meses más a tu lado, reírnos por tonterías, abrazarte cuando lo necesites y seguir enamorándome de ti cada día un poquito más..Y sí... te juro que algún día me casaré contigo, porque cuando pienso en mi futuro, no puedo imaginarlo sin ti. Quiero que seas mi compañera de vida, mi lugar seguro y la persona con la que comparta todos mis sueños.Felices 2 meses, mi Mendy.  Gracias por hacer de estos dos meses los más bonitos que he vivido. Espero que esto sea solo el comienzo de una historia muy larga, porque si de algo estoy seguro es que quiero seguir escribiéndola contigo. Te amo muchísimo, hoy, mañana y siempre..
              </p>

              <button
                onClick={() => {
                  setDone(false);
                  setStage("console");
                }}
                className="mt-10 text-xs uppercase tracking-[0.3em] text-pink-200 hover:text-white transition">
                Volver
              </button>
            </motion.div>

            <motion.img
              src={mendy}
              alt="Mendy"
              initial={{
                opacity: 0,
                scale: 0.7,
                y: 30
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0
              }}
              transition={{
                delay: 14.5,
                duration: 4.2
              }}
              className="
    relative
    z-50
    mx-auto
    mt-10
    w-120
    h-120
    rounded-3xl
    object-cover
    border-4
    border-pink-400/40
    shadow-[0_0_45px_rgba(255,80,120,.45)]
  "
            />

            <div className="absolute top-8 left-8 text-[10px] font-mono text-white/20">
              STATUS: IN LOVE<br />
              SINCE: 2 Meses<br />
              TARGET: MENDY
            </div>

            <div className="absolute bottom-8 right-8 text-[10px] font-mono text-white/20">
              MISSION // MAKE HER SMILE
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
