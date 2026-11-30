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

  // ---------- „Siųsti" mygtukas aktyvus tik užpildžius visus laukus ----------
  function atnaujintiMygtuka() {
    const visiUzpildyti = privalomiLaukai.every((laukas) => laukas.value.trim() !== "");
    siustiMygtukas.disabled = !visiUzpildyti;
  }

  privalomiLaukai.forEach((laukas) => laukas.addEventListener("input", atnaujintiMygtuka));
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
});
