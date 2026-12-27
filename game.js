// ==== GAME CONFIGURATION ====
const GAME_CONFIG = {
  playerSpeed: 3,
  gridSize: 50,
  canvasWidth: window.innerWidth,
  canvasHeight: window.innerHeight,
  initialArea: 'recepce',
  saveKey: 'researchFiles_save',
  maxScore: 100,
  scoreDistribution: {
    interview: 20,
    observation: 20,
    focusGroup: 20,
    diaryStudy: 20,
    analysis: 20
  }
};

// ==== CZECH TRANSLATIONS ====
const translations = {
  // Main menu
  newGame: 'Nová hra',
  continueGame: 'Pokračovat',
  
  // Areas
  recepce: 'Recepce',
  hlavniStudovna: 'Hlavní studovna',
  individuálníStudovna: 'Studovna pro individuální studium',
  diskusníMístnost: 'Diskusní místnost',
  výzkumnáKancelář: 'Výzkumná kancelář',
  odpočinkováZóna: 'Odpočinková zóna',
  
  // Activity titles
  activityInterview: 'Článek 1: Polostrukturovaný rozhovor',
  activityObservation: 'Článek 2: Pozorování',
  activityFocusGroup: 'Článek 3: Focus skupina',
  activityDiary: 'Článek 4: Deník Studie',
  activityAnalysis: 'Článek 5: Teoretická analýza',
  finalReport: 'Konečná zpráva',
  
  // Interview
  interviewIntro: 'Rozhovor s Terezou',
  interviewObjective: 'Úkol: Proveďte polostrukturovaný rozhovor s Terezou a shromážděte její názory na využití knihovny.',
  questionTypes: {
    open: 'Otevřená otázka',
    closed: 'Zavřená otázka',
    leading: 'Vedená otázka',
    followUp: 'Sledující otázka'
  },
  questionChoices: {
    q1: 'Můžeš mi popsat, jak obvykle vypadá tvoje studium během semestru?',
    q2: 'Chodíš do knihovny?',
    q3: 'Nemyslíš, že je knihynia příliš daleko a nepraktická?',
    q4: 'Můžeš mi o tom říct něco víc?',
    q5: 'Co přesně ti na prostředí knihovny nevyhovuje?'
  },
  interviewEvaluation: {
    good: 'Výborné vybíraní otázek. Otevřené a neutrální otázky umožňují respondentovi podrobněji zdůvodnit své názory.',
    poor: 'Uzavřené a vedené otázky mohou omezovat odpovědi a zavádět Bias. Snažte se používat otevřené otázky, které dávají respondentovi prostor vysvětlit.',
    feedback: 'Vysvětlení: Uzavřené otázky (ano/ne) dávají omezené informace. Vedené otázky předpokládají odpověd, kterou hledáte. Otevřené otázky umožňují hlubší prozkoumání zkušeností.'
  },
  interviewSaveKeyWords: ['rozhovor', 'Tereza', 'otevřené otázky', 'neutrální formulace'],
  
  // Observation
  observationIntro: 'Pozorování v hlavní studovně',
  observationObjective: 'Úkol: Proveďte pozorování chování studentů v hlavní studovně.',
  observableSituations: {
    seatSearch: 'Student hledá volné místo',
    leftDueToNoise: 'Student odešel kvůli hluku',
    laptopHeadphones: 'Student s laptopem a sluchátky',
    askingHelp: 'Student žádá o pomoc',
    areaChoice: 'Student si vybírá specifickou studovní oblast'
  },
  observationDistinction: {
    observation: 'Pozorování: Student několikrát změnil místo a nakonec odešel ze studovny.',
    interpretation: 'Interpretace: Studentovi se v knihovně nelíbilo.'
  },
  observationMethods: {
    participant: 'Učastnické pozorování',
    nonParticipant: 'Neučastnické pozorování'
  },
  observationEducational: {
    participantDesc: 'Učastnické pozorování: Výzkumník je součástí skupiny',
    nonParticipantDesc: 'Neučastnické pozorování: Výzkumník zůstává pozorováním oddělen',
    difference: 'Rozdíl: Učastnické pozorování umožňuje hlubší pochopení kontextu, ale může ovlivnit chování subjektů. Neučastnické pozorování zachovává objektivnost, ale může přehlédnout detailní interakce.'
  },
  observationSaveKeyWords: ['pozorování', 'hlavní studovna', 'místa', 'hluk'],
  
  // Focus group
  focusGroupIntro: 'Focus skupina',
  focusGroupObjective: 'Úkol: Moderujte fokusní rozhovor se čtyřmi studenty a zachovejte vyváženou diskuzi.',
  moderatorRole: 'Role moderátora: Udržujte diskusi na téme, povzbudujte méně mluvící účastníky a zamezte jedné osobě, aby dominovala.',
  "discussion dynamics": {
    domination: 'Dominance: Jedna účastnice začne převzít rozhovor.',
    encouragement: 'Podpora: Moderátka volá jinou účastnici k řeči.'
  },
  focusGroupEducational: {
    whatIs: 'Co je to focus skupina?: Focus skupina je kvalitativní metoda, při které se sejde malá skupina účastníků a probíhá vedená diskuse k konkrétnímu tématu.',
    moderatorRoleDesc: 'Role moderátora: Moderátor řídí diskusi, zajišťuje, že všichni účastníci mají možnost mluvit, a udržuje téma na uvozovky.',
    groupDynamicsDesc: 'Proč group dynamics matter: Interakce mezi účastníky může odhalit úhly, které by při individuálním rozhovoru nebyly zjištěny. Zároveň může dominující jedine}zamenit názory ostatních.',
    advantages: 'Výhody: - Odhaluje interakce mezi lidmi - Umožňuje objevit společné postoje - Relativně rychlý způsob shromažďování dat',
    limitations: 'Omezení: - Dominující účastníci mohou ovlivnit výsledky - Složitější analýza - Možné společenské tlaky na souhlas'
  },
  focusGroupStudents: {
    tereza: 'Tereza (22, Media Studies)',
    adam: 'Adam (24, Computer Science)',
    klara: 'Klára (21, Psychology)',
    martin: 'Martin (23, Sociology)'
  },
  focusGroupSaveKeyWords: ['focus skupina', 'moderovani', 'diskuse', 'skupinova dynamika'],
  
  // Diary study
  diaryIntro: 'Deník studie',
  diaryObjective: 'Úkol: Vyberte 2–3 studenty pro deník studie a sledujte jejich studijní návyky po 5 dnů.',
  diarySimulate: 'Simulace pěti dní deníků (nečekáte v reálném čase)',
  diaryEntries: {
    day1: 'Den 1',
    day2: 'Den 2',
    day3: 'Den 3',
    day4: 'Den 4',
    day5: 'Den 5'
  },
  diaryStudentEntries: {
    tereza: {
      day1: 'Dnes jsem se rozhodla nejít do knihovny. Raději studuji doma, kde mám klid a přístup ke všemu, potřebuju.',
      day2: 'Knihovna byla uzavřená, když jsem chtěla jet. Frustrující otevírací doba.',
      day3: 'Studium v knihovně by bylo hezké, ale trvá mi příliš dlouho se dostat až tam. Raději zůstanu doma.',
      day4: 'Má sestra potřebovala domácnost, tak jsem zůstala doma. Knihovna mě v tu chvíli nezajímala.',
      day5: 'Mám zkoušky, tak studuji všech kdekoliv. Knihovna mě v tuto chvíli nezajímá.'
    },
    adam: {
      day1: 'Ráno jsem jel do knihovny. Je fajn mít místo, kde se soustředit bez rozptylů.',
      day2: 'Knihovna byla plná, ale našel jsem místo u okna. Dobré osvětlení.',
      day3: 'Stalo se mi, že jsem zůstal doma, protože mi chyběl klid na učebně.',
      day4: 'Přemýšlím o tom, že zkusím studovat i v cafedu, ale knihovna je nejpřístupnější.',
      day5: 'Konkrétně dnes afternoon v knihovně byl príliš hlučný, tak jsem odešel dříve.'
    },
    klara: {
      day1: 'Pouze v examínním období navštěvujeme knihovnu. Potřebuji přístup k odborné literatuře.',
      day2: 'Knihovní otevírací doba mi někdy nevyhovuje, закрываю se dřív, než stihnu.',
      day3: 'Exam perioda: Knihovna je plná, ale mám rády tichý roh na patře.',
      day4: 'Dnes potřebuji online materiály, které mam už doma, takže knihovnu nevyužívám.',
      day5: 'Při závěrečných zkouškách navštívím knihovnu pro tichost.'
    },
    martin: {
      day1: 'Nevím, jaké služby knihovna nabízí. Převážně používám online zdroje.',
      day2: 'Knihovna by mohla být užitečná, ale nevím, co tam přesně nabízejí.',
      day3: 'Dnes jsem potřeboval přístup k online článkům, které jsem našel bez knihovny.',
      day4: 'Nepodařilo se mi najít volné místo, tak jsem raději studoval doma.',
      day5: 'Chybí mi informace o službách knihovny, tak jsem se rozhodl pro online řešení.'
    }
  },
  diaryEducational: {
    whatIs: 'Co je to deniková studie?: Deniková studie je kvalitativní metoda, při které účastníci zaznamenávají své zkušenosti a chování v reálném čase po určitou dobu.',
    differsFrom: 'Liší se od jednoho rozhovoru: Na rozdíl od jednorázového rozhovoru odhaluje změny v čase a každodenní rutiny.',
    advantages: 'Výhody: - Odhaluje změny v čase - Zachycuje každodenní realití - Umožňuje objevit situace, které by při rozhovoru nebyly zmiňovány',
    limitations: 'Omezení: - Vyžaduje od účastníků disciplínu - Možné vybrání pouze pozitivních nebo negativních zkušeností - Analýza může být časově náročná'
  },
  diarySaveKeyWords: ['deník', 'studijní návyky', '5 dní'],
  
  // Thematic analysis
  analysisIntro: 'Teoretická analýza',
  analysisObjective: 'Úkol: Organizujte shromážděná data do tematických kategorií na výzkumní desce.',
  analysisMethod: 'Teoretická analýza: Metoda pro identifikaci, analyzování a prezentování vzorců (témat) v kvalitativních datech.',
  codingExplanation: {
    whatIs: 'Co je to kódování?: Kódování je proces označování úseků dat (rozhovorů, pozorování, prohlášení) specifickými popisky (kódy), které identifikují významové aspekty.',
    codesCanGroup: 'Kódy mohou být grouped do širších tematických celků.',
    grounded: 'Analýza by měla být grounded in collected data (přesvědčivá na základě sbíraných dat), nikoliv na předpokladech.',
    notACollection: 'Důležité: Teoretická analýza je analytická technika, ne metoda pro sběr dat.'
  },
  possibleThemes: {
    dostupnostADoprava: 'Dostupnost a doprava',
    otevíracíDoba: 'Otevírací doba',
    studijníProstředí: 'Studijní prostředí',
    nedostatakMíst: 'Nedostatek míst k sezení',
    digitálníAlternativy: 'Digitální alternativy',
    informovanostOSlužbách: 'Informovanost o službách',
    osobníPreference: 'Osobní preference'
  },
  evidenceCards: {
    // Interview excerpts
    interviewTerezaDaleko: 'Tereza: "Knihynia je příliš daleko a nepraktická na dosažení."',
    interviewTerezaAtmosfera: 'Tereza: "Atmosféra v knihovně mi příliš nevyhovuje."',
    interviewAdamSeating: 'Adam: "Chybí dostate počet sedadel."',
    interviewAdamNoise: 'Adam: "Knihovna je příliš hlučná."',
    interviewKláraHours: 'Klára: "Otevírací doba nevyhovují."',
    interviewMartinServices: 'Martin: "Nevím, jaké služby knihovna nabízí."',
    // Observation excerpts
    obsSeatSearch: 'Student hledá volné místo a nakonec odešel.',
    obsLeftDueToNoise: 'Student odešel kvůli hluku vstudovně.',
    obsLaptopHeadphones: 'Student pracuje na laptopu se sluchátky.',
    obsAskingHelp: 'Student žádá o pomoc na informační desk.',
    obsAreaChoice: 'Student si vybírá konkrétní Studovní oblast.',
    // Focus group excerpts
    focusTerezaPrefersHome: 'Tereza: Preferuje studium doma nebo v cafés.',
    focusAdamSeating: 'Adam: Chybí mu dostate počí sedadel.',
    focusKláraExamPeriod: 'Klára: Knihovnu využívá především během examínního období.',
    focusMartinOnline: 'Martin: Výrazně spoléhá na online zdroje.',
    focusGroupDynamic: 'Diskuse: Účastníci si navzájem ovlivňují názory.'
  },
  analysisSaveKeyWords: ['thematic analysis', 'kódování', 'tematické kategorie'],
  
  // Diary findings
  diaryFindings: {
    terezaTravel: 'Tereza: Cestovní čas je rozhodujícím faktorem.',
    adamSeats: 'Adam: Nedostate sedadla a hluk.',
    kláraHours: 'Klára: Otevírací doba jsou příliš omezené.',
    martinAwareness: "Martin: Nedostatečná informace o službách."
  },
  
  // Final report
  finalReportTitle: 'Konečná výzkumná zpráva',
  researchQuestion: 'Výzkumná otázka:',
  methodsUsed: 'Použité metody:',
  mainFindings: 'Hlavní zjištění:',
  identifiedThemes: 'Identifikované téma:',
  evidence: 'Důkazy podporující zjištění:',
  recommendations: 'Doporučení pro univerzitu:',
  possibleRecommendations: {
    extendHours: 'Rozšířit otevírací dobu.',
    increaseSeats: 'Zvýšit počet dostupných sedadel.',
    createQuietZones: 'Vytvořit klidové studijní zóny.',
    improveCommunication: 'Zlepšit komunikaci o službách knihovny.',
    improveDigitalAccess: 'Zlepšit přístup k digitálním zdrojům.'
  },
  feedbackSupported: 'Vaše závěry jsou podpořené sbíranými daty.',
  feedbackNotSupported: 'Vaše závěry nejsou plně podpořené sbíranými daty.',
  finalEvaluation: 'Hodnocení mise',
  scoreDisplay: 'Celkové skóre: {score} z {max} bodů',
  missionCompleted: 'Mise dokončena!',
  
  // General
  escToClose: 'Stisknutím ESC zavřete dialogy a menu.',
  interact: 'Stisknutím E interagujete s postavami a objekty.',
  missionProgress: 'Pokrok mise',
  researchNotebook: 'Výzkumný poznámkový blok',
  researchBoard: 'Výzkumní deska',
  saveGame: 'Hra uložena lokálně.',
  loadGame: 'Načtená uložená hra.',
  
  // Activity completion messages
  activityCompleted: 'Článek dokončen.',
  activityEvaluation: 'Hodnocení',
  activityFeedback: 'Vědomostní kontrola',
  
  // Theme names (Czech)
  themeDostupnost: 'Dostupnost a doprava',
  themeOtevirka: 'Otevírací doba',
  themeProstredi: 'Studijní prostředí',
  themeMistenka: 'Nedostatek míst k sezení',
  temaDigitální: 'Digitální alternativy',
  temaInformovani: 'Informovanost o službách',
  temaPreference: 'Osobní preference'
};

