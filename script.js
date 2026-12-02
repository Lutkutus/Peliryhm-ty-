'use strict';

// Toimisto elementsit

const office = document.querySelector("#office");
const tietokone = document.querySelector("#tietokone");
const toimisto = document.querySelector("#toimisto");

// Tietokone elementsit

const ruutu = document.querySelector("#ruutu");
const hakemukset = document.querySelector("#hakemukset");
const tyopoyta = document.querySelector("#tyopoyta");
const kamerat = document.querySelector("#kamerat")
const koneNakyma = document.querySelector("#koneNakyma");

// Psykoosi ja triple T

const tungTungKuva = document.querySelector("#tungTungKuva");
const psykoosiTeksti = document.querySelector("#psykoosi");
const psykoosiMittari = document.querySelector("#psykoosiMittari");

let tungTungPaikalla = false;
let psykoosi = 0;

// Ovien tilantets

let oikeaKiinni = false;
let vasenKiinni = false;

// Päivitetää toimiston kuvaa

function paivitaOvet() {
    if (vasenKiinni && oikeaKiinni) {
        office.src = "kuvat/ovet_kiinni.png";
    }
    else if (vasenKiinni) {
        office.src = "kuvat/vasen_kiinni.png";
    }
    else if (oikeaKiinni) {
        office.src = "kuvat/oikee_kiinni.png";
    }
    else {
        office.src = "kuvat/ovet_auki.png";
    }
    if (vasenKiinni) {
        tungTungPaikalla = false;
    }
    tungTungKuva.hidden = !tungTungPaikalla || vasenKiinni;
}

// Ovien avaus ja kiinni laitto

document.addEventListener("keydown", (event) => {
    if (event.repeat || !ruutu.hidden) {
        return;
    }

    if (event.key.toLowerCase() === "d") {
        vasenKiinni = !vasenKiinni;
        paivitaOvet();
    }

    if (event.key.toLowerCase() === "a") {
        oikeaKiinni = !oikeaKiinni;
        paivitaOvet();
    }
});

// Katsotaan tietokonetta

document.querySelector("#katsoKonetta").addEventListener("click", () => {
    toimisto.hidden = true;
    koneNakyma.hidden = false;
});

// Takaisin toimistoon

document.querySelector("#takaisinToimistoon").addEventListener("click", () => {
    koneNakyma.hidden = true;
    toimisto.hidden = false;
});

// Avaus tietokoneen

tietokone.addEventListener("click", () => {
    koneNakyma.hidden = true;
    ruutu.hidden = false;
    naytaNakyma("tyopoyta");
});

// Tietokoneen poistumis

document.querySelector("#poistuKoneelta").addEventListener("click", () => {
    ruutu.hidden = true;
    koneNakyma.hidden = false;
});

// Vaihetaa tietokoneen näkymää

function naytaNakyma(nakyma) {
    tyopoyta.hidden = nakyma !== "tyopoyta";
    kamerat.hidden = nakyma !== "kamerat";
    hakemukset.hidden = nakyma !== "hakemukset";
}

// Kameroide avaus

document.querySelector("#kameraNappi").addEventListener("click", () => {
    naytaNakyma("kamerat");
});

// Hakemuksien avaus

document.querySelector("#hakemusNappi").addEventListener("click", () => {
    naytaNakyma("hakemukset");
});

// Alotustilane

paivitaOvet();
ruutu.hidden = true;
toimisto.hidden = false;
koneNakyma.hidden = true;

// Valojen flickerin randomil


function flickerValo() {
    // Satunnainen tauko 3–8 sekuntia
    let viive = Math.random() * 5000 + 3000;

    setTimeout(() => {
        // Arvotaan 3–6 välähdystä
        let valahdykset = Math.floor(Math.random() * 4) + 3;
        let laskuri = 0;

        function valahdys() {
            if (laskuri >= valahdykset) {
                office.classList.remove("flicker");
                tietokone.classList.remove("flicker");

                flickerValo();
                return;
            }

            // Valo kirkastuu
            office.classList.add("flicker");
            tietokone.classList.add("flicker");

            let kirkasAika = Math.random() * 250 + 100;

            setTimeout(() => {
                // Valo himmenee
                office.classList.remove("flicker");
                tietokone.classList.remove("flicker");

                laskuri++;

                let pimeaAika = Math.random() * 350 + 100;

                setTimeout(valahdys, pimeaAika);
            }, kirkasAika);
        }

        valahdys();

    }, viive);
}

flickerValo();

// Psykoosia

const tungTungAjastin = setInterval(() => {

    if (!tungTungPaikalla && !vasenKiinni) {
        if (Math.random() < 0.05) {
            tungTungPaikalla = true;
        }
    }

    if (tungTungPaikalla && !vasenKiinni) {
        psykoosi += 4;
    } else {
        psykoosi -= 1;
    }

    psykoosi = Math.max(0, Math.min(100, psykoosi));

    psykoosiTeksti.textContent = psykoosi;
    psykoosiMittari.value = psykoosi;

    paivitaOvet();

    if (psykoosi >= 100) {
        clearInterval(tungTungAjastin);
        alert("TUNG TUNG TUNG SAHUR - GAME OVER");
        location.reload();
    }

}, 1000);