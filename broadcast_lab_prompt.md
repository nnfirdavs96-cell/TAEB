# ПРОМТ ДЛЯ CLAUDE CODE
## Проект: BroadcastLab — Интерактивная лаборатория симуляции спутникового ТВ-вещания

---

## ЗАДАЧА

Создай полноценный интерактивный веб-сайт — лабораторию симуляции спутникового ТВ-вещания.
Это учебно-экспериментальная среда где пользователь может настраивать каждый узел цепочки вещания,
менять параметры и наблюдать реакцию всей системы в реальном времени.

**Стек:** React + Vite (или Next.js). Один репозиторий, запускается через `npm run dev`.

---

## ВИЗУАЛЬНЫЙ СТИЛЬ

Минималистичный, чистый, профессиональный. Вдохновение: Linear, Apple, Notion.
- Фон: #F8F9FA или чистый белый #FFFFFF
- Карточки: белые, border: 1px solid #E5E7EB, box-shadow: 0 1px 3px rgba(0,0,0,0.08)
- Акцент: #2563EB (синий)
- Статус online: точка #10B981, warning: #F59E0B, error: #EF4444 (8px)
- Типографика: шрифт чёткий, иерархия размеров строгая
- Цифры/коды: font-family monospace, color #6B7280
- Линии связи: тонкие #D1D5DB с анимированной точкой-пульсом
- Иконки: Lucide outline
- Никаких градиентов, тёмных фонов, ярких акцентов — только воздух и пространство

---

## АРХИТЕКТУРА ПРИЛОЖЕНИЯ

### Маршруты (React Router):
- `/` — главная страница: топология вещания (схема блоков)
- `/astra` — ASTRA Control Panel
- `/deskin` — Дескин (дескремблирование)
- `/mux` — Мукс VCC v2.8.24
- `/scrambler` — Crypton Scrambler COD912IPE-ASI
- `/modulator-wk` — WK-3332 Модулятор/Мукс
- `/modulator-dvb` — Trophy DVB-S2 Модулятор
- `/epg` — EPG сервер
- `/log` — Лог событий системы

---

## ГЛАВНАЯ СТРАНИЦА — ТОПОЛОГИЯ

Горизонтальная схема слева направо:

```
Спутник → ASTRA → Дескин → Мукс (VCC) → Скремблер (Crypton) → WK-3332 → Trophy DVB-S2 → Эфир
```

Каждый блок — белая карточка (160×120px):
- Иконка Lucide outline + название
- Статус-точка (online/warning/error)
- 2-3 ключевых параметра (мелко, серым, моно)
- При клике → переход на страницу этого блока (React Router)

Анимация: движущиеся точки-пульс по линиям связи между блоками.

Шапка (topbar):
- Слева: логотип "BroadcastLab" + версия
- Центр: ▶ Запустить | ⚡ Внести сбой | ↺ Сбросить
- Справа: Каналов: N | Битрейт: N Mbit/s | Здоровье: N% | Время HH:MM:SS

Симуляция:
- Каждые 2-3 сек: колебания битрейта ±50 Kbits/s
- Кнопка "Сбой": случайный блок → error, downstream предупреждают
- Кнопка "Сбросить": всё в норму

---

## СТРАНИЦА /astra — ASTRA CONTROL PANEL

Реплика Astra Control Panel (тёмная тема, как оригинал):

### Навигация сверху:
Dashboard | Sessions | Settings | Log | Help | [поиск] | New Adapter | New Stream

### Основная область — сетка каналов:
Каждый канал — карточка ~180×80px с:
- Название канала (жирный)
- Битрейт (цветная полоска: зелёная норма / жёлтая предупреждение / красная ошибка)
- UDP адрес (мелко)
- Статус CC (если есть)

Реальные каналы из системы (минимум 30):
ПЕРВЫЙ КАНАЛ HD, BOLLYWOOD, VIJU+MEGAHIT, VIJU+PREMIERE, UFC TV HD,
КИНОПРЕМЬЕРА HD, SCI-FI, НТВ-СТИЛЬ, NATIONAL GEOGRAPHIC HD, NAT GEO WILD HD,
АНТ, АНТ-МУЗЫКА, АНТ-ОИЛА HD, АНТ-COMEDY, АНТ-КИНО HD, АНТ-ОЛАМ HD,
АНТ-ПРЕМИУМ HD, АНТ-СЕРИАЛ, АНТ-ШАШМАКОМ, БОЛЬШАЯ АЗИЯ 80,
Red HD, Sci-Fi 80, 5 КАНАЛ 80, 7 СИТОРА HD, АВТО 24 80, АЗИЯ HD,
GEM DRAMA, GEM FILM, GEM KIDS, GEM TV, KINOTEATR, NAVO, PMC HD

