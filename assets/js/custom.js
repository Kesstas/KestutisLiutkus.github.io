// ========== 11 LD: Kontaktų forma ==========

document.addEventListener("DOMContentLoaded", () => {
  const forma = document.getElementById("kontaktuForma");

  if (!forma) {
    return;
  }

  // Slankiklių reikšmės
  for (let i = 1; i <= 3; i++) {
    const slankiklis = document.getElementById(`klausimas${i}`);
    const reiksme = document.getElementById(`klausimas${i}Reiksme`);

    slankiklis.addEventListener("input", () => {
      reiksme.textContent = slankiklis.value;
    });
  }

  // Formos laukai
  const siustiMygtukas = document.getElementById("siustiMygtukas");
  const rezultatai = document.getElementById("formosRezultatai");

  const privalomiLaukai = ["vardas", "pavarde", "elPastas", "telefonas", "adresas"].map(
    (id) => document.getElementById(id)
  );

  const slankikliai = [1, 2, 3].map((i) => document.getElementById(`klausimas${i}`));

  // Papildoma: validacija
  const tikRaides = /^\p{L}+$/u;
  const elPastoFormatas = /^[A-Za-z0-9_%+-]+(?:\.[A-Za-z0-9_%+-]+)*@(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/;
  const telefonoFormatas = /^\+370 6\d{2} \d{5}$/;

  const taisykles = {
    vardas: (v) => {
      if (v === "") return "Įveskite vardą";
      if (!tikRaides.test(v)) return "Vardą gali sudaryti tik raidės";
      if ([...v].length < 2) return "Vardą turi sudaryti bent 2 raidės";
      return "";
    },
    pavarde: (v) => {
      if (v === "") return "Įveskite pavardę";
      if (!tikRaides.test(v)) return "Pavardę gali sudaryti tik raidės";
      if ([...v].length < 2) return "Pavardę turi sudaryti bent 2 raidės";
      return "";
    },
    elPastas: (v) => {
      if (v === "") return "Įveskite el. pašto adresą";
      if (!elPastoFormatas.test(v)) return "Neteisingas el. pašto formatas (pvz. vardas@pastas.lt)";
      return "";
    },
    telefonas: (v) => {
      if (v === "") return "Įveskite telefono numerį";
      if (!telefonoFormatas.test(v)) return "Numeris turi būti formatu +370 6xx xxxxx";
      return "";
    },
    adresas: (v) => {
      if (v === "") return "Įveskite adresą";
      return "";
    },
  };

  function tikrintiVertinima(slankiklis) {
    const skaicius = Number(slankiklis.value);
    return Number.isInteger(skaicius) && skaicius >= 1 && skaicius <= 10;
  }

  const klaidosElementai = {};
  privalomiLaukai.forEach((laukas) => {
    const klaida = document.createElement("div");
    klaida.className = "lauko-klaida";
    laukas.insertAdjacentElement("afterend", klaida);
    klaidosElementai[laukas.id] = klaida;
  });

  const paliesti = new Set();

  function tikrintiLauka(laukas, rodyti) {
    const klaidosTekstas = taisykles[laukas.id](laukas.value.trim());

    if (rodyti) {
      klaidosElementai[laukas.id].textContent = klaidosTekstas;
      laukas.classList.toggle("is-invalid", klaidosTekstas !== "");
      laukas.classList.toggle("is-valid", klaidosTekstas === "");
    }

    return klaidosTekstas === "";
  }

  // Papildoma: telefono formatavimas
  const telefonas = document.getElementById("telefonas");
  telefonas.maxLength = 14;

  const TELEFONO_PRADZIA = "+370 6";

  function formatuotiTelefona(reiksme) {
    let skaitmenys = reiksme.replace(/\D/g, "");

    if (skaitmenys.startsWith("370")) {
      skaitmenys = skaitmenys.slice(3);
    } else if (skaitmenys.startsWith("8")) {
      skaitmenys = skaitmenys.slice(1);
    }

    if (skaitmenys === "") {
      return "";
    }

    if (skaitmenys.startsWith("6")) {
      skaitmenys = skaitmenys.slice(1);
    }

    skaitmenys = skaitmenys.slice(0, 7);

    let rezultatas = TELEFONO_PRADZIA + skaitmenys.slice(0, 2);
    if (skaitmenys.length > 2) {
      rezultatas += " " + skaitmenys.slice(2);
    }
    return rezultatas;
  }

  telefonas.addEventListener("focus", () => {
    if (telefonas.value === "") {
      telefonas.value = TELEFONO_PRADZIA;
    }
  });

  telefonas.addEventListener("blur", () => {
    if (telefonas.value === TELEFONO_PRADZIA) {
      telefonas.value = "";
    }
  });

  telefonas.addEventListener("input", () => {
    telefonas.value = formatuotiTelefona(telefonas.value);
  });

  // „Siųsti" mygtuko būsena
  function atnaujintiMygtuka() {
    const laukaiGeri = privalomiLaukai.every((laukas) => tikrintiLauka(laukas, false));
    const vertinimaiGeri = slankikliai.every(tikrintiVertinima);
    siustiMygtukas.disabled = !(laukaiGeri && vertinimaiGeri);
  }

  privalomiLaukai.forEach((laukas) => {
    laukas.addEventListener("input", () => {
      paliesti.add(laukas.id);
      tikrintiLauka(laukas, true);
      atnaujintiMygtuka();
    });

    laukas.addEventListener("blur", () => {
      paliesti.add(laukas.id);
      tikrintiLauka(laukas, true);
    });
  });

  slankikliai.forEach((slankiklis) => slankiklis.addEventListener("input", atnaujintiMygtuka));

  atnaujintiMygtuka();

  // Formos pateikimas
  forma.addEventListener("submit", (ivykis) => {
    ivykis.preventDefault();

    const duomenys = {
      vardas: forma.vardas.value.trim(),
      pavarde: forma.pavarde.value.trim(),
      elPastas: forma.elPastas.value.trim(),
      telefonas: forma.telefonas.value.trim(),
      adresas: forma.adresas.value.trim(),
      klausimas1: Number(forma.klausimas1.value),
      klausimas2: Number(forma.klausimas2.value),
      klausimas3: Number(forma.klausimas3.value),
    };

    console.log(duomenys);

    const vidurkis = (duomenys.klausimas1 + duomenys.klausimas2 + duomenys.klausimas3) / 3;

    const eilutes = [
      ["Vardas", duomenys.vardas],
      ["Pavardė", duomenys.pavarde],
      ["El. paštas", duomenys.elPastas],
      ["Tel. numeris", duomenys.telefonas],
      ["Adresas", duomenys.adresas],
      ["1 klausimas", duomenys.klausimas1],
      ["2 klausimas", duomenys.klausimas2],
      ["3 klausimas", duomenys.klausimas3],
    ];

    rezultatai.innerHTML = "";

    const antraste = document.createElement("h4");
    antraste.textContent = "Pateikti duomenys";
    rezultatai.appendChild(antraste);

    eilutes.forEach(([pavadinimas, verte]) => {
      const p = document.createElement("p");
      const stiprus = document.createElement("strong");
      stiprus.textContent = `${pavadinimas}: `;
      p.appendChild(stiprus);
      p.append(String(verte));
      rezultatai.appendChild(p);
    });

    const vidurkioEilute = document.createElement("p");
    vidurkioEilute.className = "rezultatu-vidurkis";
    vidurkioEilute.textContent = `${duomenys.vardas} ${duomenys.pavarde}: ${vidurkis.toFixed(2)}`;
    rezultatai.appendChild(vidurkioEilute);

    rezultatai.hidden = false;
  });

  // Papildoma: mygtukas „Išvalyti"
  const isvalytiMygtukas = document.getElementById("isvalytiMygtukas");

  isvalytiMygtukas.addEventListener("click", () => {
    forma.reset();

    slankikliai.forEach((slankiklis, i) => {
      document.getElementById(`klausimas${i + 1}Reiksme`).textContent = slankiklis.value;
    });

    privalomiLaukai.forEach((laukas) => {
      laukas.classList.remove("is-invalid", "is-valid");
      klaidosElementai[laukas.id].textContent = "";
    });

    paliesti.clear();

    rezultatai.innerHTML = "";
    rezultatai.hidden = true;

    atnaujintiMygtuka();

    console.log("Forma išvalyta");
  });
});

// ========== 12 LD: Įgūdžių pažangos modulis ==========

// Įgūdžių duomenys
const igudziai = [
  { id: 1, pavadinimas: "Python", busena: "atlikta", xp: 60 },
  { id: 2, pavadinimas: "HTML ir CSS", busena: "atlikta", xp: 40 },
  { id: 3, pavadinimas: "Git ir GitHub", busena: "atlikta", xp: 30 },
  { id: 4, pavadinimas: "MATLAB", busena: "mokomasi", xp: 50 },
  { id: 5, pavadinimas: "JavaScript", busena: "mokomasi", xp: 50 },
  { id: 6, pavadinimas: "Mašininis mokymasis", busena: "mokomasi", xp: 70 },
  { id: 7, pavadinimas: "SQL", busena: "planuojama", xp: 40 },
  { id: 8, pavadinimas: "Neuroniniai tinklai", busena: "planuojama", xp: 80 },
];

// Būsenos
const busenos = [
  { raktas: "planuojama", pavadinimas: "Planuojama", ikona: "bi-calendar3" },
  { raktas: "mokomasi", pavadinimas: "Mokomasi", ikona: "bi-hourglass-split" },
  { raktas: "atlikta", pavadinimas: "Atlikta", ikona: "bi-check-circle" },
];

// Kanban kortelė
function sukurtiKortele(igudis) {
  const kortele = document.createElement("div");
  kortele.className = "igudzio-kortele";

  const virsus = document.createElement("div");
  virsus.className = "igudzio-virsus";

  const pavadinimas = document.createElement("h4");
  pavadinimas.textContent = igudis.pavadinimas;

  const xp = document.createElement("span");
  xp.className = "igudzio-xp";
  xp.textContent = `${igudis.xp} XP`;

  virsus.append(pavadinimas, xp);

  const mygtukai = document.createElement("div");
  mygtukai.className = "igudzio-mygtukai";

  busenos.forEach((busena) => {
    const mygtukas = document.createElement("button");
    mygtukas.type = "button";
    mygtukas.className = `busenos-mygtukas mygtukas-${busena.raktas}`;
    mygtukas.innerHTML = `<i class="bi ${busena.ikona}"></i>`;
    mygtukas.dataset.id = igudis.id;
    mygtukas.dataset.busena = busena.raktas;

    if (busena.raktas === igudis.busena) {
      mygtukas.classList.add("dabartine");
      mygtukas.disabled = true;
      mygtukas.title = `Dabartinė būsena: ${busena.pavadinimas}`;
    } else {
      mygtukas.title = `Perkelti į: ${busena.pavadinimas}`;
    }
    mygtukas.setAttribute("aria-label", mygtukas.title);

    mygtukai.appendChild(mygtukas);
  });

  kortele.append(virsus, mygtukai);
  return kortele;
}

// Lygiai, XP ir progresas
const lygiai = [
  { lygis: 1, nuo: 0, iki: 50, rangas: "Pradedantysis" },
  { lygis: 2, nuo: 50, iki: 150, rangas: "Praktikantas" },
  { lygis: 3, nuo: 150, iki: 300, rangas: "Specialistas" },
  { lygis: 4, nuo: 300, iki: null, rangas: "Profesionalas" },
];

function skaiciuotiXP() {
  return igudziai
    .filter((igudis) => igudis.busena === "atlikta")
    .reduce((suma, igudis) => suma + igudis.xp, 0);
}

function gautiLygi(xp) {
  let dabartinis = lygiai[0];
  for (const lygis of lygiai) {
    if (xp >= lygis.nuo) {
      dabartinis = lygis;
    }
  }
  return dabartinis;
}

function sukurtiProfili(talpykla) {
  talpykla.innerHTML = `
    <div class="profilis">
      <div class="profilio-avataras">
        <img id="profilioAvataras" src="assets/img/avatar-1.svg" alt="Vartotojo avataras, 1 lygis">
      </div>
      <div class="profilio-info">
        <p class="profilio-lygis"><span id="profilioLygis">1 lygis</span> · <span id="profilioRangas">Pradedantysis</span></p>
        <p class="profilio-xp"><span id="profilioXP">0</span> XP</p>
        <div class="xp-juosta" role="progressbar" aria-valuemin="0" aria-valuemax="100" id="xpJuosta">
          <div class="xp-juostos-uzpildas" id="xpUzpildas"></div>
        </div>
        <p class="xp-juostos-tekstas" id="xpTekstas"></p>
      </div>
    </div>
  `;
}

// Avataras
function atnaujintiAvatara(lygis) {
  let failas;

  if (lygis === 1) {
    failas = "avatar-1.svg";
  } else if (lygis === 2) {
    failas = "avatar-2.svg";
  } else if (lygis === 3) {
    failas = "avatar-3.svg";
  } else {
    failas = "avatar-4.svg";
  }

  const avataras = document.getElementById("profilioAvataras");
  avataras.src = `assets/img/${failas}`;
  avataras.alt = `Vartotojo avataras, ${lygis} lygis`;
}

function atnaujintiProgresa() {
  const xp = skaiciuotiXP();
  const lygis = gautiLygi(xp);

  document.getElementById("profilioXP").textContent = xp;
  document.getElementById("profilioLygis").textContent = `${lygis.lygis} lygis`;
  document.getElementById("profilioRangas").textContent = lygis.rangas;

  let procentai;
  let tekstas;

  if (lygis.iki === null) {
    procentai = 100;
    tekstas = "Maksimalus lygis pasiektas";
  } else {
    const surinkta = xp - lygis.nuo;
    const reikia = lygis.iki - lygis.nuo;
    procentai = Math.round((surinkta / reikia) * 100);
    tekstas = `${surinkta} / ${reikia} XP iki ${lygis.lygis + 1} lygio (${procentai}%)`;
  }

  document.getElementById("xpUzpildas").style.width = `${procentai}%`;
  document.getElementById("xpJuosta").setAttribute("aria-valuenow", procentai);
  document.getElementById("xpTekstas").textContent = tekstas;

  atnaujintiAvatara(lygis.lygis);
}

// Statistika
function sukurtiStatistika(talpykla) {
  const korteles = [
    { id: "statVisi", ikona: "bi-collection", pavadinimas: "Įgūdžių iš viso" },
    { id: "statAtlikta", ikona: "bi-check2-circle", pavadinimas: "Atlikta" },
    { id: "statProcentai", ikona: "bi-pie-chart", pavadinimas: "Atlikta procentais" },
  ];

  const statistika = document.createElement("div");
  statistika.className = "statistika";

  korteles.forEach((k) => {
    const kortele = document.createElement("div");
    kortele.className = "statistikos-kortele";
    kortele.innerHTML = `
      <i class="bi ${k.ikona}"></i>
      <span class="statistikos-skaicius" id="${k.id}">0</span>
      <span class="statistikos-pavadinimas">${k.pavadinimas}</span>
    `;
    statistika.appendChild(kortele);
  });

  talpykla.appendChild(statistika);
}

function atnaujintiStatistika() {
  const visi = igudziai.length;
  const atlikta = igudziai.filter((igudis) => igudis.busena === "atlikta").length;
  const procentai = visi === 0 ? 0 : Math.round((atlikta / visi) * 100);

  document.getElementById("statVisi").textContent = visi;
  document.getElementById("statAtlikta").textContent = atlikta;
  document.getElementById("statProcentai").textContent = `${procentai}%`;
}

// Papildoma: localStorage
const SAUGYKLOS_RAKTAS = "kl-igudziu-busenos";

function issaugotiBusenas() {
  const busenuObjektas = {};
  igudziai.forEach((igudis) => {
    busenuObjektas[igudis.id] = igudis.busena;
  });

  try {
    localStorage.setItem(SAUGYKLOS_RAKTAS, JSON.stringify(busenuObjektas));
  } catch (klaida) {
    console.warn("Nepavyko išsaugoti būsenų:", klaida);
  }
}

function atkurtiBusenas() {
  let issaugota = null;

  try {
    issaugota = JSON.parse(localStorage.getItem(SAUGYKLOS_RAKTAS));
  } catch (klaida) {
    issaugota = null;
  }

  if (!issaugota) {
    console.log("Išsaugotų būsenų nėra, naudojamos pradinės");
    return;
  }

  const galimosBusenos = busenos.map((b) => b.raktas);

  igudziai.forEach((igudis) => {
    const busena = issaugota[igudis.id];
    if (galimosBusenos.includes(busena)) {
      igudis.busena = busena;
    }
  });

  console.log("Būsenos atkurtos iš localStorage");
}

// Papildoma: pasiekimai
const pasiekimai = [
  {
    id: "atradejas",
    pavadinimas: "Įgūdžių atradėjas",
    aprasymas: "Atlik bent 1 įgūdį",
    ikona: "bi-compass",
    salyga: (atlikta, lygis) => atlikta >= 1,
    progresas: (atlikta, lygis) => `${Math.min(atlikta, 1)} / 1`,
  },
  {
    id: "meistras",
    pavadinimas: "Įgūdžių meistras",
    aprasymas: "Atlik bent 4 įgūdžius",
    ikona: "bi-award",
    salyga: (atlikta, lygis) => atlikta >= 4,
    progresas: (atlikta, lygis) => `${Math.min(atlikta, 4)} / 4`,
  },
  {
    id: "ekspertas",
    pavadinimas: "Įgūdžių ekspertas",
    aprasymas: "Pasiek 4 lygį",
    ikona: "bi-trophy",
    salyga: (atlikta, lygis) => lygis >= 4,
    progresas: (atlikta, lygis) => `${lygis} / 4 lygis`,
  },
];

const atrakintiAnksciau = {};

function sukurtiPasiekimus(talpykla) {
  const antraste = document.createElement("h3");
  antraste.className = "pasiekimu-antraste";
  antraste.innerHTML = '<i class="bi bi-stars"></i> Pasiekimai';

  const sarasas = document.createElement("div");
  sarasas.className = "pasiekimai";

  pasiekimai.forEach((p) => {
    const kortele = document.createElement("div");
    kortele.className = "pasiekimo-kortele";
    kortele.id = `pasiekimas-${p.id}`;
    kortele.innerHTML = `
      <div class="pasiekimo-ikona"><i class="bi bi-lock-fill"></i></div>
      <h4>${p.pavadinimas}</h4>
      <p class="pasiekimo-aprasymas">${p.aprasymas}</p>
      <span class="pasiekimo-busena">Užrakinta</span>
    `;
    sarasas.appendChild(kortele);
  });

  talpykla.append(antraste, sarasas);
}

function atnaujintiPasiekimus() {
  const atlikta = igudziai.filter((igudis) => igudis.busena === "atlikta").length;
  const lygis = gautiLygi(skaiciuotiXP()).lygis;

  pasiekimai.forEach((p) => {
    const kortele = document.getElementById(`pasiekimas-${p.id}`);
    const ikona = kortele.querySelector(".pasiekimo-ikona i");
    const busena = kortele.querySelector(".pasiekimo-busena");
    const atrakintas = p.salyga(atlikta, lygis);

    kortele.classList.toggle("atrakintas", atrakintas);

    if (atrakintas) {
      ikona.className = `bi ${p.ikona}`;
      busena.textContent = "Atrakinta ✔";

      if (atrakintiAnksciau[p.id] === false) {
        kortele.classList.remove("ka-tik-atrakintas");
        void kortele.offsetWidth;
        kortele.classList.add("ka-tik-atrakintas");
      }
    } else {
      ikona.className = "bi bi-lock-fill";
      busena.textContent = `Užrakinta · ${p.progresas(atlikta, lygis)}`;
      kortele.classList.remove("ka-tik-atrakintas");
    }

    atrakintiAnksciau[p.id] = atrakintas;
  });
}

// Būsenos keitimas ir lentos atvaizdavimas
function pakeistiBusena(id, naujaBusena) {
  const igudis = igudziai.find((i) => i.id === id);
  if (igudis) {
    igudis.busena = naujaBusena;
  }
}

function atvaizduotiLenta(talpykla) {
  talpykla.innerHTML = "";

  const lenta = document.createElement("div");
  lenta.className = "kanban-lenta";

  busenos.forEach((busena) => {
    const stulpelioIgudziai = igudziai.filter((igudis) => igudis.busena === busena.raktas);

    const stulpelis = document.createElement("div");
    stulpelis.className = `kanban-stulpelis stulpelis-${busena.raktas}`;

    const antraste = document.createElement("div");
    antraste.className = "kanban-antraste";
    antraste.innerHTML = `<i class="bi ${busena.ikona}"></i> <span>${busena.pavadinimas}</span>`;

    const kiekis = document.createElement("span");
    kiekis.className = "kanban-kiekis";
    kiekis.textContent = stulpelioIgudziai.length;
    antraste.appendChild(kiekis);

    const korteles = document.createElement("div");
    korteles.className = "kanban-korteles";
    stulpelioIgudziai.forEach((igudis) => korteles.appendChild(sukurtiKortele(igudis)));

    stulpelis.append(antraste, korteles);
    lenta.appendChild(stulpelis);
  });

  talpykla.appendChild(lenta);
}

// Modulio paleidimas
document.addEventListener("DOMContentLoaded", () => {
  const modulis = document.getElementById("pazangosModulis");

  if (!modulis) {
    return;
  }

  const profilioTalpykla = document.createElement("div");
  const statistikosTalpykla = document.createElement("div");
  const lentosTalpykla = document.createElement("div");
  const pasiekimuTalpykla = document.createElement("div");
  modulis.append(profilioTalpykla, statistikosTalpykla, lentosTalpykla, pasiekimuTalpykla);

  atkurtiBusenas();

  sukurtiProfili(profilioTalpykla);
  sukurtiStatistika(statistikosTalpykla);
  atvaizduotiLenta(lentosTalpykla);
  sukurtiPasiekimus(pasiekimuTalpykla);
  atnaujintiProgresa();
  atnaujintiStatistika();
  atnaujintiPasiekimus();

  modulis.addEventListener("click", (ivykis) => {
    const mygtukas = ivykis.target.closest(".busenos-mygtukas");
    if (!mygtukas || mygtukas.disabled) {
      return;
    }

    pakeistiBusena(Number(mygtukas.dataset.id), mygtukas.dataset.busena);

    issaugotiBusenas();

    atvaizduotiLenta(lentosTalpykla);

    atnaujintiProgresa();
    atnaujintiStatistika();
    atnaujintiPasiekimus();
  });
});
