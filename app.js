// ===== GLOSSARIUM DATA =====
const GLOSSARIUM = [
  { term: "AGI", def: "Artificial General Intelligence — hypothetische AI die op menselijk niveau kan redeneren over elk domein. Bestaat nog niet." },
  { term: "AI (Artificial Intelligence)", def: "Het brede vakgebied dat systemen ontwikkelt die taken uitvoeren waarvoor normaal menselijke intelligentie nodig is." },
  { term: "Algoritme", def: "Een stapsgewijze set instructies die een computer volgt om een probleem op te lossen of een taak uit te voeren." },
  { term: "API", def: "Application Programming Interface — een interface waarmee softwaresystemen met elkaar communiceren. AI API's geven toegang tot AI-modellen." },
  { term: "Bias (in AI)", def: "Systematische fouten in AI-uitkomsten die bepaalde groepen bevoordelen of benadelen, vaak veroorzaakt door ongebalanceerde trainingsdata." },
  { term: "Chatbot", def: "Een AI-systeem dat tekst- of spraakgesprekken simuleert met gebruikers, vaak voor klantenservice of informatie." },
  { term: "Churn", def: "Het opzeggen van een abonnement of klantrelatie. Churn-predictie is het AI-gedreven voorspellen van welke klanten gaan opzeggen." },
  { term: "CNN", def: "Convolutional Neural Network — type neuraal netwerk gespecialiseerd in beeldverwerking en patroonherkenning in visuele data." },
  { term: "Context Window", def: "De maximale hoeveelheid tekst die een LLM in één keer kan verwerken. Moderne modellen hebben vensters van 128K+ tokens." },
  { term: "Deep Learning", def: "Subset van machine learning die neurale netwerken met vele lagen gebruikt om complexe patronen te leren." },
  { term: "Diffusiemodel", def: "Type generatief AI-model dat afbeeldingen genereert door geleidelijk ruis te verwijderen. Basis van Stable Diffusion, DALL·E en Midjourney." },
  { term: "Embedding", def: "Wiskundige representatie van tekst of data als vector (lijst van getallen) die semantische betekenis vastlegt." },
  { term: "Feature Engineering", def: "Het creëren van nieuwe variabelen uit ruwe data om ML-modellen te verbeteren." },
  { term: "Fine-tuning", def: "Het verder trainen van een bestaand AI-model op specifieke data om het te specialiseren voor een bepaalde taak of domein." },
  { term: "GAN", def: "Generative Adversarial Network — type generatief model waarbij twee netwerken tegen elkaar spelen om realistische content te maken." },
  { term: "GPT", def: "Generative Pre-trained Transformer — familie van taalmodellen ontwikkeld door OpenAI. De basis van ChatGPT." },
  { term: "Hallucination", def: "Wanneer een AI-model feitelijk onjuiste informatie genereert met schijnbaar grote zekerheid." },
  { term: "LLM", def: "Large Language Model — AI-model getraind op enorme hoeveelheden tekst om taal te begrijpen en te genereren. GPT-4, Claude, Gemini zijn voorbeelden." },
  { term: "LSTM", def: "Long Short-Term Memory — type recurrent neuraal netwerk dat beter omgaat met lange afhankelijkheden in sequentiële data." },
  { term: "Machine Learning (ML)", def: "Subset van AI waarbij systemen patronen leren uit data zonder expliciet geprogrammeerd te worden." },
  { term: "NLP", def: "Natural Language Processing — het vakgebied dat zich bezighoudt met het begrijpen en genereren van menselijke taal door computers." },
  { term: "No-code", def: "Software-ontwikkelingsmethode waarbij applicaties worden gebouwd zonder programmeercode, via visuele interfaces." },
  { term: "Overfitting", def: "Wanneer een ML-model te goed past op de trainingsdata en slecht presteert op nieuwe, onbekende data." },
  { term: "Parameter", def: "De interne waarden van een neuraal netwerk die worden geleerd tijdens training. GPT-4 heeft geschat 1,8 biljoen parameters." },
  { term: "Prompt", def: "De instructie of vraag die je aan een AI-systeem geeft om een bepaalde output te genereren." },
  { term: "Prompt Engineering", def: "De kunst van het formuleren van effectieve instructies aan AI-modellen voor optimale output." },
  { term: "RAG", def: "Retrieval-Augmented Generation — techniek waarbij een AI-model eerst relevante documenten opzoekt voordat het antwoord geeft." },
  { term: "Reinforcement Learning", def: "ML-methode waarbij een agent leert door beloningen te ontvangen voor goede acties en straffen voor slechte." },
  { term: "Supervised Learning", def: "ML waarbij modellen leren op basis van gelabelde voorbeelddata (input + gewenste output)." },
  { term: "Token", def: "De kleinste eenheid waarop een LLM werkt. Ongeveer 0,75 woorden per token in het Engels." },
  { term: "Transformer", def: "Revolutionaire neurale netwerk-architectuur (2017) die de basis vormt van alle moderne LLMs zoals GPT en Claude." },
  { term: "Underfitting", def: "Wanneer een ML-model te simpel is om de onderliggende patronen in de data te vangen." },
  { term: "Unsupervised Learning", def: "ML waarbij modellen zelf structuren en patronen vinden in ongelabelde data." },
  { term: "Vectordatabase", def: "Database die data opslaat als wiskundige vectoren voor semantisch zoeken. Kerncomponent van RAG-systemen." },
  { term: "AI-agent", def: "Een autonoom AI-systeem dat zelfstandig taken uitvoert, tools gebruikt en beslissingen neemt om een doel te bereiken." },
  { term: "AVG / GDPR", def: "Algemene Verordening Gegevensbescherming — Europese privacywetgeving die regels stelt voor het verwerken van persoonsgegevens." },
  { term: "EU AI Act", def: "Europese verordening (2024) die AI-systemen categoriseert op risiconiveau en eisen stelt per categorie." }
];

