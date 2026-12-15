const factionData = [
  {name:"Скеллиге", key:"skellige", abilities:[
    ["Боевой транс","01-boevoy-trans.webp"],["Натиск","02-natisk.webp"],["Безрассудная ярость","03-bezrassudnaya-yarost.webp"],["Гнев моря","04-gnev-morya.webp"],["Ярость отцеубийцы","05-yarost-otczeubiycy.webp"],["Медвежий ритуал","06-medvezhiy-ritual.webp"],["Пламя славы","07-plamya-slavy.webp"]
  ]},
  {name:"Скоя'таэли", key:"scoiatael", abilities:[
    ["Дар природы","01-dar-prirody.webp"],["Точный удар","02-tochnyy-udar.webp"],["Партизанская тактика","03-partizanskaya-taktika.webp"],["Бодрость","04-bodrost.webp"],["Засада ловчих","05-zasada-lovchikh.webp"],["Стремление к гармонии","06-stremlenie-k-garmonii.webp"],["Махакамская кузня","07-mahakamskaya-kuznya.webp"]
  ]},
  {name:"Чудовища", key:"monsters", abilities:[
    ["Панцирь","01-pantsir.webp"],["Сила природы","02-sila-prirody.webp"],["Белый хлад","03-belyy-hlad.webp"],["Стая главоглазов","04-staya-glavoglazov.webp"],["Плоты Ийсгита","05-ploty-iysgita.webp"],["Запах крови","06-zapah-krovi.webp"],["Неутолимый голод","07-neutolimy-golod.webp"]
  ]},
  {name:"Королевства Севера", key:"northern-realms", abilities:[
    ["Побуждение к действию","01-pobuzhdenie-k-deystviyu.webp"],["Мобилизация","02-mobilizatsiya.webp"],["Стена щитов","03-stena-shchitov.webp"],["Королевское вдохновение","04-korolevskoe-vdohnovenie.webp"],["Накопление","05-nakoplenie.webp"],["Маневр","06-manevr.webp"],["Ополчение","07-opolchenie.webp"]
  ]},
  {name:"Нильфгаард", key:"nilfgaard", abilities:[
    ["Заточение","01-zatochenie.webp"],["Имперское построение","02-imperskoe-postroenie.webp"],["Тактическое решение","03-takticheskoe-reshenie.webp"],["Туссентское гостеприимство","04-tussentskoe-gostepriimstvo.webp"],["Порабощение","05-poraboshchenie.webp"],["Двойная игра","06-dvoynaya-igra.webp"],["Самозванец","07-samozvanets.webp"]
  ]},
  {name:"Синдикат", key:"syndicate", abilities:[
    ["Богатей","01-bogatey.webp"],["Кровавые деньги","02-krovavye-dengi.webp"],["Теневая прибыль","03-tenevaya-pribyl.webp"],["Священное братство","04-svyashchennoe-bratstvo.webp"],["Джекпот","05-dzhekpot.webp"],["Пиратская бухта","06-piratskaya-buhta.webp"],["Тайник","07-taynik.webp"]
  ]}
];

