const MODULES = [
  {
    id: 0,
    num: "00",
    title: "Welkom bij de AI-cursus",
    subtitle: "Introductie, opzet en jouw startpunt",
    time: "20 min",
    intro: "Welkom! In deze cursus leer je alles over kunstmatige intelligentie — van de basisconcepten tot praktische toepassingen in jouw organisatie. Of je nu bij een MKB-bedrijf, non-profit of grote organisatie werkt: na deze cursus weet je hoe je AI inzet om slimmer te werken.",
    content: `
      <h2>Wat leer je in deze cursus?</h2>
      <p>Deze cursus bestaat uit 18 modules die je stap voor stap begeleiden van AI-beginner naar zelfverzekerde AI-gebruiker. Elke module combineert theorie met directe praktijkopdrachten die je meteen kunt uitvoeren.</p>

      <div class="tip-box">
        <div class="tip-box-label">Hoe gebruik je deze cursus?</div>
        <p><strong>Beginners:</strong> volg alle modules in volgorde (1 t/m 18).</p>
        <p><strong>Enige ervaring:</strong> begin bij module 4 en verken de rest op basis van interesse.</p>
        <p><strong>Manager/beslisser:</strong> focus op modules 1, 6, 9, 12, 16 en 18.</p>
      </div>

      <h2>Wat heb je nodig?</h2>
      <ul>
        <li>Een computer met internetverbinding</li>
        <li>Een gratis account bij <a href="https://claude.ai" target="_blank">Claude (claude.ai)</a> of <a href="https://chat.openai.com" target="_blank">ChatGPT (chat.openai.com)</a></li>
        <li>Circa 2-4 uur per module (in je eigen tempo)</li>
        <li>Nieuwsgierigheid — geen technische achtergrond vereist</li>
      </ul>

      <h2>Structuur van elke module</h2>
      <p>Elke module heeft dezelfde opbouw zodat je altijd weet wat je kunt verwachten:</p>
      <ol>
        <li><strong>Leerdoelen</strong> — wat kun je na deze module?</li>
        <li><strong>Kerninhoud</strong> — de theorie, compact en praktisch</li>
        <li><strong>Toolkaart</strong> — de beste tools met directe links</li>
        <li><strong>Verdiepende bronnen</strong> — voor wie meer wil weten</li>
        <li><strong>Pro tip</strong> — inzicht van een AI-professional</li>
        <li><strong>Aan de slag</strong> — concrete actiestappen</li>
      </ol>
    `,
    tools: [],
    bronnen: [
      { type: "Website", title: "Claude AI — jouw AI-leerpartner", url: "https://claude.ai" },
      { type: "Website", title: "ChatGPT — alternatieve AI-tool", url: "https://chat.openai.com" },
      { type: "Video", title: "What is AI? — simpele uitleg (EN)", url: "https://www.youtube.com/watch?v=ad79nYk2keg" }
    ],
    protip: "Begin elke module door de leerdoelen te lezen en jezelf af te vragen: 'Hoe zou dit in mijn dagelijkse werk toepasbaar zijn?' Die vraag als lens maakt de theorie direct relevant.",
    acties: [
      { text: "Maak een gratis account aan op <a href='https://claude.ai' target='_blank'>claude.ai</a>", url: "https://claude.ai" },
      { text: "Maak een gratis account aan op <a href='https://chat.openai.com' target='_blank'>chat.openai.com</a>", url: "https://chat.openai.com" },
      { text: "Stel jezelf voor aan de AI: 'Hallo, ik begin vandaag met een AI-cursus. Ik werk bij [type organisatie]. Wat zijn de drie meest relevante AI-toepassingen voor mij?'" },
      { text: "Noteer jouw drie grootste verwachtingen van deze cursus" }
    ]
  },
  {
    id: 1,
    num: "01",
    title: "Wat is AI?",
    subtitle: "Fundamenten, geschiedenis en kernconcepten",
    time: "45 min",
    intro: "Stel je voor: je vraagt een collega om hulp bij een e-mail, en die collega heeft alle boeken ter wereld gelezen, nooit een vrije dag neemt en in seconden antwoord geeft. Dat is — enigszins gechargeerd — wat AI doet. Maar hoe werkt het echt? En waarom is het nú zo relevant?",
    leerdoelen: [
      "Uitleggen wat kunstmatige intelligentie is in begrijpelijke taal",
      "De vier soorten AI onderscheiden (smal, generatief, AGI, superintelligentie)",
      "Het verschil benoemen tussen AI, machine learning en deep learning",
      "Minimaal drie populaire AI-tools vergelijken op gebruik en toepassing",
      "Beargumenteren waarom AI relevant is voor jouw organisatie"
    ],
    content: `
      <h2>Wat is Kunstmatige Intelligentie?</h2>
      <p>Kunstmatige intelligentie (AI) is de wetenschap en technologie die computersystemen in staat stelt taken uit te voeren die normaal menselijke intelligentie vereisen — zoals taal begrijpen, patronen herkennen en beslissingen nemen.</p>

      <div class="tip-box">
        <div class="tip-box-label">Kernonderscheid</div>
        <p><strong>Traditionele software:</strong> programmeur schrijft exacte regels ('als X, doe Y').</p>
        <p><strong>AI-software:</strong> het systeem leert zelf de regels uit voorbeelddata ('hier zijn een miljoen voorbeelden — leer de patronen').</p>
      </div>

      <h2>Een korte geschiedenis</h2>
      <p><strong>1950:</strong> Alan Turing stelt: "Kunnen machines denken?" — zijn Turing Test wordt de maatstaf voor machine-intelligentie.</p>
      <p><strong>1956:</strong> De term 'Artificial Intelligence' wordt officieel geïntroduceerd op de Dartmouth Conference.</p>
      <p><strong>1997:</strong> IBM's Deep Blue verslaat wereldkampioen Kasparov in schaken.</p>
      <p><strong>2012:</strong> Deep learning doorbraak — AlexNet revolutioneert beeldherkenning.</p>
      <p><strong>2022:</strong> ChatGPT bereikt 100 miljoen gebruikers in twee maanden — sneller dan enig product ooit.</p>

      <h2>De vier soorten AI</h2>
      <p><strong>Smalle AI (Narrow AI):</strong> uitstekend in één specifieke taak. Voorbeelden: spamfilter, gezichtsherkenning, aanbevelingsalgoritme van Netflix.</p>
      <p><strong>Generatieve AI:</strong> creëert nieuwe content — tekst, afbeeldingen, muziek, video. ChatGPT, Claude en Midjourney zijn voorbeelden. Dit is de AI die nu de bedrijfswereld transformeert.</p>
      <p><strong>AGI (Artificial General Intelligence):</strong> hypothetische AI die op menselijk niveau kan redeneren over elk domein. Bestaat nog niet.</p>
      <p><strong>Superintelligentie:</strong> puur theoretisch — AI die mensen overtreft op elk intellectueel vlak.</p>

      <h2>AI, Machine Learning en Deep Learning</h2>
      <div class="tip-box">
        <div class="tip-box-label">De relatie uitgelegd</div>
        <p><strong>AI</strong> = het brede vakgebied (alle technieken om machines intelligent te maken).</p>
        <p><strong>Machine Learning</strong> = subset van AI (machines leren van data zonder expliciet geprogrammeerd te worden).</p>
        <p><strong>Deep Learning</strong> = subset van ML (gebruikt neurale netwerken met vele lagen).</p>
        <p><strong>Generatieve AI</strong> = toepassingen gebouwd bovenop deep learning (GPT, Stable Diffusion).</p>
      </div>

      <h2>Populaire AI-tools vergeleken</h2>
      <p><strong>ChatGPT (OpenAI):</strong> breed inzetbaar, groot ecosysteem van plugins. Ideaal voor contentcreatie en zakelijk gebruik.</p>
      <p><strong>Claude (Anthropic):</strong> sterk in nuance, lange documenten en veiligheid. Uitstekend voor analyse en complexe vraagstukken.</p>
      <p><strong>Gemini (Google):</strong> geïntegreerd met Google Workspace. Ideaal als je al in het Google-ecosysteem werkt.</p>
      <p><strong>Microsoft Copilot:</strong> diep geïntegreerd in Microsoft 365. Beste keuze voor organisaties die Microsoft gebruiken.</p>
    `,
    tools: [
      { name: "Claude", url: "https://claude.ai", desc: "Krachtige AI-assistent, sterk in analyse en lange teksten", prijs: "freemium", stars: 5 },
      { name: "ChatGPT", url: "https://chat.openai.com", desc: "Meest gebruikte AI-tool, breed inzetbaar", prijs: "freemium", stars: 5 },
      { name: "Gemini", url: "https://gemini.google.com", desc: "Google's AI, geïntegreerd met Google Workspace", prijs: "freemium", stars: 4 },
      { name: "Microsoft Copilot", url: "https://copilot.microsoft.com", desc: "AI geïntegreerd in Microsoft 365", prijs: "freemium", stars: 4 }
    ],
    bronnen: [
      { type: "Video", title: "3Blue1Brown — But what is a neural network?", url: "https://www.youtube.com/watch?v=aircAruvnKk" },
      { type: "Website", title: "Elements of AI — gratis AI-cursus", url: "https://www.elementsofai.com/nl" },
      { type: "Boek", title: "AI Superpowers — Kai-Fu Lee", url: "https://www.bol.com/nl/nl/p/ai-superpowers/9200000093791706/" },
      { type: "Podcast", title: "Lex Fridman Podcast — diepgaande AI-gesprekken", url: "https://lexfridman.com/podcast/" }
    ],
    protip: "Installeer Claude én ChatGPT en stel beide dezelfde zakelijke vraag. Vergelijk de antwoorden. Je leert meer van die vergelijking in 10 minuten dan uit uren theorie lezen.",
    acties: [
      { text: "Maak accounts aan bij <a href='https://claude.ai' target='_blank'>claude.ai</a> en <a href='https://chat.openai.com' target='_blank'>chatgpt.com</a> (beide gratis)" },
      { text: "Stel beide tools dezelfde vraag: 'Wat zijn de drie grootste AI-kansen voor [jouw branche]?' en vergelijk de antwoorden" },
      { text: "Volg de gratis mini-cursus op <a href='https://www.elementsofai.com/nl' target='_blank'>elementsofai.com</a> (duurt ca. 1 uur)" },
      { text: "Noteer: welke AI-tools gebruik jij of je collega's al — bewust of onbewust?" }
    ]
  },
  {
    id: 2,
    num: "02",
    title: "Machine Learning",
    subtitle: "Hoe machines leren van data",
    time: "50 min",
    intro: "Je e-mailprogramma herkent spam. Netflix weet wat je wilt kijken. Je bank signaleert verdachte transacties. Dit zijn allemaal voorbeelden van machine learning in actie. In deze module ontdek je hoe dat werkt — en hoe je het kunt inzetten in jouw organisatie.",
    leerdoelen: [
      "De drie hoofdtypen machine learning onderscheiden en toepassen",
      "Veelgebruikte algoritmen kennen en weten wanneer je ze inzet",
      "Uitleggen wat training-, validatie- en testdata zijn",
      "Overfitting en underfitting herkennen",
      "Minimaal twee ML-toepassingen identificeren voor je eigen organisatie"
    ],
    content: `
      <h2>Wat is Machine Learning?</h2>
      <p>Machine Learning (ML) is een methode waarbij een computer leert van voorbeelden (data) in plaats van expliciete instructies. Een ML-model traint op historische data en leert patronen herkennen die het vervolgens toepast op nieuwe, onbekende data.</p>

      <h2>Supervised Learning</h2>
      <p>Bij supervised learning train je een model op gelabelde data: elk voorbeeld heeft een input én een gewenste output. Het model leert de relatie tussen input en output.</p>
      <p><strong>Toepassingen:</strong> churn-voorspelling, kredietrisicobeoordeling, verkoopprognose, e-mailclassificatie.</p>
      <p><strong>Algoritmen:</strong> lineaire regressie (continue waarden), beslisbomen (ja/nee-keuzes), Random Forest (combinatie van bomen), gradient boosting (XGBoost — zeer krachtig).</p>

      <h2>Unsupervised Learning</h2>
      <p>Bij unsupervised learning zijn er geen labels. Het model zoekt zelf structuren en patronen in de data.</p>
      <p><strong>Toepassingen:</strong> klantsegmentatie, anomaliedetectie, productaanbevelingen, documentclustering.</p>
      <p><strong>K-means clustering:</strong> je geeft aan hoeveel groepen je wilt, en het algoritme deelt de data optimaal in. Een webshop kan klanten zo indelen in segmenten: loyale kopers, impulskopers, spaarzame kopers.</p>

      <h2>Reinforcement Learning</h2>
      <p>Een agent leert door interactie met een omgeving. Beloningen voor goede acties, straffen voor slechte. Toepassingen: zelfrijdende auto's, gameplaying AI (AlphaGo), dynamische prijsstelling, supply chain optimalisatie.</p>

      <h2>Training, Validatie en Testdata</h2>
      <ul>
        <li><strong>Trainingsdata (70%):</strong> het model leert hierop</li>
        <li><strong>Validatiedata (15%):</strong> voor het tunen van het model</li>
        <li><strong>Testdata (15%):</strong> eenmalig gebruikt om de echte prestatie te meten</li>
      </ul>

      <div class="warn-box">
        <div class="tip-box-label">Let op: Overfitting</div>
        <p><strong>Overfitting:</strong> het model heeft de trainingsdata te goed geleerd, inclusief ruis. Presteert slecht op nieuwe data. Oplossing: meer data of een eenvoudiger model.</p>
        <p><strong>Underfitting:</strong> het model is te eenvoudig. Oplossing: complexer model of meer kenmerken toevoegen.</p>
      </div>
    `,
    tools: [
      { name: "Google Colab", url: "https://colab.research.google.com", desc: "Gratis Python-omgeving in de browser, geen installatie", prijs: "free", stars: 5 },
      { name: "Kaggle", url: "https://kaggle.com", desc: "Datasets, ML-competities en gratis cursussen", prijs: "free", stars: 5 },
      { name: "Scikit-learn", url: "https://scikit-learn.org", desc: "Standaard ML-bibliotheek voor Python", prijs: "free", stars: 5 },
      { name: "Akkio", url: "https://akkio.com", desc: "No-code predictive analytics voor MKB", prijs: "freemium", stars: 4 }
    ],
    bronnen: [
      { type: "Cursus", title: "Machine Learning Specialization — Andrew Ng (Coursera)", url: "https://www.coursera.org/specializations/machine-learning-introduction" },
      { type: "Video", title: "StatQuest — Machine Learning uitgelegd", url: "https://www.youtube.com/@statquest" },
      { type: "Website", title: "Kaggle — gratis ML-cursussen", url: "https://www.kaggle.com/learn" }
    ],
    protip: "Je hoeft geen ML-expert te worden. Begrijp de concepten, zodat je een gesprek kunt voeren met een data scientist en de juiste vragen kunt stellen bij het inkopen van ML-oplossingen.",
    acties: [
      { text: "Open <a href='https://colab.research.google.com' target='_blank'>Google Colab</a> en voer je eerste Python-commando uit: <code>print('Hallo ML-wereld')</code>" },
      { text: "Zoek op <a href='https://kaggle.com/datasets' target='_blank'>Kaggle.com/datasets</a> een dataset die relevant is voor jouw branche" },
      { text: "Bedenk: welke zakelijke vraag in jouw organisatie kan worden beantwoord met supervised learning?" },
      { text: "Test <a href='https://akkio.com' target='_blank'>Akkio.com</a> — upload een Excel-bestand en laat het model voorspellingen doen" }
    ]
  },
  {
    id: 3,
    num: "03",
    title: "Deep Learning & Neurale Netwerken",
    subtitle: "Hoe de menselijke hersenen AI inspireerden",
    time: "40 min",
    intro: "Hoe herkent een computer een kat op een foto? Hoe begrijpt een AI de betekenis van een zin? Het antwoord ligt in neurale netwerken — wiskundige structuren die geïnspireerd zijn op de menselijke hersenen. In deze module leggen we uit hoe ze werken en waarom ze zo krachtig zijn.",
    leerdoelen: [
      "Uitleggen hoe een neuraal netwerk werkt",
      "CNN, RNN/LSTM en Transformers onderscheiden en hun toepassingen noemen",
      "De praktische relevantie van deep learning voor bedrijven benoemen",
      "Minimaal één computervision-toepassing identificeren voor jouw organisatie"
    ],
    content: `
      <h2>Hoe werkt een neuraal netwerk?</h2>
      <p>Een kunstmatig neuraal netwerk bestaat uit lagen van 'neuronen' (wiskundige functies) die informatie doorgeven en transformeren. Elke laag leert steeds abstractere representaties.</p>
      <p><strong>Bij beeldherkenning:</strong> laag 1 leert randen → laag 2 leert vormen → laag 3 leert objectdelen → laag 4 herkent het volledige object.</p>

      <div class="tip-box">
        <div class="tip-box-label">De drie basislagen</div>
        <p><strong>Input layer:</strong> ontvangt de ruwe data (pixels, tekst, cijfers).</p>
        <p><strong>Hidden layers:</strong> verwerken en transformeren de data (kunnen honderden lagen zijn).</p>
        <p><strong>Output layer:</strong> geeft het eindresultaat ('kat', 'hond', of een getal).</p>
      </div>

      <h2>CNN: voor beelden</h2>
      <p>Convolutional Neural Networks scannen afbeeldingen met kleine filters die patronen herkennen, ongeacht hun positie in het beeld.</p>
      <p><strong>Zakelijke toepassingen:</strong> kwaliteitscontrole in de productie, kassaloze winkels, medische beeldanalyse, automatische productcategorisering.</p>

      <h2>RNN en LSTM: voor reeksen</h2>
      <p>Recurrent Neural Networks zijn ontworpen voor sequentiële data — data waarbij volgorde belangrijk is: tekst, audio, tijdreeksen. Ze hebben een 'geheugen' dat vorige inputs onthoudt.</p>
      <p><strong>LSTM</strong> lost het probleem op dat standaard RNNs vergeten wat vroeg in de reeks stond. Toepassingen: vertaling, spraakherkenning, tijdreeksvoorspelling.</p>

      <h2>Transformers: de motor achter ChatGPT</h2>
      <p>In 2017 introduceerde Google het Transformer-architectuur. Transformers verwerken alle woorden tegelijk en gebruiken een 'attention mechanism' om relaties tussen woorden te begrijpen. GPT-4, Claude en Gemini zijn allemaal Transformers.</p>
    `,
    tools: [
      { name: "Teachable Machine (Google)", url: "https://teachablemachine.withgoogle.com", desc: "Train je eigen beeldherkenningsmodel — geen code nodig", prijs: "free", stars: 5 },
      { name: "TensorFlow Playground", url: "https://playground.tensorflow.org", desc: "Interactief neuraal netwerk in de browser", prijs: "free", stars: 4 },
      { name: "Hugging Face", url: "https://huggingface.co/spaces", desc: "Duizenden gratis AI-demo's om te verkennen", prijs: "free", stars: 5 }
    ],
    bronnen: [
      { type: "Video", title: "3Blue1Brown — Neural Networks (visuele uitleg)", url: "https://www.youtube.com/watch?v=aircAruvnKk" },
      { type: "Interactief", title: "TensorFlow Playground — neuraal netwerk uitproberen", url: "https://playground.tensorflow.org" },
      { type: "Artikel", title: "Attention Is All You Need — originele Transformer paper", url: "https://arxiv.org/abs/1706.03762" }
    ],
    protip: "Ga naar teachablemachine.withgoogle.com en train in 5 minuten een beeldherkenningsmodel met je webcam. Dit geeft meer intuïtie over hoe neurale netwerken werken dan uren theorie lezen.",
    acties: [
      { text: "Bezoek <a href='https://teachablemachine.withgoogle.com' target='_blank'>teachablemachine.withgoogle.com</a> en train een model met je webcam" },
      { text: "Verken <a href='https://playground.tensorflow.org' target='_blank'>playground.tensorflow.org</a> en speel met het aantal lagen en neuronen" },
      { text: "Bedenk twee concrete use cases voor computervision in jouw organisatie" },
      { text: "Bekijk de 3Blue1Brown video over neurale netwerken (20 min, sterk aanbevolen)" }
    ]
  },
  {
    id: 4,
    num: "04",
    title: "Natuurlijke Taalverwerking (NLP)",
    subtitle: "Machines die taal begrijpen en genereren",
    time: "45 min",
    intro: "Elke keer dat je een vraag stelt aan ChatGPT, een e-mail laat samenvatten of een tekst laat vertalen — gebruik je NLP. Natural Language Processing is de technologie die computers in staat stelt menselijke taal te begrijpen. In deze module leer je hoe het werkt en hoe je het zakelijk inzet.",
    leerdoelen: [
      "Uitleggen wat tokenisatie en embeddings zijn",
      "Het verschil benoemen tussen GPT en BERT",
      "Minimaal vijf zakelijke NLP-toepassingen noemen",
      "Een sentimentanalyse uitvoeren met een gratis tool",
      "AI inzetten voor automatische samenvatting van documenten"
    ],
    content: `
      <h2>Hoe verwerkt een computer tekst?</h2>
      <p>Computers begrijpen van nature geen tekst — ze werken met getallen. NLP is de brug tussen menselijke taal en computerberekeningen.</p>

      <h2>Tokenisatie</h2>
      <p>Tekst wordt opgesplitst in kleine eenheden: tokens. Een token kan een woord, deel van een woord of leesteken zijn. 'Kunstmatige intelligentie' wordt bijv. gesplitst in: ['Kunst', 'matige', ' intelli', 'gentie'].</p>

      <h2>Embeddings: betekenis als getal</h2>
      <p>Woorden worden omgezet naar vectoren (lijsten van getallen) in een hoog-dimensionale ruimte. Woorden met vergelijkbare betekenis liggen dicht bij elkaar. Dit is waarom AI begrijpt dat 'auto' en 'wagen' gerelateerd zijn.</p>

      <h2>GPT vs. BERT</h2>
      <p><strong>GPT:</strong> geoptimaliseerd voor het genereren van tekst. Leest van links naar rechts. Uitstekend voor schrijven, samenvatten, vragen beantwoorden.</p>
      <p><strong>BERT:</strong> leest tekst in beide richtingen tegelijk. Uitstekend voor het begrijpen van tekst: sentimentanalyse, classificatie, zoeken.</p>

      <h2>Zakelijke NLP-toepassingen</h2>
      <p><strong>Automatische samenvatting:</strong> lange documenten, vergaderverslagen, rapporten samenvatten. Tijdsbesparing: 80-90%.</p>
      <p><strong>Sentimentanalyse:</strong> analyseren of klantreviews positief, negatief of neutraal zijn. Toepasbaar op sociale media, enquêtes en klachten.</p>
      <p><strong>Vertaling:</strong> DeepL en Google Translate bieden professionele AI-vertaling. Directe communicatie met internationale klanten.</p>
      <p><strong>Informatie-extractie:</strong> gestructureerde informatie halen uit contracten, facturen en formulieren. Uren handmatig werk vervangen door seconden AI-verwerking.</p>
      <p><strong>Chatbots:</strong> 24/7 beschikbaar, behandelen veelgestelde vragen, escaleren complexe gevallen naar een medewerker.</p>
    `,
    tools: [
      { name: "DeepL", url: "https://deepl.com", desc: "Beste AI-vertaaltool voor zakelijk gebruik", prijs: "freemium", stars: 5 },
      { name: "MonkeyLearn", url: "https://monkeylearn.com", desc: "No-code NLP voor sentimentanalyse en classificatie", prijs: "freemium", stars: 4 },
      { name: "Claude", url: "https://claude.ai", desc: "Uitstekend voor documentsamenvatting en tekstanalyse", prijs: "freemium", stars: 5 },
      { name: "Hugging Face", url: "https://huggingface.co", desc: "Open-source NLP-modellen en demo's", prijs: "free", stars: 4 }
    ],
    bronnen: [
      { type: "Video", title: "Illustrated Word2Vec — embeddings uitgelegd", url: "https://www.youtube.com/watch?v=ISPId9Lhc1g" },
      { type: "Website", title: "DeepL Translator — beste AI-vertaaltool", url: "https://deepl.com" },
      { type: "Demo", title: "Hugging Face — interactieve NLP-demo's", url: "https://huggingface.co/spaces" }
    ],
    protip: "Upload een lang rapport of beleidsdocument naar Claude en vraag: 'Vat dit samen in 5 bullets voor iemand die 2 minuten heeft.' Dat is NLP in zijn meest praktische vorm — en bespaart je direct tijd.",
    acties: [
      { text: "Vertaal een zakelijk document met <a href='https://deepl.com' target='_blank'>DeepL.com</a> en vergelijk met Google Translate" },
      { text: "Plak 10 klantreviews in Claude en vraag: 'Analyseer het sentiment en geef een samenvatting van de belangrijkste punten'" },
      { text: "Upload een lang document naar Claude en laat het samenvatten in 5 bullets" },
      { text: "Identificeer drie processen in je organisatie waar NLP directe waarde toevoegt" }
    ]
  },
  {
    id: 5,
    num: "05",
    title: "Computervision",
    subtitle: "AI die ziet, herkent en genereert",
    time: "40 min",
    intro: "Jouw smartphone ontgrendelt op jouw gezicht. Een zelfkassa scant producten zonder barcode. Een drone inspecteert zonnepanelen op beschadiging. Dit alles is computervision. In deze module leer je hoe AI beelden verwerkt en hoe je dit inzet in jouw organisatie.",
    leerdoelen: [
      "Uitleggen wat beeldclassificatie en objectdetectie zijn",
      "Drie zakelijke toepassingen van computervision noemen voor jouw branche",
      "Het verschil uitleggen tussen GANs en diffusiemodellen",
      "AI-beeldgeneratie inzetten voor marketing of communicatie"
    ],
    content: `
      <h2>Beeldclassificatie en Objectdetectie</h2>
      <p><strong>Beeldclassificatie:</strong> bepaalt wat er op een afbeelding staat ('dit is een kat').</p>
      <p><strong>Objectdetectie:</strong> lokaliseert en labelt meerdere objecten in één afbeelding ('hier is een auto op coördinaat X,Y, hier een persoon').</p>

      <h2>Zakelijke Toepassingen</h2>
      <p><strong>Productie & kwaliteitscontrole:</strong> automatisch defecten detecteren op producten (krassen, scheuren, verkeerde kleur). Sneller en nauwkeuriger dan menselijke inspectie.</p>
      <p><strong>Retail:</strong> kassaloze winkels (Amazon Go-stijl), planogram-compliance (staan de producten op de juiste plek?), klantentelling.</p>
      <p><strong>Landbouw:</strong> drones die gewassen analyseren op ziektes of rijpheid.</p>
      <p><strong>Zorg:</strong> medische beeldanalyse, wondclassificatie, dermoscopie.</p>
      <p><strong>Beveiliging:</strong> cameratoezicht met detectie van verdacht gedrag.</p>

      <div class="warn-box">
        <div class="tip-box-label">⚠️ Ethiek: gezichtsherkenning</div>
        <p>Gezichtsherkenning valt onder de AVG en vereist expliciete toestemming. In publieke ruimtes is het in de EU grotendeels verboden onder de EU AI Act. Raadpleeg altijd een jurist voor implementatie.</p>
      </div>

      <h2>Generatieve Beeldmodellen</h2>
      <p><strong>GANs</strong> gebruiken twee netwerken die tegen elkaar spelen: een generator maakt afbeeldingen, een discriminator beoordeelt of ze echt zijn.</p>
      <p><strong>Diffusiemodellen</strong> (Stable Diffusion, DALL·E, Midjourney) zijn de nieuwste generatie en leveren betere kwaliteit. Ze leren afbeeldingen te reconstrueren vanuit ruis.</p>

      <h2>Zakelijke toepassingen van beeldgeneratie</h2>
      <ul>
        <li>Marketing: productvisualisaties zonder fotosessie</li>
        <li>E-commerce: productafbeeldingen op verschillende achtergronden</li>
        <li>Architectuur & design: snelle conceptvisualisaties</li>
        <li>Training & educatie: illustraties voor cursusmateriaal</li>
      </ul>
    `,
    tools: [
      { name: "Adobe Firefly", url: "https://firefly.adobe.com", desc: "Commercieel veilige AI-beeldgeneratie, geïntegreerd in Adobe", prijs: "freemium", stars: 5 },
      { name: "Midjourney", url: "https://midjourney.com", desc: "Hoogste kwaliteit AI-beeldgeneratie", prijs: "paid", stars: 5 },
      { name: "DALL·E (via ChatGPT)", url: "https://chat.openai.com", desc: "Eenvoudig te gebruiken beeldgeneratie via ChatGPT", prijs: "freemium", stars: 4 },
      { name: "Google Vision API", url: "https://cloud.google.com/vision", desc: "Krachtige beeldanalyse voor developers", prijs: "freemium", stars: 4 }
    ],
    bronnen: [
      { type: "Demo", title: "Adobe Firefly — probeer AI-beeldgeneratie gratis", url: "https://firefly.adobe.com" },
      { type: "Video", title: "How does Stable Diffusion work?", url: "https://www.youtube.com/watch?v=1CIpzeNxIhU" },
      { type: "Website", title: "Roboflow — platform voor beeldherkenningsmodellen", url: "https://roboflow.com" }
    ],
    protip: "Ga naar firefly.adobe.com en genereer een marketingafbeelding voor jouw product of dienst met een tekstbeschrijving. Dit is gratis en geeft in 2 minuten een concreet beeld van de mogelijkheden.",
    acties: [
      { text: "Maak een gratis account op <a href='https://firefly.adobe.com' target='_blank'>Adobe Firefly</a> en genereer drie marketingbeelden" },
      { text: "Genereer via ChatGPT Plus een productvisualisatie met DALL·E" },
      { text: "Bedenk twee concrete computervision-toepassingen voor jouw organisatie" },
      { text: "Onderzoek of je huidige software (bijv. Microsoft Azure) al Vision API-functionaliteit heeft" }
    ]
  },
  {
    id: 6,
    num: "06",
    title: "Slim Prompten",
    subtitle: "De kunst van effectieve communicatie met AI",
    time: "60 min",
    intro: "Een slechte prompt geeft een slecht antwoord. Een goede prompt geeft een uitmuntend antwoord. 80% van de kwaliteit van AI-output hangt af van de kwaliteit van je instructie. In deze module leer je de kunst van prompt engineering — en oefen je met 15 zakelijke voorbeeldprompts.",
    leerdoelen: [
      "De vijf componenten van een effectieve prompt toepassen (ROL-CONTEXT-TAAK-FORMAT-TON)",
      "Vijf veelgemaakte promptfouten herkennen en vermijden",
      "Gevorderde technieken toepassen: chain-of-thought, few-shot, role prompting",
      "Minimaal vijf eigen zakelijke prompts schrijven en testen",
      "Een persoonlijke promptbibliotheek opzetten"
    ],
    content: `
      <h2>De anatomie van een goede prompt</h2>
      <p>Een effectieve prompt heeft vijf componenten: <strong>ROL — CONTEXT — TAAK — FORMAT — TON</strong></p>

      <div class="tip-box">
        <div class="tip-box-label">Voorbeeld: complete prompt</div>
        <p><strong>ROL:</strong> "Jij bent een ervaren marketingstrateeg met 15 jaar B2B-ervaring."</p>
        <p><strong>CONTEXT:</strong> "Ik heb een SaaS-bedrijf voor HR-software met 50 medewerkers, gericht op Nederlands MKB."</p>
        <p><strong>TAAK:</strong> "Schrijf een LinkedIn-post over onze nieuwe onboarding-functie."</p>
        <p><strong>FORMAT:</strong> "Maximum 150 woorden, 3 emoji's, eindig met call-to-action."</p>
        <p><strong>TON:</strong> "Professioneel maar toegankelijk, niet te formeel."</p>
      </div>

      <h2>Veelgemaakte fouten</h2>
      <ul>
        <li><strong>Te vaag:</strong> "Schrijf iets over AI" → specificeer doelgroep, doel, format en lengte</li>
        <li><strong>Geen context:</strong> de AI weet niets over jouw bedrijf tenzij je het vertelt</li>
        <li><strong>Teveel tegelijk:</strong> splits complexe taken in meerdere stappen</li>
        <li><strong>Eerste antwoord accepteren:</strong> vraag altijd om varianten of verbeteringen</li>
        <li><strong>Niet corrigeren:</strong> als het antwoord niet klopt, zeg dan precies wat er mis is</li>
      </ul>

      <h2>Gevorderde technieken</h2>
      <p><strong>Chain-of-Thought:</strong> vraag de AI om stap voor stap te redeneren: "Denk stap voor stap na voordat je antwoord geeft." Verbetert complexe redeneertaken aanzienlijk.</p>
      <p><strong>Few-Shot:</strong> geef voorbeelden van de gewenste output: "Hier zijn drie voorbeelden in de stijl die ik wil: [voorbeeld 1], [voorbeeld 2]. Schrijf nu een vierde in dezelfde stijl."</p>
      <p><strong>Role Prompting:</strong> geef de AI een specifieke rol: "Jij bent een senior belastingadviseur gespecialiseerd in Nederlandse MKB-fiscaliteit."</p>

      <h2>15 Zakelijke Voorbeeldprompts</h2>
      <p><strong>1. Social media kalender:</strong> "Jij bent een content-strateeg. Maak een social media-kalender voor 4 weken voor een [type bedrijf] gericht op [doelgroep]. Geef per post: platform, datum, onderwerp, kernboodschap en hashtags."</p>
      <p><strong>2. Vacaturetekst:</strong> "Schrijf een inclusieve vacaturetekst voor [functie] bij [bedrijf]. Gebruik gender-neutrale taal. Max. 400 woorden. Eindig met sollicitatie-instructie."</p>
      <p><strong>3. SWOT-analyse:</strong> "Voer een SWOT-analyse uit voor [bedrijf/product]. Geef per kwadrant minimaal 4 punten. Sluit af met twee strategische aanbevelingen."</p>
      <p><strong>4. Klachtenresponse:</strong> "Schrijf een professionele, empathische reactie op: [klacht]. Toon: begripvol, oplossingsgericht. Max. 150 woorden."</p>
      <p><strong>5. Executive summary:</strong> "Schrijf een executive summary van max. 1 pagina van: [rapport]. Doelgroep: directie met 3 minuten. Structuur: situatie → complicatie → oplossing → actie."</p>
      <p><strong>6-15:</strong> Zie de bijgevoegde promptbibliotheek voor alle 15 prompts per domein (HR, financiën, klantenservice, juridisch, non-profit, operations, educatie en presentaties).</p>
    `,
    tools: [
      { name: "Claude", url: "https://claude.ai", desc: "Uitstekend voor complexe, nuancevolle prompts", prijs: "freemium", stars: 5 },
      { name: "ChatGPT", url: "https://chat.openai.com", desc: "Breed inzetbaar, sterk in brainstormen", prijs: "freemium", stars: 5 },
      { name: "PromptBase", url: "https://promptbase.com", desc: "Marktplaats voor professionele prompts", prijs: "paid", stars: 3 },
      { name: "LearnPrompting", url: "https://learnprompting.org", desc: "Gratis cursus prompt engineering", prijs: "free", stars: 5 }
    ],
    bronnen: [
      { type: "Website", title: "Anthropic Prompt Engineering Guide", url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview" },
      { type: "Cursus", title: "LearnPrompting.org — gratis promptcursus", url: "https://learnprompting.org" },
      { type: "Video", title: "Prompt Engineering Guide (Andrew Ng)", url: "https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/" }
    ],
    protip: "Sla je beste prompts op in een document of Notion-pagina. Na drie maanden heb je een persoonlijke bibliotheek die je 2-3 uur per week bespaart. Deel hem met je team voor multiplier-effect.",
    acties: [
      { text: "Schrijf een prompt voor de meest tijdrovende teksttaak in jouw werk en test hem in Claude en ChatGPT" },
      { text: "Gebruik de ROL-CONTEXT-TAAK-FORMAT-TON structuur voor drie zakelijke prompts" },
      { text: "Maak een Google Doc of Notion-pagina als jouw persoonlijke promptbibliotheek" },
      { text: "Lees de <a href='https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview' target='_blank'>officiële promptgids van Anthropic</a>" }
    ]
  },
  {
    id: 7,
    num: "07",
    title: "Generatieve AI & LLMs",
    subtitle: "De motor achter de AI-revolutie",
    time: "50 min",
    intro: "Waarom kan ChatGPT een gedicht schrijven, code debuggen én een bedrijfsstrategie analyseren? Het antwoord ligt in de architectuur van Large Language Models. In deze module duiken we in hoe LLMs werken, wat hallucination is, en hoe RAG ervoor zorgt dat AI op jouw eigen data kan antwoorden.",
    leerdoelen: [
      "Uitleggen hoe een Large Language Model werkt",
      "Het concept 'hallucination' begrijpen en ermee omgaan",
      "RAG uitleggen en het nut voor bedrijven benoemen",
      "Het verschil uitleggen tussen RAG en fine-tuning",
      "Drie zakelijke toepassingen van generatieve AI identificeren"
    ],
    content: `
      <h2>Hoe werken LLMs?</h2>
      <p>Een Large Language Model is getraind op enorme hoeveelheden tekst om de volgende token in een reeks te voorspellen. Uit die simpele taak ('voorspel het volgende woord') ontstaat verrassend breed begrip van taal, logica en kennis.</p>
      <p>GPT-4 heeft geschat 1,8 biljoen parameters en is getraind op honderden miljarden woorden tekst. De trainingskosten bedragen tientallen miljoenen dollars.</p>

      <div class="warn-box">
        <div class="tip-box-label">⚠️ Hallucination: het grootste risico</div>
        <p>LLMs kunnen met grote zekerheid onjuiste informatie presenteren. Ze zijn geoptimaliseerd voor plausibel klinkende tekst, niet per se feitelijk correcte tekst.</p>
        <p><strong>Hoe omgaan?</strong> Gebruik AI voor concepten, niet voor feitelijke verificatie. Controleer altijd kritische feiten, cijfers en bronverwijzingen.</p>
      </div>

      <h2>RAG: Retrieval-Augmented Generation</h2>
      <p>RAG combineert het taalbegrip van een LLM met het ophalen van relevante informatie uit een specifieke kennisbron. De AI zoekt eerst relevante documenten op en gebruikt die als context voor het antwoord.</p>
      <p><strong>Resultaat:</strong> antwoorden op basis van jouw actuele, specifieke documenten — nauwkeurig, relevant en traceerbaar. Dit is de meest praktische manier voor bedrijven om AI te laten werken met hun eigen data.</p>

      <h2>RAG vs. Fine-tuning</h2>
      <p><strong>RAG:</strong> AI raadpleegt externe documenten bij elke vraag. Goedkoper, flexibeler, altijd actueel. Ideaal voor de meeste zakelijke toepassingen.</p>
      <p><strong>Fine-tuning:</strong> het model wordt opnieuw getraind op jouw data. Duurder en complexer, maar biedt diepere aanpassing voor stijl en domeinspecifieke terminologie.</p>

      <h2>Zakelijke toepassingen</h2>
      <ul>
        <li>Contentcreatie op schaal: blogs, social media, productbeschrijvingen</li>
        <li>Document- en contractanalyse</li>
        <li>Gepersonaliseerde klantcommunicatie</li>
        <li>Interne kennisbank met RAG</li>
        <li>Code generatie (GitHub Copilot schrijft ~40% van de code bij gebruikers)</li>
      </ul>
    `,
    tools: [
      { name: "NotebookLM (Google)", url: "https://notebooklm.google.com", desc: "Gratis RAG op eigen documenten — upload en bevraag", prijs: "free", stars: 5 },
      { name: "Perplexity AI", url: "https://perplexity.ai", desc: "AI met real-time webzoeken en bronvermelding", prijs: "freemium", stars: 5 },
      { name: "Claude", url: "https://claude.ai", desc: "Groot context window, uitstekend voor documenten", prijs: "freemium", stars: 5 }
    ],
    bronnen: [
      { type: "Video", title: "RAG uitgelegd in 5 minuten", url: "https://www.youtube.com/watch?v=T-D1OfcDW1M" },
      { type: "Website", title: "NotebookLM — gratis RAG-tool van Google", url: "https://notebooklm.google.com" },
      { type: "Artikel", title: "What is RAG? — IBM uitleg", url: "https://research.ibm.com/blog/retrieval-augmented-generation-RAG" }
    ],
    protip: "Test NotebookLM met jouw productdocumentatie of jaarverslag. Upload het document en stel 10 vragen die klanten of medewerkers vaak stellen. Evalueer of de antwoorden correct zijn — dit geeft direct inzicht in de mogelijkheden van RAG.",
    acties: [
      { text: "Open <a href='https://notebooklm.google.com' target='_blank'>NotebookLM</a>, upload een bedrijfsdocument en stel vijf vragen" },
      { text: "Test <a href='https://perplexity.ai' target='_blank'>Perplexity.ai</a> voor een research-vraag en bekijk hoe het bronnen citeert" },
      { text: "Evalueer één AI-antwoord kritisch: welke feiten kun je verifiëren?" },
      { text: "Bedenk welke interne documenten het meest waardevol zouden zijn als RAG-kennisbron" }
    ]
  },
  {
    id: 8,
    num: "08",
    title: "Data: Analyse & Inzichten",
    subtitle: "Van ruwe data naar zakelijke beslissingen",
    time: "55 min",
    intro: "'Garbage in, garbage out.' Een AI-model is slechts zo goed als de data die het analyseert. In deze module leer je hoe je data voorbereidt, analyseert met AI-tools, en omzet naar bruikbare inzichten — zonder programmeerkennis.",
    leerdoelen: [
      "Veelvoorkomende dataproblemen herkennen en oplossen",
      "Data-analyse uitvoeren met ChatGPT of Claude via CSV/Excel",
      "Minimaal drie AI-data-tools kennen voor zakelijk gebruik",
      "Een praktische data-analyse uitvoeren voor jouw organisatie",
      "Resultaten visualiseren en presenteren"
    ],
    content: `
      <h2>Waarom datakwaliteit cruciaal is</h2>
      <p>Veel AI-projecten mislukken niet door slechte algoritmen, maar door slechte data. Veelvoorkomende problemen: ontbrekende waarden (lege cellen), inconsistente formatting ('12-03-2024' vs. '03/12/2024'), duplicaten en verkeerde labels.</p>

      <h2>AI-tools voor data-analyse (zonder code)</h2>
      <p><strong>ChatGPT / Claude met CSV:</strong> upload een CSV- of Excel-bestand en stel vragen in gewone taal: 'Welke productcategorie heeft de hoogste marge?' of 'Laat de verkooptrend per maand zien.'</p>
      <p><strong>Microsoft Copilot in Excel:</strong> formules genereren, grafieken maken en trends identificeren op basis van natuurlijke taal. Geen programmeerkennis nodig.</p>
      <p><strong>Julius AI:</strong> gespecialiseerd in AI-gedreven data-analyse. Upload Excel of CSV en krijg automatische inzichten en visualisaties.</p>
      <p><strong>Akkio:</strong> no-code platform voor predictive analytics. Bouw churn-modellen en verkoopprognoses zonder code.</p>

      <h2>Praktijkvoorbeelden voor MKB</h2>
      <p><strong>Klantsegmentatie:</strong> een webshop met 5.000 klanten gebruikt AI-clustering op aankoopdata. Resultaat: 5 klantsegmenten voor gerichte marketing. Conversieratio stijgt van 2% naar 4,8%.</p>
      <p><strong>Omzetanalyse:</strong> een retailbedrijf uploadt 3 jaar verkoopdata naar ChatGPT. AI identificeert seizoenspatronen, best-verkopende producten per regio en correlaties met externe factoren.</p>
      <p><strong>Voorraadoptimalisatie:</strong> AI-forecasting bepaalt de optimale bestelhoeveelheid per product. Resultaat: 23% minder overstock, 15% minder stockouts.</p>
    `,
    tools: [
      { name: "Julius AI", url: "https://julius.ai", desc: "AI data-analyse — upload en bevraag je data", prijs: "freemium", stars: 5 },
      { name: "Akkio", url: "https://akkio.com", desc: "No-code predictive analytics voor MKB", prijs: "freemium", stars: 4 },
      { name: "Google Looker Studio", url: "https://lookerstudio.google.com", desc: "Gratis dashboarding met AI-inzichten", prijs: "free", stars: 4 },
      { name: "Microsoft Power BI", url: "https://powerbi.microsoft.com", desc: "Professioneel BI-platform met Copilot AI", prijs: "freemium", stars: 5 }
    ],
    bronnen: [
      { type: "Website", title: "Julius AI — AI data-analyse zonder code", url: "https://julius.ai" },
      { type: "Cursus", title: "Google Data Analytics Certificate (Coursera)", url: "https://www.coursera.org/professional-certificates/google-data-analytics" },
      { type: "Video", title: "ChatGPT Advanced Data Analysis tutorial", url: "https://www.youtube.com/watch?v=pCTJO4NGWRA" }
    ],
    protip: "Exporteer een maand verkoopdata als CSV en upload naar ChatGPT of Julius AI. Stel vijf zakelijke vragen. De inzichten die je krijgt in 10 minuten kosten traditioneel meerdere uren analyse.",
    acties: [
      { text: "Exporteer een maand aan verkoop- of klantendata als CSV" },
      { text: "Upload naar <a href='https://julius.ai' target='_blank'>Julius.ai</a> of ChatGPT en stel vijf zakelijke vragen" },
      { text: "Noteer welke inzichten je eerder niet had of die veel tijd kostten te vinden" },
      { text: "Maak een gratis dashboard in <a href='https://lookerstudio.google.com' target='_blank'>Google Looker Studio</a>" }
    ]
  },
  {
    id: 9,
    num: "09",
    title: "Voorspellingen & Forecasting",
    subtitle: "De toekomst vooruitlopen met AI",
    time: "50 min",
    intro: "Wat als je volgende maand al wist welke klanten gaan opzeggen? Of hoeveel voorraad je nodig hebt voor de feestdagen? AI-forecasting maakt dit mogelijk — en het is toegankelijker dan je denkt. In deze module leer je hoe je voorspellingen inzet voor betere zakelijke beslissingen.",
    leerdoelen: [
      "Het verschil uitleggen tussen traditionele statistiek en AI-forecasting",
      "Churn-predictie, omzetforecasting en vraagvoorspelling toepassen",
      "Minimaal twee toegankelijke forecastingtools kennen voor MKB",
      "De betrouwbaarheid en risico's van AI-voorspellingen beoordelen",
      "Een eigen forecastinganalyse uitvoeren"
    ],
    content: `
      <h2>AI-forecasting vs. traditionele statistiek</h2>
      <p><strong>Traditioneel:</strong> ARIMA-modellen werken goed voor stabiele, lineaire trends. Transparant en goed begrepen door toezichthouders.</p>
      <p><strong>AI-forecasting:</strong> beter in complexe, niet-lineaire patronen. Kan honderden variabelen tegelijk verwerken: seizoenen, weer, marketing-spend, concurrentieprijzen.</p>

      <h2>Omzetforecasting</h2>
      <p>AI combineert historische verkoopdata met externe factoren. Nauwkeurigheid verbetert typisch met 20-40% t.o.v. spreadsheet-prognoses.</p>
      <p><strong>Praktijk:</strong> een retailketen met 40 filialen implementeerde AI-forecasting. Resultaat: voorraadafschrijvingen -31%, omzet per beschikbaar product +8%.</p>

      <h2>Churn-predictie</h2>
      <p>Voorspel welke klanten de relatie zullen beëindigen voordat het gebeurt. Signalen: afnemende gebruiksfrequentie, geen reactie op e-mails, onopgeloste klachten, prijsvergelijkingsgedrag.</p>
      <p><strong>Resultaat:</strong> een telecom-provider reduceerde maandelijkse churn van 4,2% naar 2,8% met proactieve retentieaanbiedingen.</p>

      <h2>Betrouwbaarheid en risico's</h2>
      <ul>
        <li>AI-voorspellingen zijn kansverdelingen, geen zekerheden — presenteer met onzekerheidsmarges</li>
        <li>Garbage in, garbage out: slechte historische data geeft slechte voorspellingen</li>
        <li>Zwarte zwanen: AI ziet grote onverwachte gebeurtenissen niet aankomen</li>
        <li>Overfitting: te goed passend op historisch data → slecht op nieuwe situaties</li>
      </ul>
    `,
    tools: [
      { name: "HubSpot Sales Hub", url: "https://hubspot.com/products/sales", desc: "Ingebouwde AI-forecasting en churn-signalen", prijs: "freemium", stars: 5 },
      { name: "Salesforce Einstein", url: "https://salesforce.com/products/einstein", desc: "Predictive lead scoring en opportunity forecasting", prijs: "paid", stars: 5 },
      { name: "Planful", url: "https://planful.com", desc: "FP&A platform voor MKB met AI-forecasting", prijs: "paid", stars: 4 },
      { name: "Amazon Forecast", url: "https://aws.amazon.com/forecast", desc: "Cloud-based pay-per-use forecastingservice", prijs: "paid", stars: 4 }
    ],
    bronnen: [
      { type: "Video", title: "Time Series Forecasting with AI uitgelegd", url: "https://www.youtube.com/watch?v=_ZQ-lQkNpXo" },
      { type: "Website", title: "Prophet — open-source forecasting van Meta", url: "https://facebook.github.io/prophet/" },
      { type: "Artikel", title: "AI Forecasting voor MKB — praktijkgids", url: "https://hbr.org/2022/04/the-power-of-ai-forecasting" }
    ],
    protip: "Vraag je CRM-leverancier welke AI-forecastingfuncties al beschikbaar zijn maar nog niet gebruikt worden. HubSpot, Salesforce en Pipedrive hebben allemaal ingebouwde AI-prognoses die de meeste organisaties nog niet activeren.",
    acties: [
      { text: "Exporteer 12 maanden omzetdata per product als CSV" },
      { text: "Upload naar ChatGPT en vraag: 'Welke trends zie je? Wat verwacht je voor de komende 3 maanden?'" },
      { text: "Controleer of jouw CRM al AI-forecastingfuncties heeft die je nog niet gebruikt" },
      { text: "Identificeer één bedrijfsproces waar betere voorspellingen direct geld besparen" }
    ]
  },
  {
    id: 10,
    num: "10",
    title: "Content Planning & Creatie",
    subtitle: "Sneller, beter en consistenter communiceren met AI",
    time: "55 min",
    intro: "Wat als je contentteam van vijf mensen voortaan vijftig stukken content per maand kan produceren in plaats van tien — met hogere kwaliteit en consistentie? AI maakt dit mogelijk. In deze module bouw je een complete AI-contentworkflow.",
    leerdoelen: [
      "Een AI-ondersteunde contentstrategie opzetten",
      "De juiste AI-tools selecteren per contenttype",
      "Een contentkalender genereren met AI",
      "AI-beelden maken voor marketing zonder designer",
      "Merkstem bewaken bij AI-gegenereerde content"
    ],
    content: `
      <h2>De AI-contentworkflow</h2>
      <p>Traditioneel: brief → research → schrijven → redigeren → publiceren (4-8 uur per stuk). Met AI: brief → AI-concept → menselijk redigeren → publiceren (45-90 minuten per stuk). Tijdsbesparing: 70-85%.</p>

      <h2>Tekstcreatie</h2>
      <p><strong>Blogposts:</strong> brief genereren → outline met AI → secties uitwerken → redigeren → SEO-optimalisatie.</p>
      <p><strong>Social media:</strong> één blogpost → vijf LinkedIn-posts, drie tweets, twee Instagram-captions en een nieuwsbrief-snippet.</p>
      <p><strong>E-mailmarketing:</strong> gepersonaliseerde onderwerpregels verhogen open rate met 26%. Dynamische inhoud op basis van klantprofiel.</p>

      <h2>Beeldgeneratie voor marketing</h2>
      <p><strong>Midjourney:</strong> hoogste kwaliteit, sterkst voor artistieke content.</p>
      <p><strong>Adobe Firefly:</strong> commercieel veilig (gelicenseerde trainingsdata), geïntegreerd in Adobe Suite.</p>
      <p><strong>DALL·E 3:</strong> eenvoudig via ChatGPT, goede instructietrouw.</p>

      <h2>Merkstem bewaken</h2>
      <p>Risico: AI produceert generieke, merkloze tekst. Oplossingen:</p>
      <ul>
        <li>Voeg altijd een stijlgids toe aan je prompts</li>
        <li>Train AI op voorbeelden van gewenste content</li>
        <li>Gebruik tools als Jasper die merkprofielen opslaan</li>
        <li>Laat altijd een menselijke redacteur de finale tekst fiatteren</li>
      </ul>

      <h2>SEO-geoptimaliseerde content</h2>
      <p>Tools als Surfer SEO en Clearscope analyseren top-rankende pagina's en geven aanbevelingen voor zoekwoorddichtheid en content-diepgang. Combineer met ChatGPT/Claude voor volledige SEO-workflows.</p>
    `,
    tools: [
      { name: "Jasper AI", url: "https://jasper.ai", desc: "Professionele AI-contentcreatie met merkstembeheer", prijs: "paid", stars: 4 },
      { name: "Copy.ai", url: "https://copy.ai", desc: "Gespecialiseerd in marketingteksten en e-commerce", prijs: "freemium", stars: 4 },
      { name: "Surfer SEO", url: "https://surferseo.com", desc: "AI-gedreven SEO-optimalisatie voor content", prijs: "paid", stars: 4 },
      { name: "ElevenLabs", url: "https://elevenlabs.io", desc: "Professionele AI-stemgeneratie, ook in het Nederlands", prijs: "freemium", stars: 5 },
      { name: "Midjourney", url: "https://midjourney.com", desc: "Premium AI-beeldgeneratie", prijs: "paid", stars: 5 }
    ],
    bronnen: [
      { type: "Video", title: "AI Content Strategy — volledige workflow", url: "https://www.youtube.com/watch?v=6tJRt4PTUCQ" },
      { type: "Website", title: "Copy.ai — gratis contenttools", url: "https://copy.ai" },
      { type: "Artikel", title: "How to maintain brand voice with AI", url: "https://contentmarketinginstitute.com/articles/ai-content-brand-voice/" }
    ],
    protip: "Schrijf een merkstijlgids van 300 woorden: toon, doelgroep, voorbeeldzinnen, wat wel/niet te zeggen. Plak die gids altijd bovenaan je contentprompts. Dit is de snelste manier om consistente AI-content te krijgen.",
    acties: [
      { text: "Schrijf een merkstijlgids in 300 woorden en sla op als herbruikbaar prompt-onderdeel" },
      { text: "Genereer een contentkalender voor de komende maand met de prompt uit module 6" },
      { text: "Zet één bestaande blogpost om naar vijf sociale media-posts met AI" },
      { text: "Maak een account op <a href='https://firefly.adobe.com' target='_blank'>Adobe Firefly</a> en genereer drie beelden voor je volgende campagne" }
    ]
  },
  {
    id: 11,
    num: "11",
    title: "Praktische Tools & Frameworks",
    subtitle: "De technische gereedschapskist van de AI-professional",
    time: "45 min",
    intro: "Je hoeft geen programmeur te zijn om met AI te werken. Maar het helpt om de technische gereedschapskist te kennen — zodat je de juiste tool kiest, de juiste vragen stelt aan developers, en begrijpt wat mogelijk is. In deze module krijg je een overzicht van de belangrijkste tools en frameworks.",
    leerdoelen: [
      "De belangrijkste AI-frameworks en bibliotheken kennen",
      "Het verschil uitleggen tussen code-gebaseerde en no-code AI-tools",
      "Google Colab gebruiken voor eenvoudige Python-experimenten",
      "No-code automatiseringstools selecteren en instellen",
      "Hugging Face verkennen voor gratis AI-demo's"
    ],
    content: `
      <h2>Python voor AI — de basis</h2>
      <p>Python is de dominante taal voor AI. Maar: je hoeft niet te programmeren om AI zakelijk in te zetten. Kennis van de bibliotheken helpt je betere inkoopbeslissingen te nemen en samenwerken met developers.</p>
      <p><strong>NumPy:</strong> numerieke berekeningen — de basis van vrijwel alle AI-bibliotheken.</p>
      <p><strong>Pandas:</strong> datamanipulatie (denk Excel, maar in code).</p>
      <p><strong>Scikit-learn:</strong> standaard ML-bibliotheek, honderden algoritmen.</p>

      <h2>Deep Learning Frameworks</h2>
      <p><strong>TensorFlow (Google):</strong> voor productieomgevingen en mobiele AI.</p>
      <p><strong>PyTorch (Meta):</strong> meest populair voor research, intuïtiever dan TensorFlow.</p>
      <p><strong>Hugging Face:</strong> de 'GitHub voor AI-modellen' — duizenden pre-trained modellen klaar voor gebruik.</p>

      <h2>No-code AI-automatisering</h2>
      <p><strong>Make.com:</strong> visuele workflow-automatisering met AI-integraties. Eenvoudigst voor beginners.</p>
      <p><strong>n8n:</strong> open-source, zelf te hosten. Privacy-vriendelijk, meer controle.</p>
      <p><strong>Zapier:</strong> eenvoudigste manier om apps te verbinden met AI-acties.</p>

      <h2>No-code Applicatiebouw</h2>
      <p><strong>Bubble.io:</strong> volledige webapplicaties bouwen zonder code.</p>
      <p><strong>Glide:</strong> apps op basis van Google Sheets.</p>
      <p><strong>Retool:</strong> snelste manier om interne tools te bouwen.</p>
    `,
    tools: [
      { name: "Google Colab", url: "https://colab.research.google.com", desc: "Gratis Python-omgeving in de browser", prijs: "free", stars: 5 },
      { name: "Hugging Face", url: "https://huggingface.co/spaces", desc: "Duizenden gratis AI-demo's en modellen", prijs: "free", stars: 5 },
      { name: "Make.com", url: "https://make.com", desc: "No-code automatisering met AI-integraties", prijs: "freemium", stars: 5 },
      { name: "n8n", url: "https://n8n.io", desc: "Open-source automatisering, zelf te hosten", prijs: "freemium", stars: 4 },
      { name: "Bubble.io", url: "https://bubble.io", desc: "No-code webapplicaties bouwen", prijs: "freemium", stars: 4 }
    ],
    bronnen: [
      { type: "Cursus", title: "fast.ai — praktische deep learning cursus (gratis)", url: "https://fast.ai" },
      { type: "Cursus", title: "Hugging Face Course — gratis transformerscursus", url: "https://huggingface.co/learn/nlp-course" },
      { type: "Website", title: "Make Academy — gratis automatiseringscursus", url: "https://academy.make.com" }
    ],
    protip: "Open Hugging Face Spaces (huggingface.co/spaces) en verken 20 minuten lang de beschikbare AI-demo's. Je vindt er gratis tools voor beeld, tekst, audio en video die je direct kunt testen — geen code nodig.",
    acties: [
      { text: "Open <a href='https://colab.research.google.com' target='_blank'>Google Colab</a> en voer uit: <code>print('Hallo AI')</code>" },
      { text: "Verken <a href='https://huggingface.co/spaces' target='_blank'>Hugging Face Spaces</a> voor 20 minuten" },
      { text: "Maak een gratis account op <a href='https://make.com' target='_blank'>Make.com</a> en volg de 'first scenario' tutorial" },
      { text: "Bouw je eerste automatisering: e-mail ontvangen → AI samenvatten → opslaan in Google Sheet" }
    ]
  },
  {
    id: 12,
    num: "12",
    title: "AI per Bedrijfsdomein",
    subtitle: "Concrete toepassingen voor elke afdeling",
    time: "60 min",
    intro: "Marketing, HR, financiën, klantenservice, logistiek — elk domein heeft unieke AI-kansen. In deze module krijg je een compleet overzicht van bewezen AI-toepassingen per afdeling, inclusief de beste tools en realistische ROI-verwachtingen.",
    leerdoelen: [
      "Minimaal drie AI-toepassingen per bedrijfsdomein noemen",
      "De beste tools per domein selecteren",
      "Realistische ROI-verwachtingen stellen per toepassing",
      "Een prioriteitenlijst opstellen van AI-kansen in jouw organisatie"
    ],
    content: `
      <h2>Marketing & Communicatie</h2>
      <ul>
        <li>Contentcreatie: blogposts, social, e-mail, advertentieteksten</li>
        <li>Personalisatie: gepersonaliseerde website-ervaringen</li>
        <li>SEO: zoekwoordonderzoek en contentoptimalisatie</li>
        <li>A/B-testing: AI optimaliseert continu campagne-elementen</li>
      </ul>

      <h2>Verkoop & CRM</h2>
      <ul>
        <li>Lead scoring: automatisch prioriteren van kansrijke prospects</li>
        <li>Sales forecasting: nauwkeurige omzetprognoses</li>
        <li>E-mail personalisatie: schaalbare 1-op-1 communicatie</li>
        <li>Conversation intelligence: gesprekken analyseren en coachen (Gong.io)</li>
      </ul>

      <h2>HR & Recruitment</h2>
      <ul>
        <li>CV-screening: automatisch filteren op relevante kandidaten</li>
        <li>Inclusieve vacatureteksten genereren</li>
        <li>Gepersonaliseerde onboardingprogramma's</li>
        <li>Adaptieve leertrajecten voor L&D</li>
      </ul>

      <h2>Financiën & Administratie</h2>
      <ul>
        <li>Factuurverwerking: automatisch extraheren en boeken</li>
        <li>Fraudedetectie: afwijkende transactiepatronen signaleren</li>
        <li>Automatische financiële rapportage</li>
      </ul>

      <h2>Klantenservice</h2>
      <ul>
        <li>AI-chatbot: 24/7 afhandeling van veelgestelde vragen (tot 80% automatisch)</li>
        <li>Sentimentanalyse: automatisch detecteren van ontevreden klanten</li>
        <li>Kwaliteitsbewaking: 100% van gesprekken analyseren</li>
      </ul>

      <h2>Non-profit</h2>
      <ul>
        <li>Donor-scoring: welke donateurs zijn rijp voor een upgrade?</li>
        <li>Impactrapportage: automatisch rapportages voor subsidieverstrekkers</li>
        <li>Vrijwilligersmatching op basis van vaardigheden</li>
        <li>AI-ondersteunde subsidieaanvragen</li>
      </ul>
    `,
    tools: [
      { name: "HubSpot AI", url: "https://hubspot.com", desc: "AI-functies in CRM, marketing en klantenservice", prijs: "freemium", stars: 5 },
      { name: "Gong.io", url: "https://gong.io", desc: "Conversation intelligence voor verkoopteams", prijs: "paid", stars: 5 },
      { name: "Zendesk AI", url: "https://zendesk.com", desc: "AI voor klantenservice en supportautomatisering", prijs: "paid", stars: 4 },
      { name: "Tidio", url: "https://tidio.com", desc: "Betaalbare AI-chatbot voor MKB-websites", prijs: "freemium", stars: 4 }
    ],
    bronnen: [
      { type: "Rapport", title: "McKinsey Global AI Survey 2024", url: "https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai" },
      { type: "Website", title: "HubSpot Academy — gratis CRM & AI cursussen", url: "https://academy.hubspot.com" },
      { type: "Artikel", title: "AI in Non-profit — praktijkgids", url: "https://ssir.org/articles/entry/artificial_intelligence_and_the_social_sector" }
    ],
    protip: "Vraag leveranciers van je huidige software (CRM, ERP, boekhouding) welke AI-functies al beschikbaar zijn maar nog niet geactiveerd. De meeste organisaties gebruiken minder dan 30% van de AI-functionaliteit die ze al betalen.",
    acties: [
      { text: "Maak een lijst van de drie meest tijdrovende, repetitieve taken per afdeling" },
      { text: "Vraag je softwareleveranciers: 'Welke AI-functies zijn al beschikbaar in onze licentie?'" },
      { text: "Selecteer één AI-toepassing per domein die je deze maand wilt testen" },
      { text: "Bereken de potentiële tijdsbesparing: hoeveel uur per week kost de te automatiseren taak?" }
    ]
  },
  {
    id: 13,
    num: "13",
    title: "AI-Agents",
    subtitle: "Autonome AI die taken zelfstandig uitvoert",
    time: "55 min",
    intro: "Stel je een medewerker voor die nooit slaapt, nooit ziek is, en tien taken tegelijk uitvoert. AI-agents benaderen dit ideaal: ze zoeken informatie op, nemen beslissingen, gebruiken tools en voeren complexe taken zelfstandig uit. In deze module leer je hoe je ze bouwt en inzet.",
    leerdoelen: [
      "Het verschil uitleggen tussen een chatbot en een AI-agent",
      "Populaire agent-frameworks kennen (Make, n8n, CrewAI)",
      "Minimaal twee agent-use-cases identificeren voor jouw organisatie",
      "Een eenvoudige agent opzetten in Make.com"
    ],
    content: `
      <h2>Chatbot vs. AI-agent</h2>
      <p><strong>Chatbot:</strong> "Welke vluchten zijn er van Amsterdam naar Barcelona?" → geeft informatie.</p>
      <p><strong>Agent:</strong> "Boek de goedkoopste vlucht volgende vrijdag" → zoekt vluchten, vergelijkt prijzen, vult formulier in, bevestigt boeking.</p>

      <div class="tip-box">
        <div class="tip-box-label">Kenmerken van een AI-agent</div>
        <p><strong>Doelgericht:</strong> werkt autonoom naar een doel toe.</p>
        <p><strong>Gebruikt tools:</strong> internet, code, APIs, bestanden.</p>
        <p><strong>Neemt beslissingen:</strong> plant zelf tussenstappen.</p>
        <p><strong>Multi-stap:</strong> voert complexe taken uit die meerdere stappen vereisen.</p>
      </div>

      <h2>Populaire Agent-frameworks</h2>
      <p><strong>Make.com:</strong> cloud-based automatisering met AI-module. Eenvoudigst voor beginners, pay-per-use.</p>
      <p><strong>n8n:</strong> open-source, zelf te hosten, privacy-vriendelijk. Honderden integraties.</p>
      <p><strong>CrewAI:</strong> multi-agent systemen — meerdere gespecialiseerde AI-agents werken samen. Één agent onderzoekt, een andere schrijft, een derde controleert.</p>

      <h2>Concrete use cases voor MKB</h2>
      <p><strong>Leadgeneratie-agent:</strong> zoekt prospects → vindt contactgegevens → schrijft gepersonaliseerde e-mail → voegt toe aan CRM. Besparing: 15-20 uur/week voor een verkoopteam van drie.</p>
      <p><strong>Content-agent:</strong> monitort branchenieuws → selecteert relevante artikelen → schrijft social media-posts → plant publicatie.</p>
      <p><strong>Rapportage-agent:</strong> haalt wekelijks data op → genereert managementrapportage → verstuurt automatisch naar stakeholders.</p>

      <h2>Stappenplan: je eerste agent in Make.com</h2>
      <ol>
        <li>Maak een gratis account op make.com</li>
        <li>Definieer de trigger (nieuw e-mail, nieuw lead, dagelijks om 8:00)</li>
        <li>Voeg stappen toe via drag-and-drop</li>
        <li>Verbind je tools (Gmail, Google Sheets, HubSpot)</li>
        <li>Test en verfijn</li>
        <li>Activeer en monitor de eerste weken</li>
      </ol>
    `,
    tools: [
      { name: "Make.com", url: "https://make.com", desc: "Eenvoudigste no-code agent- en automatiseringsplatform", prijs: "freemium", stars: 5 },
      { name: "n8n", url: "https://n8n.io", desc: "Open-source, zelf te hosten alternatief", prijs: "freemium", stars: 4 },
      { name: "CrewAI", url: "https://crewai.com", desc: "Multi-agent framework voor Python-gebruikers", prijs: "free", stars: 4 },
      { name: "Zapier AI", url: "https://zapier.com", desc: "Eenvoudigste automatisering voor beginners", prijs: "freemium", stars: 4 }
    ],
    bronnen: [
      { type: "Video", title: "Build your first AI Agent in Make.com", url: "https://www.youtube.com/watch?v=RtP-JOiO_HE" },
      { type: "Website", title: "Make Academy — gratis cursus", url: "https://academy.make.com" },
      { type: "Website", title: "CrewAI documentatie", url: "https://docs.crewai.com" }
    ],
    protip: "Begin met een eenvoudige agent: 'E-mail ontvangen → AI maakt samenvatting → sla op in Google Sheet.' Dit bouwen duurt 30 minuten in Make.com en geeft direct het 'aha-moment' van wat agents kunnen.",
    acties: [
      { text: "Maak een gratis account op <a href='https://make.com' target='_blank'>Make.com</a>" },
      { text: "Volg de 'first scenario' tutorial (15 minuten)" },
      { text: "Bouw je eerste agent: e-mail ontvangen → AI samenvatten → opslaan in Google Sheet" },
      { text: "Identificeer het meest repetitieve multi-stap proces in jouw werkdag" }
    ]
  },
  {
    id: 14,
    num: "14",
    title: "Applicaties Bouwen met AI",
    subtitle: "No-code en low-code voor jouw organisatie",
    time: "55 min",
    intro: "Je hoeft geen developer te zijn om een eigen AI-applicatie te bouwen. No-code en low-code platforms maken het mogelijk om in dagen — niet maanden — werkende AI-tools te bouwen. In deze module leer je hoe je een chatbot, intern portaal of geautomatiseerde workflow bouwt.",
    leerdoelen: [
      "Het verschil uitleggen tussen no-code, low-code en custom development",
      "Een AI-chatbot bouwen voor een website zonder code",
      "Een eenvoudige workflow automatiseren met AI-integratie",
      "De OpenAI of Anthropic API begrijpen op conceptueel niveau"
    ],
    content: `
      <h2>No-code vs. Low-code vs. Custom</h2>
      <div class="tip-box">
        <div class="tip-box-label">Wanneer welke aanpak?</div>
        <p><strong>No-code:</strong> eenvoudige workflows, chatbots, formulieren. Geen programmeerkennis. Geschikt voor 80% van zakelijke use cases.</p>
        <p><strong>Low-code:</strong> complexere logica, meer integraties. Minimale programmeerkennis.</p>
        <p><strong>Custom:</strong> unieke functionaliteit, hoge schaalbaarheidseisen. Vereist developers.</p>
      </div>

      <h2>Een AI-chatbot bouwen voor je website</h2>
      <p><strong>Optie A (eenvoudigst):</strong></p>
      <ol>
        <li>Maak account op Chatbase.co</li>
        <li>Train op je FAQ-pagina en productdocumenten</li>
        <li>Pas toon en uiterlijk aan op je merk</li>
        <li>Integreer via een code-snippet op je website</li>
        <li>Test uitgebreid voor livegang</li>
      </ol>

      <h2>Praktijkvoorbeeld: factuurverwerking</h2>
      <p>Workflow: factuur binnenkomt per e-mail → AI extraheert gegevens (leverancier, bedrag, BTW) → voegt toe aan boekhoudsysteem → stuurt bevestiging. Tijdsbesparing: 80% van handmatige invoertijd.</p>

      <h2>De AI API begrijpen</h2>
      <p>Een API stuurt een tekst (prompt) naar de AI en ontvangt tekst terug (antwoord). Kosten: ca. €0,01 per 1.000 woorden. Voor de meeste MKB-toepassingen zijn de kosten verwaarloosbaar — minder dan een kop koffie per dag.</p>
      <p>Je kunt de API aansturen via Make.com, n8n of Bubble — zonder zelf code te schrijven.</p>
    `,
    tools: [
      { name: "Chatbase", url: "https://chatbase.co", desc: "Eenvoudigste AI-chatbot op basis van eigen documenten", prijs: "freemium", stars: 5 },
      { name: "Bubble.io", url: "https://bubble.io", desc: "Krachtigste no-code webbouwer", prijs: "freemium", stars: 4 },
      { name: "Retool", url: "https://retool.com", desc: "Snelste manier om interne tools te bouwen", prijs: "freemium", stars: 4 },
      { name: "Glide", url: "https://glideapps.com", desc: "Apps bouwen op basis van Google Sheets", prijs: "freemium", stars: 4 }
    ],
    bronnen: [
      { type: "Video", title: "Build a chatbot with Chatbase in 10 minutes", url: "https://www.youtube.com/watch?v=UdxXBiFVmvQ" },
      { type: "Website", title: "Bubble.io tutorials", url: "https://bubble.io/tutorials" },
      { type: "Documentatie", title: "OpenAI API Quickstart", url: "https://platform.openai.com/docs/quickstart" }
    ],
    protip: "Bouw eerst een chatbot op Chatbase.co op basis van je FAQ-pagina. Dit duurt 30 minuten en geeft direct waarde. Perfect bewijs-van-concept om intern draagvlak te creëren voor verdere AI-investeringen.",
    acties: [
      { text: "Maak een account op <a href='https://chatbase.co' target='_blank'>Chatbase.co</a>" },
      { text: "Upload je FAQ-pagina en train de chatbot" },
      { text: "Test de chatbot met 20 echte klantvragen" },
      { text: "Documenteer één intern proces dat je wilt automatiseren met Make.com" }
    ]
  },
  {
    id: 15,
    num: "15",
    title: "RAG: Jouw Eigen Kennisbank",
    subtitle: "AI die antwoord geeft op basis van jouw documenten",
    time: "55 min",
    intro: "Wat als medewerkers in natuurlijke taal vragen kunnen stellen aan het HR-handboek? Of klanten direct antwoord krijgen op basis van jouw productdocumentatie? RAG maakt dit mogelijk. In deze module bouw je jouw eigen AI-kennisbank.",
    leerdoelen: [
      "Uitleggen hoe RAG werkt in begrijpelijke taal",
      "De voordelen van RAG voor bedrijven benoemen",
      "Een RAG-toepassing opzetten met NotebookLM of Chatbase",
      "Een stappenplan opstellen voor RAG-implementatie in jouw organisatie"
    ],
    content: `
      <h2>Wat is RAG?</h2>
      <p>Retrieval-Augmented Generation (RAG) combineert zoeken (retrieval) met taalmodellen (generation). De AI zoekt eerst relevante informatie op in jouw kennisbron voordat het antwoord geeft.</p>
      <p><strong>Zonder RAG:</strong> AI antwoordt op basis van algemene trainingskennis — verouderd, algemeen, kan hallucineren.</p>
      <p><strong>Met RAG:</strong> AI antwoordt op basis van jouw actuele documenten — nauwkeurig, relevant, traceerbaar.</p>

      <h2>Hoe werkt RAG? (stap voor stap)</h2>
      <ol>
        <li>Documenten worden verwerkt en opgeslagen als vectoren</li>
        <li>Gebruiker stelt een vraag</li>
        <li>Systeem zoekt meest relevante passages</li>
        <li>Gevonden passages worden toegevoegd als context</li>
        <li>LLM genereert antwoord op basis van vraag + context</li>
        <li>Optioneel: bronvermelding wordt toegevoegd</li>
      </ol>

      <h2>Praktische toepassingen</h2>
      <p><strong>Interne FAQ-bot:</strong> medewerkers stellen vragen aan HR-handboek, IT-procedures, bedrijfsbeleid. Resultaat: 60-70% minder herhalingsvragen aan helpdesk.</p>
      <p><strong>Klantenservice op eigen data:</strong> servicemedewerkers zoeken productdocumentatie in seconden i.p.v. minuten. Gemiddelde behandeltijd daalt van 8 naar 3 minuten.</p>
      <p><strong>Contractenanalyse:</strong> "In welke contracten staat een automatische verlengingsclausule?" Zoektijd daalt van 45 naar 2 minuten.</p>

      <h2>Kant-en-klare RAG-tools</h2>
      <p><strong>NotebookLM (Google):</strong> upload PDF's, Word-documenten. Gratis. Ideaal als startpunt.</p>
      <p><strong>Chatbase.co:</strong> chatbot op je documenten, embedbaar op website.</p>
      <p><strong>LangChain:</strong> voor developers die custom RAG willen bouwen.</p>
    `,
    tools: [
      { name: "NotebookLM", url: "https://notebooklm.google.com", desc: "Gratis RAG op eigen documenten van Google", prijs: "free", stars: 5 },
      { name: "Chatbase", url: "https://chatbase.co", desc: "Chatbot op basis van eigen content", prijs: "freemium", stars: 5 },
      { name: "Pinecone", url: "https://pinecone.io", desc: "Managed vectordatabase voor RAG-productietoepassingen", prijs: "freemium", stars: 4 },
      { name: "LangChain", url: "https://langchain.com", desc: "Framework voor custom RAG in Python", prijs: "free", stars: 4 }
    ],
    bronnen: [
      { type: "Video", title: "RAG uitgelegd in 5 minuten", url: "https://www.youtube.com/watch?v=T-D1OfcDW1M" },
      { type: "Website", title: "NotebookLM — gratis RAG-tool", url: "https://notebooklm.google.com" },
      { type: "Artikel", title: "What is RAG? — IBM Research", url: "https://research.ibm.com/blog/retrieval-augmented-generation-RAG" }
    ],
    protip: "Begin met NotebookLM. Upload jouw productdocumentatie en stel 10 vragen die klanten of medewerkers regelmatig stellen. Evalueer de antwoordkwaliteit. Dit geeft je in 20 minuten een concreet beeld van de waarde van RAG voor jouw organisatie.",
    acties: [
      { text: "Upload productdocumentatie of het HR-handboek naar <a href='https://notebooklm.google.com' target='_blank'>NotebookLM</a>" },
      { text: "Stel 10 vragen die medewerkers of klanten regelmatig stellen" },
      { text: "Evalueer de antwoordkwaliteit (1-10) en noteer verbeterpunten" },
      { text: "Maak een plan: welke documenten moeten structureel bijgehouden worden voor de kennisbank?" }
    ]
  },
  {
    id: 16,
    num: "16",
    title: "Ethiek, Privacy & Regelgeving",
    subtitle: "Verantwoord AI-gebruik in jouw organisatie",
    time: "50 min",
    intro: "AI is krachtig. Maar met grote kracht komt grote verantwoordelijkheid. Bias, privacyrisico's, regelgeving — als organisatie ben je verantwoordelijk voor hoe je AI inzet. In deze module leer je de risico's kennen en hoe je een verantwoord AI-beleid opstelt.",
    leerdoelen: [
      "De belangrijkste ethische risico's van AI herkennen",
      "De AVG en EU AI Act begrijpen in zakelijke context",
      "Bepalen welke data NIET in AI-tools mag worden ingevoerd",
      "Een eerste AI-gebruiksbeleid opstellen voor jouw organisatie"
    ],
    content: `
      <h2>Bias en Eerlijkheid</h2>
      <p>AI-systemen zijn getraind op historische data die menselijke vooroordelen bevat. Dit kan leiden tot discriminerende uitkomsten: sollicitatie-AI die vrouwen lager scoort, gezichtsherkenning met hogere foutmarges voor donkerdere huidskleur.</p>
      <p><strong>Maatregelen:</strong> audit AI-beslissingen regelmatig, gebruik diverse trainingsdata, houdt mensen in de loop bij consequente beslissingen (hiring, krediet, zorg).</p>

      <h2>Privacy: wat mag NIET in AI-tools?</h2>
      <div class="warn-box">
        <div class="tip-box-label">⚠️ Nooit invoeren in AI-tools</div>
        <p>Persoonlijk identificeerbare informatie (namen, BSN, adres) zonder toestemming.</p>
        <p>Medische, financiële of juridische klantgegevens.</p>
        <p>Vertrouwelijke bedrijfsinformatie (handelsgeheimen, M&A-plannen).</p>
        <p>Wachtwoorden, API-sleutels of andere beveiligingsgevoelige data.</p>
      </div>

      <h2>De EU AI Act</h2>
      <p><strong>Verboden AI:</strong> sociale scoresystemen, real-time biometrische identificatie in publieke ruimtes, subliminale gedragsbeïnvloeding.</p>
      <p><strong>Hoog risico (strenge eisen):</strong> AI in recruitment, kredietverlening, zorg, onderwijs, rechtshandhaving. Vereist risicomanagementsysteem, transparantie en menselijk toezicht.</p>
      <p><strong>Beperkt risico:</strong> chatbots moeten duidelijk maken dat gebruikers met AI praten. Deepfakes moeten gelabeld worden.</p>

      <h2>AVG en AI</h2>
      <ul>
        <li><strong>Recht op uitleg:</strong> bij geautomatiseerde beslissingen moeten betrokkenen uitleg kunnen krijgen</li>
        <li><strong>Dataminimalisatie:</strong> gebruik alleen data die noodzakelijk is</li>
        <li><strong>Privacy by design:</strong> bouw privacy in vanaf het ontwerp</li>
      </ul>

      <h2>Elementen van een AI-beleid</h2>
      <ul>
        <li>Goedgekeurde tools: welke tools mogen worden gebruikt?</li>
        <li>Verboden toepassingen: wat mag absoluut niet?</li>
        <li>Databeleid: welke data mag in AI-tools?</li>
        <li>Transparantie: wanneer geef je aan dat content AI-gegenereerd is?</li>
        <li>Training: hoe worden medewerkers opgeleid?</li>
      </ul>
    `,
    tools: [
      { name: "Autoriteit Persoonsgegevens", url: "https://autoriteitpersoonsgegevens.nl", desc: "Nederlandse AVG-richtlijnen en AI-advies", prijs: "free", stars: 5 },
      { name: "EU AI Act tekst", url: "https://artificialintelligenceact.eu", desc: "Volledige tekst en uitleg EU AI Act", prijs: "free", stars: 5 }
    ],
    bronnen: [
      { type: "Website", title: "Autoriteit Persoonsgegevens — AI en AVG", url: "https://autoriteitpersoonsgegevens.nl/themas/kunstmatige-intelligentie" },
      { type: "Website", title: "EU AI Act officiële pagina", url: "https://artificialintelligenceact.eu" },
      { type: "Boek", title: "Atlas of AI — Kate Crawford (kritische analyse)", url: "https://www.bol.com/nl/nl/p/atlas-of-ai/9300000006534826/" }
    ],
    protip: "Schrijf een AI-gebruiksbeleid van één pagina vóór je medewerkers AI-tools geeft. Vraag: welke tools zijn goedgekeurd? Welke data mag erin? Wanneer moet je aangeven dat content AI-gegenereerd is? Eén pagina is beter dan geen beleid.",
    acties: [
      { text: "Inventariseer welke AI-tools al worden gebruikt in jouw organisatie (ook informeel gebruik)" },
      { text: "Lees de AVG-richtlijnen voor AI op <a href='https://autoriteitpersoonsgegevens.nl' target='_blank'>autoriteitpersoonsgegevens.nl</a>" },
      { text: "Schrijf een eerste versie van een AI-gebruiksbeleid van één pagina" },
      { text: "Plan een teambespreking over AI-ethiek" }
    ]
  },
  {
    id: 17,
    num: "17",
    title: "Praktijkprojecten",
    subtitle: "Leer door te doen — vijf uitvoerbare projecten",
    time: "4-8 uur per project",
    intro: "Theorie is mooi. Praktijk is beter. In deze module vind je vijf concrete projecten die je van begin tot einde kunt uitvoeren. Elk project bouwt voort op de kennis uit de voorgaande modules en levert direct waarde voor jouw organisatie.",
    leerdoelen: [
      "Minimaal één AI-project van begin tot einde uitvoeren",
      "De stappen van een AI-implementatie beheersen",
      "ROI meten van een AI-toepassing",
      "Lessen documenteren voor herhaling en teamdeling"
    ],
    content: `
      <h2>Project 1: AI-chatbot voor klantenservice</h2>
      <p><strong>Doel:</strong> 80% van veelgestelde klantvragen automatisch beantwoorden.</p>
      <p><strong>Tool:</strong> <a href="https://chatbase.co" target="_blank">Chatbase.co</a></p>
      <ol>
        <li>Verzamel de 30 meest gestelde klantvragen met ideale antwoorden</li>
        <li>Verzamel documenten: productinfo, levertijden, retourbeleid</li>
        <li>Upload naar Chatbase en configureer de chatbot</li>
        <li>Test met echte klantvragen</li>
        <li>Embed op website en monitor twee weken intensief</li>
      </ol>

      <h2>Project 2: Interne kennisbank (RAG)</h2>
      <p><strong>Doel:</strong> medewerkers vragen kunnen laten stellen aan interne documenten.</p>
      <p><strong>Tool:</strong> <a href="https://notebooklm.google.com" target="_blank">NotebookLM</a></p>
      <ol>
        <li>Verzamel HR-handboek, IT-beleid, bedrijfsprocedures</li>
        <li>Upload naar NotebookLM</li>
        <li>Test met 20 realistische medewerkersvragen</li>
        <li>Presenteer aan HR en IT-afdeling</li>
        <li>Meten: hoeveel minder vragen ontvangt helpdesk?</li>
      </ol>

      <h2>Project 3: Geautomatiseerde contentworkflow</h2>
      <p><strong>Doel:</strong> wekelijks automatisch vijf LinkedIn-posts genereren op basis van branchenieuws.</p>
      <p><strong>Tool:</strong> <a href="https://make.com" target="_blank">Make.com</a> + ChatGPT</p>
      <ol>
        <li>Stel RSS-feeds in van vijf relevante nieuwsbronnen</li>
        <li>Bouw Make.com-workflow: nieuws ophalen → AI selecteert → posts genereren</li>
        <li>Output naar Google Sheet voor menselijke review</li>
        <li>Publiceer na goedkeuring</li>
        <li>Meet tijdsbesparing en engagement</li>
      </ol>

      <h2>Project 4: Factuurverwerking automatiseren</h2>
      <p><strong>Doel:</strong> 80% minder handmatige factuurinvoer.</p>
      <p><strong>Tool:</strong> <a href="https://make.com" target="_blank">Make.com</a> + OpenAI API</p>
      <ol>
        <li>Wijs een dedicated e-mailadres aan voor facturen</li>
        <li>Bouw Make.com-workflow: e-mail → AI extraheert gegevens → spreadsheet</li>
        <li>Test met 20 echte facturen</li>
        <li>Verfijn de extractie-prompt</li>
        <li>Koppel aan boekhoudsysteem</li>
      </ol>

      <h2>Project 5: Data-analyse dashboard</h2>
      <p><strong>Doel:</strong> wekelijks geautomatiseerd management-inzichten uit verkoopdata.</p>
      <p><strong>Tool:</strong> <a href="https://julius.ai" target="_blank">Julius AI</a> + Google Sheets</p>
      <ol>
        <li>Exporteer maandelijkse verkoopdata als CSV</li>
        <li>Upload naar Julius AI en genereer standaardanalyses</li>
        <li>Documenteer de vijf meest waardevolle inzichten</li>
        <li>Automatiseer de wekelijkse update via Make.com</li>
        <li>Presenteer het dashboard aan het management</li>
      </ol>
    `,
    tools: [
      { name: "Chatbase", url: "https://chatbase.co", desc: "AI-chatbot op eigen documenten", prijs: "freemium", stars: 5 },
      { name: "NotebookLM", url: "https://notebooklm.google.com", desc: "Interne kennisbank", prijs: "free", stars: 5 },
      { name: "Make.com", url: "https://make.com", desc: "Workflow-automatisering", prijs: "freemium", stars: 5 },
      { name: "Julius AI", url: "https://julius.ai", desc: "Data-analyse", prijs: "freemium", stars: 5 }
    ],
    bronnen: [
      { type: "Video", title: "Make.com complete tutorial voor beginners", url: "https://www.youtube.com/watch?v=sY1xXbCNr_4" },
      { type: "Website", title: "Make Academy — gratis cursus", url: "https://academy.make.com" }
    ],
    protip: "Kies het project dat het dichtst bij een huidig pijnpunt ligt. Een werkend prototype in 4 uur is beter dan een perfect plan voor 4 weken. Document je leerproces: wat werkte, wat niet, wat doe je anders?",
    acties: [
      { text: "Kies één project dat het beste aansluit bij jouw huidige uitdagingen" },
      { text: "Plan 4-8 uur voor de eerste versie" },
      { text: "Documenteer je leerproces in een Google Doc" },
      { text: "Deel je resultaten met een collega of je team" }
    ]
  },
  {
    id: 18,
    num: "18",
    title: "Implementatie & Strategie voor MKB",
    subtitle: "Van plan naar praktijk in 90 dagen",
    time: "60 min",
    intro: "Je hebt de theorie. Je hebt de tools. Nu is de vraag: hoe zet je dat om in een concreet plan voor jouw organisatie? In deze afsluitende module krijg je een stap-voor-stap 90-dagenplan, kostenanalyse en veranderingsmanagement-tips om AI succesvol te implementeren.",
    leerdoelen: [
      "Een AI-strategie formuleren voor jouw organisatie",
      "De juiste use case selecteren als startpunt",
      "Een 90-dagenplan opstellen en uitvoeren",
      "ROI berekenen van AI-investeringen",
      "Veranderingsmanagement rondom AI aansturen"
    ],
    content: `
      <h2>De juiste use case kiezen</h2>
      <p><strong>Selectiecriteria:</strong> hoge frequentie (dagelijks/wekelijks), tijdsintensief, repetitief, data beschikbaar, meetbaar resultaat.</p>
      <p><strong>Prioritiseringsmatrix:</strong> plot use cases op een X-as (implementatiegemak) en Y-as (business impact). Focus eerst op: hoge impact + makkelijk te implementeren = quick wins.</p>

      <h2>Het 90-dagenplan</h2>
      <p><strong>Maand 1 — Fundament:</strong> AI-audit uitvoeren, top-3 use cases identificeren, werkgroep samenstellen, eerste prototype bouwen.</p>
      <p><strong>Maand 2 — Implementatie:</strong> prototype verfijnen, medewerkers trainen, eerste use case live zetten, tweede use case starten.</p>
      <p><strong>Maand 3 — Schalen:</strong> resultaten analyseren, best practices documenteren, tweede use case lanceren, 6-maanden roadmap opstellen.</p>

      <div class="tip-box">
        <div class="tip-box-label">ROI Rekenvoorbeeld</div>
        <p><strong>Toepassing:</strong> automatische factuurverwerking.</p>
        <p><strong>Huidige kosten:</strong> 20 uur/maand × €45 uurtarief = €900/maand.</p>
        <p><strong>Na implementatie:</strong> 4 uur/maand × €45 = €180/maand.</p>
        <p><strong>Toolkosten:</strong> €50/maand. Netto besparing: €670/maand.</p>
        <p><strong>Terugverdientijd:</strong> ca. 3 maanden.</p>
      </div>

      <h2>Veranderingsmanagement</h2>
      <p>De grootste barrière voor AI-implementatie is niet technisch, maar menselijk. Medewerkers vrezen baanverlies of twijfelen aan AI-kwaliteit.</p>
      <ul>
        <li><strong>Communiceer eerlijk:</strong> AI vervangt taken, niet mensen. Mensen worden bevrijd voor hogere-waarde werk.</li>
        <li><strong>Betrek vroeg:</strong> laat medewerkers meedenken over welke taken worden geautomatiseerd.</li>
        <li><strong>Train uitgebreid:</strong> zorg dat iedereen basisvaardigheid heeft.</li>
        <li><strong>Vier successen:</strong> deel vroege wins breed in de organisatie.</li>
      </ul>

      <h2>Een AI-vaardige organisatie bouwen</h2>
      <ul>
        <li>AI-Champions aanwijzen die anderen helpen</li>
        <li>Leerbudget per medewerker voor tools en cursussen</li>
        <li>Gedeelde promptbibliotheek per afdeling</li>
        <li>Maandelijkse AI-sessie: 1 uur om nieuwe tools te delen</li>
      </ul>
    `,
    tools: [
      { name: "Notion", url: "https://notion.so", desc: "Projectmanagement en documentatie voor AI-implementatie", prijs: "freemium", stars: 5 },
      { name: "Miro", url: "https://miro.com", desc: "Visuele workshop- en strategieplanning", prijs: "freemium", stars: 4 }
    ],
    bronnen: [
      { type: "Rapport", title: "McKinsey State of AI 2024", url: "https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai" },
      { type: "Website", title: "AI for Business — MIT Sloan Management Review", url: "https://sloanreview.mit.edu/tag/artificial-intelligence/" },
      { type: "Boek", title: "Human + Machine — Daugherty & Wilson", url: "https://www.bol.com/nl/nl/p/human-machine/9200000090748009/" }
    ],
    protip: "Plan een kick-off sessie van 2 uur met je managementteam. Eén vraag: 'Als we AI zouden gebruiken om ons leven 20% makkelijker te maken, wat zouden we als eerste aanpakken?' Die vraag levert altijd de beste use cases op.",
    acties: [
      { text: "Plan een kick-off sessie van 2 uur met je managementteam" },
      { text: "Wijs een AI-projectleider aan" },
      { text: "Reserveer budget: minimaal €500/maand voor tools + 20 uur implementatietijd" },
      { text: "Stel een startdatum in voor je eerste prototype: maximaal 4 weken vanaf nu" },
      { text: "🎉 Gefeliciteerd — je hebt de complete AI-cursus afgerond! Deel je leerervaring met je netwerk." }
    ]
  }
];
