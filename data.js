// ─────────────────────────────────────────────────────────────────────────────
//  ORLANDO RAYS — DATA
//  This is the only file you edit each week. Everything else is calculated.
// ─────────────────────────────────────────────────────────────────────────────

const TEAM = {
  name: 'Orlando Rays',
  short: 'Rays',
  city: 'Orlando, FL',
  season: '2026–27'
};

const LEAGUE = {
  name: 'Liga Amistosa de Orlando',
  regularSeasonGames: 16,   // per team
  playoffTeams: 6,
  playoffMinGames: 8,        // rules 4 & 10: games needed to play in playoffs
  playoffMinGamesPitcher: 6, // rule 4: pitchers need 6
  inningsPerGame: 6,        // used for ERA (earned runs per 6 innings)
  // All 9 teams (from the league's Nov 22 graphic)
  teams: [
    'Orlando Rays', 'Cleveland', 'Los Brechones', 'Team Buffalo', 'Los Vengadores',
    'Team Añejo', 'Team Panas', 'Dodgers', 'Altamira', 'Venezuela Power'
  ]
};

// Fields. Fill in the address so "Directions" works.
const FIELDS = {
  beisbol: { name: 'Beisbol Field', address: '', mapsUrl: '' },
  hoyo:    { name: 'El Hoyo', address: '', mapsUrl: '' }
};

// ─── SCHEDULE (Rays games) ───────────────────────────────────────────────────
// One entry per GAME (a doubleheader day = 2 entries with num: 1 and num: 2).
//   home:  true = we're home, false = away, null = not known yet
//   time:  "9:00 AM" or "TBD"
//   score: null until played, then { us: 8, them: 5 }
//   line:  optional inning-by-inning runs, e.g. { us: [2,0,1,3,0,2], them: [0,1,0,0,4,0,0] }
const GAMES = [
  { id: '2026-11-22-g1', date: '2026-11-22', num: 1, time: '9:00 AM', field: 'beisbol',
    opponent: 'Cleveland', home: true,  score: { us: 3, them: 1 }, notes: 'Opening day doubleheader' },
  { id: '2026-11-22-g2', date: '2026-11-22', num: 2, time: '10:30 AM', field: 'beisbol',
    opponent: 'Cleveland', home: null,  score: { us: 12, them: 13 }, notes: 'Battled back. Rays outscored Cleveland 15–14 over the doubleheader.' },
  { id: '2026-11-29-g1', date: '2026-11-29', num: 1, time: '9:00 AM', field: 'hoyo',
    opponent: 'Dodgers', home: true, score: { us: 5, them: 0 },
    line: { us: [1, 4, 0, 0, 0, 'X'], them: [0, 0, 0, 0, 0, 0] },
    notes: 'Ramesh (Chait) threw a complete-game no-hitter.' },
  { id: '2026-11-29-g2', date: '2026-11-29', num: 2, time: 'TBD', field: 'hoyo',
    opponent: 'Dodgers', home: false, score: { us: 23, them: 7 },
    line: { us: [0, 9, 9, 5], them: [0, 3, 4] },
    notes: 'Mercy-rule win after 4 innings. Back-to-back 9-run innings in the 2nd and 3rd.' },
  { id: '2026-12-06-g1', date: '2026-12-06', num: 1, time: '9:00 AM', field: null,
    opponent: 'Team Añejo', home: null, score: { us: 0, them: 6 },
    notes: 'Manny Velázquez went the distance and kept it close until Añejo broke it open in the last inning.' },
  { id: '2026-12-06-g2', date: '2026-12-06', num: 2, time: 'TBD', field: null,
    opponent: 'Team Añejo', home: false, score: { us: 8, them: 11 },
    line: { us: [3, 0, 0, 5, 0], them: [2, 0, 3, 6, 0] },
    notes: 'Negee Harris hit an inside-the-park grand slam (4 RBI) in the 5-run 4th.' },
  { id: '2026-12-13-g1', date: '2026-12-13', num: 1, time: '9:00 AM', field: null,
    opponent: 'Venezuela Power', home: false, score: { us: 0, them: 7 },
    line: { us: [0, 0, 0, 0], them: [3, 0, 0, 4] },
    notes: 'Lost by knockout in the 4th.' },
  { id: '2026-12-13-g2', date: '2026-12-13', num: 2, time: 'TBD', field: null,
    opponent: 'Venezuela Power', home: true, score: { us: 7, them: 10 },
    line: { us: [0, 1, 0, 0, 6, 0], them: [0, 7, 1, 0, 0, 2] },
    notes: 'Six-run 5th tied it 7-7; Venezuela Power scored 2 in the 6th. Manny Velázquez went 3-for-3.' },
  { id: '2026-12-20-g1', date: '2026-12-20', num: 1, time: '9:00 AM', field: null,
    opponent: 'Los Brechones', home: false, score: { us: 0, them: 8 },
    line: { us: [0, 0, 0, 0, 0, 0], them: [4, 0, 0, 4, 0, 'X'] },
    notes: 'Luis Martínez went 2-for-2.' },
  { id: '2026-12-20-g2', date: '2026-12-20', num: 2, time: 'TBD', field: null,
    opponent: 'Los Brechones', home: true, score: { us: 3, them: 2 },
    line: { us: [2, 0, 0, 0, 0, 0, 1], them: [0, 0, 0, 0, 2, 0, 0] },
    notes: 'Walk-off win in the 7th (extra innings). Ramesh (Chait) went the distance.' },
  { id: '2026-12-27-g1', date: '2026-12-27', num: 1, time: '9:00 AM', field: null,
    opponent: 'Team Buffalo', home: true, score: { us: 6, them: 2 },
    line: { us: [4, 0, 0, 1, 1, 'X'], them: [0, 1, 0, 0, 0, 1] },
    notes: 'Four-run 1st. Ramesh (Chait) got the win; Anthony Torres (triple, 2 RBI) and Deano Thompson each went 3-for-3.' },
  { id: '2026-12-27-g2', date: '2026-12-27', num: 2, time: 'TBD', field: null,
    opponent: 'Team Buffalo', home: null, score: { us: 2, them: 12 },
    notes: 'Both Rays runs came in the 1st inning.' }
];