const state = { faction:"all", ability:"all", query:"", sort:"newest" };
const decks = [
  {
    id: "sila-v-kuche",
    name: "Сила в Куче",
    faction: "Королевства Севера",
    ability: "Побуждение к действию",
    preview: "assets/decks/previews-webp/sila-v-kuche.webp",
    fullImage: "assets/decks/full-webp/sila-v-kuche.webp",
    importUrl: "https://www.playgwent.com/ru/decks/guides/409298",
    videoUrl: "https://youtu.be/rB8wTva7b84",
    updatedAt: "2026-12-16"
  },
  {
    id: "yennifer-ambush",
    name: "Власть Императора",
    faction: "Нильфгаард",
    ability: "Порабощение",
    preview: "assets/decks/previews-webp/yennifer-ambush.webp",
    fullImage: "assets/decks/full-webp/yennifer-ambush-20261208.webp",
    importUrl: "https://www.playgwent.com/ru/decks/guides/404847",
    videoUrl: "https://youtu.be/XICcq1o-L4A",
    updatedAt: "2026-12-08"
  },
  {
    id: "graceful-siege",
    name: "Грациозная Осада",
    faction: "Королевства Севера",
    ability: "Королевское вдохновение",
    preview: "assets/decks/previews-webp/graceful-siege.webp",
    fullImage: "assets/decks/full/graceful-siege.png",
    importUrl: "https://www.playgwent.com/ru/decks/guides/404985",
    videoUrl: "https://youtu.be/NcmCktQknPA",
    updatedAt: "2026-03-22"
  },
  {
    id: "yennifer-ambush-maneuver",
    name: "Засада Йеннифэр",
    faction: "Королевства Севера",
    ability: "Маневр",
    preview: "assets/decks/previews-webp/yennifer-ambush-maneuver.webp",
    fullImage: "assets/decks/full/yennifer-ambush-maneuver.png",
    importUrl: "https://www.playgwent.com/ru/decks/guides/405148",
    videoUrl: "https://youtu.be/ZCc2Dpw26Gs",
    updatedAt: "2026-04-03"
  },
  {
    id: "vampire-islands",
    name: "Вампир с Островов",
    faction: "Скеллиге",
    ability: "Ярость отцеубийцы",
    preview: "assets/decks/previews-webp/vampire-islands.webp",
    fullImage: "assets/decks/full-webp/vampire-islands-20261208.webp",
    importUrl: "https://www.playgwent.com/ru/decks/guides/405199",
    videoUrl: "https://youtu.be/B072XzY-3Y8",
    updatedAt: "2026-12-08"
  },
  {
    id: "you-shall-not-pass",
    name: "Ты не Пройдешь",
    faction: "Королевства Севера",
    ability: "Стена щитов",
    preview: "assets/decks/previews-webp/you-shall-not-pass.webp",
    fullImage: "assets/decks/full/you-shall-not-pass.png",
    importUrl: "https://www.playgwent.com/ru/decks/guides/405516",
    videoUrl: "https://youtu.be/HwExFkp7NNI",
    updatedAt: "2026-04-23"
  }
,
  {
    id: "tears-of-shieenaz",
    name: "Слёзы Шьееназ",
    faction: "Скеллиге",
    ability: "Гнев моря",
    preview: "assets/decks/previews-webp/tears-of-shieenaz-20261205.webp",
    fullImage: "assets/decks/full-webp/tears-of-shieenaz-20261208.webp",
    importUrl: "https://www.playgwent.com/ru/decks/guides/405740",
    videoUrl: "https://youtu.be/MrqGGcQZSYw",
    updatedAt: "2026-12-08"
  },
  {
    id: "nits-and-lice",
    name: "Гниды и Вши",
    faction: "Чудовища",
    ability: "Стая главоглазов",
    preview: "assets/decks/previews-webp/nits-and-lice.webp?v=preview-20261205",
    fullImage: "assets/decks/full-webp/nits-and-lice-20261208.webp",
    importUrl: "https://www.playgwent.com/ru/decks/guides/405868",
    videoUrl: "https://youtu.be/UJJF8yVYg5U",
    updatedAt: "2026-12-08"
  },
  {
    id: "wounded-warrior",
    name: "Раненный Воин",
    faction: "Скеллиге",
    ability: "Ярость отцеубийцы",
    preview: "assets/decks/previews-webp/wounded-warrior.webp",
    fullImage: "assets/decks/full-webp/wounded-warrior-20261208.webp",
    importUrl: "https://www.playgwent.com/ru/decks/guides/406080",
    videoUrl: "https://youtu.be/3HKrJ9btagc",
    updatedAt: "2026-12-08"
  },
  {
    id: "immortals",
    name: "Бессмертные",
    faction: "Скоя'таэли",
    ability: "Партизанская тактика",
    preview: "assets/decks/previews-webp/immortals.webp",
    fullImage: "assets/decks/full/immortals.png",
    importUrl: "https://www.playgwent.com/ru/decks/guides/406457",
    videoUrl: "https://youtu.be/Vj86KTBAG5c",
    updatedAt: "2026-06-19"
  },
  {
    id: "living-forest",
    name: "Живой Лес",
    faction: "Скоя'таэли",
    ability: "Дар природы",
    preview: "assets/decks/previews-webp/living-forest.webp",
    fullImage: "assets/decks/full/living-forest.png",
    importUrl: "https://www.playgwent.com/ru/decks/guides/406688",
    videoUrl: "https://youtu.be/cNqhanPJ1jE",
    updatedAt: "2026-07-02"
  },
  {
    id: "witcher-war",
    name: "Война Ведьмака",
    faction: "Королевства Севера",
    ability: "Маневр",
    preview: "assets/decks/previews-webp/witcher-war.webp",
    fullImage: "assets/decks/full-webp/witcher-war-20261208.webp",
    importUrl: "https://www.playgwent.com/ru/decks/guides/406909",
    videoUrl: "https://youtu.be/_qBowtk898Q",
    updatedAt: "2026-12-08"
  },
  {
    id: "witcher-on-guard",
    name: "Ведьмак на Страже",
    faction: "Скеллиге",
    ability: "Натиск",
    preview: "assets/decks/previews-webp/witcher-on-guard.webp",
    fullImage: "assets/decks/full/witcher-on-guard.png",
    importUrl: "https://www.playgwent.com/ru/decks/guides/406953",
    videoUrl: "https://youtu.be/Q82bMtH4bd0",
    updatedAt: "2026-07-20"
  },
  {
    id: "attack-on-beauclair",
    name: "Атака на Боклер",
    faction: "Чудовища",
    ability: "Запах крови",
    preview: "assets/decks/previews-webp/attack-on-beauclair.webp",
    fullImage: "assets/decks/full/attack-on-beauclair.png",
    importUrl: "https://www.playgwent.com/ru/decks/guides/407204",
    videoUrl: "https://youtu.be/9Y1KSLovAFQ",
    updatedAt: "2026-08-03"
  },
  {
    id: "stolen-power",
    name: "Украденная Сила",
    faction: "Нильфгаард",
    ability: "Туссентское гостеприимство",
    preview: "assets/decks/previews-webp/stolen-power.webp",
    fullImage: "assets/decks/full-webp/stolen-power-20261208.webp",
    importUrl: "https://www.playgwent.com/ru/decks/guides/407342",
    videoUrl: "https://youtu.be/FyK3p8Pma6Q",
    updatedAt: "2026-12-08"
  },
  {
    id: "scent-of-slavery",
    name: "Запах Неволи",
    faction: "Нильфгаард",
    ability: "Заточение",
    preview: "assets/decks/previews-webp/scent-of-slavery.webp",
    fullImage: "assets/decks/full/scent-of-slavery.png",
    importUrl: "https://www.playgwent.com/ru/decks/guides/407433",
    videoUrl: "https://youtu.be/Hz21KMox3OU",
    updatedAt: "2026-08-15"
  },
  {
    id: "nastuplenie-imperii",
    name: "Наступление Империи",
    faction: "Нильфгаард",
    ability: "Имперское построение",
    preview: "assets/decks/previews-webp/nastuplenie-imperii.webp",
    fullImage: "assets/decks/full/nastuplenie-imperii.png",
    importUrl: "https://www.playgwent.com/ru/decks/guides/407669",
    videoUrl: "https://youtu.be/ViNJLLXhvrA",
    updatedAt: "2026-09-03"
  },
  {
    id: "postup-ogra",
    name: "Поступь Огра",
    faction: "Чудовища",
    ability: "Панцирь",
    preview: "assets/decks/previews-webp/postup-ogra.webp",
    fullImage: "assets/decks/full/postup-ogra.png",
    importUrl: "https://www.playgwent.com/ru/decks/guides/408164",
    videoUrl: "https://youtu.be/Ug5rXaOf-2M",
    updatedAt: "2026-10-03"
  },
  {
    id: "vnutrenne-spokoystvie",
    name: "Внутренне Спокойствие",
    faction: "Скоя'таэли",
    ability: "Стремление к гармонии",
    preview: "assets/decks/previews-webp/vnutrenne-spokoystvie.webp",
    fullImage: "assets/decks/full/vnutrenne-spokoystvie.png",
    importUrl: "https://www.playgwent.com/ru/decks/guides/408281",
    videoUrl: "https://youtu.be/0BLtoZqIOHo",
    updatedAt: "2026-10-10"
  },
  {
    id: "vysokie-elfy",
    name: "Высокие Эльфы",
    faction: "Скоя'таэли",
    ability: "Бодрость",
    preview: "assets/decks/previews-webp/vysokie-elfy.webp",
    fullImage: "assets/decks/full-webp/vysokie-elfy-20261208.webp",
    importUrl: "https://www.playgwent.com/ru/decks/guides/408524",
    videoUrl: "https://youtu.be/V-5xieXFQKg",
    updatedAt: "2026-12-08"
  },
  {
    id: "chudovishchnaya-sila",
    name: "Чудовищная Сила",
    faction: "Чудовища",
    ability: "Панцирь",
    preview: "assets/decks/previews-webp/chudovishchnaya-sila.webp",
    fullImage: "assets/decks/full/chudovishchnaya-sila.png",
    importUrl: "https://www.playgwent.com/ru/decks/guides/408621",
    videoUrl: "https://youtu.be/atzAvwVY3po",
    updatedAt: "2026-11-03"
  },
  {
    id: "nasledie-sorokoputki",
    name: "Наследие Сорокопутки",
    faction: "Чудовища",
    ability: "Плоты Ийсгита",
    preview: "assets/decks/previews-webp/nasledie-sorokoputki.webp",
    fullImage: "assets/decks/full/nasledie-sorokoputki.png",
    importUrl: "https://www.playgwent.com/ru/decks/guides/408754",
    videoUrl: "https://youtu.be/kBqd86IGSjg",
    updatedAt: "2026-11-11"
  },
  {
    id: "brodyagi-s-bolshaka",
    name: "Бродяги с Большака",
    faction: "Нильфгаард",
    ability: "Заточение",
    preview: "assets/decks/previews-webp/brodyagi-s-bolshaka.webp",
    fullImage: "assets/decks/full/brodyagi-s-bolshaka.png",
    importUrl: "https://www.playgwent.com/ru/decks/guides/408874",
    videoUrl: "https://youtu.be/px_9NYaOW-Q",
    updatedAt: "2026-11-18"
  },
  {
    id: "vedmachya-sila",
    name: "Ведьмачья Сила",
    faction: "Королевства Севера",
    ability: "Маневр",
    preview: "assets/decks/previews-webp/vedmachya-sila.webp",
    fullImage: "assets/decks/full-webp/vedmachya-sila-20261208.webp",
    importUrl: "https://www.playgwent.com/ru/decks/guides/408967",
    videoUrl: "https://youtu.be/dZkk4Ar7myQ",
    updatedAt: "2026-12-08"
  },
  {
    id: "severskiy-alyans",
    name: "Северский Альянс",
    faction: "Королевства Севера",
    ability: "Маневр",
    preview: "assets/decks/previews-webp/severskiy-alyans.webp",
    fullImage: "assets/decks/full-webp/severskiy-alyans-20261208.webp",
    importUrl: "https://www.playgwent.com/ru/decks/guides/408382",
    videoUrl: "https://youtu.be/NNWCRtBlEs0",
    updatedAt: "2026-12-08"
  },
  {
    id: "travel-shop",
    name: "Путешествие Лавка",
    faction: "Нильфгаард",
    ability: "Двойная игра",
    preview: "assets/decks/previews-webp/travel-shop.webp",
    fullImage: "assets/decks/full-webp/travel-shop.webp",
    importUrl: "https://www.playgwent.com/ru/decks/guides/409063",
    videoUrl: "https://youtu.be/CKtdIFvznJc",
    updatedAt: "2026-12-02"
  },
  {
    id: "vildkaarls-svalbloda",
    name: "Вильдкаарлы Свальблода",
    faction: "Скеллиге",
    ability: "Боевой транс",
    preview: "assets/decks/previews-webp/vildkaarls-svalbloda.webp",
    fullImage: "assets/decks/full-webp/vildkaarls-svalbloda.webp",
    importUrl: "https://www.playgwent.com/ru/decks/guides/409196",
    videoUrl: "https://youtu.be/AN0srgg8RKY",
    updatedAt: "2026-12-11"
  }
]
const factionContainer = document.getElementById("faction-filters");
const abilityContainer = document.getElementById("ability-filters");
const deckCount = document.getElementById("deck-count");
const foundCount = document.getElementById("found-count");
const emptyState = document.getElementById("empty-state");
const deckList = document.getElementById("deck-list");