// ==== GAME STATE ====
let gameState = {
  currentArea: 'recepce',
  previousArea: null,
  playerX: 0,
  playerY: 0,
  score: 0,
  completedActivities: [],
  notebookEntries: [],
  researchBoardCategories: {},
  interviewData: {},
  observationData: {},
  focusGroupData: {},
  diaryData: {},
  gameActive: false,
  dialogueActive: false,
  showHelp: false,
  // Activity states
  interviewActive: false,
  observationActive: false,
  focusGroupActive: false,
  diaryActive: false,
  analysisActive: false,
  finalReportActive: false
};

// ==== PLAYER CLASS ====
class Player {
  constructor() {
    this.width = 32;
    this.height = 32;
    this.x = 0;
    this.y = 0;
    this.speed = GAME_CONFIG.playerSpeed;
    this.direction = 'down';
    this.nextX = 0;
    this.nextY = 0;
    this.isMoving = false;
  }
  
  move(dx, dy, world) {
    this.nextX = this.x + dx * this.speed;
    this.nextY = this.y + dy * this.speed;
    
    // Check collision
    if (!this.checkCollision(this.nextX, this.y, world) && 
        !this.checkCollision(this.x, this.nextY, world)) {
      this.x = this.nextX;
      this.y = this.nextY;
    } else if (!this.checkCollision(this.nextX, this.y, world)) {
      this.x = this.nextX;
    } else if (!this.checkCollision(this.x, this.nextY, world)) {
      this.y = this.nextY;
    }
    
    this.direction = dx > 0 ? 'right' : dx < 0 ? 'left' : dy > 0 ? 'down' : 'up';
    this.isMoving = (dx !== 0 || dy !== 0);
  }
  
