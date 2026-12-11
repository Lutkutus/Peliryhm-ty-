# Five Nights as Opiskelija

Pelin idea: Ole opiskelija. Sulla on OMAssa palautettava matikan tehtävä, jonka deadline on kuudelta aamuyöstä, joten vedät allnighterin. Pidä silmällä vuokraisäntääsi ja kelan tarkastajaa, joilla on vähäiset rahasi mielessä. Sinulla on myös järkyttävästi univajetta, joten joudut pitämään psykoosisi hallinnassa, jotta et sekoa. Selviä 5 yötä kello kuuteen ja myös mahdollisesti bonus yö 6 (todella vaikea).

Peli liittyy YK:n hyvän koulutuksen tavoitteeseen sillä, et sun pitää tehä sun matikanläksyt ajoissa ja olla hyvä opiskelija.

Pelin kuvat on tehty tekoälyllä, sillä minulla ei ollut aikaa duunata niitä paintissa (ne ois ollu aivan järkyttäviä).

En kerennyt tekemään peliin kunnon endingiä :(

## Tärkeimmät ominaisuudet ja toiminnallisuus

- Pelissä on viisi yötä ja vaikeampi kuudes bonusyö. Yksi yö kestää kuusi minuuttia. Selviät yöstä, jos pysyt hengissä ja palautat kaikki yön matikan tehtävät ennen klo 6.
- Tietokoneen työpöydältä saa auki matikan ja valvontakamerat. Matikan tehtävät arvotaan, ja myöhempinä öinä niitä on enemmän. Kameroista näkee, missä vuokraisäntä ja Kelan tarkastaja liikkuvat.
- Vihollisilla on omat torjuntakeinot. Sulje vasen ovi (**A**) vuokraisännälle ja oikea ovi (**D**) Tungille. Sammuta valot (**E**), kun Kelan tarkastaja on ovella.
- Tung nostaa psykoosimittaria tuijottamalla. Kiinni olevat ovet nostavat tunkkaisuutta, ja molemmat ovet kiinni mittari nousee nopeammin. Peli päättyy, jos jompikumpi mittari täyttyy.
- Avattu yö jää selaimen muistiin. Kun peli pyörii Flaskilla, päävalikossa näkyvät myös palvelimelle tallennetut viimeisimmät pelitulokset.

## Tiimi ja työnjako

To Be Fair, käytin tutoriaaleja aik paljon tätä tehdessäni t: Tiio.
Tiimi: Tiio Vossi, Juho Mäki ja Amit Aryal

## Käytetyt teknologiat

- **HTML ja CSS** tekevät pelin ruudut, ulkoasun ja asettelun eri näytöille.
- **Vanilla JavaScript** hoitaa ohjaimet, kellon, viholliset, matikan ja näkymien vaihdot. Avattu yö tallentuu selaimen `localStorage`-muistiin.
- **Python ja Flask** hoitavat palvelimen. Selain lähettää ja hakee pelituloksia HTTP-rajapinnasta JSON-muodossa, ja tulokset tallennetaan **SQLiteen**.

## Käynnistys

### Flask ja pelitulosten tallennus

Flask käynnistää pelin ja pelitulosten tallennuksen. Asenna Flask ajamalla ensimmäinen komento projektikansion PowerShellissä. Käynnistä peli toisella komennolla.

```powershell
python -m pip install "Flask>=3.1,<4"
python app.py
```

Avaa selaimessa [http://127.0.0.1:5000](http://127.0.0.1:5000).

### Testaus VS Coden Live Serverillä

1. Avaa projektikansio VS Codessa ja asenna **Live Server** -laajennus, jos sitä ei vielä ole.
2. Avaa `index.html` ja paina alareunasta **Go Live**. Peli aukeaa selaimeen.
