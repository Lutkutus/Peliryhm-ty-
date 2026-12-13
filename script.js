'use strict';

// Päävalikko

const paavalikko = document.querySelector("#paavalikko");
const aloitaPeli = document.querySelector("#aloitaPeli");
const aloitaPeliTeksti = document.querySelector("#aloitaPeliTeksti");
const aloitaAlusta = document.querySelector("#aloitaAlusta");
const demoYksi = document.querySelector("#demoYksi");
const demoKaksi = document.querySelector("#demoKaksi");

// Yöt ja vaikeus

const yoInfo = document.querySelector("#yoInfo");
const yoInfoOtsikko = document.querySelector("#yoInfoOtsikko");
const yoInfoNumero = document.querySelector("#yoInfoNumero");
const yoInfoTeksti = document.querySelector("#yoInfoTeksti");
const aloitaYo = document.querySelector("#aloitaYo");
const peliYo = document.querySelector("#peliYo");
const yritaUudelleen = document.querySelector("#yritaUudelleen");
const seuraavaYo = document.querySelector("#seuraavaYo");
const voittoOtsikko = document.querySelector("#voittoOtsikko");
const voittoTeksti = document.querySelector("#voittoTeksti");
const lehtiYlapalkki = document.querySelector("#lehtiYlapalkki");
const lehtiPainos = document.querySelector("#lehtiPainos");
const lehtiKuva = document.querySelector("#lehtiKuva");
const lehtiNosto = document.querySelector("#lehtiNosto");
const bonusKysymys = document.querySelector("#bonusKysymys");

const yot = [
    { tarkastaja: 2, isanta: 1, ovella: 14, tung: 3, psykoosi: 3, teksti: "Fam, eka yö. Mitä muka vois mennä pieleen?" },
    { tarkastaja: 4, isanta: 3, ovella: 12, tung: 5, psykoosi: 4, teksti: "Bämski, sait uuden yövuoron. Palkkaa et." },
    { tarkastaja: 7, isanta: 6, ovella: 10, tung: 7, psykoosi: 4, teksti: "Kahvi loppui. Deadline pysyi." },
    { tarkastaja: 10, isanta: 9, ovella: 9, tung: 10, psykoosi: 5, teksti: "Vuokraisäntä on taas rapussa. Sillä ei oo ees asiaa." },
    { tarkastaja: 14, isanta: 13, ovella: 8, tung: 14, psykoosi: 6, teksti: "Viides yö. Tästä pitäis saada opintopisteitä." },
    { tarkastaja: 20, isanta: 20, ovella: 6, tung: 20, psykoosi: 7, teksti: "Bonusyö. Kaikki viholliset täysillä. Onnea, fam." }
];

let yo = 1;
let yonAsetukset = yot[0];

//Viimeks avattu yö selaimen muistist

try {
    const tallennettuYo = Number(localStorage.getItem("opiskelijaYo"));
    if (Number.isInteger(tallennettuYo) && tallennettuYo >= 1 && tallennettuYo <= yot.length) {
        yo = tallennettuYo;
    }
}
catch {

    // Peli toimii myös, jos selain estää tallennuksen.

}

// Pelin loppuruudut

const jumpscare = document.querySelector("#jumpscare");
const jumpscareTeksti = document.querySelector("#jumpscareTeksti");
const gameOver = document.querySelector("#gameOver");
const gameOverSyy = document.querySelector("#gameOverSyy");
const gameOverRepliikki = document.querySelector("#gameOverRepliikki");
const palaaValikkoon = document.querySelector("#palaaValikkoon");
const yoSelvitty = document.querySelector("#yoSelvitty");
const palaaVoitostaValikkoon = document.querySelector("#palaaVoitostaValikkoon");

let peliOhi = true;
let peliAjastin;

// Tulosten tallennus palvelimelle

const tuloshistoria = document.querySelector("#tuloshistoria");
const tulostenTila = document.querySelector("#tulostenTila");
const tulosLista = document.querySelector("#tulosLista");
const havionTallennus = document.querySelector("#havionTallennus");
const voitonTallennus = document.querySelector("#voitonTallennus");
const peliPalvelimella = location.protocol !== "file:";

let tuloksenTallennus;

// Yövuoron kello

const peliKello = document.querySelector("#peliKello");
let yonAlku;
let ohitettujaTunteja = 0;
let pelisekunnit = 0;