  checkCollision(testX, testY, world) {
    const gridX = Math.floor(testX / GAME_CONFIG.gridSize);
    const gridY = Math.floor(testY / GAME_CONFIG.gridSize);
    
    if (gridX < 0 || gridX >= world[0].length || gridY < 0 || gridY >= world.length) {
      return true;
    }
    
    const tile = world[gridY][gridX];
    return tile === 'wall' || tile === 'furniture';
  }
}

// ==== NPC CLASS ====
class NPC {
  constructor(x, y, name, personality, area, dialogueData) {
    this.x = x;
    this.y = y;
    this.width = 32;
    this.height = 32;
    this.name = name;
    this.personality = personality;
    this.area = area;
    this.dialogueData = dialogueData;
    this.interacted = false;
    this.visited = false;
  }
  
  draw(ctx) {
    ctx.fillStyle = this.getColor();
    ctx.fillRect(this.x, this.y, this.width, this.height);
    
    // Name above NPC
    ctx.fillStyle = 'white';
    ctx.font = 'bold 11px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(this.name, this.x + this.width / 2, this.y - 4);
  }
  
  getColor() {
    const colors = {
      tereza: '#D4A853',    // zlatavé hnědé
      adam: '#2E86C1',      // modrá
      klara: '#8E44AD',     // fialová
      martin: '#E74C3C'     // červená
    };
    return colors[this.name.toLowerCase()] || '#7F8C8D';
  }
  
  getDialogue() {
    return this.dialogueData;
  }
  
  interact() {
    this.interacted = true;
    return this.dialogueData;
  }
}

// ==== WORLD / MAP CLASS ====
class World {
  constructor() {
    this.areas = {
      recepce: this.createRecepcie(),
      hlavniStudovna: this.createHlavniStudovna(),
      individuálníStudovna: this.createIndividuálníStudovna(),
      diskusníMístnost: this.createDiskusníMístnost(),
      výzkumnáKancelář: this.createVýzkumnáKancelář(),
      odpočinkováZóna: this.createOdpočinkováZóna()
    };
    this.currentArea = 'recepce';
    this.playerStart = { x: 100, y: 100 };
  }
  
  createRecepcie() {
    const world = [
      ['wall','wall','wall','wall','wall','wall','wall','wall','wall','wall'],
      ['wall','floor','floor','floor','floor','desk','floor','floor','floor','wall'],
      ['wall','floor','wall','wall','wall','wall','wall','wall','floor','wall'],
      ['wall','floor','floor','floor','floor','floor','floor','wall','floor','wall'],
      ['wall','wall','wall','wall','recepTable','wall','wall','wall','floor','wall'],
      ['wall','floor','floor','floor','floor','floor','floor','floor','floor','wall'],
      ['wall','wall','wall','wall','wall','wall','wall','wall','wall','wall']
    ];
    const objects = [
      { x: 180, y: 100, type: 'table', interactable: true, name: 'recepTable' },
      { x: 230, y: 150, type: 'chair', interactable: true, name: 'recepChair' },
      { x: 100, y: 300, type: 'person', npc: 'representative', interactable: true }
    ];
    return { world, objects, name: 'Recepce', exit: { x: 850, y: 200, target: 'hlavniStudovna' } };
  }
  
  createHlavniStudovna() {
    const world = [
      ['wall','wall','wall','wall','wall','wall','wall','wall','wall','wall'],
      ['wall','floor','floor','floor','floor','floor','floor','floor','floor','wall'],
      ['wall','floor','wall','wall','wall','wall','wall','wall','floor','wall'],
      ['wall','floor','floor','student1','floor','student2','floor','floor','floor','wall'],
      ['wall','floor','wall','wall','wall','wall','wall','wall','floor','wall'],
      ['wall','floor','floor','floor','door','floor','floor','floor','floor','wall'],
      ['wall','wall','wall','wall','wall','wall','wall','wall','wall','wall']
    ];
    const objects = [
      { x: 100, y: 80, type: 'bookshelf', interactable: true, name: 'bookshelf1' },
      { x: 300, y: 120, type: 'computer', interactable: true, name: 'computer1' },
      { x: 150, y: 250, type: 'student', npc: 'adam', interactable: true },
      { x: 350, y: 250, type: 'student', npc: 'klara', interactable: true }
    ];
    return { world, objects, name: 'Hlavní studovna', exit: { x: 850, y: 200, target: 'recepce' } };
  }
  
  createIndividuálníStudovna() {
    const world = [
      ['wall','wall','wall','wall','wall','wall','wall','wall','wall','wall'],
      ['wall','floor','floor','floor','floor','floor','floor','floor','floor','wall'],
      ['wall','floor','wall','wall','wall','wall','wall','wall','floor','wall'],
      ['wall','floor','floor','student','floor','floor','floor','floor','floor','wall'],
      ['wall','floor','wall','wall','wall','wall','wall','wall','floor','wall'],
      ['wall','floor','floor','floor','door','floor','floor','floor','floor','wall'],
      ['wall','wall','wall','wall','wall','wall','wall','wall','wall','wall']
    ];
    const objects = [
      { x: 200, y: 150, type: 'desk', interactable: true, name: 'individualDesk' },
      { x: 150, y: 250, type: 'person', npc: 'tereza', interactable: true }
    ];
    return { world, objects, name: 'Studovna pro individuální studium', exit: { x: 850, y: 200, target: 'hlavniStudovna' } };
  }
  
  createDiskusníMístnost() {
    const world = [
      ['wall','wall','wall','wall','wall','wall','wall','wall','wall','wall'],
      ['wall','floor','floor','floor','floor','floor','floor','floor','floor','wall'],
      ['wall','floor','wall','wall','wall','wall','wall','wall','floor','wall'],
      ['wall','floor','floor','floor','focusTable','floor','floor','floor','floor','wall'],
      ['wall','floor','wall','wall','wall','wall','wall','wall','floor','wall'],
      ['wall','floor','floor','floor','floor','floor','floor','floor','floor','wall'],
      ['wall','wall','wall','wall','wall','wall','wall','wall','wall','wall']
    ];
    const objects = [
      { x: 200, y: 150, type: 'person', npc: 'martin', interactable: true },
      { x: 300, y: 200, type: 'person', npc: 'tereza', interactable: true },
      { x: 150, y: 250, type: 'person', npc: 'adam', interactable: true },
      { x: 350, y: 250, type: 'person', npc: 'klara', interactable: true }
    ];
    return { world, objects, name: 'Diskusní místnost', exit: { x: 850, y: 200, target: 'individuálníStudovna' } };
  }
  