Битрейты реалистичные: 1000–8000 Kbits/s, колеблются каждые 2-3 сек.

---

## СТРАНИЦА /mux — МУКС VCC v2.8.24

### Левая панель (дерево устройств, 280px):
```
├─ Мультиплексор 8-ASI № 191
├─ Мультиплексор 8-ASI № 192
├─ Мультиплексор 8-ASI № 238
├─ Мультиплексор 8-ASI № 253
├─ Мультиплексор 8-ASI № 254
├─ Мультиплексор 8-ASI № 276  ← активный
├─ Мультиплексор 8-ASI № 277
├─ Мультиплексор 8-ASI № 279
├─ Мультиплексор 8-ASI № 288
├─ Мультиплексор 8-ASI № 296
├─ Стример 10-входовый № 932
└─ Плата управления 6-портовая № 810004
   Подключение: TCP/IP 192.168.2.81:31145
   └─ Управляемые устройства
      ├─ [1] Модулятор DVB-S/S2/T (OEM)
      └─ [2] Модулятор DVB-S/S2/T (OEM)
└─ Плата управления 6-портовая № 810011
   └─ [1] Модулятор DVB-S/S2 MiniMod (OEM)
   └─ [2] Модулятор DVB-S/S2 MiniMod (OEM)
└─ Плата управления 6-портовая № 810048
   └─ [1] Модулятор DVB-S/S2/T Neo (OEM) № 160189
   └─ [2] Модулятор DVB-S/S2/T Neo (OEM) № 160188
└─ Плата управления 6-портовая № 810060
   └─ [1] Модулятор DVB-S/S2/T Neo (OEM) № 140054
   └─ [2] Модулятор DVB-S/S2/T Neo (OEM) № 140057
└─ Стример 10-входовый № 1100000932
```

### При клике на мультиплексор → вкладки справа:

**[ Список программ ]**

Два столбца:

ЛЕВЫЙ — Входы:
- Вход 1: Программы (0), Таблицы, PID-ы (0), Нулевые пакеты нет
- Вход 2: пустой
- Вход 3: Программы (12):
  🔒 GEM DRAMA (PID-ов 4), 🔒 GEM FILM, 🔒 GEM KIDS, 🔒 GEM TV,
  🔒 KINOTEATR, 🔒 NAVO, 🔒 PMC HD, 🔒 АНТ-СЕРИАЛ,
  🔒 ИНДИЙСКОЕ КИНО, 🔒 ЛЮБИМОЕ КИНО, 🔒 МИР СЕРИАЛА, 🔒 ОХОТА И РЫБАЛКА
  Таблицы, PID-ы (37)
- Вход 4: Программы (8):
  🔒 ANT BISNES, 🔒 DISCOVERY, 🔒 DISCOVERY ID, 🔒 ISTORIYA,
  🔒 Setanta_2, 🔒 tv-1, 🔒 TV1000 ACTION, 🔒 VIASAT HISTORY
  Таблицы, PID-ы (26)
- Вход 5, 6, 7: пустые

ПРАВЫЙ — Выходной поток (20/20):
☑ 🔒 KINOTEATR, ☑ 🔒 NAVO, ☑ 🔒 PMC HD, ☑ 🔒 АНТ-СЕРИАЛ HD,
☑ 🔒 ИНДИЙСКОЕ КИНО, ☑ 🔒 ЛЮБИМОЕ КИНО, ☑ 🔒 МИР СЕРИАЛА, ☑ 🔒 ОХОТА И РЫБАЛКА,
☑ 🔒 АНТ-БИЗНЕС HD, ☑ 🔒 DISCOVERY ID, ☑ 🔒 ИСТОРИЯ, ☑ 🔒 GEM DRAMA,
☑ 🔒 GEM KIDS, ☑ 🔒 GEM TV, ☑ 🔒 SPORT PREMIUM 1 HD, ☑ 🔒 GEM FILM,
☑ 🔒 TV1000 ACTION, ☑ 🔒 VIASAT HISTORY, ☑ 🔒 DISCOVERY CHANNEL, ☑ 🔒 SETANTA SPORT 2 HD