// Toimisto

const office = document.querySelector("#office");
const tietokone = document.querySelector("#tietokone");
const toimisto = document.querySelector("#toimisto");
const katsoKonetta = document.querySelector("#katsoKonetta");

let valotPois = false;

// Tietokone

const ruutu = document.querySelector("#ruutu");
const koneenOtsikko = document.querySelector("#koneenOtsikko");
const tyopoyta = document.querySelector("#tyopoyta");
const tyopoytaNappi = document.querySelector("#tyopoytaNappi");
const oma = document.querySelector("#oma");
const omaNappi = document.querySelector("#omaNappi");
const kamerat = document.querySelector("#kamerat");
const kameraNappi = document.querySelector("#kameraNappi");
const koneNakyma = document.querySelector("#koneNakyma");

// Matikan tehtävä

const matikkaLomake = document.querySelector("#matikkaLomake");
const matikanYhtalo = document.querySelector("#matikanYhtalo");
const matikanEteneminen = document.querySelector("#matikanEteneminen");
const matikanVastaus = document.querySelector("#matikanVastaus");
const matikkaPalautus = document.querySelector("#matikkaPalautus");
const matikkaPalaute = document.querySelector("#matikkaPalaute");

const tehtaviaYossa = [1, 1, 1, 2, 3, 4];

// Yöstä 3 alkaen käytetään samoja yhtälöitä.

const matikanTehtavat = [
    [
        { yhtalo: "x + 4 = 11", vastaus: 7 },
        { yhtalo: "x − 3 = 6", vastaus: 9 },
        { yhtalo: "x + 7 = 12", vastaus: 5 },
        { yhtalo: "x − 5 = 3", vastaus: 8 },
        { yhtalo: "x + 9 = 13", vastaus: 4 }
    ],
    [
        { yhtalo: "2x + 3 = 15", vastaus: 6 },
        { yhtalo: "3x + 7 = 22", vastaus: 5 },
        { yhtalo: "4x + 2 = 30", vastaus: 7 },
        { yhtalo: "5x + 4 = 19", vastaus: 3 },
        { yhtalo: "3x + 5 = 17", vastaus: 4 }
    ],
    [
        { yhtalo: "3x − 4 = −10", vastaus: -2 },
        { yhtalo: "4x − 7 = 17", vastaus: 6 },
        { yhtalo: "5x − 3 = −18", vastaus: -3 },
        { yhtalo: "2x − 9 = 1", vastaus: 5 },
        { yhtalo: "6x − 8 = −14", vastaus: -1 }
    ]
];

let ratkaistujaTehtavia = 0;
let matikanVaihtoehdot = [];
let matikanTehtava;
let matikkaPalautettu = false;

// Kamerat

const kameraKuva = document.querySelector("#kameraKuva");
const kameranNimi = document.querySelector("#kameranNimi");
const kameraNapit = document.querySelectorAll(".kameraValinnat button");

let valittuKamera = kameraNapit[0];

// Käytävän viholliset

const tarkastaja = {
    nimi: "Kelan tarkastaja",
    repliikki: "Sinulle on maksettu liikaa asumistukea.",
    jumpscareKuva: "kuvat/jumpscaret/kelanTarkastajaUusi.png",
    tunnus: "tarkastaja",
    reitti: ["06", "05", "04", "01"],
    arvontavali: 3,
    alkupaikka: 0
};

const vuokraisanta = {
    nimi: "Vuokraisäntä",
    repliikki: "Vuokra nousee ensi kuussa.",
    jumpscareKuva: "kuvat/jumpscaret/vuokraisantaJumpscare.png",
    tunnus: "vuokraisanta",
    reitti: ["05", "04", "01"],
    arvontavali: 4,
    alkupaikka: -1
};

// Äänet

const taustaAani = document.querySelector("#taustaAani");
const avaintenAani = document.querySelector("#avaintenAani");
const tungPoistuuAani = document.querySelector("#tungPoistuuAani");
const askeltenAani = document.querySelector("#askeltenAani");
const jumpscareAani = document.querySelector("#jumpscareAani");

// Pelin mittarit

