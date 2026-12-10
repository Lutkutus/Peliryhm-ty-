# Five Nights as Opiskelija

Metropolian webkehityskurssin selainpeli. Palauta matikan tehtävät ennen kello kuutta ja selviä yöstä tarkkailemalla kameroita, torjumalla vihollisia ja tuulettamalla kämppää. Pelissä on viisi yötä ja bonusyö.

Peli liittyy YK:n hyvän koulutuksen tavoitteeseen sillä, et sun pitää tehä sun matikanläksyt ajoissa ja olla hyvä opiskelija.

## Tiimi ja työnjako

To Be Fair, käytin tutoriaaleja aik paljon tätä tehdessäni t: Tiio
Tiimi: Tiio Vossi, Juho Mäki ja Amit Aryal
Suurin osa työstä Tiion tekemää.

## Käynnistys

Aja projektikansiossa PowerShellil.

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe app.py
```

Avaa selaimessa `http://127.0.0.1:5000`.

## Tekniikka ja tallennus

HTML, CSS ja vanilla JavaScript. Python ja Flask välittävät tulokset JSON-muodossa ja tallentavat ne SQLiteen.