// ===== STATE =====
let currentPage = 'home';
let visitedModules = JSON.parse(localStorage.getItem('visitedModules') || '[]');

// ===== INIT =====
function init() {
  buildNavModules();
  buildModulesGrid();
  buildModulePages();
  buildGlossarium();
  updateProgress();

  // Check URL hash for deep linking
  const hash = window.location.hash.replace('#', '');
  if (hash) showPage(hash);
}

// ===== BUILD NAV =====
function buildNavModules() {
  const container = document.getElementById('navModules');
  MODULES.forEach(m => {
    const div = document.createElement('div');
    div.className = 'nav-item';
    div.id = `nav-page-${m.id}`;
    div.onclick = () => showPage(`page-${m.id}`);
    div.innerHTML = `<span class="nav-num">${m.num}</span>${m.title}`;
    container.appendChild(div);
  });
}

// ===== BUILD GRID =====
function buildModulesGrid() {
  const grid = document.getElementById('modulesGrid');
  MODULES.forEach(m => {
    const card = document.createElement('div');
    card.className = 'module-card';
    card.onclick = () => showPage(`page-${m.id}`);
    const visited = visitedModules.includes(m.id);
    card.innerHTML = `
      <div class="card-num">MODULE ${m.num} ${visited ? '✓' : ''}</div>
      <div class="card-title">${m.title}</div>
      <div class="card-desc">${m.subtitle}</div>
      <div class="card-time">⏱ ${m.time}</div>
    `;
    grid.appendChild(card);
  });
}

// ===== BUILD MODULE PAGES =====
function buildModulePages() {
  const container = document.getElementById('modulePages');
  MODULES.forEach((m, idx) => {
    const div = document.createElement('div');
    div.className = 'page';
    div.id = `page-${m.id}`;

    const prevMod = idx > 0 ? MODULES[idx - 1] : null;
    const nextMod = idx < MODULES.length - 1 ? MODULES[idx + 1] : null;

    div.innerHTML = `
      <div class="module-page">
        <div class="module-header">
          <div class="module-tag">Module ${m.num} · ${m.time}</div>
          <h1 class="module-title">${m.title}</h1>
          <p class="module-intro">${m.intro}</p>
        </div>

        ${m.leerdoelen ? buildLeerdoelen(m.leerdoelen) : ''}

        <div class="section-label">Inhoud</div>
        ${m.content}

        ${m.tools && m.tools.length > 0 ? buildTools(m.tools) : ''}
        ${buildBronnen(m.bronnen)}
        ${buildProTip(m.protip)}
        ${buildActies(m.acties)}

        <div class="module-nav">
          ${prevMod ? `<button class="mod-nav-btn" onclick="showPage('page-${prevMod.id}')">
            <span class="mod-nav-label">← Vorige module</span>
            <span class="mod-nav-title">${prevMod.title}</span>
          </button>` : `<button class="mod-nav-btn" onclick="showPage('home')">
            <span class="mod-nav-label">← Terug naar</span>
            <span class="mod-nav-title">Overzicht</span>
          </button>`}
          ${nextMod ? `<button class="mod-nav-btn next" onclick="showPage('page-${nextMod.id}')">
            <span class="mod-nav-label">Volgende module →</span>
            <span class="mod-nav-title">${nextMod.title}</span>
          </button>` : `<button class="mod-nav-btn next" onclick="showPage('home')">
            <span class="mod-nav-label">Klaar! →</span>
            <span class="mod-nav-title">Terug naar overzicht</span>
          </button>`}
        </div>
      </div>
    `;
    container.appendChild(div);
  });
}

