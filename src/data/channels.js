// Реалистичные данные каналов системы вещания
export const ASTRA_CHANNELS = [
  { name: 'ПЕРВЫЙ КАНАЛ HD', bitrate: 8000, udp: '239.71.91.67:1234', cc: 0 },
  { name: 'BOLLYWOOD', bitrate: 4100, udp: '239.71.91.125:1234', cc: 0 },
  { name: 'VIJU+MEGAHIT', bitrate: 3600, udp: '239.71.91.63:1234', cc: 1 },
  { name: 'VIJU+PREMIERE', bitrate: 3500, udp: '239.71.91.64:1234', cc: 0 },
  { name: 'UFC TV HD', bitrate: 7100, udp: '239.71.91.72:1234', cc: 0 },
  { name: 'КИНОПРЕМЬЕРА HD', bitrate: 3400, udp: '239.71.91.66:1234', cc: 0 },
  { name: 'SCI-FI', bitrate: 2500, udp: '239.71.91.97:1234', cc: 0 },
  { name: 'НТВ-СТИЛЬ', bitrate: 1500, udp: '239.71.91.7:1234', cc: 0 },
  { name: 'NATIONAL GEOGRAPHIC HD', bitrate: 2100, udp: '239.72.1.6:1234', cc: 2 },
  { name: 'NAT GEO WILD HD', bitrate: 4200, udp: '239.71.91.73:1234', cc: 0 },
  { name: 'АНТ', bitrate: 5800, udp: '239.71.91.10:1234', cc: 0 },
  { name: 'АНТ-МУЗЫКА', bitrate: 1800, udp: '239.71.91.11:1234', cc: 0 },
  { name: 'АНТ-ОИЛА HD', bitrate: 6200, udp: '239.71.91.12:1234', cc: 0 },
  { name: 'АНТ-COMEDY', bitrate: 4600, udp: '239.71.91.13:1234', cc: 1 },
  { name: 'АНТ-КИНО HD', bitrate: 7400, udp: '239.71.91.14:1234', cc: 0 },
  { name: 'АНТ-ОЛАМ HD', bitrate: 5500, udp: '239.71.91.15:1234', cc: 0 },
  { name: 'АНТ-ПРЕМИУМ HD', bitrate: 6800, udp: '239.71.91.16:1234', cc: 0 },
  { name: 'АНТ-СЕРИАЛ', bitrate: 3900, udp: '239.71.91.17:1234', cc: 0 },
  { name: 'АНТ-ШАШМАКОМ', bitrate: 1200, udp: '239.71.91.18:1234', cc: 0 },
  { name: 'БОЛЬШАЯ АЗИЯ 80', bitrate: 2800, udp: '239.71.91.19:1234', cc: 0 },
  { name: 'Red HD', bitrate: 5100, udp: '239.71.91.20:1234', cc: 0 },
  { name: 'Sci-Fi 80', bitrate: 2400, udp: '239.71.91.21:1234', cc: 0 },
  { name: '5 КАНАЛ 80', bitrate: 3200, udp: '239.71.91.22:1234', cc: 0 },
  { name: '7 СИТОРА HD', bitrate: 5900, udp: '239.71.91.23:1234', cc: 0 },
  { name: 'АВТО 24 80', bitrate: 1600, udp: '239.71.91.24:1234', cc: 0 },
  { name: 'АЗИЯ HD', bitrate: 6400, udp: '239.71.91.25:1234', cc: 0 },
  { name: 'GEM DRAMA', bitrate: 3700, udp: '239.71.91.26:1234', cc: 0 },
  { name: 'GEM FILM', bitrate: 4800, udp: '239.71.91.27:1234', cc: 0 },
  { name: 'GEM KIDS', bitrate: 2200, udp: '239.71.91.28:1234', cc: 0 },
  { name: 'GEM TV', bitrate: 3300, udp: '239.71.91.29:1234', cc: 0 },
  { name: 'KINOTEATR', bitrate: 5600, udp: '239.71.91.30:1234', cc: 0 },
  { name: 'NAVO', bitrate: 2700, udp: '239.71.91.31:1234', cc: 0 },
  { name: 'PMC HD', bitrate: 6100, udp: '239.71.91.32:1234', cc: 0 },
]