  createVýzkumnáKancelář() {
    const world = [
      ['wall','wall','wall','wall','wall','wall','wall','wall','wall','wall'],
      ['wall','floor','floor','floor','floor','floor','floor','floor','floor','wall'],
      ['wall','floor','wall','wall','wall','wall','wall','wall','floor','wall'],
      ['wall','floor','floor','floor','analysisTable','floor','floor','floor','floor','wall'],
      ['wall','floor','wall','wall','wall','wall','wall','wall','floor','wall'],
      ['wall','floor','floor','floor','floor','floor','floor','floor','floor','wall'],
      ['wall','wall','wall','wall','wall','wall','wall','wall','wall','wall']
    ];
    const objects = [
      { x: 180, y: 120, type: 'whiteboard', interactable: true, name: 'whiteboard' },
      { x: 300, y: 200, type: 'notice', interactable: true, name: 'researchBoard' },
      { x: 100, y: 300, type: 'computer', interactable: true, name: 'analysisComputer' }
    ];
    return { world, objects, name: 'Výzkumná kancelář', exit: { x: 850, y: 200, target: 'diskusníMístnost' } };
  }
  
  createOdpočinkováZóna() {
    const world = [
      ['wall','wall','wall','wall','wall','wall','wall','wall','wall','wall'],
      ['wall','floor','floor','floor','floor','couch','floor','floor','floor','wall'],
      ['wall','floor','wall','wall','wall','wall','wall','wall','floor','wall'],
      ['wall','floor','floor','floor','floor','floor','floor','floor','floor','wall'],
      ['wall','wall','wall','wall','wall','wall','wall','wall','wall','wall']
    ];
    const objects = [
      { x: 150, y: 150, type: 'person', npc: 'adam', interactable: true },
      { x: 300, y: 200, type: 'person', npc: 'klara', interactable: true }
    ];
    return { world, objects, name: 'Odpočinková zóna', exit: { x: 850, y: 200, target: 'výzkumnáKancelář' } };
  }
  
  getCurrentWorld() {
    return this.areas[this.currentArea];
  }
  
  getObjectAt(x, y) {
    const world = this.getCurrentWorld();
    if (!world) return null;
    
    const gridX = Math.floor(x / GAME_CONFIG.gridSize);
    const gridY = Math.floor(y / GAME_CONFIG.gridSize);
    
    if (gridX < 0 || gridX >= world.world[0].length || gridY < 0 || gridY >= world.world.length) {
      return null;
    }
    
    return world.objects.find(obj => {
      const objGridX = Math.floor(obj.x / GAME_CONFIG.gridSize);
      const objGridY = Math.floor(obj.y / GAME_CONFIG.gridSize);
      return objGridX === gridX && objGridY === gridY;
    }) || null;
  }
}