Дополнительные (unmapped) PID-ы (0/0)

Кнопки: Сканирование ▼ | Измерение битрейтов | Переназначение PID-ов

**[ EPG ]**
- Внедрять компоненты EPG: checkbox
- ☑ Информация о текущей/следующей передаче, мсек: input 500
- ☑ Расписание на ближайшие: 8 сут., период: 8000 мсек
- □ Расписание на последующие
- Транслировать расписание: dropdown "начиная с текущей передачи"
- Файл EPG (xmltv): C:\soft\epg.xml + кнопка обзора
- Таблица: Программа на выходе | Программа в файле | PID EPG | Тип EPG | ID потока | ID базовой сети | № программы
  (20 строк с каналами)
- Кнопки: Свойства модуля EPG | По умолчанию | Загрузить EPG в устройство

**[ Общие настройки ]**
- Внедрять таблицы:
  ☑ PAT (25-500 мс): 0
  ☑ PMT (50-500 мс): 0
  ☑ SDT (250-2000 мс): 0
  ☑ TDT (1000-30000 мс): 0
  ☑ TOT (1000-30000 мс): 0
  □ CAT (50-2000 мс): 0
  □ NET-actual (100-10000 мс): 0
  □ NET-other (100-10000 мс): 0
- Настройка выхода: Режим вывода (dropdown), Битрейт бит/с (input)
- Дата и время + кнопка "Установка даты и времени"
- Кнопки: Опросить устройство | По умолчанию | Загрузить в устройство

**[ Сетевые настройки ]**
- IP-адрес устройства: 192.168.2.42
- TCP-порт: 31145
- Маска подсети: 255.255.255.0
- Основной шлюз: 192.168.0.1
- MAC-адрес: 00:42:00:00:01:14

**[ Обновление ПО ]**
- Загрузка ПО: поле имени файла + "Информация о файле" + "Загрузить в устройство"
- Сбор данных для диагностики: кнопка "Сохранить отчёт в файле"

### При клике на ПЛАТУ УПРАВЛЕНИЯ → вкладки:

**[ Сетевые настройки ]**
- IP-адрес: 192.168.2.81, TCP-порт: 31145, Маска: 255.255.255.0
- Шлюз: 192.168.0.1, MAC: 00:81:01:dc:5c:14

**[ Управляемые устройства ]**
- Порт №: dropdown 1-6
- ☑ Устройство подключено
- Тип (Аппаратная платформа): Модулятор DVB-S/S2/T (OEM) (9.1)
- Серийный номер: input
- RS232, Скорость: 115200
- Таблица: # | Устройство | Серийный номер
  1 | Модулятор DVB-S/S2/T (OEM) (9.1) | n/a
  2 | Модулятор DVB-S/S2/T (OEM) (9.1) | n/a
  3-6 | Не подключено |
- Кнопка "Определить все устройства"

**[ Обновление ПО ]**
- Загрузка ПО: имя файла + кнопки
- Устранение неполадок: "Перезагрузить устройство" | "Прервать загрузку"

### При клике на МОДУЛЯТОР → вкладки:

**[ Настройка входа и состояние ]**
- Режим: ○ Тюнер  ● Другой
- Frequency MHz, Symbol rate kSymbols (disabled при режиме "Другой")
- DiS Power, Vertical (13V) / Horizontal (18V), 22kHz Tone
- Состояние: поле статуса

**[ Настройки модулятора ]**
- Тип: ○ DVB-S  ● DVB-S2  ○ DVB-T
- Constellation: 8-PSK (dropdown)
- Symbol rate: 32000 [10-32 000]
- Frame Size: normal (64800)
- FEC (LDPC): 5/6
- Roll-off-Factor: 0.20
- □ Pilots
- Настройки ВЧ выхода:
  ☑ Включить выход
  Частота гетеродина МГц: 10800.000
  Выходная частота МГц: 11760.000
  Ослабление ВЧ дБ: 15
  □ Инвертировать спектр | □ Только несущая

---

## СТРАНИЦА /scrambler — CRYPTON SCRAMBLER COD912IPE-ASI

### Левая навигация (вертикальная, 160px):
Outputs | IP input | Service filtering | CAS | EPG | Settings | Support | Help