const peliHud = document.querySelector("#peliHud");
const psykoosiTeksti = document.querySelector("#psykoosi");
const psykoosiMittari = document.querySelector("#psykoosiMittari");
const tunkkaisuusTeksti = document.querySelector("#tunkkaisuus");
const tunkkaisuusMittari = document.querySelector("#tunkkaisuusMittari");

let psykoosi = 0;
let tunkkaisuus = 0;

// Triple T

const tungTungKuva = document.querySelector("#tungTungKuva");
let tungTungPaikalla = false;
let tungLahto = 0;

// Ovien tilat

let oikeaKiinni = false;
let vasenKiinni = false;

// Toimiston kuva ja Tung

function paivitaToimistonKuva() {

    //Ovet aukni

    let kuva = "ovet_auki.png";
    if (vasenKiinni && oikeaKiinni) {
        kuva = "ovet_kiinni.png";
    }
    else if (vasenKiinni) {
        kuva = "vasen_kiinni.png";
    }
    else if (oikeaKiinni) {
        kuva = "oikee_kiinni.png";
    }
    office.src = "kuvat/toimisto/" + kuva;

    //Ovi kii, Tung piilon

    tungTungKuva.hidden = peliOhi || oikeaKiinni || !tungTungPaikalla;
}

// Näppäinohjaimet

document.addEventListener("keydown", (event) => {
    if (event.repeat || peliOhi) {
        return;
    }

    const nappain = event.key.toLowerCase();

    //Q skippaa tunin

    if (nappain === "q") {
        ohitettujaTunteja++;
        paivitaKello();
        return;
    }

    //S kääntyy ympäris

    if (nappain === "s") {
        if (toimisto.hidden) {
            naytaPelinNakyma(toimisto);
        }
        else {
            naytaPelinNakyma(koneNakyma);
        }
        return;
    }

    //W kone aukni

    if (nappain === "w" && !koneNakyma.hidden) {
        avaaKone();
        return;
    }

    //Esc takas toimistooo

    if (nappain === "escape" && toimisto.hidden) {
        naytaPelinNakyma(toimisto);
        return;
    }

    //Kone aukni, ovet ja valot poies käytöst

    if (!ruutu.hidden) {
        return;
    }

    //Valot aukni ja poies E:llä

    if (nappain === "e") {
        valotPois = !valotPois;
        document.body.classList.toggle("valotPois", valotPois);
    }
    else if (nappain === "a") {

        //Vasen ovi aukni tai kii

        vasenKiinni = !vasenKiinni;
        paivitaToimistonKuva();
    }
    else if (nappain === "d") {

        //Oikee ovi aukni tai kii

        oikeaKiinni = !oikeaKiinni;

        //Tung lähtee hetkeen pääst

        if (oikeaKiinni && tungTungPaikalla && tungLahto === 0) {
            tungLahto = pelisekunnit + lahtoViive;
        }
        paivitaToimistonKuva();
    }
});

// Näytetään vain valittu ruutu

function naytaPelinNakyma(nakyma) {
    const ruudut = [paavalikko, yoInfo, toimisto, koneNakyma, ruutu, gameOver, yoSelvitty];
    for (const pelinRuutu of ruudut) {
        pelinRuutu.hidden = pelinRuutu !== nakyma;
    }
    peliHud.hidden = peliOhi;
    katsoKonetta.hidden = peliOhi;
    document.body.classList.toggle("omaAuki", !ruutu.hidden);

    if (nakyma === toimisto) {
        paivitaToimistonKuva();
    }
}

//Napist katotaan koneeseen päin

katsoKonetta.addEventListener("click", () => {
    naytaPelinNakyma(koneNakyma);
});

//Napist takas toimistooo

document.querySelector("#takaisinToimistoon").addEventListener("click", () => {
    naytaPelinNakyma(toimisto);
});

//Kone aukni suoraan työpöydälle

function avaaKone() {
    naytaPelinNakyma(ruutu);
    naytaKoneenNakyma(tyopoyta, "Työpöytä");
}

//Myös kuvaa klikkaamal kone aukni

tietokone.addEventListener("click", avaaKone);

//Sovellukset kii, tietokoneen kuva näkyviin

document.querySelector("#poistuKoneelta").addEventListener("click", () => {
    naytaPelinNakyma(koneNakyma);
});

// Tietokoneen näkymät