// ==== GAME MANAGER ====
const GameManager = {
  init() {
    this.canvas = document.getElementById('gameCanvas');
    this.ctx = this.canvas.getContext('2d');
    this.resize();
    window.addEventListener('resize', () => this.resize());
    
    this.player = new Player();
    this.world = new World();
    
    this.keys = {
      w: false, a: false, s: false, d: false,
      up: false, left: false, down: false, right: false
    };
    
    this.currentActivity = null;
    this.dialogueOptions = [];
    
    this.setupControls();
    this.setupUI();
    this.loadSave();
    this.draw();
  },
  
  resize() {
    GAME_CONFIG.canvasWidth = window.innerWidth;
    GAME_CONFIG.canvasHeight = window.innerHeight;
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
    
    // Adjust player start position based on area
    const world = this.world.getCurrentWorld();
    if (this.player.x === 0 && this.player.y === 0) {
      this.player.x = world.playerStart.x || 100;
      this.player.y = world.playerStart.y || 100;
    }
  },
  
  setupControls() {
    // Keyboard controls
    document.addEventListener('keydown', (e) => {
      switch(e.key) {
        case 'w': case 'W': this.keys.w = true; break;
        case 'a': case 'A': this.keys.a = true; break;
        case 's': case 'S': this.keys.s = true; break;
        case 'd': case 'D': this.keys.d = true; break;
        case 'Up': this.keys.up = true; break;
        case 'Left': this.keys.left = true; break;
        case 'Down': this.keys.down = true; break;
        case 'Right': this.keys.right = true; break;
        case 'e': case 'E': this.tryInteract(); break;
        case 'Escape': this.closeDialogue(); break;
      }
    });
    
    document.addEventListener('keyup', (e) => {
      switch(e.key) {
        case 'w': case 'W': this.keys.w = false; break;
        case 'a': case 'A': this.keys.a = false; break;
        case 's': case 'S': this.keys.s = false; break;
        case 'd': case 'D': this.keys.d = false; break;
        case 'Up': this.keys.up = false; break;
        case 'Left': this.keys.left = false; break;
        case 'Down': this.keys.down = false; break;
        case 'Right': this.keys.right = false; break;
      }
    });
    
    // Mouse clicks for dialogue
    this.canvas.addEventListener('click', (e) => this.handleCanvasClick(e));
  },
  
  setupUI() {
    // Create UI elements
    const newGameBtn = document.createElement('button');
    newGameBtn.id = 'newGameBtn';
    newGameBtn.textContent = translations.newGame;
    newGameBtn.onclick = () => this.startNewGame();
    document.body.appendChild(newGameBtn);
    
    // Load screen
    const loadScreen = document.createElement('div');
    loadScreen.id = 'loadScreen';
    loadScreen.innerHTML = `
      <div class="logo">RESEARCH FILES</div>
      <p>CASE 001: THE EMPTY LIBRARY</p>
    `;
    document.body.insertBefore(loadScreen, this.canvas);
    
    setTimeout(() => {
      document.getElementById('loadScreen').style.display = 'none';
      this.startGame();
    }, 2000);
  },
  
  startNewGame() {
    // Save current progress if exists
    this.saveGame();
    
    // Reset all state
    gameState = {
      currentArea: 'recepce',
      previousArea: null,
      playerX: 0,
      playerY: 0,
      score: 0,
      completedActivities: [],
      notebookEntries: [],
      researchBoardCategories: {},
      interviewData: {},
      observationData: {},
      focusGroupData: {},
      diaryData: {},
      gameActive: false,
      dialogueActive: false,
      showHelp: false,
      interviewActive: false,
      observationActive: false,
      focusGroupActive: false,
      diaryActive: false,
      analysisActive: false,
      finalReportActive: false
    };
    
    this.player = new Player();
    this.world = new World();
    this.currentActivity = null;
    this.dialogueOptions = [];
    
    document.getElementById('loadScreen').style.display = 'flex';
    setTimeout(() => {
      document.getElementById('loadScreen').style.display = 'none';
      this.draw();
    }, 500);
  },
  
  startGame() {
    gameState.gameActive = true;
    gameState.currentArea = 'recepce';
    this.world.currentArea = 'recepce';
    this.currentActivity = null;
    
    // UI panels
    this.updateUI();
    this.draw();
  },
  
  tryInteract() {
    if (gameState.dialogueActive) return;
    
    // Check for NPC interaction
    const interactingObj = this.world.getObjectAt(this.player.x, this.player.y);
    
    if (interactingObj && interactingObj.interactable && interactingObj.npc) {
      this.startDialogue(interactingObj.npc);
      return;
    }
    
    // Check for area transitions / doors
    const world = this.world.getCurrentWorld();
    if (world && world.exit) {
      // Check if player is near exit
      const dist = Math.hypot(
        this.player.x - world.exit.x,
        this.player.y - world.exit.y
      );
      if (dist < 80) {
        this.transitionArea(world.exit.target);
        return;
      }
    }
    
    // Check for activity triggers
    if (interactingObj && interactingObj.interactable) {
      this.triggerActivity(interactingObj.name);
    }
  },
  
  startDialogue(npcName) {
    gameState.dialogueActive = true;
    
    const npcData = this.getNPCData(npcName);
    if (!npcData) return;
    
    // Set dialogue based on NPC and current activity state
    let dialogue;
    
    if (this.currentActivity) {
      dialogue = this.getActivityDialogue(npcName, this.currentActivity);
    } else {
      dialogue = this.getGeneralDialogue(npcName);
    }
    
    // Render dialogue
    const dialogueBox = document.getElementById('dialogueBox');
    dialogueBox.innerHTML = `
      <h4>${npcName === 'representative' ? 'University representative' : npcName}</h4>
      <div id="dialogueText">${npcData.text}</div>
      <div id="dialogueOptions">
        ${this.renderDialogueOptions(npcName, npcData.options)}
      </div>
    `;
    
    dialogueBox.classList.add('show');
    
    // Store options for later
    this.dialogueOptions = npcData.options;
  },
  
  getNPCData(npcName) {
    const areas = this.world.getCurrentWorld();
    if (!areas) return null;
    
    for (const obj of areas.objects) {
      if (obj.npc === npcName && obj.interactable) {
        return {
          text: this.getNPCInitialText(npcName),
          options: this.getNPCOptions(npcName)
        };
      }
    }
    return null;
  },
  
  getNPCInitialText(npcName) {
    const texts = {
      representative: 'Vítám vás na univerzitní knihovně. Proč jsme vás tady sešli?',
      tereza: 'Tereza: Zdá se, že jste nová výzkumnice? Ráda bych sdělila své zkušenosti.',
      adam: 'Adam: Jsem tu pravidelně. Knihovna má své výhody i nevýhody.',
      klara: 'Klára: Knihovna je užitečná, ale otevírací doba jsou omezena.',
      martin: 'Martin: Používám převážně online zdroje. Nevím, co knihovna nabízí.'
    };
    return texts[npcName] || 'Ahoj';
  },
  
  getNPCOptions(npcName) {
    const options = {
      representative: [
        'Můžete mi více říct o výzkumném úkolu?',
        'Jaký problém chcete řešit?',
        'Děkuji, to je vše.'
      ],
      tereza: [
        translations.questionChoices.q1,
        translations.questionChoices.q2,
        translations.questionChoices.q3,
        translations.questionChoices.q4,
        translations.questionChoices.q5
      ],
      adam: [
        'Knihovna je fajn, ale chybí sedadla.',
        'Hluk mi nevadí, alečasová omezení jsou problém.',
        'Digitální zdroje jsou pro mě důležité.',
        'Rád bych se více dozvěděl o službách.'
      ],
      klara: [
        'Knihovna je dobrá na literaturu.',
        'Otevírací doba mi vyhovují.',
        'Chybí klidná zóna.',
        'Přístup z domu by byl užitečnější.'
      ],
      martin: [
        'Knihovnu vůbec nepoužívám.',
        'Nevím, jaké služby nabízí.',
        'Online zdroje jsou pro mě lepší.',
        'Rád bych se dozvěděl více.'
      ]
    };
    return options[npcName] || ['Rozchodit konverzaci'];
  },
  
  getActivityDialogue(npcName, activity) {
    switch(activity) {
      case 'interview':
        return this.getInterviewDialogue(npcName);
      case 'observation':
        return this.getObservationDialogue(npcName);
      case 'focusGroup':
        return this.getFocusGroupDialogue(npcName);
      case 'diary':
        return this.getDiaryDialogue(npcName);
      case 'analysis':
        return this.getAnalysisDialogue(npcName);
      default:
        return { text: '', options: [] };
    }
  },
  
  getInterviewDialogue(npcName) {
    if (npcName === 'tereza') {
      return {
        text: 'Tereza: Dnes provedu rozhovor. Můžete mi popsat své zkušenosti s knihovnou?',
        options: [
          'Můžeš mi popsat, jak obvykle vypadá tvoje studium během semestru?', // open-ended
          'Chodíš do knihovny?', // closed
          'Nemyslíš, že je knihovna příliš daleko a nepraktická?', // leading
          'Můžeš mi o tom říct něco víc?', // follow-up
          'Co přesně ti na prostředí knihovny nevyhovuje?' // open-ended
        ]
      };
    }
    return { text: '', options: [] };
  },
  
  getObservationDialogue(npcName) {
    if (npcName && npcName !== 'representative') {
      return {
        text: 'Pozorování probíhá v hlavní studovně. Pozorujte chování studentů.',
        options: ['Pokračovat v pozorování', 'Zavřít pozorování']
      };
    }
    return { text: '', options: [] };
  },
  
  getFocusGroupDialogue(npcName) {
    if (npcName && npcName !== 'representative') {
      return {
        text: 'Moderuje fokusní rozhovor se čtyřmi studenty. Držíte diskusi na úchozy a zajišťujete vyváženost.',
        options: ['Povolit Terezino vyjádření', 'Povolit Adamovo vyjádření', 'Povolit Klárovu vyjádření', 'Povolit Martinovo vyjádření', 'Ukončit fokusní skupinu']
      };
    }
    return { text: '', options: [] };
  },
  
  getDiaryDialogue(npcName) {
    if (npcName && npcName !== 'representative') {
      return {
        text: 'Vyberte studenty pro deník studie. Výsledky budou sledovány po 5 dní.',
        options: ['Vybrat Terezu', 'Vybrat Adama', 'Vybrat Kláru', 'Vybrat Martina', 'Zadat 2-3 studenty a pokračovat']
      };
    }
    return { text: '', options: [] };
  },
  
  getGeneralDialogue(npcName) {
    return {
      text: '',
      options: ['Rozchodit konverzaci']
    };
  },
  
  renderDialogueOptions(npcName, options) {
    return options.map((opt, i) => `<button class="dialogue-opt" data-index="${i}">${opt}</button>`).join('');
  },
  
  handleDialogueOptionClick(index) {
    const option = this.dialogueOptions[index];
    if (!option) return;
    
    // Process the choice
    this.processDialogueChoice(index, option);
    
    // Close dialogue after processing
    this.closeDialogue();
  },
  
  processDialogueChoice(index, choice) {
    const world = this.world.getCurrentWorld();
    const area = gameState.currentArea;
    
    if (area === 'individuálníStudovna' && this.currentActivity === 'interview') {
      this.processInterviewChoice(index, choice);
    } else if (area === 'hlavniStudovna' && this.currentActivity === 'observation') {
      this.processObservationChoice(index, choice);
    } else if (area === 'diskusníMístnost' && this.currentActivity === 'focusGroup') {
      this.processFocusGroupChoice(index, choice);
    } else if (area === 'odpočinkováZóna' && this.currentActivity === 'diary') {
      this.processDiaryChoice(index, choice);
    } else if (area === 'výzkumnáKancelář' && this.currentActivity === 'analysis') {
      this.processAnalysisChoice(index, choice);
    }
  },
  
  processInterviewChoice(index, choice) {
    const scoreDelta = this.evaluateInterviewChoice(index, choice);
    gameState.score = Math.max(0, Math.min(100, gameState.score + scoreDelta));
    
    // Save excerpt to notebook
    const questionChoices = [
      translations.questionChoices.q1,
      translations.questionChoices.q2,
      translations.questionChoices.q3,
      translations.questionChoices.q4,
      translations.questionChoices.q5
    ];
    
    const excerpt = {
      type: 'rozhovor',
      respondent: 'Tereza',
      question: questionChoices[index],
      answer: 'Tereza odpověděla na otázku o studijních zvyklostech',
      choiceType: this.getChoiceType(index),
      pointsEarned: scoreDelta
    };
    
    this.addNotebookEntry(excerpt);
    this.updateScoreUI();
    
    // Show educational feedback
    this.showEducationalFeedback('interview');
  },
  
  getChoiceType(index) {
    // 0: open, 1: closed, 2: leading, 3: follow-up, 4: open
    const types = ['otevřená', 'zavřená', 'vedená', 'sledující', 'otevřená'];
    return types[index];
  },
  
  evaluateInterviewChoice(index, choice) {
    // Open-ended questions (0, 4) are rewarded, closed (1) and leading (2) penalized
    // Follow-up (3) is neutral
    const isOpen = index === 0 || index === 4;
    const isClosed = index === 1;
    const isLeading = index === 2;
    const isFollowUp = index === 3;
    
    if (isOpen) return 3; // +3 points
    if (isClosed) return -2; // -2 points
    if (isLeading) return -2; // -2 points
    if (isFollowUp) return 1; // +1 point
    
    return 0;
  },
  
  showEducationalFeedback(activity) {
    const feedbackBox = document.createElement('div');
    feedbackBox.style.position = 'fixed';
    feedbackBox.style.bottom = '0';
    feedbackBox.style.left = '0';
    feedbackBox.style.right = '0';
    feedbackBox.style.background = 'white';
    feedbackBox.style.borderTop = '4px solid var(--primary-brown)';
    feedbackBox.style.padding = '16px';
    feedbackBox.style.zIndex = '150';
    feedbackBox.style.maxWidth = '600px';
    feedbackBox.style.margin = '0 auto';
    
    let content = '';
    if (activity === 'interview') {
      if (index === 0 || index === 4) {
        content = `<h3>Výborné!</h3><p>Otevřené otázky umožňují respondentovi podrobněji zdůvodnit své názory. Tereza má dostatečný prostor vysvětlit své zkušenosti.</p>`;
      } else if (index === 1) {
        content = `<h3>Zavřená otázka</h3><p>Zavřená otázka (ano/ne) dává omezené informace. Snažte se používat otevřené otázky, které dávají respondentovi prostor vysvětlit.</p>`;
      } else if (index === 2) {
        content = `<h3>Vedená otázka</h3><p>Vedená otázka předpokládá odpověd, kterou hledáte. Může zavést Bias do dat. Používejte neutrální formulace.</p>`;
      } else if (index === 3) {
        content = `<h3>Sledující otázka</h3><p>Sledující otázky jsou skvělé. Umožňují respondentovi rozvíjet své odpovědi a objevovat nové úhly.</p>`;
      }
    }
    
    feedbackBox.innerHTML = content + `<button id="closeFeedback">Zavřít</button>`;
    document.body.appendChild(feedbackBox);
    
    setTimeout(() => feedbackBox.remove(), 5000);
  },
  
  processObservationChoice(index, choice) {
    const observations = [
      { key: 'seatSearch', text: 'Student hledá volné místo a nakonec odešel ze studovny.' },
      { key: 'leftDueToNoise', text: 'Student odešel kvůli hluku ze studovny.' },
      { key: 'laptopHeadphones', text: 'Student pracuje na laptopu se sluchátky.' },
      { key: 'askingHelp', text: 'Student žádá o pomoc na informační desce.' },
      { key: 'areaChoice', text: 'Student si vybírá konkrétní studovní oblast.' }
    ];
    
    const obs = observations[index];
    if (!obs) return;
    
    // Add to observation data
    if (!gameState.observationData[obs.key]) {
      gameState.observationData[obs.key] = { count: 0, examples: [] };
    }
    gameState.observationData[obs.key].count++;
    gameState.observationData[obs.key].examples.push(choice);
    
    // Add to notebook
    this.addNotebookEntry({
      type: 'pozorování',
      area: 'hlavní studovna',
      observation: obs.text,
      method: 'neučastnické pozorování'
    });
    
    this.updateScoreUI();
    this.draw();
  },
  
  processFocusGroupChoice(index, choice) {
    const focusActions = [
      'Povolit Terezino vyjádření',
      'Povolit Adamovo vyjádření', 
      'Povolit Klárovu vyjádření',
      'Povolit Martinovo vyjádření',
      'Ukončit fokusní skupinu'
    ];
    
    const action = focusActions[index];
    if (!action) return;
    
    // Track focus group dynamics
    if (!gameState.focusGroupData.dynamics) {
      gameState.focusGroupData.dynamics = [];
    }
    gameState.focusGroupData.dynamics.push(action);
    
    // Check for domination
    if (action.includes('Tereza') || action.includes('Martin')) {
      gameState.focusGroupData.dynamics.domination = (gameState.focusGroupData.dynamics.domination || 0) + 1;
    }
    
    // Check for encouragement
    if (action.includes('Povolit')) {
      gameState.focusGroupData.dynamics.encouragement = (gameState.focusGroupData.dynamics.encouragement || 0) + 1;
    }
    
    this.addNotebookEntry({
      type: 'focus skupina',
      area: 'diskusní místnost',
      action: action,
      participants: ['Tereza', 'Adam', 'Klára', 'Martin']
    });
    
    this.updateScoreUI();
    this.draw();
  },
  
  processDiaryChoice(index, choice) {
    const diaryOptions = [
      'Vybrat Terezu',
      'Vybrat Adama',
      'Vybrat Kláru',
      'Vybrat Martina',
      'Zadat 2-3 studenty a pokračovat'
    ];
    
    const option = diaryOptions[index];
    if (!option) return;
    
    if (index >= 0 && index <= 4) {
      // Student selected
      const studentNames = ['terez', 'adam', 'klara', 'martin'];
      const selectedStudent = studentNames[index];
      
      if (!gameState.diaryData[selectedStudent]) {
        gameState.diaryData[selectedStudent] = [];
      }
      
      // Add diary entry for this student
      const dayEntries = translations.diaryStudentEntries[selectedStudent];
      if (dayEntries) {
        const entry = {
          student: selectedStudent,
          day: gameState.diaryData[selectedStudent].length + 1,
          text: dayEntries[`day${gameState.diaryData[selectedStudent].length + 1}`] || 'Deníková záznam'
        };
        gameState.diaryData[selectedStudent].push(entry);
      }
    } else {
      // Proceed with 2-3 students selected
      // Simulate 5 days and show results
      this.simulateDiaryStudy();
    }
    
    this.updateScoreUI();
    this.draw();
  },
  
  simulateDiaryStudy() {
    // Generate 5 days of diary entries for selected students
    const selectedStudents = Object.keys(gameState.diaryData).slice(0, 3);
    
    let allFindings = '';
    let findingsArray = [];
    
    for (const student of selectedStudents) {
      allFindings += `<p><strong>${student.charAt(0).toUpperCase() + student.slice(1)}:</strong> `;
      let studentDays = '';
      for (let day = 1; day <= 5; day++) {
        const entries = translations.diaryStudentEntries[student];
        if (entries && entries[`day${day}`]) {
          studentDays += `<div class="diary-entry">${entries[`day${day}`]}</div>`;
        }
      }
      allFindings += studentDays + `</p>`;
      findingsArray.push(studentDays);
    }
    
    // Add educational explanation
    allFindings += `
      <h4>Vysvětlení: Deníková studie</h4>
      <p>${translations.diaryEducational.whatIs}</p>
      <p>${translations.diaryEducational.differsFrom}</p>
      <p><strong>Výhody:</strong> ${translations.diaryEducational.advantages}</p>
      <p><strong>Omezení:</strong> ${translations.diaryEducational.limitations}</p>
    `;
    
    // Save to notebook
    this.addNotebookEntry({
      type: 'deník studie',
      students: selectedStudents,
      findings: allFindings,
      days: 5
    });
    
    // Show diary results UI
    this.showDiaryResults(allFindings, findingsArray);
  },
  
  showDiaryResults(content, findingsArray) {
    const resultsBox = document.createElement('div');
    resultsBox.style.position = 'fixed';
    resultsBox.style.bottom = '0';
    resultsBox.style.left = '0';
    resultsBox.style.right = '0';
    resultsBox.style.background = 'white';
    resultsBox.style.borderTop = '4px solid var(--primary-brown)';
    resultsBox.style.padding = '20px';
    resultsBox.style.zIndex = '150';
    resultsBox.style.maxWidth = '600px';
    resultsBox.style.overflowY = 'auto';
    resultsBox.style.maxHeight = '80%';
    
    resultsBox.innerHTML = `
      <h3>Výsledky deníkové studie</h3>
      ${content}
      <button id="closeDiaryResults" style="position: absolute; top: 10px; right: 20px;">×</button>
    `;
    
    const existing = document.querySelector('.diary-results');
    if (existing) existing.remove();
    document.body.appendChild(resultsBox);
    
    // Close button
    resultsBox.querySelector('#closeDiaryResults').onclick = () => resultsBox.remove();
  },
  
  processAnalysisChoice(index, choice) {
    const themes = {
      0: 'dostupnostADoprava',
      1: 'otevíracíDoba',
      2: 'studijníProstředí',
      3: 'nedostatakMíst',
      4: 'digitálníAlternativy',
      5: 'informovanostOSlužbách',
      6: 'osobníPreference'
    };
    
    const themeKey = themes[index];
    if (!themeKey) return;
    
    // Add theme to research board
    if (!gameState.researchBoardCategories[themeKey]) {
      gameState.researchBoardCategories[themeKey] = [];
    }
    
    // Add evidence card to this theme
    const evidenceMap = {
      0: translations.evidenceCards.interviewTerezaDaleko,
      1: translations.evidenceCards.interviewKláraHours,
      2: translations.evidenceCards.interviewAdamNoise + ' a ' + translations.evidenceCards.obsLeftDueToNoise,
      3: translations.evidenceCards.obsSeatSearch,
      4: translations.evidenceCards.interviewAdamNoise,
      5: translations.evidenceCards.interviewMartinServices,
      6: translations.evidenceCards.interviewTerezaAtmosfera
    };
    
    const evidence = evidenceMap[index] || 'Shromážděný důkaz';
    gameState.researchBoardCategories[themeKey].push({
      evidence: evidence,
      assigned: true
    });
    
    this.addNotebookEntry({
      type: 'thematic analysis',
      theme: translations.theme[themeKey],
      evidence: evidence
    });
    
    this.updateScoreUI();
    this.draw();
  },
  
  addNotebookEntry(entry) {
    gameState.notebookEntries.push(entry);
    this.updateNotebookUI();
  },
  
  updateNotebookUI() {
    const content = document.getElementById('notebookContent');
    if (!content) return;
    
    let html = '';
    gameState.notebookEntries.slice(-10).forEach((entry, i) => {
      html += `<div style="padding: 8px 0; border-bottom: 1px solid #eee; font-size: 12px;">`;
      html += `<strong>[${entry.type}]</strong> `;
      if (entry.respondent) html += `${entry.respondent}: `;
      if (entry.observation) html += `"${entry.observation}"`;
      if (entry.theme) html += `—Téma: ${entry.theme}`;
      if (entry.evidence) html += `: "${entry.evidence}"`;
      html += `</div>`;
    });
    
    // Also show summary
    html += `<div style="margin-top: 12px; padding: 8px; background: #f5f0e8; font-size: 11px;">`;
    html += `<strong>Celkem evidencí: ${gameState.notebookEntries.length}</strong>`;
    html += `</div>`;
    
    content.innerHTML = html;
  },
  
  updateScoreUI() {
    const scoreDisplay = document.getElementById('scoreValue');
    if (scoreDisplay) {
      scoreDisplay.textContent = `${gameState.score}/100`;
    }
  },
  
  updateProgressUI() {
    const progress = (gameState.completedActivities.length / 5) * 100;
    const progressBar = document.getElementById('progressBar');
    if (progressBar) {
      progressBar.style.width = `${progress}%`;
    }
  },
  
  updateUI() {
    this.updateScoreUI();
    this.updateProgressUI();
    this.updateNotebookUI();
  },
  
  closeDialogue() {
    const dialogueBox = document.getElementById('dialogueBox');
    if (dialogueBox) {
      dialogueBox.classList.remove('show');
    }
    gameState.dialogueActive = false;
  },
  
  transitionArea(targetArea) {
    if (!gameState.gameActive) return;
    
    this.world.currentArea = targetArea;
    gameState.currentArea = targetArea;
    const world = this.world.getCurrentWorld();
    
    // Find player start position in new area
    const startPos = world.playerStart || { x: 100, y: 100 };
    this.player.x = startPos.x;
    this.player.y = startPos.y;
    
    this.currentActivity = null;
    this.dialogueOptions = [];
    this.draw();
    
    // Update UI
    this.updateUI();
  },
  
  triggerActivity(objectName) {
    const world = this.world.getCurrentWorld();
    const area = gameState.currentArea;
    
    if (area === 'individuálníStudovna' && objectName === 'individualDesk') {
      this.startActivity('interview');
    } else if (area === 'hlavniStudovna' && objectName === 'bookshelf1') {
      this.startActivity('observation');
    } else if (area === 'diskusníMístnost' && objectName) {
      this.startActivity('focusGroup');
    } else if (area === 'odpočinkováZóna' && objectName) {
      this.startActivity('diary');
    } else if (area === 'výzkumnáKancelář') {
      this.startActivity('analysis');
    }
  },
  
  startActivity(activityName) {
    if (gameState[`${activityName}Active`]) return; // Already active
    
    // Deactivate previous activity
    if (this.currentActivity) {
      gameState[this.currentActivity + 'Active'] = false;
    }
    
    this.currentActivity = activityName;
    gameState[activityName + 'Active'] = true;
    gameState.completedActivities.push(activityName);
    
    // Update UI
    this.updateUI();
    this.updateProgressUI();
    
    // Draw with activity-specific overlay
    this.draw();
  },
  
  // ==== ACTIVITY: INTERVIEW ====
  activityInterview() {
    // Already handled in startActivity
  },
  
  // ==== ACTIVITY: OBSERVATION ====
  activityObservation() {
    // Already handled
  },
  
  // ==== ACTIVITY: FOCUS GROUP ====
  activityFocusGroup() {
    // Already handled
  },
  
  // ==== ACTIVITY: DIARY ====
  activityDiary() {
    // Already handled
  },
  
  // ==== ACTIVITY: ANALYSIS ====
  activityAnalysis() {
    // Already handled
  },
  
  // ==== FINAL REPORT ====
  generateFinalReport() {
    const methods = [];
    const findings = [];
    const themes = [];
    const recommendations = [];
    
    // Collect methods
    if (gameState.interviewActive) methods.push('Polostrukturovaný rozhovor');
    if (gameState.observationActive) methods.push('Pozorování');
    if (gameState.focusGroupActive) methods.push('Focus skupina');
    if (gameState.diaryActive) methods.push('Deníková studie');
    if (gameState.analysisActive) methods.push('Teoretická analýza');
    
    // Collect themes from research board
    for (const [themeKey, evidence] of Object.entries(gameState.researchBoardCategories)) {
      if (evidence.length > 0) {
        themes.push({
          key: themeKey,
          name: translations.theme[themeKey],
          evidence: evidence.map(e => e.evidence)
        });
      }
    }
    
    // Generate findings based on collected data
    // ... (simplified for now)
    let mainFindings = 'Na základě shromážděných dat bylo identifikováno několik klíčových faktorů ovlivňujících využití knihovny.';
    
    // Generate recommendations based on themes
    for (const theme of themes) {
      switch (theme.key) {
        case 'dostupnostADoprava':
          recommendations.push(translations.possibleRecommendations.extendHours);
          break;
        case 'otevíracíDoba':
          recommendations.push(translations.possibleRecommendations.extendHours);
          break;
        case 'studijníProstředí':
          recommendations.push(translations.possibleRecommendations.createQuietZones);
          break;
        case 'nedostatakMíst':
          recommendations.push(translations.possibleRecommendations.increaseSeats);
          break;
        case 'digitálníAlternativy':
          recommendations.push(translations.possibleRecommendations.improveDigitalAccess);
          break;
        case 'informovanostOSlužbách':
          recommendations.push(translations.possibleRecommendations.improveCommunication);
          break;
        case 'osobníPreference':
          // No specific recommendation, personal preference varies
          break;
      }
    }
    
    // If no recommendations were added, add default ones
    if (recommendations.length === 0) {
      recommendations.push(translations.possibleRecommendations.extendHours);
      recommendations.push(translations.possibleRecommendations.increaseSeats);
    }
    
    // Calculate score feedback
    const scoreFeedback = gameState.score >= 60 ? translations.feedbackSupported : translations.feedbackNotSupported;
    
    // Render final report
    const reportContent = `
      <h3>${translations.finalReportTitle}</h3>
      <p><strong>${translations.researchQuestion}</strong>: "${translations.centralResearchQuestion}"</p>
      <p><strong>${translations.methodsUsed}</strong>: ${methods.join(', ')}</p>
      <p><strong>${translations.mainFindings}</strong>: ${mainFindings}</p>
      <p><strong>${translations.identifiedThemes}</strong>: ${themes.map(t => t.name).join(', ')}</p>
      <p><strong>${translations.evidence}</strong>: ${themes.map(t => t.evidence.slice(0, 2).join('; ')).join('; ')}</p>
      <p><strong>${translations.recommendations}</strong>:</p>
      <ol>
        ${recommendations.map(r => `<li>${r}</li>`).join('')}
      </ol>
      <p><strong>Hodnocení:</strong> ${scoreFeedback}</p>
    `;
    
    const reportBox = document.getElementById('finalReport');
    reportContent.innerHTML = reportContent;
    reportBox.style.display = 'block';
    gameState.finalReportActive = true;
  },
  
  centralResearchQuestion: '„Jaké faktory ovlivňují rozhodování vysokoškolských studentů o tom, zda využívají univerzitní knihovnu, nebo se jí vyhýbají?“'
};