### [ Outputs ]
Вкладки: ASI Output 1 | ASI Output 2 | ASI Output 3 | ASI Output 4
Для каждого:
- TS Speed, kbps: input (45000)
- Channel on/off: checkbox (☑)
- Кнопка "Save"

### [ IP input ]
Вкладка "IP options":
- MAC address: 00:01:15:3c:46:5f (readonly)
- IP address: 192.168.0.110
- Encapsulating mode: UDP (dropdown)
- Status: LINK ACTIVE (зелёный badge)
- Кнопка "Save"

Вкладка "IP inputs" — 4 карточки в сетке 2×2:
Каждая карточка (Input 1–4):
- Streaming type: Multicast (dropdown)
- IP-address: 224.2.2.16 / 224.2.2.17 / 224.2.2.82 / 224.2.2.29
- Port: 1234 / 1234 / 1234 / 2123
- State: On (dropdown)
- Status: LINK ACTIVE (зелёный)
- Кнопка "Save"
Кнопка "Save All"

### [ Service filtering ]
Вкладки: Filtering | Output 1 | Output 2 | Output 3 | Output 4

Вкладка Filtering:
- Select all: checkbox
- Acquire inputs: 1: □  2: □  3: □  4: □
- Input 1 (сворачиваемый) + кнопка Acquire:
  TS ID: 17, Network ID: 0, Original Network ID: 17
  Таблица: # | Program name | Provider | On output ☑ | Actions (📺 ✎)
  1. Mosfilm — Orion Express — ☑
  2. NTV HIT — Orion Express — ☑
  3. GEM-RIVER — — ☑
  4. START WORLD — — ☑
  5. JIVI AKTIVNO — — ☑
  6. KARUCEL — Orion Express — ☑
  7. DA VINCI KIDS — Orion Express — ☑
  8. Russkiy Roman — Orion Express — ☑
  9. CTC KIDS — Orion Express — ☑
  10. TV-3 — Orion Epress — ☑
  11. TV1000 — Orion Express — ☑
  12. aaaaaЕаЛааЦ — — ☑
  13. EXTREME SPORT — Orion Express — ☑
  14. Milliy TV — AREF — ☑
  15. Nick Jr. — AREF — ☑
- Input 2, 3, 4: свёрнуты
- Кнопка "Save"

Вкладки Output 1–4:
TS ID: 17, Network ID: 0, Original Network ID: 17
Таблица: # | 🔒 | Program name | Provider | Source | PID PMT | SCG | Actions (✎ ✕)
1. 🔒 МОСФИЛЬМ — Orion Express — Input 1 — 257 — 5
2. 🔒 НТВ ХИТ — Orion Express — Input 1 — 1606 — 5
3. 🔒 GEM RIVER — No provider — Input 1 — 1700 — 5
4. 🔒 START WORLD — No provider — Input 1 — 507 — 5
5. 🔒 ЖИВИ АКТИВНО HD — No provider — Input 1 — 914 — 5
6. 🔒 КАРУСЕЛЬ — Orion Express — Input 1 — 115 — 5
7. 🔒 DA VINCI — Orion Express — Input 1 — 432 — 5
8. 🔒 РУССКИЙ РОМАН — Orion Express — Input 1 — 415 — 5
9. 🔒 CTC KIDS — Orion Express — Input 1 — 1325 — 5
10. 🔒 VIJU TV1000 — Orion Express — Input 1 — 977 — 5
11. 🔒 ИЗВЕСТИЯ — No provider — Input 1 — 1600 — 5
12. 🔒 NICK JR — AREF — Input 1 — 709 — 5
13. 🔒 EXTREME SPORT — Orion Express — Input 1 — 1304 — 5
14. 🔒 MILLIY TV — CRRT — Input 1 — 911 — 5
15. 🔒 TB-3 — Orion Epress — Input 1 — 1111 — 5
Select action... dropdown

Легенда:
🔒 CAS Crypton scrambled program
🔑 Foreign CA_descriptors found
✎ Edit program properties
✕ Remove program from output list

### [ CAS ]
Вкладка ECMG:
Блок "CAS Settings":
- CA_System_Specifier: Crypton (dropdown)
- CA_System_ID: 0x4347 (readonly)
Блок "Main ECMG Settings":
- State: On (dropdown)
- ECMG IP address: 192.168.131.4
- ECMG TCP Port: 1940
Кнопка "Save"