export const MUX_INPUTS = [
  { id: 1, programs: [], pids: 0, tables: false },
  { id: 2, programs: [], pids: 0, tables: false },
  {
    id: 3,
    programs: [
      'GEM DRAMA', 'GEM FILM', 'GEM KIDS', 'GEM TV',
      'KINOTEATR', 'NAVO', 'PMC HD', 'АНТ-СЕРИАЛ',
      'ИНДИЙСКОЕ КИНО', 'ЛЮБИМОЕ КИНО', 'МИР СЕРИАЛА', 'ОХОТА И РЫБАЛКА'
    ],
    pids: 37,
    tables: true,
  },
  {
    id: 4,
    programs: [
      'ANT BISNES', 'DISCOVERY', 'DISCOVERY ID', 'ISTORIYA',
      'Setanta_2', 'tv-1', 'TV1000 ACTION', 'VIASAT HISTORY'
    ],
    pids: 26,
    tables: true,
  },
  { id: 5, programs: [], pids: 0, tables: false },
  { id: 6, programs: [], pids: 0, tables: false },
  { id: 7, programs: [], pids: 0, tables: false },
]

export const MUX_OUTPUT = [
  'KINOTEATR', 'NAVO', 'PMC HD', 'АНТ-СЕРИАЛ HD',
  'ИНДИЙСКОЕ КИНО', 'ЛЮБИМОЕ КИНО', 'МИР СЕРИАЛА', 'ОХОТА И РЫБАЛКА',
  'АНТ-БИЗНЕС HD', 'DISCOVERY ID', 'ИСТОРИЯ', 'GEM DRAMA',
  'GEM KIDS', 'GEM TV', 'SPORT PREMIUM 1 HD', 'GEM FILM',
  'TV1000 ACTION', 'VIASAT HISTORY', 'DISCOVERY CHANNEL', 'SETANTA SPORT 2 HD',
]

export const MUX_DEVICES = [
  { id: 191, type: 'mux', name: 'Мультиплексор 8-ASI № 191' },
  { id: 192, type: 'mux', name: 'Мультиплексор 8-ASI № 192' },
  { id: 238, type: 'mux', name: 'Мультиплексор 8-ASI № 238' },
  { id: 253, type: 'mux', name: 'Мультиплексор 8-ASI № 253' },
  { id: 254, type: 'mux', name: 'Мультиплексор 8-ASI № 254' },
  { id: 276, type: 'mux', name: 'Мультиплексор 8-ASI № 276', active: true },
  { id: 277, type: 'mux', name: 'Мультиплексор 8-ASI № 277' },
  { id: 279, type: 'mux', name: 'Мультиплексор 8-ASI № 279' },
  { id: 288, type: 'mux', name: 'Мультиплексор 8-ASI № 288' },
  { id: 296, type: 'mux', name: 'Мультиплексор 8-ASI № 296' },
  { id: 932, type: 'streamer', name: 'Стример 10-входовый № 932' },
  {
    id: 810004, type: 'control', name: 'Плата управления 6-портовая № 810004',
    tcp: '192.168.2.81:31145',
    devices: [
      { port: 1, type: 'Модулятор DVB-S/S2/T (OEM)' },
      { port: 2, type: 'Модулятор DVB-S/S2/T (OEM)' },
    ],
  },
  {
    id: 810011, type: 'control', name: 'Плата управления 6-портовая № 810011',
    devices: [
      { port: 1, type: 'Модулятор DVB-S/S2 MiniMod (OEM)' },
      { port: 2, type: 'Модулятор DVB-S/S2 MiniMod (OEM)' },
    ],
  },
  {
    id: 810048, type: 'control', name: 'Плата управления 6-портовая № 810048',
    devices: [
      { port: 1, type: 'Модулятор DVB-S/S2/T Neo (OEM)', sn: '160189' },
      { port: 2, type: 'Модулятор DVB-S/S2/T Neo (OEM)', sn: '160188' },
    ],
  },
  {
    id: 810060, type: 'control', name: 'Плата управления 6-портовая № 810060',
    devices: [
      { port: 1, type: 'Модулятор DVB-S/S2/T Neo (OEM)', sn: '140054' },
      { port: 2, type: 'Модулятор DVB-S/S2/T Neo (OEM)', sn: '140057' },
    ],
  },
  { id: 1100000932, type: 'streamer', name: 'Стример 10-входовый № 1100000932' },
]