function factionCount(name){
  return decks.filter(deck => name === "all" || deck.faction === name).length;
}
function renderFactionCounts(){
  document.querySelectorAll("[data-count-faction]").forEach(node => {
    node.textContent = factionCount(node.dataset.countFaction);
  });
}
function renderAbilities(){
  abilityContainer.replaceChildren();
  const selectedFaction = factionData.find(f => f.name === state.faction);
  if (!selectedFaction) return;
  selectedFaction.abilities.forEach(([name,file]) => {
    const button = document.createElement("button");
    button.className = "ability-filter";
    button.dataset.ability = name;
    const icon = document.createElement("img");
    icon.src = `assets/abilities/${selectedFaction.key}/${file}`;
    icon.alt = "";
    const label = document.createElement("span");
    label.textContent = name;
    const count = document.createElement("b");
    count.className = "filter-count badge";
    count.textContent = decks.filter(deck => deck.faction === selectedFaction.name && deck.ability === name).length;
    button.append(icon,label,count);
    abilityContainer.append(button);
  });
  abilityContainer.querySelectorAll(".ability-filter").forEach(button => {
    button.addEventListener("click", () => {
      state.ability = button.dataset.ability;
      abilityContainer.querySelectorAll(".ability-filter").forEach(item => item.classList.toggle("selected", item === button));
      render();
    });
  });
}
function render(){
  const q = state.query.trim().toLocaleLowerCase("ru");
  let visible = decks.filter(deck => {
    const factionOk = state.faction === "all" || deck.faction === state.faction;
    const abilityOk = state.ability === "all" || deck.ability === state.ability;
    const textOk = !q || `${deck.name} ${deck.faction} ${deck.ability}`.toLocaleLowerCase("ru").includes(q);
    return factionOk && abilityOk && textOk;
  });
  if(state.sort === "name") visible.sort((a,b)=>a.name.localeCompare(b.name,"ru"));
  else visible.sort((a,b)=>new Date(b.updatedAt)-new Date(a.updatedAt));
  deckCount.textContent = decks.length;
  foundCount.textContent = visible.length;
  emptyState.hidden = visible.length > 0;
  renderFactionCounts();

  deckList.replaceChildren();
  if (!visible.length) {
    deckList.append(emptyState);
    return;
  }
  visible.forEach((deck, index) => {
    const card = document.createElement("article");
    card.className = "deck-card";
    card.dataset.deckId = deck.id;

    const previewButton = document.createElement("button");
    previewButton.className = "deck-preview-toggle";
    previewButton.type = "button";
    previewButton.setAttribute("aria-expanded", "false");
    previewButton.setAttribute("aria-label", `Показать список карт колоды ${deck.name}`);

    const preview = document.createElement("img");
    preview.className = "deck-preview";
    preview.src = deck.preview;
    preview.loading = index === 0 ? "eager" : "lazy";
    preview.decoding = "async";
    if (index === 0) preview.fetchPriority = "high";
    preview.alt = `Превью колоды ${deck.name}`;
    previewButton.append(preview);

    const details = document.createElement("div");
    details.className = "deck-details";

    const titleRow = document.createElement("div");
    titleRow.className = "deck-title-row";

    const factionIcon = document.createElement("img");
    factionIcon.className = "deck-identity-icon deck-faction-icon";
    factionIcon.alt = deck.faction;
    const factionFiles = {
      "Скеллиге":"01-skellige.webp",
      "Скоя'таэли":"02-scoiatael.webp",
      "Чудовища":"03-monsters.webp",
      "Королевства Севера":"04-northern-realms.webp",
      "Нильфгаард":"05-nilfgaard.webp",
      "Синдикат":"06-syndicate.webp"
    };
    factionIcon.src = `assets/factions/${factionFiles[deck.faction]}`;

    const title = document.createElement("h2");
    title.className = "deck-title";
    title.textContent = deck.name;

    const abilityIcon = document.createElement("img");
    abilityIcon.className = "deck-identity-icon deck-ability-icon";
    const factionDefinition = factionData.find(item => item.name === deck.faction);
    const abilityDefinition = factionDefinition?.abilities.find(item => item[0] === deck.ability);
    if (factionDefinition && abilityDefinition) {
      abilityIcon.src = `assets/abilities/${factionDefinition.key}/${abilityDefinition[1]}`;
    }
    abilityIcon.alt = deck.ability;

    titleRow.append(factionIcon, title, abilityIcon);

    const actions = document.createElement("div");
    actions.className = "deck-actions";
    const importLink = document.createElement("a");
    importLink.className = "deck-action-link";
    importLink.href = deck.importUrl;
    importLink.target = "_blank";
    importLink.rel = "noopener";
    importLink.setAttribute("aria-label", "Импортировать в Гвинт");
    const importImg = document.createElement("img");
    importImg.src = "assets/buttons/import-to-gwent.png";
    importImg.alt = "Импортировать в Гвинт";
    importLink.append(importImg);

    const videoLink = document.createElement("a");
    videoLink.className = "deck-action-link";
    videoLink.href = deck.videoUrl;
    videoLink.target = "_blank";
    videoLink.rel = "noopener";
    videoLink.setAttribute("aria-label", "Смотреть видео");
    const videoImg = document.createElement("img");
    videoImg.src = "assets/buttons/watch-guide.png";
    videoImg.alt = "Смотреть видео";
    videoLink.append(videoImg);
    actions.append(importLink, videoLink);
const updated = document.createElement("p");
    updated.className = "deck-updated";
    const updatedDate = document.createElement("span");
    updatedDate.className = "deck-updated-date";
    updatedDate.textContent = `Изменено: ${new Date(`${deck.updatedAt}T00:00:00`).toLocaleDateString("ru-RU")}`;
    const insideLabel = document.createElement("span");
    insideLabel.className = "deck-inside-label";
    insideLabel.textContent = "Колода внутри";
    updated.append(updatedDate, insideLabel);

    details.append(titleRow, actions, updated);

    previewButton.addEventListener("click", () => openDeckModal(deck));
    card.addEventListener("click", event => {
      if (event.target.closest("a")) return;
      openDeckModal(deck);
    });

    card.append(previewButton, details);
    deckList.append(card);
  });
}
factionContainer.querySelectorAll(".faction-filter").forEach(button => {
  button.addEventListener("click", () => {
    state.faction = button.dataset.faction;
    state.ability = "all";
    factionContainer.querySelectorAll(".faction-filter").forEach(item => item.classList.toggle("selected", item === button));
    renderAbilities();
    render();
  });
});
document.getElementById("search").addEventListener("input", event => {
  state.query = event.target.value;
  render();
});
document.getElementById("sort").addEventListener("change", event => {
  state.sort = event.target.value;
  render();
});
renderAbilities();