function naytaKoneenNakyma(nakyma, otsikko) {
    tyopoyta.hidden = nakyma !== tyopoyta;
    tyopoytaNappi.hidden = nakyma === tyopoyta;
    oma.hidden = nakyma !== oma;
    kamerat.hidden = nakyma !== kamerat;
    koneenOtsikko.textContent = otsikko;
    koneenOtsikko.focus();
}

//Sovelluksest takas työpöydälle

tyopoytaNappi.addEventListener("click", () => {
    naytaKoneenNakyma(tyopoyta, "Työpöytä");
});

//Kamerit aukinais

kameraNappi.addEventListener("click", () => {
    naytaKoneenNakyma(kamerat, "Kamerat");
});

//Matikat aukni

omaNappi.addEventListener("click", () => {
    naytaKoneenNakyma(oma, "oma.metropolia");
});

// Kameran vaihto

function vaihdaKamera(nappi) {

    //Valitu kamera korostuu

    valittuKamera.setAttribute("aria-pressed", "false");
    valittuKamera = nappi;
    valittuKamera.setAttribute("aria-pressed", "true");

    kameranNimi.textContent = valittuKamera.textContent;
    paivitaKamerakuva();
}

//Samal tavalla vaihto jokaselle kamerinapille

for (const nappi of kameraNapit) {
    nappi.addEventListener("click", () => {
        vaihdaKamera(nappi);
    });
}

//Arvotaan lasku mitä ei oo tehty

function arvoMatikanTehtava() {
    const numero = Math.floor(Math.random() * matikanVaihtoehdot.length);
    matikanTehtava = matikanVaihtoehdot.splice(numero, 1)[0];
    matikanYhtalo.textContent = matikanTehtava.yhtalo;
    matikanEteneminen.textContent = "Tehtävä " + (ratkaistujaTehtavia + 1) + " / " + tehtaviaYossa[yo - 1];
}

//Tarkistetaan palautettu vastaus

matikkaLomake.addEventListener("submit", (event) => {
    event.preventDefault();
    if (peliOhi || matikkaPalautettu || ruutu.hidden || oma.hidden) {
        return;
    }

    paivitaKello();
    if (peliOhi) {
        return;
    }

    if (matikanVastaus.valueAsNumber !== matikanTehtava.vastaus) {
        matikanVastaus.setAttribute("aria-invalid", "true");
        matikkaPalaute.textContent = "Väärä vastaus. Kokeile uudelleen.";
        return;
    }

    ratkaistujaTehtavia++;
    matikanVastaus.removeAttribute("aria-invalid");

    //Oikein meni, seuraava lasku jos niit on jäljel

    if (ratkaistujaTehtavia < tehtaviaYossa[yo - 1]) {
        arvoMatikanTehtava();
        matikanVastaus.value = "";
        matikkaPalaute.textContent = "Oikein! Tässä seuraava tehtävä.";
        matikanVastaus.focus();
        return;
    }

    //Kaikki tehty, vastauskenttä lukkoo

    matikkaPalautettu = true;
    matikanVastaus.readOnly = true;
    matikkaPalautus.disabled = true;
    matikkaPalaute.textContent = "Kaikki tehtävät palautettu ajallaan.";
});

//Tallennetaa mihin yöhön päästiin

function tallennaYo() {
    try {
        localStorage.setItem("opiskelijaYo", yo);
    }
    catch {

        // Yötä voi jatkaa samassa välilehdessä.

    }
}

//Ohjeruutu ennen ku yö alkaa

function naytaYoInfo() {
    jumpscareAani.pause();
    yonAsetukset = yot[yo - 1];
    yoInfoNumero.textContent = "Yö " + yo;
    yoInfoTeksti.textContent = yonAsetukset.teksti;

    naytaPelinNakyma(yoInfo);
    yoInfo.scrollTop = 0;
    yoInfoOtsikko.focus({ preventScroll: true });
}

//Aloitus ja uus yritys menee ohjeisiin

aloitaPeli.addEventListener("click", naytaYoInfo);
yritaUudelleen.addEventListener("click", naytaYoInfo);

//Demossa suoraa lehtijuttuihin

demoYksi.addEventListener("click", () => {
    naytaVoittoruutu(5, true);
});

function naytaBonusDemo() {
    naytaVoittoruutu(6, true);
}

demoKaksi.addEventListener("click", naytaBonusDemo);

//Alotetaan uusiks yöst yks

