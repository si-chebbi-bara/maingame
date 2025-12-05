"use client"

import { motion } from "framer-motion"
import type { Boss } from "@/lib/game-data"
import { Eye, Apple, ThumbsDown, Package, X, Scale, CreditCard, Skull, Zap } from "lucide-react"

interface EvilMainframeProps {
  boss: Boss
  health: number
  maxHealth: number
  isFlashing: boolean
  isAttacking: boolean
}

const BossIcon = ({ type, color }: { type: string; color: string }) => {
  const iconProps = { className: "w-10 h-10 md:w-14 md:h-14", style: { color } }

  switch (type) {
    case "microsoft":
      return (
        <div className="grid grid-cols-2 gap-0.5 w-10 h-10 md:w-14 md:h-14">
          <div className="bg-[#F25022] rounded-sm" />
          <div className="bg-[#7FBA00] rounded-sm" />
          <div className="bg-[#00A4EF] rounded-sm" />
          <div className="bg-[#FFB900] rounded-sm" />
        </div>
      )
    case "google":
      return <Eye {...iconProps} />
    case "apple":
      return <Apple {...iconProps} />
    case "facebook":
      return <ThumbsDown {...iconProps} />
    case "amazon":
      return <Package {...iconProps} />
    case "twitter":
      return <X {...iconProps} />
    case "oracle":
      return <Scale {...iconProps} />
    case "adobe":
      return <CreditCard {...iconProps} />
    default:
      return <Skull {...iconProps} />
  }
}