export const SCRAMBLER_PROGRAMS = [
  { num: 1, name: 'Mosfilm', russian: 'МОСФИЛЬМ', provider: 'Orion Express', pmt: 257 },
  { num: 2, name: 'NTV HIT', russian: 'НТВ ХИТ', provider: 'Orion Express', pmt: 1606 },
  { num: 3, name: 'GEM-RIVER', russian: 'GEM RIVER', provider: 'No provider', pmt: 1700 },
  { num: 4, name: 'START WORLD', russian: 'START WORLD', provider: 'No provider', pmt: 507 },
  { num: 5, name: 'JIVI AKTIVNO', russian: 'ЖИВИ АКТИВНО HD', provider: 'No provider', pmt: 914 },
  { num: 6, name: 'KARUCEL', russian: 'КАРУСЕЛЬ', provider: 'Orion Express', pmt: 115 },
  { num: 7, name: 'DA VINCI KIDS', russian: 'DA VINCI', provider: 'Orion Express', pmt: 432 },
  { num: 8, name: 'Russkiy Roman', russian: 'РУССКИЙ РОМАН', provider: 'Orion Express', pmt: 415 },
  { num: 9, name: 'CTC KIDS', russian: 'CTC KIDS', provider: 'Orion Express', pmt: 1325 },
  { num: 10, name: 'TV-3', russian: 'VIJU TV1000', provider: 'Orion Epress', pmt: 977 },
  { num: 11, name: 'TV1000', russian: 'ИЗВЕСТИЯ', provider: 'No provider', pmt: 1600 },
  { num: 12, name: 'aaaaaЕаЛааЦ', russian: 'NICK JR', provider: 'AREF', pmt: 709 },
  { num: 13, name: 'EXTREME SPORT', russian: 'EXTREME SPORT', provider: 'Orion Express', pmt: 1304 },
  { num: 14, name: 'Milliy TV', russian: 'MILLIY TV', provider: 'CRRT', pmt: 911 },
  { num: 15, name: 'Nick Jr.', russian: 'TB-3', provider: 'Orion Epress', pmt: 1111 },
]

export const WK_INPUT_STREAMS = [
  { ch: 1, name: 'CH1_DATA/Module_239.71.91.67:1234', prog: '1/1', actual: 8.0, max: 8.0, status: 'locked' },
  { ch: 2, name: 'CH2_DATA/Module_239.71.91.125:1234', prog: '1/1', actual: 4.1, max: 4.6, status: 'locked' },
  { ch: 3, name: 'CH3_DATA/Module_239.71.91.73:1234', prog: '0', actual: 4.2, max: 4.6, status: 'locked' },
  { ch: 4, name: 'CH4_DATA/Module_239.71.91.66:1234', prog: '1/1', actual: 3.4, max: 3.4, status: 'locked' },
  { ch: 5, name: 'CH5_DATA/Module_239.71.91.63:1234', prog: '1/1', actual: 3.6, max: 3.6, status: 'locked' },
  { ch: 6, name: 'CH6_DATA/Module_239.71.91.97:1234', prog: '1/1', actual: 2.5, max: 2.5, status: 'locked' },
  { ch: 7, name: 'CH7_DATA/Module_239.71.91.64:1234', prog: '1/1', actual: 3.5, max: 3.5, status: 'locked' },
  { ch: 8, name: 'CH8_DATA/Module_239.71.91.72:1234', prog: '1/1', actual: 7.1, max: 7.1, status: 'locked' },
  { ch: 9, name: 'CH9_DATA/Module_239.71.91.7:1234', prog: '1/1', actual: 1.5, max: 1.5, status: 'locked' },
  { ch: 10, name: 'CH10_DATA/Module_239.72.1.6:1234', prog: '0', actual: 2.1, max: 2.2, status: 'locked' },
  { ch: 11, name: 'CH11_DATA/Module_225.25.25.25:1234', prog: '0', actual: 0.0, max: 0.0, status: 'lose' },
]