aloitaAlusta.addEventListener("click", () => {
    yo = 1;
    tallennaYo();
    naytaYoInfo();
});

//Kello, ovet ja valot alkuasentoo

function nollaaYonTila() {
    pelisekunnit = 0;
    ohitettujaTunteja = 0;
    peliYo.textContent = "Yö " + yo;
    peliKello.textContent = "12 AM";

    valotPois = false;
    oikeaKiinni = false;
    vasenKiinni = false;

    //Tyhjennetää vastaus ja arvotaan uus lasku

    matikkaPalautettu = false;
    matikkaLomake.reset();
    matikanVastaus.readOnly = false;
    matikanVastaus.removeAttribute("aria-invalid");
    matikkaPalautus.disabled = false;
    matikkaPalaute.textContent = "";
    ratkaistujaTehtavia = 0;
    const tehtavataso = Math.min(yo, matikanTehtavat.length);
    matikanVaihtoehdot = matikanTehtavat[tehtavataso - 1].filter(tehtava => tehtava !== matikanTehtava);
    arvoMatikanTehtava();

    //Tung pois ja mittarit nollaan

    tungTungPaikalla = false;
    tungLahto = 0;
    jumpscare.classList.remove("ihmisJumpscare");
    psykoosi = 0;
    tunkkaisuus = 0;
    paivitaMittarit();

    //Viholiset lähtöpaikoille ja eka kamera päälle

    for (const vihollinen of [tarkastaja, vuokraisanta]) {
        vihollinen.paikka = vihollinen.alkupaikka;
        vihollinen.lahto = 0;
        vihollinen.seuraavaAskel = vihollinen.arvontavali;
    }
    vaihdaKamera(kameraNapit[0]);
}

//Ohjeet kii, kello ja taustaääni käyntii

aloitaYo.addEventListener("click", async () => {
    await tuloksenTallennus;
    if (yoInfo.hidden) {
        return;
    }

    nollaaYonTila();
    peliOhi = false;
    naytaPelinNakyma(toimisto);
    katsoKonetta.focus();

    yonAlku = performance.now();
    soitaAani(taustaAani, 0.14);
    peliAjastin = setInterval(paivitaPeli, 1000);
});

//Ääni alus uudestaan oikeel voimakkuudel

function soitaAani(aani, voimakkuus) {
    aani.volume = voimakkuus;
    aani.currentTime = 0;
    aani.play().catch(() => {

        // Peli jatkuu, vaikka selain estäisi äänen.

    });
}

//Tung tulee tai lähtee ja psykoosi muuttuu

function paivitaPsykoosi() {

    //Valot poies, Tung arpoo tuplasti useemmin

    let arvontavali = 12;
    if (valotPois) {
        arvontavali = 6;
    }

    if (tungLahto > 0 && pelisekunnit >= tungLahto) {
        tungLahto = 0;
        tungTungPaikalla = false;
        paivitaToimistonKuva();
        soitaAani(tungPoistuuAani, 0.5);
    }
    else if (!tungTungPaikalla && !oikeaKiinni && pelisekunnit % arvontavali === 0 && arvoLiike(yonAsetukset.tung)) {
        tungTungPaikalla = true;
        paivitaToimistonKuva();
    }

    if (tungTungPaikalla && tungLahto === 0) {
        psykoosi += yonAsetukset.psykoosi;
    }
    else {
        psykoosi -= 1;
    }

    psykoosi = Math.max(0, Math.min(100, psykoosi));
}

// Tunkkaisuus nousee ovien ollessa kiinni

function paivitaTunkkaisuus() {
    if (vasenKiinni && oikeaKiinni) {
        tunkkaisuus += 5;
    }
    else if (vasenKiinni || oikeaKiinni) {
        tunkkaisuus += 2;
    }
    else {
        tunkkaisuus -= 5;
    }

    tunkkaisuus = Math.max(0, Math.min(100, tunkkaisuus));
}

//Uudet prosetit ja palkit ruudulle

function paivitaMittarit() {
    psykoosiTeksti.textContent = psykoosi;
    psykoosiMittari.value = psykoosi;
    tunkkaisuusTeksti.textContent = tunkkaisuus;
    tunkkaisuusMittari.value = tunkkaisuus;
}

// Vihollisten liikkuminen

const lahtoViive = 2;

//Arvotaan 1–20 ja verrataan vaikeustasoon

