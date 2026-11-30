/* =========================================
   Kęstučio Liutkaus CV svetainės JavaScript
   Visi 11 LD JavaScript pakeitimai rašomi tik šiame faile
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {
  const forma = document.getElementById("kontaktuForma");

  // Forma yra tik Kontaktų puslapyje, kituose puslapiuose nieko nedarome
  if (!forma) {
    return;
  }

  // Vertinimo slankikliai: šalia rodoma pasirinkta reikšmė atnaujinama traukiant
  for (let i = 1; i <= 3; i++) {
    const slankiklis = document.getElementById(`klausimas${i}`);
    const reiksme = document.getElementById(`klausimas${i}Reiksme`);

    slankiklis.addEventListener("input", () => {
      reiksme.textContent = slankiklis.value;
    });
  }

  const siustiMygtukas = document.getElementById("siustiMygtukas");
  const rezultatai = document.getElementById("formosRezultatai");

  // Privalomi teksto laukai (slankikliai visada turi reikšmę, todėl jų tikrinti nereikia)
  const privalomiLaukai = ["vardas", "pavarde", "elPastas", "telefonas", "adresas"].map(
    (id) => document.getElementById(id)
  );

  const slankikliai = [1, 2, 3].map((i) => document.getElementById(`klausimas${i}`));

  // ---------- Papildoma: validacija realiu laiku ----------

  // Taisyklės: kiekvienam laukui funkcija grąžina klaidos tekstą arba "" (jei klaidos nėra)
  const tikRaides = /^\p{L}+$/u; // bet kokios raidės, įskaitant lietuviškas
  const elPastoFormatas = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const telefonoFormatas = /^\+370 6\d{2} \d{5}$/; // lietuviškas mobiliojo formatas

  const taisykles = {
    vardas: (v) => {
      if (v === "") return "Įveskite vardą";
      if (!tikRaides.test(v)) return "Vardą gali sudaryti tik raidės";
      return "";
    },
    pavarde: (v) => {
      if (v === "") return "Įveskite pavardę";
      if (!tikRaides.test(v)) return "Pavardę gali sudaryti tik raidės";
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

  // Vertinimas turi būti sveikas skaičius nuo 1 iki 10
  function tikrintiVertinima(slankiklis) {
    const skaicius = Number(slankiklis.value);
    return Number.isInteger(skaicius) && skaicius >= 1 && skaicius <= 10;
  }

  // Po kiekvienu lauku sukuriamas klaidos teksto elementas (HTML failo keisti nereikia)
  const klaidosElementai = {};
  privalomiLaukai.forEach((laukas) => {
    const klaida = document.createElement("div");
    klaida.className = "lauko-klaida";
    laukas.insertAdjacentElement("afterend", klaida);
    klaidosElementai[laukas.id] = klaida;
  });

  // Laukai, kuriuos vartotojas jau „palietė" - tik jiems rodomos klaidos
  const paliesti = new Set();

  // Patikrina vieną lauką; jei rodyti = true, parodo klaidą arba žalią rėmelį
  function tikrintiLauka(laukas, rodyti) {
    const klaidosTekstas = taisykles[laukas.id](laukas.value.trim());

    if (rodyti) {
      klaidosElementai[laukas.id].textContent = klaidosTekstas;
      laukas.classList.toggle("is-invalid", klaidosTekstas !== "");
      laukas.classList.toggle("is-valid", klaidosTekstas === "");
    }

    return klaidosTekstas === "";
  }

  // ---------- Papildoma: telefono numerio formatavimas realiu laiku ----------

  const telefonas = document.getElementById("telefonas");
  telefonas.maxLength = 14; // „+370 6xx xxxxx" = 14 simbolių

  function formatuotiTelefona(reiksme) {
    // Paliekame tik skaitmenis (raidės ir kiti simboliai tiesiog išmetami)
    let skaitmenys = reiksme.replace(/\D/g, "");

    // Šalies kodą 370 arba senąjį „8" pašaliname - „+370" pridėsime patys
    if (skaitmenys.startsWith("370")) {
      skaitmenys = skaitmenys.slice(3);
    } else if (skaitmenys.startsWith("8")) {
      skaitmenys = skaitmenys.slice(1);
    }

    // Apribojame ilgį: po +370 lieka 8 skaitmenys (6xx xxxxx)
    skaitmenys = skaitmenys.slice(0, 8);

    if (skaitmenys === "") {
      return "";
    }

    // Automatiškai pridedame „+370", tarpus: +370 6xx xxxxx
    let rezultatas = "+370 " + skaitmenys.slice(0, 3);
    if (skaitmenys.length > 3) {
      rezultatas += " " + skaitmenys.slice(3);
    }
    return rezultatas;
  }

  // Formatuojame kaskart, kai vartotojas ką nors įveda (prieš validaciją)
  telefonas.addEventListener("input", () => {
    telefonas.value = formatuotiTelefona(telefonas.value);
  });

  // ---------- „Siųsti" mygtukas aktyvus tik kai visi laukai užpildyti ir be klaidų ----------
  function atnaujintiMygtuka() {
    const laukaiGeri = privalomiLaukai.every((laukas) => tikrintiLauka(laukas, false));
    const vertinimaiGeri = slankikliai.every(tikrintiVertinima);
    siustiMygtukas.disabled = !(laukaiGeri && vertinimaiGeri);
  }

  privalomiLaukai.forEach((laukas) => {
    // Rašant: lauką pažymime kaip paliestą ir iškart parodome rezultatą
    laukas.addEventListener("input", () => {
      paliesti.add(laukas.id);
      tikrintiLauka(laukas, true);
      atnaujintiMygtuka();
    });

    // Išėjus iš lauko (net nieko neįvedus) taip pat parodome, jei jis tuščias
    laukas.addEventListener("blur", () => {
      paliesti.add(laukas.id);
      tikrintiLauka(laukas, true);
    });
  });

  slankikliai.forEach((slankiklis) => slankiklis.addEventListener("input", atnaujintiMygtuka));

  atnaujintiMygtuka();

  // ---------- Formos pateikimas ----------
  forma.addEventListener("submit", (ivykis) => {
    // a) Sustabdome numatytąjį pateikimą, kad puslapis nepersikrautų
    ivykis.preventDefault();

    // b) Surenkame visų laukų vertes į JavaScript objektą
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

    // c) Išvedame objektą į naršyklės konsolę
    console.log(duomenys);

    // 5) Apskaičiuojame 3 įvertinimų vidurkį (2 skaitmenys po kablelio)
    const vidurkis = (duomenys.klausimas1 + duomenys.klausimas2 + duomenys.klausimas3) / 3;

    // d) Pavaizduojame duomenis po forma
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
      p.append(String(verte)); // textContent/append saugiai rodo tekstą, be HTML
      rezultatai.appendChild(p);
    });

    // Vidurkis formatu „Vardas Pavardė: vidurkis"
    const vidurkioEilute = document.createElement("p");
    vidurkioEilute.className = "rezultatu-vidurkis";
    vidurkioEilute.textContent = `${duomenys.vardas} ${duomenys.pavarde}: ${vidurkis.toFixed(2)}`;
    rezultatai.appendChild(vidurkioEilute);

    rezultatai.hidden = false;
  });

  // ---------- Papildoma: mygtukas „Išvalyti" ----------
  const isvalytiMygtukas = document.getElementById("isvalytiMygtukas");

  isvalytiMygtukas.addEventListener("click", () => {
    // 1. Išvalome visus laukus, slankikliai grįžta į pradinę reikšmę (5)
    forma.reset();

    // 2. Atstatome prie slankiklių rodomas reikšmes
    slankikliai.forEach((slankiklis, i) => {
      document.getElementById(`klausimas${i + 1}Reiksme`).textContent = slankiklis.value;
    });

    // 3. Nuimame validacijos rėmelius ir ištriname klaidų tekstus
    privalomiLaukai.forEach((laukas) => {
      laukas.classList.remove("is-invalid", "is-valid");
      klaidosElementai[laukas.id].textContent = "";
    });

    // 4. Laukai vėl laikomi „nepaliestais"
    paliesti.clear();

    // 5. Paslepiame ir išvalome po forma rodytus duomenis bei vidurkį
    rezultatai.innerHTML = "";
    rezultatai.hidden = true;

    // 6. „Siųsti" vėl neaktyvus
    atnaujintiMygtuka();

    console.log("Forma išvalyta");
  });
});