// ==== INITIALIZE GAME ====
document.addEventListener('DOMContentLoaded', () => {
  GameManager.init();
  
  // Event listeners for dialogue options
  document.addEventListener('click', (e) => {
    const dialogueOpt = e.target.closest('.dialogue-opt');
    if (dialogueOpt) {
      const index = parseInt(dialogueOpt.dataset.index);
      GameManager.handleDialogueOptionClick(index);
    }
    
    // Close buttons
    if (e.target.id === 'closeDialogue' || e.target.id === 'closeFeedback' || 
        e.target.id === 'closeDiaryResults' || e.target.id === 'btn-close') {
      GameManager.closeDialogue();
    }
    
    // Minimize buttons
    if (e.target.classList.contains('btn-minimize')) {
      const panel = e.target.parentElement;
      panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
    }
  });
  
  // Keyboard navigation for dialogue
  document.addEventListener('keydown', (e) => {
    if (e.key >= '1' && e.key <= '5' && gameState.dialogueActive) {
      const index = parseInt(e.key) - 1;
      GameManager.handleDialogueOptionClick(index);
    }
  });
});

// Save/Load system
GameManager.saveGame = function() {
  const saveData = {
    score: gameState.score,
    completedActivities: gameState.completedActivities,
    notebookEntries: gameState.notebookEntries,
    researchBoardCategories: gameState.researchBoardCategories,
    currentArea: gameState.currentArea,
    playerX: gameState.playerX,
    playerY: gameState.playerY
  };
  localStorage.setItem(GAME_CONFIG.saveKey, JSON.stringify(saveData));
};