export const WK_OUTPUT_PROGRAMS = [
  { num: 1, name: 'ПЕРВЫЙ КАНАЛ HD', from: 'CH1_DATA', pid: 513 },
  { num: 2, name: 'BOLLYWOOD', from: 'CH2_DATA', pid: 1000 },
  { num: 3, name: 'VIJU+MEGAHIT', from: 'CH5_DATA', pid: 302 },
  { num: 4, name: 'VIJU+PREMIERE', from: 'CH7_DATA', pid: 301 },
  { num: 5, name: 'UFC TV HD', from: 'CH8_DATA', pid: 1 },
  { num: 6, name: 'КИНОПРЕМЬЕРА HD', from: 'CH4_DATA', pid: 514 },
  { num: 7, name: 'SCI-FI', from: 'CH6_DATA', pid: 214 },
  { num: 8, name: 'НТВ-СТИЛЬ', from: 'CH9_DATA', pid: 403 },
  { num: 9, name: 'NATIONAL GEOGRAPHIC HD', from: 'CH10_DATA', pid: 0 },
  { num: 10, name: 'NAT GEO WILD HD', from: 'CH3_DATA', pid: 0 },
]

// 32 несущие модулятора WK
export const WK_MODULATOR_CARRIERS = Array.from({ length: 32 }, (_, i) => ({
  num: i + 1,
  frequency: 650 + i * 8,
  constellation: '256 QAM',
  symbolRate: 6875,
  gainOffset: 0.0,
  status: i < 13 ? 'active' : 'inactive',
  bitActual: i < 13 ? +(35 + Math.random() * 12).toFixed(1) : +(0.1 + Math.random() * 0.5).toFixed(1),
  bitMax: 50.7,
}))

// 32 IP стрима для WK
export const WK_IP_STREAMS = Array.from({ length: 32 }, (_, i) => ({
  num: i + 1,
  ip: '224.2.2.2',
  port: 2010 + i,
  protocol: 'UDP',
  pktLen: 7,
  nullFilter: false,
  data1: i >= 3 && i <= 12,
  data2: false,
  status: i < 10 ? 'active' : 'inactive',
  bitActual: i < 10 ? +(33 + Math.random() * 14).toFixed(1) : +(0.1 + Math.random() * 0.4).toFixed(1),
  bitMax: 50.7,
}))

export const SCRAMBLER_IP_INPUTS = [
  { id: 1, ip: '224.2.2.16', port: 1234, status: 'active' },
  { id: 2, ip: '224.2.2.17', port: 1234, status: 'active' },
  { id: 3, ip: '224.2.2.82', port: 1234, status: 'active' },
  { id: 4, ip: '224.2.2.29', port: 2123, status: 'active' },
]

export const INITIAL_LOG = [
  { time: '09:41:15', block: 'ASTRA', type: 'INFO', message: 'Поток CH1_DATA запущен, битрейт 8.0 Mbit/s' },
  { time: '09:41:18', block: 'Мукс', type: 'INFO', message: 'Выходной поток TS1 активен, 20 программ' },
  { time: '09:42:03', block: 'Скремблер', type: 'INFO', message: 'CAS CONNECTED, SCG=5, RTT=4ms' },
  { time: '09:42:15', block: 'WK-3332', type: 'WARNING', message: 'IP Stream #14: битрейт 0.2 Mbit/s (ниже нормы)' },
  { time: '09:43:01', block: 'DVB-S2', type: 'INFO', message: 'RF Output активен, 54.96% заполнение' },
  { time: '09:43:30', block: 'EPG', type: 'INFO', message: 'Загрузка расписания на 8 суток завершена' },
  { time: '09:44:12', block: 'Дескин', type: 'INFO', message: 'CAM модули: 4 активных, режим Conax' },
  { time: '09:45:00', block: 'Спутник', type: 'INFO', message: 'Сигнал стабилен, MER 14.2 dB, BER 1e-8' },
]
