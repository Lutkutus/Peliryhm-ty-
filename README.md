# Five Nights as Opiskelija

Metropolian webkehityskurssin selainpeli. Sulla on matikan deadline aamukuudelta, joten vedät allnighterin. Palauta yön tehtävät OMAssa ja selviä hengissä kuuteen asti. Matikkatehtävät ja koulusta valmistuminen liittyvät YK:n hyvän koulutuksen tavoitteeseen.

## Pelaaminen

Pelissä on viisi yötä ja vaikeampi kuudes bonusyö. Yksi yö kestää kuusi minuuttia. Matikkatehtävät arvotaan, ja myöhempinä öinä niitä on enemmän. Skibidi News kertoo, miten opiskelijalle käy öiden 5 ja 6 jälkeen.

- S kääntää katseen. W avaa tietokoneen, kun katsot sitä. Työpöydällä on matikka ja viisi kameraa. Esc vie takaisin huoneeseen.
- A vaihtaa vasemman oven tilaa ja torjuu vuokraisännän. D vaihtaa oikean oven tilaa ja torjuu Tungin. E vaihtaa valojen tilaa. Sammuta valot tarkastajan tullessa ovelle. Torjuttu tarkastaja palaa ulko-ovelle CAM 6:een.
- Tung voi ilmestyä oikean oven ollessa auki. Arvonta tehdään 6 sekunnin välein pimeässä ja 12 sekunnin välein valot päällä. Tung nostaa psykoosia ja kiinni olevat ovet tunkkaisuutta. Molemmat ovet kiinni tunkkaisuus nousee nopeammin. Häviät, jos jompikumpi mittari täyttyy.

Demo – näytä loput avaa sanomalehdet suoraan päävalikosta muuttamatta etenemistä tai tuloshistoriaa. Q skippaa pelissä tunnin testausta varten.

## Tiimi

Tiio Vossi, Juho Mäki ja Amit Aryal.

Tiio vastasi pääosin pelin toteutuksesta. Pelin kuvat on tehty tekoälyllä.

Viimeinen commit vähän myöhässä, sillä oli ongelmia committaamisessa.

## Käytetyt teknologiat

- HTML, CSS ja vanilla JavaScript hoitavat käyttöliittymän, pelilogiikan ja yötilanteen tallennuksen selaimeen.
- Python, Flask ja SQLite hoitavat palvelimen ja tuloshistorian. Selain ja Flask vaihtavat tuloksia HTTP-rajapinnan kautta JSON-muodossa. Päävalikossa näkyvät viisi uusinta tulosta.

## Pelin avaaminen

Avaa peli osoitteessa 'https://peliryhm-ty.onrender.com'. 