// ─── OTHER LEAGUE RESULTS (games the Rays weren't in) ────────────────────────
// Only needed for the standings table. One line per game. Scores are optional:
//   { date: '2026-11-22', winner: 'Team A', loser: 'Team B' }
//   { date: '2026-11-22', winner: 'Team A', loser: 'Team B', winnerScore: 6, loserScore: 4 }
const OTHER_RESULTS = [
  // Nov 22: all doubleheaders (Altamira had the bye)
  { date: '2026-11-22', winner: 'Los Brechones',  loser: 'Team Buffalo' },
  { date: '2026-11-22', winner: 'Los Brechones',  loser: 'Team Buffalo' },
  { date: '2026-11-22', winner: 'Los Vengadores', loser: 'Team Añejo' },
  { date: '2026-11-22', winner: 'Los Vengadores', loser: 'Team Añejo' },
  { date: '2026-11-22', winner: 'Team Panas',     loser: 'Dodgers' },
  { date: '2026-11-22', winner: 'Team Panas',     loser: 'Dodgers' },
];

// ─── LEAGUE RULES ────────────────────────────────────────────────────────────
// From the "Reglas de la Liga" graphic (WhatsApp, Nov 3 2026). English is our translation.
const RULES = [
  { es: 'Todos los juegos serán a 6 entradas o 1 hora y 10 min.',
    en: 'All games are 6 innings or 1 hour 10 minutes.' },
  { es: 'Antes de comenzar el juego cada dirigente debe entregar su line-up debidamente llenado con el nombre y apellido y sus posiciones. Todo jugador suplente que no esté en el line card no podrá jugar ese partido.',
    en: 'Before the game, each manager must hand in a lineup card filled out with first and last names and positions. Any sub not on the line card cannot play that game.' },
  { es: 'Jugador que sea puesto a jugar y no esté en el line-up, después de un lanzamiento cantado será descalificado del juego ya que es un jugador ilegal.',
    en: 'A player put in the game who is not on the lineup is an illegal player and is disqualified from the game once a pitch has been called.' },
  { es: 'Todos los jugadores tienen que tener mínimo 8 juegos y los pitchers 6 juegos para poder jugar en los playoffs y serie final.',
    en: 'Players need at least 8 games, and pitchers 6 games, to play in the playoffs and final series.' },
  { es: 'Solo el mánager puede reclamar jugadas con el árbitro. Cualquier otro jugador que intervenga con el árbitro y el árbitro lo expulse del juego tiene una multa de $30 dólares.',
    en: 'Only the manager may dispute calls with the umpire. Any other player who argues with the umpire and gets ejected is fined $30.' },
  { es: 'Pisa y corre desde segunda y tercera.',
    en: 'Tag-ups are allowed from second and third.' },
  { es: 'Hay nocaut de 12 carreras en la 3.ª entrada y de 10 carreras desde la 4.ª entrada.',
    en: 'Mercy rule: 12 runs after the 3rd inning, 10 runs from the 4th inning on.' },
  { es: 'Solo corredor emergente por el pitcher y catcher.',
    en: 'Courtesy runners only for the pitcher and catcher.' },
  { es: 'Todos los juegos empiezan a las 9:00 AM y si a las 9:15 hay un equipo incompleto será un forfeit.',
    en: 'All games start at 9:00 AM. A team that is still incomplete at 9:15 forfeits.' },
  { es: 'Si NO calificas 8 juegos no puedes entrar a los playoffs o serie final.',
    en: 'If you don’t reach 8 games, you can’t play in the playoffs or final series.' },
  { es: 'Si tenemos un juego empatado en la 6ta entrada habrá corredor en 2da y el corredor será el último out de la entrada que pasó. Esta regla aplica solo en la serie regular.',
    en: 'If a game is tied after the 6th inning, each extra inning starts with a runner on 2nd: the last out of the previous inning. Regular season only.' },
  { es: 'Roster de 25 peloteros máximo.',
    en: 'Rosters are capped at 25 players.' },
  { es: 'Los pitchers son obligados a usar la careta.',
    en: 'Pitchers must wear a face mask.' },
  { es: 'Cada equipo pone una bola nueva y otra usada.',
    en: 'Each team provides one new ball and one used ball.' },
  { es: 'Todo equipo debe tener uniforme.',
    en: 'Every team must wear uniforms.' },
  { es: 'La liga no es responsable por algún daño dentro del complejo ni afuera del mismo.',
    en: 'The league is not responsible for any damage inside or outside the complex.' },
  { es: 'Si el pitcher es removido al banco ya no podrá volver a jugar en ninguna posición en ese juego.',
    en: 'A pitcher who is taken out to the bench cannot return at any position that game.' },
  { es: 'Cada equipo tiene la responsabilidad de limpiar el dugout cada vez que culminen los juegos. De encontrar basura habrá una multa de $20 dólares.',
    en: 'Each team must clean its dugout after every game. If trash is found, the fine is $20.' },
  { es: 'El short field debe jugar en la grama.',
    en: 'The short fielder must play on the grass.' },
  { es: 'No se permiten cleats de metal; solamente cleats de goma.',
    en: 'No metal cleats. Rubber cleats only.' },
  { es: 'Si hay una doble matanza el jugador debe salirse; de no hacerlo es puesto out.',
    en: 'On a double-play attempt, the runner must get out of the way. If not, he is called out.' },
];