export function EvilMainframe({ boss, health, maxHealth, isFlashing, isAttacking }: EvilMainframeProps) {
  const healthPercent = (health / maxHealth) * 100

  return (
    <motion.div
      className="relative"
      animate={isAttacking ? { x: [0, -8, 8, -8, 8, 0] } : {}}
      transition={{ duration: 0.4 }}
      style={{
        transformStyle: "preserve-3d",
        perspective: "1000px",
      }}
    >
      <motion.div
        className="relative"
        animate={{
          rotateY: isAttacking ? [0, -5, 5, 0] : 0,
          scale: isFlashing ? [1, 1.05, 1] : 1,
        }}
        transition={{ duration: 0.5 }}
        style={{
          transformStyle: "preserve-3d",
        }}
      >
        {/* Main corporate tower - dark menacing design */}
        <div
          className="w-52 md:w-72 h-48 md:h-60 relative overflow-hidden"
          style={{
            background: `linear-gradient(180deg, ${boss.secondaryColor} 0%, #0a0a0a 50%, #000 100%)`,
            borderRadius: "4px",
            boxShadow: isFlashing
              ? `0 0 60px ${boss.color}80, 0 0 120px ${boss.color}40, inset 0 0 30px ${boss.color}20`
              : `0 20px 60px rgba(0,0,0,0.8), 0 0 40px ${boss.color}20`,
            border: `1px solid ${boss.color}40`,
            transform: "translateZ(0)",
          }}
        >
          {/* Glowing top edge */}
          <div
            className="absolute top-0 left-0 right-0 h-1"
            style={{
              background: `linear-gradient(90deg, transparent, ${boss.color}, transparent)`,
              boxShadow: `0 0 20px ${boss.color}`,
            }}
          />

          {/* Corporate logo/icon area */}
          <div className="absolute top-6 left-1/2 -translate-x-1/2">
            <motion.div
              className="w-20 h-20 md:w-24 md:h-24 rounded-lg flex items-center justify-center relative"
              style={{
                background: `radial-gradient(circle, ${boss.secondaryColor}40 0%, transparent 70%)`,
                boxShadow: isFlashing
                  ? `0 0 40px ${boss.color}, inset 0 0 20px ${boss.color}40`
                  : `0 0 20px ${boss.color}60, inset 0 0 10px ${boss.color}20`,
              }}
              animate={{
                boxShadow: isAttacking
                  ? [`0 0 20px ${boss.color}60`, `0 0 50px ${boss.color}`, `0 0 20px ${boss.color}60`]
                  : `0 0 20px ${boss.color}60`,
              }}
              transition={{ duration: 0.3, repeat: isAttacking ? 3 : 0 }}
            >
              <BossIcon type={boss.type} color={boss.color} />

              {/* Pulsing ring around icon */}
              <motion.div
                className="absolute inset-0 rounded-lg border-2"
                style={{ borderColor: boss.color }}
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 0, 0.5],
                }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
              />
            </motion.div>
          </div>

          {/* Data streams - vertical lines */}
          <div className="absolute inset-0 overflow-hidden opacity-30">
            {Array.from({ length: 12 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-px h-full"
                style={{
                  left: `${8 + i * 8}%`,
                  background: `linear-gradient(180deg, transparent, ${boss.color}, transparent)`,
                }}
                animate={{
                  y: ["-100%", "100%"],
                }}
                transition={{
                  duration: 2 + Math.random() * 2,
                  repeat: Number.POSITIVE_INFINITY,
                  delay: Math.random() * 2,
                }}
              />
            ))}
          </div>

          {/* Menacing "face" - two glowing eyes */}
          <div className="absolute top-32 md:top-36 left-1/2 -translate-x-1/2 flex gap-8 md:gap-12">
            {[0, 1].map((i) => (
              <motion.div
                key={i}
                className="w-4 h-2 md:w-6 md:h-3 rounded-full"
                style={{
                  background: boss.color,
                  boxShadow: `0 0 15px ${boss.color}, 0 0 30px ${boss.color}80`,
                }}
                animate={{
                  scaleX: isAttacking ? [1, 0.3, 1] : [1, 0.8, 1],
                  opacity: [0.8, 1, 0.8],
                }}
                transition={{
                  duration: isAttacking ? 0.2 : 2,
                  repeat: Number.POSITIVE_INFINITY,
                }}
              />
            ))}
          </div>

          {/* Warning stripes at bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-8 overflow-hidden">
            <div
              className="h-full w-[200%]"
              style={{
                background: `repeating-linear-gradient(45deg, ${boss.color}20, ${boss.color}20 10px, transparent 10px, transparent 20px)`,
              }}
            />
          </div>

          {/* Tagline display */}
          <div className="absolute bottom-10 left-0 right-0 overflow-hidden h-6 flex items-center">
            <motion.div
              className="whitespace-nowrap text-[8px] md:text-[10px] font-mono"
              style={{ color: boss.color }}
              animate={{ x: [200, -400] }}
              transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            >
              {`>>> ${boss.tagline} >>> ${boss.attack.name} >>> `.repeat(3)}
            </motion.div>
          </div>

          {/* Side accent lights */}
          {[0, 1].map((side) => (
            <div key={side} className="absolute top-0 bottom-0 w-1" style={{ [side === 0 ? "left" : "right"]: 0 }}>
              {Array.from({ length: 8 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="h-[12.5%] w-full"
                  style={{ background: boss.color }}
                  animate={{ opacity: [0.2, 0.8, 0.2] }}
                  transition={{
                    duration: 1,
                    repeat: Number.POSITIVE_INFINITY,
                    delay: i * 0.1,
                  }}
                />
              ))}
            </div>
          ))}
        </div>

        {/* 3D base/shadow */}
        <div
          className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-56 md:w-80 h-4"
          style={{
            background: `radial-gradient(ellipse, ${boss.color}40 0%, transparent 70%)`,
            filter: "blur(8px)",
          }}
        />
      </motion.div>

      {/* Boss name plate */}
      <div className="mt-4 text-center">
        <motion.div
          className="text-base md:text-xl font-black tracking-wider"
          style={{
            color: boss.color,
            textShadow: `0 0 20px ${boss.color}80, 0 0 40px ${boss.color}40`,
          }}
          animate={isAttacking ? { scale: [1, 1.1, 1] } : {}}
        >
          {boss.name}
        </motion.div>
        <div className="text-[9px] md:text-xs text-zinc-500 mt-1 font-medium tracking-wide">{boss.subtitle}</div>

        {/* Attack indicator */}
        {isAttacking && (
          <motion.div
            className="flex items-center justify-center gap-1 mt-2"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Zap className="w-3 h-3" style={{ color: boss.color }} />
            <span className="text-[8px] md:text-[10px] font-bold" style={{ color: boss.color }}>
              {boss.attack.name}
            </span>
            <Zap className="w-3 h-3" style={{ color: boss.color }} />
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}
