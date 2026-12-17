// OSI-Frames – alle Texte der Oberfläche in vier Sprachen (de, en, uk, tr).
// Sprachmodus: 'de' | 'en' | 'de-uk' | 'de-tr'  → Hauptsprache + optionale Zweitsprache.
window.UI = {
// =============================================================================
de: {
  name: 'Dein Name', room: 'Raumcode (z. B. TAI11)', join: 'Beitreten',
  roomL: 'Raum', you: 'Du', progress: 'Fortschritt', errors: 'Fehler', events: 'Netzwerk-Ereignisse',
  chooseDev: 'Wähle dein Gerät', freeHint: 'Freie Geräte spielt später der Computer.', free: 'frei', take: 'Übernehmen', leave: 'Verlassen',
  moreClient: '➕ Weiterer Client', level: 'Level', start: 'Spiel starten', waitHost: n => `Warte, bis ${n} das Spiel startet …`,
  levels: { 1: 'Level 1 – Weiterleiten: Schichten öffnen und Ziel wählen. Die Felder füllt das Programm.', 2: 'Level 2 – Felder selbst ausfüllen (MAC, IP, Port, TTL).', 3: 'Level 3 – Komplett: mit ARP und TCP-Handshake.' },
  computer: '🤖 Computer', worksUpTo: n => `Dieses Gerät arbeitet bis Schicht ${n}.`, myTables: 'Meine Tabellen (Hilfe)',
  waiting: q => `Warte auf Frames … (Warteschlange: ${q})`, newTask: 'Neue Aufgabe', frameRecv: 'Frame empfangen',
  frameOf: (a, b) => `Frame ${a} von ${b}`, openNext: n => `🔓 Nächste Schicht öffnen (Schicht ${n})`, whatDo: 'Was machst du mit dem Frame?',
  layerL: (n, name) => `Schicht ${n} – ${name}`, choose: '– wählen –', number: 'Zahl', noDev: 'Du hast kein Gerät und schaust zu.',
  doneT: '🎉 Geschafft!', doneS: (a, b, e) => `Fortschritt ${a}/${b} · Fehler im Netz: ${e}`, errEval: 'Auswertung der Fehler:',
  backLobby: 'Zurück zur Lobby', waitFor: n => `Warte auf ${n} …`,
  layers: ['Bitübertragung', 'Sicherung', 'Vermittlung', 'Transport', 'Sitzung', 'Darstellung', 'Anwendung'],
  fields: { 'l2.src': 'Quell-MAC', 'l2.dst': 'Ziel-MAC', 'l2.type': 'Typ', 'l3.src': 'Quell-IP', 'l3.dst': 'Ziel-IP', 'l3.ttl': 'TTL', 'l3.proto': 'Protokoll', 'l3.info': 'ARP', 'l3.mac': 'MAC-Antwort', 'l4.src': 'Quell-Port', 'l4.dst': 'Ziel-Port', 'l4.flags': 'Flags', 'l7': 'Nutzdaten', '_signal': 'Signal' },
  form: { 'l2.src': 'Neue Quell-MAC', 'l2.dst': 'Ziel-MAC', 'l3.mac': 'MAC-Antwort', 'l3.dst': 'Ziel-IP', 'l4.dst': 'Ziel-Port', 'l3.ttl': 'Neue TTL', 'l7': 'Antwort-Daten' },
  special: { _bits: 'Bits auf dem Kabel', _noHdr: 'kein Header', _noData: 'keine Nutzdaten', _noL56: '(in diesem Spiel ohne eigene Daten)' },
  tx: { ARP: 'ARP – MAC des Gateways erfragen', DNS: 'DNS – IP von www.beispiel.de erfragen', TCP: 'TCP – Handshake mit dem Webserver', HTTP: 'HTTP – Webseite abrufen' },
  opt: { FLOOD: '📢 Flooden (an alle Ports außer dem Eingang)', PROCESS: '✅ Selbst verarbeiten (Anwendung)', DROP: '🗑 Verwerfen' },
  log: {
    start: e => `Level ${e.level} gestartet. Besetzte Geräte spielt ihr selbst, freie übernimmt der Computer.`,
    drop: (e, why) => `✘ ${e.dev}: ${why} – der Frame (${e.tx}) geht verloren.`,
    timeout: (e, tx) => `⏱ ${e.dev}: Zeitüberschreitung – „${tx}“ muss neu gesendet werden.`,
    cdone: e => `🏁 ${e.dev} hat alle Aufgaben geschafft!`, alldone: () => '🎉 Alle Clients sind fertig!',
    final: (e, tx) => `✔ „${tx}“ für ${e.dev} abgeschlossen.`,
    fwd: e => `✔ ${e.dev}: ${e.tx} (Frame ${e.leg}) → ${e.to === 'FLOOD' ? 'alle anderen Ports' : e.to}`
  },
  why: {
    notOpened: w => `hat den Frame nur bis Schicht ${w.n} geöffnet und kann ihn so nicht verarbeiten`,
    field: (w, f) => `das Feld „${f}“ ist falsch`, dropped: () => 'hat den Frame verworfen', flooded: () => 'hat unnötig geflutet',
    processed: () => 'hat den Frame selbst verarbeitet, statt ihn weiterzuleiten', wrongDev: w => `hat an das falsche Gerät gesendet (${w.to})`,
    tooDeep: w => `ist ein Gerät der Schicht ${w.lim} und darf Schicht ${w.n} nicht öffnen`
  },
  info: {
    myMac: m => `Meine MAC: ${m}`, myIp: (ip, net) => `Meine IP: ${ip} (Netz ${net})`, myPort: p => `Mein Quell-Port: ${p}`,
    gw: (ip, mac) => `Gateway: ${ip} → MAC ${mac || 'unbekannt (erst per ARP erfragen)'}`, dnsSrv: ip => `DNS-Server: ${ip}`,
    webIp: ip => `www.beispiel.de → ${ip || 'noch unbekannt'}`, macTable: () => 'MAC-Tabelle:', macPort: (m, p, n) => `${m} → Port ${p} (${n})`,
    bcAll: b => `Broadcast ${b} → alle Ports`, ifLan: (m, ip) => `Schnittstelle LAN: ${m} / ${ip}`, ifWan: (m, ip) => `Schnittstelle WAN: ${m} / ${ip}`,
    routeDirect: n => `Route ${n} → direkt (LAN)`, routeVia: (n, v) => `Route ${n} → über ${v} (WAN)`, arp: (ip, m) => `ARP: ${ip} = ${m}`,
    fwdRule: () => 'Beim Weiterleiten: TTL − 1, neue Quell-MAC und neue Ziel-MAC', svcPort: p => `Dienst auf Port ${p}`
  },
  lexicon: '📖 Lexikon', help: '❓ Anleitung', chat: '💬 Chat', chatPh: 'Nachricht schreiben …', send: 'Senden',
  search: 'Suchen …', allTopics: 'Alle Themen', general: 'Allgemein', nameTaken: 'Dieser Name ist schon vergeben oder der Raum ist voll.',
  howTitle: 'So funktioniert das Spiel',
  how: [
    'Ihr seid zusammen ein Netzwerk. Jede Person spielt ein Gerät: Client, Switch, Router, DNS-Server oder Webserver.',
    'In der Lobby wählt jede Person ein Gerät. Freie Geräte spielt der Computer.',
    'Der Client will eine Webseite öffnen. Dafür schickt er Frames (Datenpakete) durch das Netz.',
    'Bekommst du einen Frame, öffnest du ihn Schicht für Schicht (OSI-Modell). Ein Switch öffnet nur bis Schicht 2, ein Router bis Schicht 3. Öffnest du zu viel oder zu wenig, ist das ein Fehler.',
    'Dann entscheidest du: An welches Gerät schicke ich den Frame? Oder verarbeite ich ihn selbst?',
    'Ab Level 2 füllst du auch Felder aus: MAC-Adresse, IP-Adresse, Port, TTL. Die Daten findest du unter „Meine Tabellen“.',
    'Bei einem Fehler geht der Frame verloren und muss neu gesendet werden. Ziel: Alle Clients schaffen ihre Aufgaben mit möglichst wenig Fehlern.',
    'Sprecht euch ab – laut oder im Chat. Ein Wort ist neu? Öffnet das Lexikon 📖.'
  ]
},
// =============================================================================
en: {
  name: 'Your name', room: 'Room code (e.g. TAI11)', join: 'Join',
  roomL: 'Room', you: 'You', progress: 'Progress', errors: 'Errors', events: 'Network events',
  chooseDev: 'Choose your device', freeHint: 'Free devices are played by the computer.', free: 'free', take: 'Take', leave: 'Leave',
  moreClient: '➕ Another client', level: 'Level', start: 'Start game', waitHost: n => `Wait until ${n} starts the game …`,
  levels: { 1: 'Level 1 – Forwarding: open layers and choose the target. The program fills in the fields.', 2: 'Level 2 – Fill in the fields yourself (MAC, IP, port, TTL).', 3: 'Level 3 – Complete: with ARP and TCP handshake.' },
  computer: '🤖 Computer', worksUpTo: n => `This device works up to layer ${n}.`, myTables: 'My tables (help)',
  waiting: q => `Waiting for frames … (queue: ${q})`, newTask: 'New task', frameRecv: 'Frame received',
  frameOf: (a, b) => `Frame ${a} of ${b}`, openNext: n => `🔓 Open next layer (layer ${n})`, whatDo: 'What do you do with the frame?',
  layerL: (n, name) => `Layer ${n} – ${name}`, choose: '– choose –', number: 'Number', noDev: 'You have no device and are watching.',
  doneT: '🎉 Well done!', doneS: (a, b, e) => `Progress ${a}/${b} · errors in the network: ${e}`, errEval: 'Review of the errors:',
  backLobby: 'Back to the lobby', waitFor: n => `Waiting for ${n} …`,
  layers: ['Physical', 'Data link', 'Network', 'Transport', 'Session', 'Presentation', 'Application'],
  fields: { 'l2.src': 'Source MAC', 'l2.dst': 'Destination MAC', 'l2.type': 'Type', 'l3.src': 'Source IP', 'l3.dst': 'Destination IP', 'l3.ttl': 'TTL', 'l3.proto': 'Protocol', 'l3.info': 'ARP', 'l3.mac': 'MAC answer', 'l4.src': 'Source port', 'l4.dst': 'Destination port', 'l4.flags': 'Flags', 'l7': 'Payload', '_signal': 'Signal' },
  form: { 'l2.src': 'New source MAC', 'l2.dst': 'Destination MAC', 'l3.mac': 'MAC answer', 'l3.dst': 'Destination IP', 'l4.dst': 'Destination port', 'l3.ttl': 'New TTL', 'l7': 'Answer data' },
  special: { _bits: 'bits on the cable', _noHdr: 'no header', _noData: 'no payload', _noL56: '(no own data in this game)' },
  tx: { ARP: 'ARP – ask for the gateway’s MAC', DNS: 'DNS – ask for the IP of www.beispiel.de', TCP: 'TCP – handshake with the web server', HTTP: 'HTTP – load the web page' },
  opt: { FLOOD: '📢 Flood (to all ports except the incoming one)', PROCESS: '✅ Process it myself (application)', DROP: '🗑 Drop' },
  log: {
    start: e => `Level ${e.level} started. You play the taken devices yourselves, the computer plays the free ones.`,
    drop: (e, why) => `✘ ${e.dev}: ${why} – the frame (${e.tx}) is lost.`,
    timeout: (e, tx) => `⏱ ${e.dev}: timeout – “${tx}” must be sent again.`,
    cdone: e => `🏁 ${e.dev} has finished all tasks!`, alldone: () => '🎉 All clients are finished!',
    final: (e, tx) => `✔ “${tx}” for ${e.dev} completed.`,
    fwd: e => `✔ ${e.dev}: ${e.tx} (frame ${e.leg}) → ${e.to === 'FLOOD' ? 'all other ports' : e.to}`
  },
  why: {
    notOpened: w => `opened the frame only up to layer ${w.n} and cannot process it like that`,
    field: (w, f) => `the field “${f}” is wrong`, dropped: () => 'dropped the frame', flooded: () => 'flooded for no reason',
    processed: () => 'processed the frame itself instead of forwarding it', wrongDev: w => `sent it to the wrong device (${w.to})`,
    tooDeep: w => `is a layer ${w.lim} device and must not open layer ${w.n}`
  },
  info: {
    myMac: m => `My MAC: ${m}`, myIp: (ip, net) => `My IP: ${ip} (network ${net})`, myPort: p => `My source port: ${p}`,
    gw: (ip, mac) => `Gateway: ${ip} → MAC ${mac || 'unknown (ask with ARP first)'}`, dnsSrv: ip => `DNS server: ${ip}`,
    webIp: ip => `www.beispiel.de → ${ip || 'not known yet'}`, macTable: () => 'MAC table:', macPort: (m, p, n) => `${m} → port ${p} (${n})`,
    bcAll: b => `Broadcast ${b} → all ports`, ifLan: (m, ip) => `Interface LAN: ${m} / ${ip}`, ifWan: (m, ip) => `Interface WAN: ${m} / ${ip}`,
    routeDirect: n => `Route ${n} → direct (LAN)`, routeVia: (n, v) => `Route ${n} → via ${v} (WAN)`, arp: (ip, m) => `ARP: ${ip} = ${m}`,
    fwdRule: () => 'When forwarding: TTL − 1, new source MAC and new destination MAC', svcPort: p => `Service on port ${p}`
  },
  lexicon: '📖 Glossary', help: '❓ How to play', chat: '💬 Chat', chatPh: 'Write a message …', send: 'Send',
  search: 'Search …', allTopics: 'All topics', general: 'General', nameTaken: 'This name is already taken or the room is full.',
  howTitle: 'How the game works',
  how: [
    'Together you are a network. Each person plays a device: client, switch, router, DNS server or web server.',
    'In the lobby each person chooses a device. The computer plays the free devices.',
    'The client wants to open a web page. For this it sends frames (data packets) through the network.',
    'When you get a frame, you open it layer by layer (OSI model). A switch opens only up to layer 2, a router up to layer 3. Opening too much or too little is a mistake.',
    'Then you decide: to which device do I send the frame? Or do I process it myself?',
    'From level 2 you also fill in fields: MAC address, IP address, port, TTL. You find the data under “My tables”.',
    'After a mistake the frame is lost and must be sent again. Goal: all clients finish their tasks with as few mistakes as possible.',
    'Talk to each other – out loud or in the chat. A new word? Open the glossary 📖.'
  ]
},
// =============================================================================
uk: {
  name: 'Твоє ім’я', room: 'Код кімнати (напр. TAI11)', join: 'Увійти',
  roomL: 'Кімната', you: 'Ти', progress: 'Прогрес', errors: 'Помилки', events: 'Події в мережі',
  chooseDev: 'Обери свій пристрій', freeHint: 'Вільні пристрої грає комп’ютер.', free: 'вільно', take: 'Взяти', leave: 'Залишити',
  moreClient: '➕ Ще один клієнт', level: 'Рівень', start: 'Почати гру', waitHost: n => `Зачекай, поки ${n} почне гру …`,
  levels: { 1: 'Рівень 1 – Пересилання: відкривати рівні й обирати ціль. Поля заповнює програма.', 2: 'Рівень 2 – Самостійно заповнювати поля (MAC, IP, порт, TTL).', 3: 'Рівень 3 – Повністю: з ARP і TCP-рукостисканням.' },
  computer: '🤖 Комп’ютер', worksUpTo: n => `Цей пристрій працює до рівня ${n}.`, myTables: 'Мої таблиці (допомога)',
  waiting: q => `Очікування кадрів … (черга: ${q})`, newTask: 'Нове завдання', frameRecv: 'Кадр отримано',
  frameOf: (a, b) => `Кадр ${a} з ${b}`, openNext: n => `🔓 Відкрити наступний рівень (рівень ${n})`, whatDo: 'Що ти робиш із кадром?',
  layerL: (n, name) => `Рівень ${n} – ${name}`, choose: '– обрати –', number: 'Число', noDev: 'У тебе немає пристрою, ти спостерігаєш.',
  doneT: '🎉 Готово!', doneS: (a, b, e) => `Прогрес ${a}/${b} · помилки в мережі: ${e}`, errEval: 'Розбір помилок:',
  backLobby: 'Назад у лобі', waitFor: n => `Очікування ${n} …`,
  layers: ['Фізичний', 'Канальний', 'Мережевий', 'Транспортний', 'Сеансовий', 'Представлення', 'Прикладний'],
  fields: { 'l2.src': 'MAC джерела', 'l2.dst': 'MAC призначення', 'l2.type': 'Тип', 'l3.src': 'IP джерела', 'l3.dst': 'IP призначення', 'l3.ttl': 'TTL', 'l3.proto': 'Протокол', 'l3.info': 'ARP', 'l3.mac': 'MAC-відповідь', 'l4.src': 'Порт джерела', 'l4.dst': 'Порт призначення', 'l4.flags': 'Прапорці', 'l7': 'Корисні дані', '_signal': 'Сигнал' },
  form: { 'l2.src': 'Нова MAC джерела', 'l2.dst': 'MAC призначення', 'l3.mac': 'MAC-відповідь', 'l3.dst': 'IP призначення', 'l4.dst': 'Порт призначення', 'l3.ttl': 'Новий TTL', 'l7': 'Дані відповіді' },
  special: { _bits: 'біти в кабелі', _noHdr: 'немає заголовка', _noData: 'немає корисних даних', _noL56: '(у цій грі без власних даних)' },
  tx: { ARP: 'ARP – дізнатися MAC шлюзу', DNS: 'DNS – дізнатися IP www.beispiel.de', TCP: 'TCP – рукостискання з вебсервером', HTTP: 'HTTP – завантажити вебсторінку' },
  opt: { FLOOD: '📢 Розіслати (на всі порти, крім вхідного)', PROCESS: '✅ Обробити самому (застосунок)', DROP: '🗑 Відкинути' },
  log: {
    start: e => `Рівень ${e.level} розпочато. Зайняті пристрої граєте ви, вільні – комп’ютер.`,
    drop: (e, why) => `✘ ${e.dev}: ${why} – кадр (${e.tx}) втрачено.`,
    timeout: (e, tx) => `⏱ ${e.dev}: час вийшов – «${tx}» треба надіслати знову.`,
    cdone: e => `🏁 ${e.dev} виконав(ла) всі завдання!`, alldone: () => '🎉 Усі клієнти завершили!',
    final: (e, tx) => `✔ «${tx}» для ${e.dev} завершено.`,
    fwd: e => `✔ ${e.dev}: ${e.tx} (кадр ${e.leg}) → ${e.to === 'FLOOD' ? 'усі інші порти' : e.to}`
  },
  why: {
    notOpened: w => `відкрив(ла) кадр лише до рівня ${w.n} і не може його так обробити`,
    field: (w, f) => `поле «${f}» неправильне`, dropped: () => 'відкинув(ла) кадр', flooded: () => 'розіслав(ла) без потреби',
    processed: () => 'обробив(ла) кадр сам(а) замість пересилання', wrongDev: w => `надіслав(ла) не на той пристрій (${w.to})`,
    tooDeep: w => `– це пристрій рівня ${w.lim}, він не може відкривати рівень ${w.n}`
  },
  info: {
    myMac: m => `Моя MAC: ${m}`, myIp: (ip, net) => `Моя IP: ${ip} (мережа ${net})`, myPort: p => `Мій порт джерела: ${p}`,
    gw: (ip, mac) => `Шлюз: ${ip} → MAC ${mac || 'невідома (спершу дізнатися через ARP)'}`, dnsSrv: ip => `DNS-сервер: ${ip}`,
    webIp: ip => `www.beispiel.de → ${ip || 'ще невідомо'}`, macTable: () => 'Таблиця MAC:', macPort: (m, p, n) => `${m} → порт ${p} (${n})`,
    bcAll: b => `Broadcast ${b} → усі порти`, ifLan: (m, ip) => `Інтерфейс LAN: ${m} / ${ip}`, ifWan: (m, ip) => `Інтерфейс WAN: ${m} / ${ip}`,
    routeDirect: n => `Маршрут ${n} → напряму (LAN)`, routeVia: (n, v) => `Маршрут ${n} → через ${v} (WAN)`, arp: (ip, m) => `ARP: ${ip} = ${m}`,
    fwdRule: () => 'Під час пересилання: TTL − 1, нова MAC джерела й нова MAC призначення', svcPort: p => `Служба на порту ${p}`
  },
  lexicon: '📖 Словник', help: '❓ Інструкція', chat: '💬 Чат', chatPh: 'Напиши повідомлення …', send: 'Надіслати',
  search: 'Пошук …', allTopics: 'Усі теми', general: 'Загальне', nameTaken: 'Це ім’я вже зайняте або кімната заповнена.',
  howTitle: 'Як працює гра',
  how: [
    'Разом ви – мережа. Кожна людина грає пристрій: клієнт, комутатор (switch), маршрутизатор (router), DNS-сервер або вебсервер.',
    'У лобі кожен обирає пристрій. Вільні пристрої грає комп’ютер.',
    'Клієнт хоче відкрити вебсторінку. Для цього він надсилає кадри (пакети даних) через мережу.',
    'Коли ти отримуєш кадр, відкривай його рівень за рівнем (модель OSI). Комутатор відкриває лише до рівня 2, маршрутизатор – до рівня 3. Відкрити забагато чи замало – це помилка.',
    'Потім ти вирішуєш: на який пристрій надіслати кадр? Чи обробити його самому?',
    'З рівня 2 ти також заповнюєш поля: MAC-адресу, IP-адресу, порт, TTL. Дані є в розділі «Мої таблиці».',
    'Після помилки кадр втрачається, і його треба надіслати знову. Мета: усі клієнти виконують завдання з якомога меншою кількістю помилок.',
    'Домовляйтеся – вголос або в чаті. Нове слово? Відкрийте словник 📖.'
  ]
},
// =============================================================================
tr: {
  name: 'Adın', room: 'Oda kodu (ör. TAI11)', join: 'Katıl',
  roomL: 'Oda', you: 'Sen', progress: 'İlerleme', errors: 'Hatalar', events: 'Ağ olayları',
  chooseDev: 'Cihazını seç', freeHint: 'Boş cihazları bilgisayar oynar.', free: 'boş', take: 'Al', leave: 'Bırak',
  moreClient: '➕ Bir istemci daha', level: 'Seviye', start: 'Oyunu başlat', waitHost: n => `${n} oyunu başlatana kadar bekle …`,
  levels: { 1: 'Seviye 1 – İletme: katmanları aç ve hedefi seç. Alanları program doldurur.', 2: 'Seviye 2 – Alanları kendin doldur (MAC, IP, port, TTL).', 3: 'Seviye 3 – Tam: ARP ve TCP el sıkışması ile.' },
  computer: '🤖 Bilgisayar', worksUpTo: n => `Bu cihaz ${n}. katmana kadar çalışır.`, myTables: 'Tablolarım (yardım)',
  waiting: q => `Çerçeve bekleniyor … (kuyruk: ${q})`, newTask: 'Yeni görev', frameRecv: 'Çerçeve alındı',
  frameOf: (a, b) => `Çerçeve ${a} / ${b}`, openNext: n => `🔓 Sonraki katmanı aç (${n}. katman)`, whatDo: 'Çerçeveyle ne yaparsın?',
  layerL: (n, name) => `Katman ${n} – ${name}`, choose: '– seç –', number: 'Sayı', noDev: 'Cihazın yok, izliyorsun.',
  doneT: '🎉 Başardınız!', doneS: (a, b, e) => `İlerleme ${a}/${b} · ağdaki hatalar: ${e}`, errEval: 'Hataların değerlendirmesi:',
  backLobby: 'Lobiye dön', waitFor: n => `${n} bekleniyor …`,
  layers: ['Fiziksel', 'Veri bağı', 'Ağ', 'Taşıma', 'Oturum', 'Sunum', 'Uygulama'],
  fields: { 'l2.src': 'Kaynak MAC', 'l2.dst': 'Hedef MAC', 'l2.type': 'Tür', 'l3.src': 'Kaynak IP', 'l3.dst': 'Hedef IP', 'l3.ttl': 'TTL', 'l3.proto': 'Protokol', 'l3.info': 'ARP', 'l3.mac': 'MAC cevabı', 'l4.src': 'Kaynak port', 'l4.dst': 'Hedef port', 'l4.flags': 'Bayraklar', 'l7': 'Yük verisi', '_signal': 'Sinyal' },
  form: { 'l2.src': 'Yeni kaynak MAC', 'l2.dst': 'Hedef MAC', 'l3.mac': 'MAC cevabı', 'l3.dst': 'Hedef IP', 'l4.dst': 'Hedef port', 'l3.ttl': 'Yeni TTL', 'l7': 'Cevap verisi' },
  special: { _bits: 'kablodaki bitler', _noHdr: 'başlık yok', _noData: 'yük verisi yok', _noL56: '(bu oyunda kendi verisi yok)' },
  tx: { ARP: 'ARP – ağ geçidinin MAC adresini sor', DNS: 'DNS – www.beispiel.de’nin IP adresini sor', TCP: 'TCP – web sunucusuyla el sıkışma', HTTP: 'HTTP – web sayfasını yükle' },
  opt: { FLOOD: '📢 Flood (giriş hariç tüm portlara)', PROCESS: '✅ Kendim işle (uygulama)', DROP: '🗑 At' },
  log: {
    start: e => `Seviye ${e.level} başladı. Alınan cihazları siz oynuyorsunuz, boşları bilgisayar oynuyor.`,
    drop: (e, why) => `✘ ${e.dev}: ${why} – çerçeve (${e.tx}) kayboldu.`,
    timeout: (e, tx) => `⏱ ${e.dev}: zaman aşımı – “${tx}” yeniden gönderilmeli.`,
    cdone: e => `🏁 ${e.dev} tüm görevleri tamamladı!`, alldone: () => '🎉 Tüm istemciler bitirdi!',
    final: (e, tx) => `✔ ${e.dev} için “${tx}” tamamlandı.`,
    fwd: e => `✔ ${e.dev}: ${e.tx} (çerçeve ${e.leg}) → ${e.to === 'FLOOD' ? 'diğer tüm portlar' : e.to}`
  },
  why: {
    notOpened: w => `çerçeveyi sadece ${w.n}. katmana kadar açtı ve böyle işleyemez`,
    field: (w, f) => `“${f}” alanı yanlış`, dropped: () => 'çerçeveyi attı', flooded: () => 'gereksiz yere flood yaptı',
    processed: () => 'çerçeveyi iletmek yerine kendisi işledi', wrongDev: w => `yanlış cihaza gönderdi (${w.to})`,
    tooDeep: w => `${w.lim}. katman cihazıdır, ${w.n}. katmanı açamaz`
  },
  info: {
    myMac: m => `MAC adresim: ${m}`, myIp: (ip, net) => `IP adresim: ${ip} (ağ ${net})`, myPort: p => `Kaynak portum: ${p}`,
    gw: (ip, mac) => `Ağ geçidi: ${ip} → MAC ${mac || 'bilinmiyor (önce ARP ile sor)'}`, dnsSrv: ip => `DNS sunucusu: ${ip}`,
    webIp: ip => `www.beispiel.de → ${ip || 'henüz bilinmiyor'}`, macTable: () => 'MAC tablosu:', macPort: (m, p, n) => `${m} → port ${p} (${n})`,
    bcAll: b => `Broadcast ${b} → tüm portlar`, ifLan: (m, ip) => `LAN arayüzü: ${m} / ${ip}`, ifWan: (m, ip) => `WAN arayüzü: ${m} / ${ip}`,
    routeDirect: n => `Rota ${n} → doğrudan (LAN)`, routeVia: (n, v) => `Rota ${n} → ${v} üzerinden (WAN)`, arp: (ip, m) => `ARP: ${ip} = ${m}`,
    fwdRule: () => 'İletirken: TTL − 1, yeni kaynak MAC ve yeni hedef MAC', svcPort: p => `${p} portunda hizmet`
  },
  lexicon: '📖 Sözlük', help: '❓ Nasıl oynanır', chat: '💬 Sohbet', chatPh: 'Mesaj yaz …', send: 'Gönder',
  search: 'Ara …', allTopics: 'Tüm konular', general: 'Genel', nameTaken: 'Bu isim zaten kullanılıyor veya oda dolu.',
  howTitle: 'Oyun nasıl oynanır',
  how: [
    'Hep birlikte bir ağsınız. Herkes bir cihazı oynar: istemci, switch, yönlendirici (router), DNS sunucusu veya web sunucusu.',
    'Lobide herkes bir cihaz seçer. Boş cihazları bilgisayar oynar.',
    'İstemci bir web sayfası açmak istiyor. Bunun için ağ üzerinden çerçeveler (veri paketleri) gönderir.',
    'Bir çerçeve aldığında onu katman katman açarsın (OSI modeli). Switch sadece 2. katmana kadar, yönlendirici 3. katmana kadar açar. Fazla veya az açmak bir hatadır.',
    'Sonra karar verirsin: Çerçeveyi hangi cihaza gönderiyorum? Yoksa kendim mi işliyorum?',
    '2. seviyeden itibaren alanları da doldurursun: MAC adresi, IP adresi, port, TTL. Verileri “Tablolarım” bölümünde bulursun.',
    'Bir hatadan sonra çerçeve kaybolur ve yeniden gönderilmelidir. Hedef: Tüm istemciler görevlerini mümkün olduğunca az hatayla bitirsin.',
    'Birbirinizle konuşun – sesli veya sohbette. Yeni bir kelime mi? Sözlüğü 📖 açın.'
  ]
}
};
