import sqlite3
from contextlib import closing
from pathlib import Path

from flask import Flask, abort, jsonify, request, send_from_directory


PROJEKTIKANSIO = Path(__file__).resolve().parent
app = Flask(__name__, static_folder=None)
app.config["TULOSTIETOKANTA"] = PROJEKTIKANSIO / "data" / "tulokset.sqlite3"


def avaa_tietokanta():
    polku = Path(app.config["TULOSTIETOKANTA"])
    polku.parent.mkdir(parents=True, exist_ok=True)
    yhteys = sqlite3.connect(polku)
    yhteys.row_factory = sqlite3.Row
    yhteys.execute("""
        CREATE TABLE IF NOT EXISTS tulokset (
            id INTEGER PRIMARY KEY,
            tulos TEXT NOT NULL,
            kesto INTEGER NOT NULL,
            matikka_palautettu INTEGER NOT NULL,
            testipeli INTEGER NOT NULL
        )
    """)
    return yhteys


@app.get("/")
@app.get("/<tiedosto>")
def pelin_tiedosto(tiedosto="index.html"):
    if tiedosto not in ("index.html", "style.css", "script.js"):
        abort(404)
    return send_from_directory(PROJEKTIKANSIO, tiedosto)


@app.get("/<kansio>/<path:tiedosto>")
def pelin_media(kansio, tiedosto):
    if kansio not in ("kuvat", "aanet"):
        abort(404)
    return send_from_directory(PROJEKTIKANSIO / kansio, tiedosto)


@app.get("/api/tulokset")
def hae_tulokset():
    with closing(avaa_tietokanta()) as yhteys:
        rivit = yhteys.execute("SELECT * FROM tulokset ORDER BY id DESC LIMIT 5").fetchall()

    tulokset = []
    for rivi in rivit:
        tulokset.append({
            "tulos": rivi["tulos"],
            "kesto": rivi["kesto"],
            "matikkaPalautettu": bool(rivi["matikka_palautettu"]),
            "testipeli": bool(rivi["testipeli"]),
        })
    return jsonify(tulokset)


@app.post("/api/tulokset")
def tallenna_tulos():
    tiedot = request.get_json(silent=True)
    if not isinstance(tiedot, dict):
        return jsonify(virhe="Lähetä pelitulos JSON-muodossa."), 400

    tulos = tiedot.get("tulos")
    kesto = tiedot.get("kesto")
    matikka_palautettu = tiedot.get("matikkaPalautettu")
    testipeli = tiedot.get("testipeli")
    if tulos not in ("voitto", "havio"):
        return jsonify(virhe="Tuloksen pitää olla voitto tai häviö."), 400
    if type(kesto) is not int or not 0 <= kesto <= 360:
        return jsonify(virhe="Keston pitää olla kokonaisluku väliltä 0–360."), 400
    if type(matikka_palautettu) is not bool or type(testipeli) is not bool:
        return jsonify(virhe="Matikan palautuksen ja testipelin pitää olla true tai false."), 400
    if tulos == "voitto" and not matikka_palautettu:
        return jsonify(virhe="Voitto vaatii matikan palautuksen."), 400

    with closing(avaa_tietokanta()) as yhteys:
        yhteys.execute(
            "INSERT INTO tulokset (tulos, kesto, matikka_palautettu, testipeli) VALUES (?, ?, ?, ?)",
            (tulos, kesto, matikka_palautettu, testipeli),
        )
        yhteys.commit()

    return jsonify(tallennettu=True), 201


if __name__ == "__main__":
    app.run()
