import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { INITIAL_LOG } from '../data/channels.js'

const BLOCK_LABELS = {
  satellite: 'Спутник',
  astra: 'ASTRA',
  deskin: 'Дескин',
  mux: 'Мукс',
  scrambler: 'Скремблер',
  wk3332: 'WK-3332',
  dvbS2: 'DVB-S2',
  air: 'Эфир',
}

const DOWNSTREAM = {
  satellite: ['astra', 'deskin', 'mux', 'scrambler', 'wk3332', 'dvbS2', 'air'],
  astra: ['deskin', 'mux', 'scrambler', 'wk3332', 'dvbS2', 'air'],
  deskin: ['mux', 'scrambler', 'wk3332', 'dvbS2', 'air'],
  mux: ['scrambler', 'wk3332', 'dvbS2', 'air'],
  scrambler: ['wk3332', 'dvbS2', 'air'],
  wk3332: ['dvbS2', 'air'],
  dvbS2: ['air'],
  air: [],
}

function nowTimestamp() {
  const d = new Date()
  return d.toTimeString().slice(0, 8)
}

function clamp(v, min, max) {
  return Math.min(max, Math.max(min, v))
}

const initialState = {
  running: true,
  startedAt: Date.now(),
  health: 98,
  totalChannels: 20,
  totalBitrate: 71.3,
  uptimeSeconds: 0,

  blocks: {
    satellite: { status: 'online', frequency: 11760.0, symbolRate: 32000, mer: 14.2, ber: 1e-8 },
    astra: { status: 'online', channels: 33, bitrate: 180000 },
    deskin: { status: 'online', cas: 'Conax', activeCAM: 4 },
    mux: { status: 'online', programs: 20, fillPercent: 82, totalBitrate: 41.6, maxBitrate: 50.7 },
    scrambler: { status: 'online', ecmgConnected: true, emmgConnected: true, rtt: 4 },
    wk3332: { status: 'online', activeStreams: 10, totalStreams: 32, payload: 41.6 },
    dvbS2: { status: 'online', payloadPercent: 54.96, rfOutput: true, totalDataRate: 71.299, payloadRate: 39.192 },
    air: { status: 'online', channels: 20, mer: 14.2, ber: 1e-8 },
  },

  log: [...INITIAL_LOG].reverse(),
  bitrateHistory: Array.from({ length: 30 }, () => 71.3),
}

let intervalId = null

export const useSimulation = create(
  persist(
    (set, get) => ({
      ...initialState,

      addLog: (block, type, message) => {
        const entry = { time: nowTimestamp(), block: BLOCK_LABELS[block] || block, type, message }
        set((state) => ({ log: [entry, ...state.log].slice(0, 300) }))
      },

      tick: () => {
        const state = get()
        if (!state.running) return

        const blocks = { ...state.blocks }

        // Колебания битрейтов
        const drift = (Math.random() - 0.5) * 0.1
        const newTotal = clamp(+(state.totalBitrate + drift).toFixed(2), 65, 78)

        const muxFill = clamp(+(blocks.mux.fillPercent + (Math.random() - 0.5) * 1).toFixed(1), 70, 92)
        blocks.mux = { ...blocks.mux, fillPercent: muxFill, totalBitrate: +(muxFill * 0.507).toFixed(1) }

        const dvbPayload = clamp(+(blocks.dvbS2.payloadPercent + (Math.random() - 0.5) * 0.6).toFixed(2), 45, 68)
        blocks.dvbS2 = {
          ...blocks.dvbS2,
          payloadPercent: dvbPayload,
          payloadRate: +(blocks.dvbS2.totalDataRate * dvbPayload / 100).toFixed(3),
        }

        blocks.scrambler = {
          ...blocks.scrambler,
          rtt: clamp(blocks.scrambler.rtt + Math.round((Math.random() - 0.5) * 2), 2, 12),
        }

        blocks.satellite = {
          ...blocks.satellite,
          mer: +(clamp(blocks.satellite.mer + (Math.random() - 0.5) * 0.1, 13.5, 15.0)).toFixed(2),
        }

        const history = [...state.bitrateHistory, newTotal].slice(-30)

        // Health: расчёт на основе статусов
        const statuses = Object.values(blocks).map((b) => b.status)
        const errors = statuses.filter((s) => s === 'error').length
        const warnings = statuses.filter((s) => s === 'warning').length
        const health = clamp(100 - errors * 25 - warnings * 8, 0, 100)

        set({
          totalBitrate: newTotal,
          blocks,
          bitrateHistory: history,
          health,
          uptimeSeconds: Math.floor((Date.now() - state.startedAt) / 1000),
        })
      },

      startTicker: () => {
        if (intervalId) return
        intervalId = setInterval(() => get().tick(), 2200)
      },

      stopTicker: () => {
        if (intervalId) clearInterval(intervalId)
        intervalId = null
      },

      toggleRunning: () => {
        const running = !get().running
        set({ running })
        get().addLog('air', 'INFO', running ? 'Симуляция запущена' : 'Симуляция приостановлена')
      },

      injectFault: () => {
        const candidates = ['astra', 'deskin', 'mux', 'scrambler', 'wk3332', 'dvbS2']
        const target = candidates[Math.floor(Math.random() * candidates.length)]
        const blocks = { ...get().blocks }
        blocks[target] = { ...blocks[target], status: 'error' }
        for (const ds of DOWNSTREAM[target]) {
          if (blocks[ds].status === 'online') {
            blocks[ds] = { ...blocks[ds], status: 'warning' }
          }
        }
        set({ blocks })
        get().addLog(target, 'ERROR', `Сбой в блоке "${BLOCK_LABELS[target]}" — downstream получили предупреждение`)
      },

      injectFaultOn: (target) => {
        const blocks = { ...get().blocks }
        blocks[target] = { ...blocks[target], status: 'error' }
        for (const ds of DOWNSTREAM[target] || []) {
          if (blocks[ds].status === 'online') blocks[ds] = { ...blocks[ds], status: 'warning' }
        }
        set({ blocks })
        get().addLog(target, 'ERROR', `Принудительный сбой в "${BLOCK_LABELS[target]}"`)
      },

      reset: () => {
        const blocks = { ...get().blocks }
        for (const k of Object.keys(blocks)) {
          blocks[k] = { ...blocks[k], status: 'online' }
        }
        set({ blocks, health: 98 })
        get().addLog('air', 'INFO', 'Состояние сброшено в норму')
      },

      setBlockField: (block, field, value) => {
        const blocks = { ...get().blocks }
        blocks[block] = { ...blocks[block], [field]: value }
        set({ blocks })
      },

      clearLog: () => set({ log: [] }),
    }),
    {
      name: 'broadcastlab-state',
      partialize: (state) => ({
        blocks: state.blocks,
        log: state.log.slice(0, 100),
      }),
    },
  ),
)

export const blockLabel = (key) => BLOCK_LABELS[key] || key