Вкладка SCG:
Секции Output 1–4 (сворачиваемые):
Заголовок + таблица: SCG Name | ECMG Channel ID | PID ECM | State | Status | RTT (min/avg/max) | Actions
Кнопка "Add" + input
Output 1: 1. SCG=5, ID=0x1c2d, PID=4097, On, CONNECTED (зелёный), 4/5/58, ✕ ✎
Output 2: 1. SCG=5, ID=0x1c2d, PID=4097, On, CONNECTED, 5/5/58
          2. SCG=8, ID=0x1c2d, PID=4098, On, CONNECTED, 5/5/58
Output 3: 1. SCG=5, ID=0x1c2d, PID=4097, On, CONNECTED, 4/4/57
"Maximum amount of groups per output is 16"

### [ EPG ]
- Stream server IP: 192.168.131.234
- Stream server port: 5000
- Enable connection: □ checkbox
- Connection status: DISCONNECTED (красный badge)
- Кнопка "Save"

### [ Settings ]
Вкладки: Network | SNMP | Authentication | Firmware | Import & Export

Network:
- MAC address: 00:01:15:00:00:00
- Control IP address: 192.168.131.215
- Network mask: 255.255.255.0
- Gateway: 0.0.0.0
- Кнопка "Save"

SNMP:
- MAC, IP, Network mask, Gateway, Community
- Кнопка "Save"

Authentication:
- Login: admin
- Current password, New password, New password confirmation
- Кнопка "Save"

Firmware:
- Current firmware version: 1.0.12
- Upload firmware file: выбор файла + "Upload"

Import & Export:
- Блок Import: выбор файла + "Import"
- Блок Export: "Export"

---

## СТРАНИЦА /modulator-wk — WK-3332

### Левое меню:
Summary > Status
Monitor: Input Status | Output Status | AC Checked
Parameters: TS Config | Scrambler | Modulator | IP Stream
System: Network | Password | Configuration | Firmware | Date | Time | Log

Шапка: "WK-3332" + дата/время справа

### [ Summary > Status ]
Таблица системной информации:
- Software Version: 09.02.35 Build 272.00 Feb 28 2023
- Hardware Version: 02.41.07
- Web Version: 1.51
- System Version: 2.20.2.73
- Product ID: 0d031600-00000010-00000000-00000000
- Serial Number: (пусто)
- Manufacturing Date: (пусто)
- Temperature: 47.74 Degree Celsius
- VccInt: 1036.38 mV
- VccAux: 1808.35 mV
- VccBRam: 1037.84 mV
- Uptime: 29 Day-19:58:40

### [ Parameters > TS Config ]
Вкладки: Output TS 1 ▼ | Stream Select | General | PID PASSTHRU

Вкладка Stream Select — два столбца:

ЛЕВЫЙ — Input Streams:
Заголовок: → Lose  → Locked
Кнопки: + ✎ ✕ 🗑
Список (цветные стрелки):
→ CH1_DATA/Module_239.71.91.67:1234 (prog: 1/1)    [8.0/8.0M]
→ CH2_DATA/Module_239.71.91.125:1234 (prog: 1/1)   [4.1/4.6M]
→ CH3_DATA/Module_239.71.91.73:1234 (prog: 0)      [4.2/4.6M]
→ CH4_DATA/Module_239.71.91.66:1234 (prog: 1/1)    [3.4/3.4M]
→ CH5_DATA/Module_239.71.91.63:1234 (prog: 1/1)    [3.6/3.6M]
→ CH6_DATA/Module_239.71.91.97:1234 (prog: 1/1)    [2.5/2.5M]
→ CH7_DATA/Module_239.71.91.64:1234 (prog: 1/1)    [3.5/3.5M]
→ CH8_DATA/Module_239.71.91.72:1234 (prog: 1/1)    [7.1/7.1M]
→ CH9_DATA/Module_239.71.91.7:1234 (prog: 1/1)     [1.5/1.5M]
→ CH10_DATA/Module_239.72.1.6:1234 (prog: 0)       [2.1/2.2M]
→ CH11_DATA/Module_225.25.25.25:1234 (prog: 0)     [0.0/0.0M]

ЦЕНТР — кнопки:
☑ CA Filter | ☑ PID Remap
[Refresh Input] [Refresh Output]
[===>] [<===]
[All Input] [All Output]