function arvoLiike(vaikeus) {
    const luku = Math.floor(Math.random() * 20) + 1;
    return luku <= vaikeus;
}

//Ovella joko torjutaan viholine tai hävitään

function vihollinenOvella(vihollinen) {
    if (vihollinen.lahto > 0) {
        if (pelisekunnit < vihollinen.lahto) {
            return;
        }

        //Torjuttu viholine palaa lähtöpaikkaan

        vihollinen.paikka = vihollinen.alkupaikka;
        vihollinen.lahto = 0;
        vihollinen.seuraavaAskel = pelisekunnit + yonAsetukset.ovella * 2 + 4;
        soitaAani(askeltenAani, 0.55);
        return;
    }

    if ((vihollinen === tarkastaja && valotPois) || (vihollinen === vuokraisanta && vasenKiinni)) {
        vihollinen.lahto = pelisekunnit + lahtoViive;
    }
    else if (pelisekunnit >= vihollinen.seuraavaAskel) {
        lopetaPeli(vihollinen.nimi, vihollinen.jumpscareKuva, vihollinen.repliikki);
    }
}

//Viholine etenee reitillä jos arvonta osuu

function liikutaVihollista(vihollinen, toinenVihollinen, vaikeus) {
    const kamera = vihollinen.reitti[vihollinen.paikka];

    if (kamera === "01") {
        vihollinenOvella(vihollinen);
        return;
    }

    if (pelisekunnit < vihollinen.seuraavaAskel) {
        return;
    }

    vihollinen.seuraavaAskel = pelisekunnit + vihollinen.arvontavali;
    if (!arvoLiike(vaikeus)) {
        return;
    }

    // Odotetaan, jos seuraava kamera on varattu.

    const seuraavaPaikka = vihollinen.paikka + 1;
    const seuraavaKamera = vihollinen.reitti[seuraavaPaikka];
    if (seuraavaKamera === toinenVihollinen.reitti[toinenVihollinen.paikka]) {
        return;
    }

    vihollinen.paikka = seuraavaPaikka;

    if (seuraavaKamera === "01") {
        vihollinen.seuraavaAskel = pelisekunnit + yonAsetukset.ovella;
    }

    if (vihollinen === vuokraisanta && vihollinen.paikka > 0) {
        soitaAani(avaintenAani, 0.6);
    }
}

//Kamerille oikee kuva ja kuvan kuvaus

function paivitaKamerakuva() {
    const numero = valittuKamera.dataset.kamera;

    let kuvatiedosto = "kuvat/kamerat/kamera" + numero;
    let kuvanKuvaus = valittuKamera.textContent;

    //Viholine näkkyy kamerassa

    for (const vihollinen of [tarkastaja, vuokraisanta]) {
        if (vihollinen.reitti[vihollinen.paikka] === numero) {
            kuvatiedosto += "-" + vihollinen.tunnus;
            kuvanKuvaus += ", " + vihollinen.nimi;
            break;
        }
    }

    kuvatiedosto += ".png";
    if (kameraKuva.getAttribute("src") !== kuvatiedosto) {
        kameraKuva.src = kuvatiedosto;
        kameraKuva.alt = kuvanKuvaus;
    }
}

//Joka sekunti kellon, mittarien ja viholisten päivitys

function paivitaPeli() {
    paivitaKello();
    if (peliOhi) {
        return;
    }

    pelisekunnit++;
    paivitaPsykoosi();
    paivitaTunkkaisuus();
    paivitaMittarit();

    if (psykoosi >= 100) {
        lopetaPeli("PSYKOOSI 100 %", "kuvat/jumpscaret/tungTungJumpscare.png");
        return;
    }
    if (tunkkaisuus >= 100) {
        lopetaPeli("TUNKKAISUUS 100 %");
        return;
    }

    liikutaVihollista(tarkastaja, vuokraisanta, yonAsetukset.tarkastaja);
    if (!peliOhi) {
        liikutaVihollista(vuokraisanta, tarkastaja, yonAsetukset.isanta);
        paivitaKamerakuva();
    }
}

// Yksi pelitunti kestää minuutin