// Модальное окно полного списка карт.
// Модальное окно полного списка карт колоды.
const deckModal = document.createElement("div");
deckModal.className = "deck-modal";
deckModal.setAttribute("aria-hidden", "true");
deckModal.innerHTML = `
  <div class="deck-modal-backdrop"></div>
  <div class="deck-modal-dialog" role="dialog" aria-modal="true" aria-label="Полный список карт колоды">
    <button class="deck-modal-close" type="button" aria-label="Закрыть просмотр">×</button>
    <img class="deck-modal-image" alt="Полный список карт колоды">
  </div>`;
document.body.append(deckModal);
const modalImage = deckModal.querySelector(".deck-modal-image");
const modalClose = deckModal.querySelector(".deck-modal-close");

let modalOpen = false;
let savedScrollY = 0;
let savedBodyStyles = null;
let savedHtmlStyles = null;
let lastFocusedElement = null;

function openDeckModal(deck){
  if (modalOpen) return;
  modalOpen = true;
  lastFocusedElement = document.activeElement;
  modalImage.src = deck.fullImage;
  modalImage.alt = `Полный список карт колоды ${deck.name}`;

  savedScrollY = window.scrollY || window.pageYOffset || 0;
  savedBodyStyles = {
    position: document.body.style.position,
    top: document.body.style.top,
    left: document.body.style.left,
    right: document.body.style.right,
    width: document.body.style.width,
    overflow: document.body.style.overflow,
    paddingRight: document.body.style.paddingRight
  };
  savedHtmlStyles = {
    overflow: document.documentElement.style.overflow,
    scrollBehavior: document.documentElement.style.scrollBehavior
  };

  // Lock the page while the modal is open, preserving the exact scroll position.
  const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
  document.body.style.position = "fixed";
  document.body.style.top = `-${savedScrollY}px`;
  document.body.style.left = "0";
  document.body.style.right = "0";
  document.body.style.width = "100%";
  document.body.style.overflow = "hidden";
  if (scrollbarWidth > 0) {
    document.body.style.paddingRight = `${scrollbarWidth}px`;
  }
  document.documentElement.style.overflow = "hidden";

  deckModal.setAttribute("aria-hidden", "false");
  deckModal.classList.add("is-open");
  modalClose.focus();
}