ПРАВЫЙ — Output TS 1 (prog: 10):
Заголовок: → Normal  → Overflow   [41.6/50.7M]
Список программ:
1. □ ПЕРВЫЙ КАНАЛ HD <=CH1_DATA/... [513]
2. □ BOLLYWOOD <=CH2_DATA/... [1000]
3. □ VIJU+MEGAHIT <=CH5_DATA/... [302]
4. □ VIJU+PREMIERE <=CH7_DATA/... [301]
5. □ UFC TV HD <=CH8_DATA/... [1]
6. □ КИНОПРЕМЬЕРА HD <=CH4_DATA/... [514]
7. □ SCI-FI <=CH6_DATA/... [214]
8. □ НТВ-СТИЛЬ <=CH9_DATA/... [403]
9. □ NATIONAL GEOGRAPHIC HD <=CH10_DATA/... [0]
10. □ NAT GEO WILD HD <=CH3_DATA/... [0]

Кнопка "Parse program" + timeout: 60 сек

Диалог "Input IP Stream Config" (при клике +):
- Data Interface: Data1 (dropdown)
- Unicast: □
- IP Address: 224.2.2.2
- Step IP: □ | 1
- IP Address End: 224.2.2.255
- Port: 1001
- Step: □ | 1
- End Port: 1032
- IGMP Snooping: Off (dropdown)
- Protocol: UDP (dropdown)
- Кнопки: Add | Close

Диалог "Program Information" (при клике на программу):
- Program From Input: CH3_DATA/Module_239.71.91.73:1234 [0]
- Service Name: NAT GEO WILD HD
- Major Channel Number: 1
- Minor Channel Number: 10
- Source Id: 10
- Short Name: prog10
- Program Number: 1010
- Logic Channel Number: 10
- Service Type: 0x19
- Service Provider: AREF
- PMT Descriptor Tag: □ 0x00
- PMT Descriptor Data: (Hex)
- PMT PID: 0x0029
- PCR PID: 0x002b
- MPEG-2 AAC Audio PID: ☑ 0x002a
- MPEG-2 AAC Audio PID: ☑ 0x0030
- MPEG-4 Video PID: ☑ 0x002b
- Кнопки: Apply | Close

### [ Parameters > Scrambler ]
Вкладки: Scr CH 1 ▼ | CAS 1 | CAS 2 | CAS 3 | CAS 4 | CAS 5 | CAS 6

Левая панель — список программ (сворачиваемое дерево):
Output TS1 (prog: 10)
  1. ☑ ПЕРВЫЙ КАНАЛ HD 🔴
  2. ☑ BOLLYWOOD 🔴
  3. ☑ VIJU+MEGAHIT 🔴
  4. ☑ VIJU+PREMIERE 🔴
  5. ☑ UFC TV HD 🔴
  6. ☑ КИНОПРЕМЬЕРА HD 🔴
  7. ☑ SCI-FI 🔴
  8. ☑ НТВ-СТИЛЬ 🔴
  9. ☑ NATIONAL GEOGRAPHIC HD 🔴
  10. ☑ NAT GEO WILD HD 🔴
Output TS2 (prog: 14), Output TS3 (prog: 16), Output TS4 (prog: 14)

Правая панель CAS 1:
- CAS Enable: ☑
- ECMG ● (зелёный)  EMMG ● (зелёный)
- ECMG IP Address: 192.168.0.60
- ECMG Port: 42000
- ECM CH ID: 27
- ECM AHEAD: 5000 ms
- Stream Share AC: ☑
- EMM PID: 0x005a
- EMMG Port: 41000
- EMMG Mode: TCP (dropdown)
- Super CAS ID: 0x0b000001
- Protocol Version: 2 (dropdown)
- CW Group: □
- Scrambler IP Address: 192.168.1.138
- Pmt Private: 0x0B000001
- Cas Private: 0x0B000001
- Crypto. Period: 20 sec (0-65535)
- Current Period: 62875
- Кнопки: Set Program | AC Table | Set CAS

### [ Parameters > Modulator ]
Заголовок:
Center Frequency: 738.000 MHz | Standard: J.83A(DVB-C)
Level (All Carriers): -20.0 dBm | Channel Info (Alarm/Active/Total): 0/0/32