function paivitaKello() {
    const tunnit = Math.floor((performance.now() - yonAlku) / 60000) + ohitettujaTunteja;

    if (tunnit >= 6) {
        peliKello.textContent = "6 AM";
        if (matikkaPalautettu) {
            voitaPeli();
        }
        else {
            lopetaPeli("MATIKAN PALAUTUS MYÖHÄSSÄ");
        }
    }
    else if (tunnit === 0) {
        peliKello.textContent = "12 AM";
    }
    else {
        peliKello.textContent = tunnit + " AM";
    }
}

//Ajastin ja pelin äänet poies

function pysaytaPeli() {
    peliOhi = true;
    clearInterval(peliAjastin);
    for (const aani of [taustaAani, avaintenAani, tungPoistuuAani, askeltenAani]) {
        aani.pause();
    }

    document.body.classList.remove("valotPois");
}

//Oikeesta voitosta tulos talteen ja seuraava yö auki

function voitaPeli() {
    pysaytaPeli();
    tuloksenTallennus = tallennaTulos("voitto", voitonTallennus);
    const selvittyYo = yo;
    if (yo < yot.length) {
        yo++;
        tallennaYo();
    }
    naytaVoittoruutu(selvittyYo);
}

//Sama voittoruutu pelissä ja demossa

function naytaVoittoruutu(selvittyYo, demo = false) {
    if (demo) {
        voitonTallennus.hidden = true;
    }

    const valmistui = selvittyYo === 5;
    const bonusSelvitty = selvittyYo === 6;
    const naytaLehti = valmistui || bonusSelvitty;
    yoSelvitty.classList.toggle("sanomalehti", naytaLehti);
    lehtiYlapalkki.hidden = !naytaLehti;
    lehtiKuva.hidden = !naytaLehti;
    lehtiNosto.hidden = !naytaLehti;
    lehtiPainos.textContent = "Yö " + selvittyYo + " / 06.00";
    bonusKysymys.hidden = !valmistui;
    seuraavaYo.hidden = bonusSelvitty;
    seuraavaYo.onclick = naytaYoInfo;
    seuraavaYo.textContent = "Seuraava yö";
    palaaVoitostaValikkoon.textContent = "Päävalikkoon";

    if (valmistui) {
        voittoOtsikko.textContent = "Viisi yötä valvonut opiskelija valmistui";
        voittoTeksti.textContent = "Viimeinen matikan tehtävä palautui ennen aamukuutta ja tutkintotodistus tuli sähköpostiin. Ainoa työpaikka löytyi kaupan kassalta. Ensimmäinen vuoro alkaa huomenna kello kuusi.";
        lehtiKuva.src = "kuvat/loput/kaupan-kassa.jpg";
        lehtiKuva.alt = "Valmistunut opiskelija kaupan kassalla";
        lehtiNosto.textContent = "Aamuvuoro klo 6";
        seuraavaYo.textContent = "Jatka kuudennelle yölle";
        palaaVoitostaValikkoon.textContent = "Lopeta tähän";
        bonusKysymys.textContent = "Haluatko jatkaa kuudennelle yölle?";
        if (demo) {
            bonusKysymys.textContent = "Haluatko nähdä myös kuudennen yön lopun?";
            seuraavaYo.textContent = "Näytä yön 6 loppu";
            seuraavaYo.onclick = naytaBonusDemo;
        }
    }
    else if (bonusSelvitty) {
        voittoOtsikko.textContent = "Kuudes yö toi vakiduunin";
        voittoTeksti.textContent = "Bonusyöstä selvinnyt valmistunut sai vakituisen ohjelmistokehittäjän paikan. Palkka on 4 800 euroa kuussa ja työ alkaa vasta yhdeksältä. Ensimmäistä kertaa viikkoon herätyskellon sai laittaa pois päältä.";
        lehtiKuva.src = "kuvat/loput/softaduuni.jpg";
        lehtiKuva.alt = "Valmistunut opiskelija ohjelmistokehittäjän työpisteellä";
        lehtiNosto.textContent = "4 800 €/kk";
    }
    else {
        voittoOtsikko.textContent = "6 AM";
        voittoTeksti.textContent = "Tehtävä palautettu. Yö " + selvittyYo + " selvitty.";
    }

    naytaPelinNakyma(yoSelvitty);
    if (naytaLehti) {
        voittoOtsikko.focus();
    }
    else {
        seuraavaYo.focus();
    }
}

// Jumpscare ja Game Over