function closeDeckModal(){
  if (!modalOpen) return;
  modalOpen = false;
  deckModal.classList.remove("is-open");
  deckModal.setAttribute("aria-hidden", "true");

  // Restore every inline style changed by openDeckModal, then restore scroll.
  if (savedBodyStyles) {
    Object.assign(document.body.style, savedBodyStyles);
  }
  if (savedHtmlStyles) {
    Object.assign(document.documentElement.style, savedHtmlStyles);
  }
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    try {
      lastFocusedElement.focus({ preventScroll: true });
    } catch (_) {
      // Older browsers may not support preventScroll.
    }
  }

  // Focus restoration can move the page to the clicked deck card. Re-apply the
  // exact pre-modal position afterwards, with smooth scrolling disabled.
  document.documentElement.style.scrollBehavior = "auto";
  window.scrollTo({ top: savedScrollY, left: 0, behavior: "instant" });
  window.scrollTo(0, savedScrollY);
  requestAnimationFrame(() => {
    window.scrollTo(0, savedScrollY);
    if (savedHtmlStyles) {
      document.documentElement.style.scrollBehavior = savedHtmlStyles.scrollBehavior;
    }
  });

  savedBodyStyles = null;
  savedHtmlStyles = null;
}

modalClose.addEventListener("click", closeDeckModal);
deckModal.querySelector(".deck-modal-backdrop").addEventListener("click", closeDeckModal);
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modalOpen) {
    event.preventDefault();
    closeDeckModal();
  }
});

render();

const backToTop = document.querySelector(".back-to-top");
function updateBackToTop(){ backToTop.hidden = window.scrollY < 300; }
window.addEventListener("scroll", updateBackToTop, {passive:true});
backToTop.addEventListener("click", () => window.scrollTo({top:0,behavior:"smooth"}));
updateBackToTop();