Таблица 32 строки:
# | Frequency (MHz) | Constellation | Symbol Rate (Ksps) | Gain offset (dB) | Status ● | Bit(Act/Max) | ✎
1 | 650.000 | 256 QAM | 6875 | 0.0 dB | ● | 39.3/50.7 M
2 | 658.000 | 256 QAM | 6875 | 0.0 dB | ● | 38.5/50.7 M
3 | 666.000 | 256 QAM | 6875 | 0.0 dB | ● | 35.0/50.7 M
... (до 32, частота +8 MHz каждая строка)
14 | 754.000 | 256 QAM | 6875 | 0.0 dB | ● | 0.2/50.7 M (серая точка — inactive)

### [ Parameters > IP Stream ]
Channel Info (Alarm/Active/Total): 0/10/32

Таблица 32 строки:
# | IP Address | Port | Protocol | Pkt Length | Null PKT Filter | Data1 | Data2 | Status ● | Bit(Act/Max) | ✎
1 | 224.2.2.2 | 2010 | UDP | 7 | □ | □ | □ | ● | 37.6/50.7 M
2 | 224.2.2.2 | 2011 | UDP | 7 | □ | □ | □ | ● | 39.4/50.7 M
3 | 224.2.2.2 | 2012 | UDP | 7 | □ | □ | □ | ● | 33.5/50.7 M
4 | 224.2.2.2 | 2013 | UDP | 7 | □ | ☑ | □ | 🟢 | 44.0/50.7 M
5 | 224.2.2.2 | 2014 | UDP | 7 | □ | ☑ | □ | 🟢 | 36.6/50.7 M
... (строки 4-13 зелёные = активные)
14+ | серые точки, Bit: 0.x/50.7 M

### [ System > Network ]
- IP address: (input)
- Subnet mask: (input)
- Default gateway: (input)
- DNS Server1, DNS Server2, NTP Server
- Кнопка "Save and reboot"

### [ System > Log ]
Таблица логов: Время | Уровень | Сообщение
(последние 50 событий, прокрутка)

---

## СТРАНИЦА /modulator-dvb — TROPHY DVB-S2 MODULATOR

Вкладки сверху: System | Network | Inputs | Output

### [ System ]
- Serial No: 0x1C000134 (readonly)
- Hardware ID: 0x01A2 (readonly)
- FW / SW version: 2.03 / 2.10 build 952 + кнопка "Update"
- Input mode: IP (dropdown: IP / ASI)
- Billing server: input (пусто)
- PCR Restamping: Disabled (dropdown)
- System configuration: [Backup] [Restore] [Add key] [Change password]
- Кнопка "Accept"

### [ Network ]
- IP address: 10.10.10.25
- Subnet mask: 255.255.255.0
- Default gateway: 10.10.10.1
- DNS Server1: 8.8.8.8
- DNS Server2: 8.8.4.4
- NTP Server: 0.debian.pool.ntp.org
- Кнопка "Save and reboot"

### [ Inputs ]
Таблица: Protocol | [Address:]Port | Programs | 🔄 | ✕
1 | UDP | 224.2.2.2:2018 | 12 | 🔄 | ✕
Кнопка "+" — добавить поток

### [ Output ]
Прогресс-бар вверху:
- Total data rate: 71.299 Mbit
- Payload rate: 39.192 Mbit (54.96%) — синяя полоска
- Subs rate: 0 Mbit (0%) — оранжевый текст справа

Параметры:
- Output Frequency (MHz): 1450
- Symbol Rate (kSpS): 32000
- Modulation - FEC: 8PSK - 3/4 (dropdown: QPSK-1/2, QPSK-2/3, QPSK-3/4, QPSK-5/6, 8PSK-2/3, 8PSK-3/4, 8PSK-5/6, 16APSK-2/3, 16APSK-3/4)
- Roll-off: 0.35 (dropdown: 0.35 / 0.25 / 0.20)
- FEC Frame length: Normal (dropdown: Normal / Short)
- Pilot tone: Off (dropdown)
- Spectrum inversion: On (dropdown)
- Output attenuation (dB): 0
- RF Output: On (dropdown)
- Кнопка "Accept"

Логика:
- Изменение Symbol Rate или Modulation → пересчёт Total data rate
- Payload > 90% → полоска жёлтая + предупреждение
- Payload > 100% → красная + ошибка Overflow в логе
- RF Output Off → блок Эфир теряет сигнал

---

## СТРАНИЦА /log — ЛОГ СОБЫТИЙ