async function lopetaPeli(syy, kuva, repliikki = "") {
    pysaytaPeli();
    tuloksenTallennus = tallennaTulos("havio", havionTallennus);
    gameOverSyy.textContent = syy;
    gameOverRepliikki.textContent = repliikki;
    gameOverRepliikki.hidden = !repliikki;

    if (!kuva) {
        naytaGameOver();
        return;
    }

    naytaPelinNakyma(toimisto);
    jumpscare.src = kuva;

    try {
        await jumpscare.decode();
    }
    catch {
        naytaGameOver();
        return;
    }
    jumpscare.hidden = false;
    soitaAani(jumpscareAani, 0.65);

    let kesto = 400;
    if (repliikki) {
        jumpscare.classList.add("ihmisJumpscare");
        jumpscareTeksti.textContent = repliikki;
        jumpscareTeksti.hidden = false;
        kesto = 1300;
    }
    setTimeout(naytaGameOver, kesto);
}

//Jumpscare piiloon ja häviöruutu näkyvii

function naytaGameOver() {
    jumpscare.hidden = true;
    jumpscareTeksti.hidden = true;
    naytaPelinNakyma(gameOver);
    palaaValikkoon.focus();
}

//Valikkoon ku tuloksen tallennus on valmis

async function palaaPaavalikkoon() {
    jumpscareAani.pause();
    await tuloksenTallennus;
    naytaPelinNakyma(paavalikko);
    paivitaAloitusNapit();
    aloitaPeli.focus();

    haeTulokset();
}

//Voitosta ja häviöst pääsee samaan valikkoon

palaaValikkoon.addEventListener("click", palaaPaavalikkoon);
palaaVoitostaValikkoon.addEventListener("click", palaaPaavalikkoon);

// Tulosten tallennus

async function tallennaTulos(tulos, palaute) {
    if (!peliPalvelimella) {
        return;
    }

    palaute.hidden = false;
    palaute.textContent = "Tallennetaan tulosta…";
    const yritys = {
        tulos: tulos,
        kesto: Math.min(360, Math.floor((performance.now() - yonAlku) / 1000)),
        matikkaPalautettu: matikkaPalautettu,
        testipeli: ohitettujaTunteja > 0
    };

    const vastaus = await fetch("/api/tulokset", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(yritys),
        signal: AbortSignal.timeout(5000)
    }).catch(() => null);

    if (vastaus && vastaus.ok) {
        palaute.textContent = "Tulos tallennettu.";
    }
    else {
        palaute.textContent = "Tuloksen tallennus epäonnistui.";
    }
}

// Viimeisimmät pelit päävalikkoon

async function haeTulokset() {
    if (!peliPalvelimella) {
        return;
    }

    tuloshistoria.hidden = false;
    tulostenTila.hidden = false;
    tulostenTila.textContent = "Haetaan tuloksia…";
    tulosLista.hidden = true;

    try {
        const vastaus = await fetch("/api/tulokset", {
            cache: "no-store",
            signal: AbortSignal.timeout(5000)
        });
        if (!vastaus.ok) {
            tulostenTila.textContent = "Tulosten haku epäonnistui.";
            return;
        }

        const tulokset = await vastaus.json();
        tulosLista.textContent = "";
        if (tulokset.length === 0) {
            tulostenTila.textContent = "Ei vielä tallennettuja pelejä.";
            return;
        }

        for (const yritys of tulokset) {
            const rivi = document.createElement("li");
            let teksti = "Häviö";
            if (yritys.tulos === "voitto") {
                teksti = "Voitto";
            }
            teksti += " · " + yritys.kesto + " s";

            if (yritys.matikkaPalautettu) {
                teksti += " · Matikka palautettu";
            }
            if (yritys.testipeli) {
                teksti += " · Testipeli";
            }
            rivi.textContent = teksti;
            tulosLista.append(rivi);
        }

        tulostenTila.hidden = true;
        tulosLista.hidden = false;
    }
    catch {
        tulostenTila.textContent = "Tulosten haku epäonnistui.";
    }
}

//Aloitusnapissa se yö mist jatketaan

function paivitaAloitusNapit() {
    aloitaPeliTeksti.textContent = "Aloita yö " + yo;
    aloitaAlusta.hidden = yo === 1;
}

//Täytetään päävalikko ku sivu aukee

paivitaAloitusNapit();
haeTulokset();