// ─── ROSTER ──────────────────────────────────────────────────────────────────
// id: short, unique, no spaces (used in BOX below). number/positions optional.
// Add number: and positions: [...] to anyone as you get them.
const ROSTER = [
  { id: 'luis-bueno',         name: 'Luis Bueno', positions: ['2B'] },
  { id: 'luis-martinez',      name: 'Luis Martínez', positions: ['C'] },
  { id: 'george-castillo',    name: 'George Castillo' },
  { id: 'albert-corniell',    name: 'Albert Corniell', positions: ['1B'] },
  { id: 'randy-rodriguez',    name: 'Randy Rodríguez', positions: ['3B'] },
  { id: 'omar-lugo',          name: 'Omar Lugo', positions: ['SS'] },
  { id: 'manuel-contreras',   name: 'Manuel Contreras' },
  { id: 'enderson-jean',      name: 'Enderson Jean' },
  { id: 'alvaro-ascanio',     name: 'Alvaro Ascanio', positions: ['RF'] },
  { id: 'jose-roa',           name: 'José Roa' },
  { id: 'angel-vazquez',      name: 'Angel Vazquez' },
  { id: 'mychal-lett',        name: 'Mychal Lett', positions: ['LF'] },
  { id: 'chait-samuel',       name: 'Chait Samuel', positions: ['P'] },
  { id: 'rey-alvarado',       name: 'Reynaldo Alvarado', positions: ['EH'] },
  { id: 'deano-thompson',     name: 'Deano Thompson' },
  { id: 'jean-cruz',          name: 'Jean Cruz' },
  { id: 'anthony-torres',     name: 'Anthony Torres' },
  { id: 'juan-gomez',         name: 'Juan Gómez', positions: ['RCF'], nickname: 'Sonny' },
  { id: 'derlyn-reyes',       name: 'Darlyn Reyes' },
  { id: 'ray-peralta',        name: 'Ray Peralta', positions: ['LCF'] },
  { id: 'manny-velazquez',    name: 'Manny Velázquez' },
  { id: 'marvin-ramos',       name: 'Marvin Ramos' },
  { id: 'jorge-suarez',       name: 'Jorge Suárez' },
  { id: 'akeem-fleming',      name: 'Akeem Fleming' },
  { id: 'negee-harris',       name: 'Negee Harris', positions: ['1B'] },
  { id: 'jenuel-velazquez',   name: 'Jenuel Velázquez' },
  { id: 'limbito',            name: 'Limbito', positions: ['P'] },   // nickname; real name not known yet
];