function buildLeerdoelen(items) {
  const rows = items.map(l => `
    <div class="leerdoel-item">
      <div class="leerdoel-icon">✓</div>
      <div>${l}</div>
    </div>`).join('');
  return `
    <div class="leerdoelen">
      <div class="leerdoelen-title">Na deze module kun je:</div>
      ${rows}
    </div>`;
}

function buildTools(tools) {
  const rows = tools.map(t => {
    const badge = t.prijs === 'free' ? '<span class="badge badge-free">Gratis</span>'
      : t.prijs === 'paid' ? '<span class="badge badge-paid">Betaald</span>'
      : '<span class="badge badge-freemium">Freemium</span>';
    const stars = '★'.repeat(t.stars) + '☆'.repeat(5 - t.stars);
    return `<tr>
      <td><a href="${t.url}" target="_blank">${t.name}</a></td>
      <td>${t.desc}</td>
      <td>${badge}</td>
      <td><span class="stars">${stars}</span></td>
    </tr>`;
  }).join('');
  return `
    <div class="section-label">Toolkaart</div>
    <table class="tool-table">
      <thead><tr><th>Tool</th><th>Omschrijving</th><th>Prijs</th><th>Gemak</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>`;
}

function buildBronnen(bronnen) {
  if (!bronnen || bronnen.length === 0) return '';
  const items = bronnen.map(b => `
    <li>
      <span class="bron-type">${b.type}</span>
      <a href="${b.url}" target="_blank">${b.title}</a>
    </li>`).join('');
  return `
    <div class="section-label">Verdiepende bronnen</div>
    <ul class="bronnen-list">${items}</ul>`;
}

function buildProTip(tip) {
  if (!tip) return '';
  return `
    <div class="pro-tip">
      <div class="pro-tip-label">Pro Tip — AI Professional</div>
      <p>${tip}</p>
    </div>`;
}

function buildActies(acties) {
  if (!acties || acties.length === 0) return '';
  const items = acties.map((a, i) => `
    <div class="action-item">
      <div class="action-num">${i + 1}</div>
      <div class="action-text">${a.text}</div>
    </div>`).join('');
  return `
    <div class="aandeslang">
      <div class="aandeslang-title">🚀 Aan de slag</div>
      ${items}
    </div>`;
}

// ===== BUILD GLOSSARIUM =====
function buildGlossarium() {
  const grid = document.getElementById('glossGrid');
  GLOSSARIUM.sort((a, b) => a.term.localeCompare(b.term)).forEach(g => {
    const div = document.createElement('div');
    div.className = 'gloss-item';
    div.innerHTML = `<div class="gloss-term">${g.term}</div><div class="gloss-def">${g.def}</div>`;
    grid.appendChild(div);
  });
}

// ===== PAGE NAVIGATION =====
function showPage(pageId) {
  // Handle home shortcut
  if (pageId === 'home') pageId = 'page-home';
  if (pageId === 'glossarium') pageId = 'page-glossarium';

  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  // Show target
  const target = document.getElementById(pageId);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    currentPage = pageId;
    window.location.hash = pageId;
  }

  // Update nav active state
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const navId = pageId === 'page-home' ? 'nav-home'
    : pageId === 'page-glossarium' ? 'nav-glossarium'
    : `nav-${pageId}`;
  const navEl = document.getElementById(navId);
  if (navEl) navEl.classList.add('active');

  // Track visited modules
  const match = pageId.match(/page-(\d+)/);
  if (match) {
    const modId = parseInt(match[1]);
    if (!visitedModules.includes(modId)) {
      visitedModules.push(modId);
      localStorage.setItem('visitedModules', JSON.stringify(visitedModules));
      updateProgress();
    }
  }

  // Close sidebar on mobile
  if (window.innerWidth <= 768) {
    document.getElementById('sidebar').classList.remove('open');
  }
}

// ===== PROGRESS =====
function updateProgress() {
  const total = MODULES.length;
  const done = visitedModules.length;
  const pct = Math.round((done / total) * 100);
  document.getElementById('progressFill').style.width = pct + '%';
}

// ===== SIDEBAR TOGGLE =====
function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

// ===== START =====
window.addEventListener('DOMContentLoaded', init);