GameManager.loadSave = function() {
  const saved = localStorage.getItem(GAME_CONFIG.saveKey);
  if (saved) {
    const data = JSON.parse(saved);
    if (data.score !== undefined) gameState.score = data.score;
    if (data.completedActivities) gameState.completedActivities = data.completedActivities;
    if (data.notebookEntries) gameState.notebookEntries = data.notebookEntries;
    if (data.researchBoardCategories) gameState.researchBoardCategories = data.researchBoardCategories;
    if (data.currentArea) {
      gameState.currentArea = data.currentArea;
      gameState.world.currentArea = data.currentArea;
    }
    if (data.playerX !== undefined) gameState.playerX = data.playerX;
    if (data.playerY !== undefined) gameState.playerY = data.playerY;
  }
};

// Draw loop
function gameLoop() {
  // Draw player
  const ctx = document.getElementById('gameCanvas').getContext('2d');
  
  // Clear canvas
  ctx.fillStyle = '#e0e0e0';
  ctx.fillRect(0, 0, GAME_CONFIG.canvasWidth, GAME_CONFIG.canvasHeight);
  
  // Draw world
  const world = GameManager.world.getCurrentWorld();
  if (world) {
    // Draw simple floor
    ctx.fillStyle = '#f5f0e8';
    world.world.forEach((row, y) => {
      row.forEach((tile, x) => {
        if (tile === 'floor') {
          ctx.fillRect(x * GAME_CONFIG.gridSize, y * GAME_CONFIG.gridSize, GAME_CONFIG.gridSize, GAME_CONFIG.gridSize);
        }
      });
    });
    
    // Draw walls
    ctx.fillStyle = '#8B5A2B';
    world.world.forEach((row, y) => {
      row.forEach((tile, x) => {
        if (tile === 'wall') {
          ctx.fillRect(x * GAME_CONFIG.gridSize, y * GAME_CONFIG.gridSize, GAME_CONFIG.gridSize, GAME_CONFIG.gridSize);
        }
      });
    });
  }
  
  // Draw player
  ctx.fillStyle = '#2C3E50';
  ctx.fillRect(GameManager.player.x, GameManager.player.y, 32, 32);
  
  // Draw direction indicator
  ctx.fillStyle = '#D4A853';
  if (GameManager.player.direction === 'up') {
    ctx.fillTriangle(GameManager.player.x + 16, GameManager.player.y - 6, 10);
  } else if (GameManager.player.direction === 'down') {
    ctx.fillTriangle(GameManager.player.x + 16, GameManager.player.y + 38, 10);
  } else if (GameManager.player.direction === 'left') {
    ctx.fillTriangle(GameManager.player.x - 6, GameManager.player.y + 16, 10);
  } else if (GameManager.player.direction === 'right') {
    ctx.fillTriangle(GameManager.player.x + 38, GameManager.player.y + 16, 10);
  }
  
  // Draw UI elements
  // ... (UI already rendered via HTML)
}

// Helper for drawing triangles (for player direction)
CanvasRenderingContext2D.prototype.fillTriangle = function(x, y, size) {
  ctx.moveTo(x, y);
  ctx.lineTo(x - size, y + size);
  ctx.lineTo(x + size, y + size);
  ctx.closePath();
  ctx.fill();
};

// ==== KEYMAP SHORTCUTS ====
document.addEventListener('keydown', (e) => {
  // Number keys 1-5 for dialogue choices
  if (e.key >= '1' && e.key <= '5' && gameState.dialogueActive) {
    e.preventDefault();
    GameManager.handleDialogueOptionClick(parseInt(e.key) - 1);
  }
});

// Set up canvas resize
window.addEventListener('resize', () => {
  GameManager.resize();
  draw();
});