Фильтры вверху: Все | Ошибки | Предупреждения | Инфо | по блоку (dropdown)
Поиск: input

Таблица (последние 200 событий, виртуальный скролл):
Время | Блок | Тип | Событие
09:41:15 | ASTRA | INFO | Поток CH1_DATA запущен, битрейт 8.0 Mbit/s
09:41:18 | Мукс | INFO | Выходной поток TS1 активен, 20 программ
09:42:03 | Скремблер | INFO | CAS CONNECTED, SCG=5, RTT=4ms
09:42:15 | WK-3332 | WARNING | IP Stream #14: битрейт 0.2 Mbit/s (ниже нормы)
09:43:01 | DVB-S2 | INFO | RF Output активен, 54.96% заполнение
...

---

## СИМУЛЯЦИЯ (глобальный стейт)

```javascript
// useSimulation.js
const simulation = {
  running: false,
  health: 98, // %
  totalChannels: 20,
  totalBitrate: 71.3, // Mbit/s

  blocks: {
    satellite: { status: 'online', frequency: 11760, symbolRate: 32000 },
    astra: { status: 'online', channels: 32, bitrate: 180000 },
    deskin: { status: 'online', cas: 'Conax', activeCAM: 4 },
    mux: { status: 'online', programs: 20, fillPercent: 82 },
    scrambler: { status: 'online', ecmgConnected: true, emmgConnected: true },
    wk3332: { status: 'online', activeStreams: 10, totalStreams: 32 },
    dvbS2: { status: 'online', payloadPercent: 54.96, rfOutput: true },
    air: { status: 'online', channels: 20, mer: 14.2, ber: 1e-8 }
  }
}
```

**Tick (каждые 2000-3000 мс):**
- Все битрейты: случайное ±50 Kbits/s
- Заполнение мукса: ±0.5%
- Payload DVB-S2: пересчёт от изменений мукса
- RTT скремблера: ±2 мс

**Кнопка "Внести сбой":**
- Случайный блок → status: 'error'
- Downstream блоки → status: 'warning'
- Запись в лог
- Анимация на топологии

**Кнопка "Сбросить":**
- Все блоки → status: 'online'
- Запись в лог

---

## СТРУКТУРА ФАЙЛОВ

```
src/
├── main.jsx
├── App.jsx               # Router
├── store/
│   └── useSimulation.js  # Zustand store глобального состояния
├── pages/
│   ├── Home.jsx           # Топология
│   ├── AstraPage.jsx
│   ├── MuxPage.jsx
│   ├── ScramblerPage.jsx
│   ├── ModulatorWKPage.jsx
│   ├── ModulatorDVBPage.jsx
│   └── LogPage.jsx
├── components/
│   ├── Topbar.jsx
│   ├── TopologyView.jsx
│   ├── StatusDot.jsx
│   ├── BitrateBadge.jsx
│   ├── ProgressBar.jsx
│   ├── TabBar.jsx
│   ├── TreeView.jsx
│   ├── DataTable.jsx
│   └── dialogs/
│       ├── IPStreamDialog.jsx
│       └── ProgramInfoDialog.jsx
└── styles/
    └── globals.css
```

---

## ЗАВИСИМОСТИ

```json
{
  "dependencies": {
    "react": "^18",
    "react-dom": "^18",
    "react-router-dom": "^6",
    "zustand": "^4",
    "lucide-react": "^0.383.0",
    "clsx": "^2"
  },
  "devDependencies": {
    "vite": "^5",
    "@vitejs/plugin-react": "^4"
  }
}
```

---

## ДОПОЛНИТЕЛЬНЫЕ ТРЕБОВАНИЯ

1. **Адаптивность**: минимум 1280px ширина, горизонтальный скролл на меньших
2. **Производительность**: виртуальный скролл для таблиц > 50 строк
3. **Состояние**: все изменения через Zustand store, персистентность через localStorage
4. **Анимации**: CSS transitions 150-200ms, пульсирующие точки на линиях топологии
5. **Язык**: все UI тексты на русском (как в оригинальных интерфейсах)
6. **Данные**: реалистичные дефолтные значения из описания выше, не заглушки

---

## КАК ЗАПУСТИТЬ

```bash
npm create vite@latest broadcastlab -- --template react
cd broadcastlab
npm install react-router-dom zustand lucide-react clsx
npm run dev
```

Открыть: http://localhost:5173
```