// ─── BOX SCORES ──────────────────────────────────────────────────────────────
// Keyed by game id. Batting order = order listed. Leave out any stat that's 0.
//   batting:  ab r h 2b 3b hr rbi bb so hbp sb sf
//   pitching: ip (e.g. "4.2" = 4⅔) h r er bb so hbp hr, dec: 'W' | 'L' | 'S'
//             Pitching is different: leave out what you DON'T KNOW (shows as —).
//             If it really was zero, write 0.
const BOX = {
  '2026-11-22-g1': {
    // Scorebook notes: L4 = lineout to 2B, 4-3 = grounder 2B→1B, F6/F8/F9 = flyout SS/CF/RF,
    // L4-3 DP = lineout doubled off 1st, FC1 = fielder's choice to the pitcher.
    batting: {
      'omar-lugo':       { pos: 'SS', ab: 3 },                          // L4, 4-3, F6
      'mychal-lett':     { pos: 'LF', ab: 3, r: 1, h: 1, '3b': 1 },     // 3B, F8, F9
      'randy-rodriguez': { pos: '3B', ab: 2, bb: 1, so: 1 },            // BB, Kᴸ, 6-3
      'albert-corniell': { pos: '1B', ab: 2, h: 1, rbi: 1, so: 1 },     // 1B (RBI), K
      'juan-gomez':      { pos: 'RCF', ab: 1, bb: 1 },                   // BB, 4-3
      'rey-alvarado':    { pos: 'EH', ab: 2, r: 1, h: 1 },              // L4-3 DP, 1B
      'luis-bueno':      { pos: '2B', ab: 2, h: 1 },                    // 4-3, 1B
      'luis-martinez':   { pos: 'C', ab: 2, h: 2, rbi: 1 },            // 1B, 1B (RBI)
      'ray-peralta':     { pos: 'LCF', ab: 1, bb: 1 },                   // FC1, BB
      'alvaro-ascanio':  { pos: 'RF', ab: 2, h: 1, so: 1 },             // 1B, K
      'chait-samuel':    { pos: 'P', ab: 2, h: 1, rbi: 1 },            // 1B (RBI), 4-3
    },
    pitching: {
      // Complete game. H / BB / SO not tracked yet. ER = R (errors not tracked yet).
      'chait-samuel':    { ip: '6.0', r: 1, er: 1, dec: 'W' },
    }
  },
  '2026-11-22-g2': {
    // Lineup order as given. Subs listed right after the player they replaced.
    batting: {
      'omar-lugo':       { ab: 1, r: 1, bb: 2, rbi: 1 },             // BB, 1-3, BB (RBI); also out on the bases as a pinch runner
      'mychal-lett':     { ab: 4, r: 2, h: 3, '2b': 1, rbi: 2 },     // 1B, 2B, 4-3, 1B
      'randy-rodriguez': { ab: 1, r: 2, h: 1, bb: 2, rbi: 2 },       // BB, BB, 1B
      'albert-corniell': { ab: 2, bb: 2 },                           // FC4, BB, 4-3, BB  (sent as "Alvaro"; 4th spot = Albert?)
      'juan-gomez':      { ab: 4, h: 2, rbi: 2, so: 1 },             // 5-3, 1B (RBI), K, 1B (RBI)
      'marvin-ramos':    { ab: 2, h: 1, bb: 2, rbi: 1 },             // BB, BB, 1B (RBI), F9
      'rey-alvarado':    { ab: 3, r: 1, h: 2, sf: 1, rbi: 1 },       // 1B, SF8 (RBI), 1B, F9
      'luis-bueno':      { ab: 2, h: 1, bb: 1, so: 1 },              // BB, K, 1B
      'luis-martinez':   { ab: 2, rbi: 1 },                          // 5-4-3 DP (RBI), 4-3
      'chait-samuel':    { r: 1, bb: 1 },                            //   PH for Luis M: BB
      'ray-peralta':     { ab: 2, bb: 1, so: 1 },                    // BB, 1-3, Kᴸ
      'alvaro-ascanio':  { ab: 1, h: 1, bb: 1 },                     // BB, 1B
      'deano-thompson':  { r: 1, bb: 1, rbi: 1 },                    //   sub for Alvaro: BB (RBI)
    },
    pitching: {
      // ER = R (errors not tracked yet). H / BB / SO not tracked yet. L not assigned.
      'mychal-lett':     { ip: '1.1', r: 7, er: 7 },
      'luis-martinez':   { ip: '1.2', r: 2, er: 2 },
      'chait-samuel':    { ip: '3.0', r: 4, er: 4 },
    }
  },
  '2026-11-29-g2': {
    // Away, mercy-rule win after 4. Lineup order as given. Subs listed right after the player they replaced.
    // E# = reached on an error (counts as an AB, no hit).
    batting: {
      'marvin-ramos':    { pos: 'OF', ab: 2, r: 2, h: 1, bb: 1, rbi: 3 },   // E6 (2 RBI), BB, 1B (RBI)
      'mychal-lett':     { pos: 'LF', ab: 2, r: 1, h: 1, rbi: 3 },          // F8, E10 (2 RBI), 1B (RBI)
      'deano-thompson':  { pos: 'LF', ab: 1, so: 1 },                       //   sub for Mychal: K
      'randy-rodriguez': { ab: 4, h: 1, rbi: 1 },                           // F7, 4-3, 1B (RBI), FC
      'manny-velazquez': { ab: 1, r: 2, bb: 2, so: 1 },                     // BB, BB, Kᴸ
      'negee-harris':    { ab: 3, r: 2, h: 1 },                             // E7, 1B, FC
      'enderson-jean':   { ab: 1, r: 1, h: 1, '2b': 1 },                    // ground-rule 2B
      'manuel-contreras':{ ab: 2, r: 1, h: 1, rbi: 1 },                     //   sub for Enderson: 1B (RBI), E3
      'omar-lugo':       { ab: 3, r: 2, h: 1 },                             // F7, FC6, 1B
      'luis-bueno':      { ab: 2, r: 2, h: 2, rbi: 3 },                     // 1B, 1B (3 RBI)
      'jean-cruz':       { ab: 2, r: 3, h: 2, hr: 1, bb: 1, rbi: 4 },       // 1B (RBI), BB, inside-the-park HR (3 RBI)
      'derlyn-reyes':    { ab: 3, r: 2, h: 3, rbi: 1 },                     // 1B, 1B, 1B (RBI)
      'juan-gomez':      { ab: 1, r: 1 },                                   // FC4
      'luis-martinez':   { ab: 2, r: 2, h: 2, rbi: 1 },                     //   sub for Juan: 1B, 1B (RBI)
      'rey-alvarado':    { ab: 3, r: 2, h: 2, rbi: 2 },                     // 1B, E6, 1B (2 RBI)
    },
    pitching: {
      // ER = R (errors not tracked yet). H / BB / SO not tracked. No decision assigned.
      'angel-vazquez':   { ip: '1.2', r: 3, er: 3 },   // the 3 runs came in the 2nd
      'manny-velazquez': { ip: '1.1', r: 4, er: 4 },   // the 4 runs came in the 3rd
    }
  },
  '2026-11-29-g1': {
    // Home. Lineup order as given. Subs listed right after the player they replaced.
    batting: {
      'marvin-ramos':    { r: 1, ab: 2, bb: 1 },                  // BB, F6, FC4
      'mychal-lett':     { ab: 1, bb: 1 },                        // BB, F9
      'randy-rodriguez': { ab: 2, h: 1 },                         // 1B, FC1
      'manny-velazquez': { bb: 1, sf: 1, rbi: 1 },                // SF8 (RBI), BB
      'manuel-contreras':{ ab: 2 },                               // 4-3, F6
      'negee-harris':    {},                                      //   sub for Contreras: no plate appearance
      'enderson-jean':   { ab: 2, r: 1, h: 1 },                   // 1B, FC5
      'omar-lugo':       { ab: 2, r: 1, h: 1 },                   // 1B, F6
      'luis-bueno':      { ab: 1, r: 1, bb: 1 },                  // BB, 5-3
      'luis-martinez':   { r: 1, bb: 1, rbi: 1 },                 // BB (RBI)
      'jean-cruz':       { ab: 1 },                               //   sub for Luis M: 6-3
      'derlyn-reyes':    { ab: 2, h: 1, rbi: 1 },                 // 1B (RBI), 4-3
      'juan-gomez':      { ab: 2, h: 2, rbi: 2 },                 // 1B, 1B (2 RBI)
      'rey-alvarado':    { ab: 2 },                               // F5, F8
    },
    pitching: {
      // Complete-game no-hitter. BB / SO not tracked.
      'chait-samuel':    { ip: '6.0', h: 0, r: 0, er: 0, dec: 'W' },
    }
  },
  '2026-12-06-g1': {
    // Lineup order as given. Subs listed right after the player they replaced. E# = reached on an error (AB, no hit).
    batting: {
      'omar-lugo':       { ab: 2, bb: 1 },                  // F7, E6, BB
      'randy-rodriguez': { ab: 3, h: 1 },                   // F8, F10, 1B
      'jean-cruz':       { ab: 3 },                         // F1, F8, 4-6 (FC)
      'manny-velazquez': { pos: 'P', ab: 2, bb: 1 },        // BB, 6-4, 5-3
      'albert-corniell': { ab: 3, h: 1, so: 1 },            // Kᴸ, E6, 1B
      'george-castillo': { ab: 1, bb: 1 },                  // F1, BB
      'deano-thompson':  { ab: 1, so: 1 },                  //   sub for Castillo: K
      'luis-martinez':   { bb: 1 },                         // BB
      'mychal-lett':     { ab: 2 },                         //   sub for Luis M: F1, 4-3
      'luis-bueno':      { ab: 2 },                         // F8, F5
      'alvaro-ascanio':  { ab: 2, so: 1 },                  // K, 5U
      'negee-harris':    {},                                //   sub for Ascanio: no plate appearance
      'jose-roa':        { ab: 2, so: 1 },                  // 5-3, K
      'rey-alvarado':    { ab: 2 },                         // F3, F6
    },
    pitching: {
      // Complete game. 6.0 IP assumed. ER = R (errors not tracked). H / BB / SO not tracked.
      'manny-velazquez': { ip: '6.0', r: 6, er: 6, dec: 'L' },
    }
  },
  '2026-12-06-g2': {
    // Lineup order as given.
    batting: {
      'omar-lugo':       { ab: 2, bb: 1 },                          // BB, 4-3, F8
      'mychal-lett':     { ab: 3, h: 2, '2b': 1 },                  // 4-3, 2B, 1B
      'randy-rodriguez': { ab: 3, r: 1 },                           // E6, 1-3, 4-3
      'akeem-fleming':   { ab: 2, r: 2, h: 1, bb: 1, rbi: 1 },      // 1B, 4-3, BB
      'manny-velazquez': { ab: 2, h: 1, '2b': 1, bb: 1, rbi: 1 },   // BB, 4-3, 2B (RBI)
      'jean-cruz':       { ab: 1, h: 1, bb: 1, rbi: 1 },            // BB, 1B (RBI)
      'albert-corniell': { ab: 2, r: 1, rbi: 1 },                   // 4-3, FC (RBI)
      'luis-martinez':   { pos: 'P', ab: 1, r: 1, h: 1, bb: 1 },    // BB, 1B
      'luis-bueno':      { ab: 1, r: 1, h: 1, bb: 2 },              // BB, BB, 1B
      'deano-thompson':  { ab: 2, r: 1, h: 1, rbi: 1 },             // F10, 1B (RBI)
      'negee-harris':    { ab: 2, r: 1, h: 1, hr: 1, rbi: 4 },      // F8, inside-the-park grand slam
    },
    pitching: {
      // ER = R (errors not tracked). H / BB / SO not tracked.
      // Luis M: 1st and 2nd (2 R). Manny: 3rd to 5th (9 R); Añejo took the lead for good in the 3rd.
      'luis-martinez':   { ip: '2.0', r: 2, er: 2 },
      'manny-velazquez': { ip: '3.0', r: 9, er: 9, dec: 'L' },
    }
  },
  '2026-12-13-g1': {
    // Lineup order as given.
    batting: {
      'jenuel-velazquez':{ ab: 1, bb: 1 },                 // 6-3, BB
      'omar-lugo':       { ab: 2, so: 1 },                 // K, FC6
      'randy-rodriguez': { ab: 2 },                        // F8, 6U-3
      'manny-velazquez': { pos: 'P', ab: 2, so: 1 },       // F6, K
      'anthony-torres':  { ab: 1 },                        // 5-3
      'luis-martinez':   { ab: 1 },                        // F4
      'marvin-ramos':    { ab: 1, h: 1 },                  // 1B
      'luis-bueno':      { ab: 1, h: 1 },                  // 1B
      'rey-alvarado':    { ab: 1 },                        // FC
      'alvaro-ascanio':  { ab: 1 },                        // F6
      'jean-cruz':       {},                               //   sub: no plate appearance
      'jose-roa':        {},                               //   sub: no plate appearance
    },
    pitching: {
      // 4.0 IP assumed (knockout in the 4th). ER = R. H / BB / SO not tracked.
      'manny-velazquez': { ip: '4.0', r: 7, er: 7, dec: 'L' },
    }
  },
  '2026-12-13-g2': {
    // Lineup order as given. L10 = lineout to the 4th outfielder.
    batting: {
      'jenuel-velazquez':{ ab: 3, r: 1, h: 1, rbi: 1 },               // F8, F10, 1B (RBI)
      'marvin-ramos':    { ab: 2, h: 1, '2b': 1, bb: 1 },              // F8, 2B, BB
      'randy-rodriguez': { ab: 2, bb: 1 },                             // 6-3, E8, BB
      'manny-velazquez': { pos: 'P', ab: 3, r: 1, h: 3, rbi: 1 },      // 1B, 1B, 1B
      'anthony-torres':  { ab: 3, h: 1, '2b': 1, rbi: 2 },             // F10, F3, 2B (2 RBI)
      'albert-corniell': { ab: 2, bb: 1 },                             // 5-3, BB, F2
      'jean-cruz':       { ab: 2, h: 1, bb: 1 },                       // BB, L10, 1B
      'luis-bueno':      { ab: 2, h: 2, bb: 1 },                       // 1B, BB, 1B
      'rey-alvarado':    { ab: 2, r: 1, h: 2, bb: 1, rbi: 1 },         // BB, 1B, 1B
      'jose-roa':        { ab: 3, r: 1, h: 1, rbi: 2 },                // FC4, 1B, FC4
      'omar-lugo':       { ab: 2, r: 1, h: 1, '3b': 1, rbi: 2 },       // L6, 3B (2 RBI)
    },
    pitching: {
      // Complete game. ER = R. H / BB / SO not tracked.
      'manny-velazquez': { ip: '6.0', r: 10, er: 10, dec: 'L' },
    }
  },
  '2026-12-20-g1': {
    // Away. Lineup order as given. "Reyes" = Darlyn Reyes, "Alvarado" = Reynaldo Alvarado.
    batting: {
      'jenuel-velazquez':{ ab: 2, h: 1 },             // 4-3, 1B
      'mychal-lett':     { ab: 2 },                   // F8, 3U
      'randy-rodriguez': { ab: 2 },                   // F7, 6-3
      'anthony-torres':  { ab: 1, bb: 1 },            // BB, F7
      'manny-velazquez': { pos: 'P', ab: 2 },         // F7, F4
      'derlyn-reyes':    { ab: 2 },                   // 3-4-3 DP, F7
      'luis-martinez':   { ab: 2, h: 2 },             // 1B, 1B
      'luis-bueno':      { ab: 2 },                   // F8, F7
      'ray-peralta':     { ab: 2, h: 1 },             // L7, 1B
      'rey-alvarado':    { ab: 2, h: 1 },             // L7, 1B
      'omar-lugo':       { ab: 1 },                   // 4-3
    },
    pitching: {
      // Brechones were home, so no bottom of the 6th. ER = R. H / BB / SO not tracked.
      'manny-velazquez': { ip: '5.0', r: 8, er: 8, dec: 'L' },
    }
  },
  '2026-12-20-g2': {
    // Home, walk-off in the 7th. Lineup order as given.
    batting: {
      'jenuel-velazquez':{ ab: 3, r: 1, h: 1 },                 // 1B, F9, F7
      'anthony-torres':  { ab: 3, h: 1 },                       // F7, 1B, 5-3
      'randy-rodriguez': { ab: 3, h: 1, '2b': 1, rbi: 1 },      // 2B, F8, 5-3
      'mychal-lett':     { ab: 2, bb: 1 },                      // F5, L3, BB
      'luis-martinez':   { ab: 3, h: 1 },                       // 1B, 5-3, F9
      'negee-harris':    { ab: 3, h: 1, rbi: 1 },               // 1B, 5-3, F9
      'ray-peralta':     { ab: 2, bb: 1 },                      // 5U, F10, BB
      'derlyn-reyes':    { ab: 3, so: 1 },                      // 3U, K, 6-3
      'rey-alvarado':    { ab: 2, h: 1, bb: 1 },                // BB, 1B, F8
      'omar-lugo':       { ab: 3, h: 1, rbi: 1 },               // F10, F10, 1B
    },
    pitching: {
      // Complete game, 7 innings (extras). ER = R. H / BB / SO not tracked.
      'chait-samuel':    { ip: '7.0', r: 2, er: 2, dec: 'W' },
    }
  },
  '2026-12-27-g1': {
    // Home. Lineup order as given.
    batting: {
      'jenuel-velazquez':{ ab: 3, r: 2, h: 1, bb: 1 },                  // 1B, F9, BB, F9
      'anthony-torres':  { ab: 3, r: 1, h: 3, '3b': 1, rbi: 2 },        // 3B (2 RBI), 1B, 1B
      'manny-velazquez': { ab: 1, bb: 1, sf: 1, rbi: 1 },               // SF8 (RBI), F7, BB
      'rey-alvarado':    { ab: 2, r: 1, bb: 1 },                        // BB, 4-3, F8
      'luis-martinez':   { ab: 2, r: 1, h: 2, bb: 1, rbi: 1 },          // 1B, BB, 1B
      'deano-thompson':  { ab: 3, h: 3 },                               // 1B, 1B, 1B
      'derlyn-reyes':    { ab: 2, sf: 1, rbi: 1 },                      // SF8 (RBI), 5-4-3 DP, PO (popout)
      'alvaro-ascanio':  { ab: 2, h: 1, bb: 1, rbi: 1 },                // BB, 5-3, 1B (RBI)
      'luis-bueno':      { ab: 3, so: 3 },                              // K, Kᴸ, Kᴸ
    },
    pitching: {
      // Complete game, 6.0 IP assumed. ER = R. H / BB / SO not tracked.
      'chait-samuel':    { ip: '6.0', r: 2, er: 2, dec: 'W' },
    }
  },
  '2026-12-27-g2': {
    // Lineup order as given.
    batting: {
      'jenuel-velazquez':{ ab: 2, r: 1, h: 1 },              // 1B, 3U
      'anthony-torres':  { ab: 2 },                          // F10, F4
      'manny-velazquez': { pos: 'P', ab: 1, r: 1, h: 1, rbi: 1 }, // 1B (RBI)
      'rey-alvarado':    { ab: 1, h: 1 },                    // 1B
      'luis-martinez':   { ab: 1, h: 1, rbi: 1 },            // 1B (RBI)
      'deano-thompson':  { ab: 1 },                          // F8
      'mychal-lett':     { ab: 1 },                          // F9
      'omar-lugo':       { ab: 1 },                          // F10
      'luis-bueno':      { ab: 1, so: 1 },                   // K
    },
    pitching: {
      // 12 runs between them; the split isn't known yet, so r/er are left out (keeps this game out of ERA).
      // Once known, add r and er to each line. L to Manny assumed.
      'manny-velazquez': { ip: '2.0', dec: 'L' },
      'limbito':         { ip: '1.0' },
    }
  },
  // '2026-11-22-g1': {
  //   batting: {
  //     luis: { ab: 4, r: 2, h: 3, '2b': 1, rbi: 2, bb: 1 },
  //   },
  //   pitching: {
  //     luis: { ip: '7.0', h: 6, r: 5, er: 3, bb: 2, so: 4, dec: 'W' },
  //   }
  // },
};
