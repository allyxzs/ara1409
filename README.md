# ARA 1409 · Star Chart Maker

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="84" alt="logo">

**Your sky, on one printable wheel.**

## What it does

Star Chart Maker computes local sidereal time for a latitude, longitude, date and UTC hour, then places 18 bright reference stars by altitude and azimuth — the data behind a printable planisphere-style chart, with compass directions and a zenith-centred plot position for each star.

- Real astronomy: Julian date, GMST/LST, hour angle, altitude/azimuth
- 18 bright stars with magnitude, compass point and chart x/y
- Trilingual EN/PT/ES interface, CLI and local JSON API

## Demo

`./bin/ara1409 demo` — deterministic, offline, fixed reference data:

```json
{
  "latitude": -23.55,
  "longitude": -46.63,
  "date": "2026-12-18",
  "hourUtc": 1,
  "julianDate": 2461392.5417,
  "lstHours": 3.67,
  "visibleCount": 11,
  "stars": [
    {
      "name": "Rigel",
      "mag": 0.13,
      "altitudeDeg": 62.68,
      "azimuthDeg": 59.69,
      "compass": "NE",
      "chartX": 0.26,
      "chartY": -0.15,
      "visible": true
    },
    {
      "name": "Achernar",
      "mag": 0.46,
      "altitudeDeg": 49.73,
      "azimuthDeg": 205.22,
      "compass": "SW",
      "chartX": -0.19,
      "chartY": 0.4,
      "visible": true
    },
    {
      "name": "Aldebaran",
      "mag": 0.86,
      "altitudeDeg": 47.68,
      "azimuthDeg": 20.08,
      "compass": "N",
      "chartX": 0.16,
      "chartY": -0.44,
      "visible": true
    },
    {
      "name": "Canopus",
      "mag": -0.74,
      "altitudeDeg": 47.51,
      "azimuthDeg": 143.98,
      "compass": "SE",
      "chartX": 0.28,
      "chartY": 0.38,
      "visible": true
    },
    {
      "name": "Sirius",
      "mag": -1.46,
      "altitudeDeg": 46.23,
      "azimuthDeg": 89.93,
      "compass": "E",
  … (full output: ./bin/ara1409 demo)
```

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Run it

```sh
./bin/ara1409 demo
./bin/ara1409 chart exemplo/observacao.json
./bin/ara1409 serve   # http://127.0.0.1:14090
make check
```

The web interface is complete in English (default), Portuguese and Spanish — use the EN/PT/ES selector; your preference is saved locally. CLI accepts `--lang en|pt|es`.

## Local API

`GET /api/health` · `GET /api/demo` · `POST /api/chart` (JSON in, JSON out).

## Tests

`make check` runs the full test suite (core logic, trilingual UI dictionaries with identical keys, README links), regenerates `assets/grafico.svg` and diffs it byte-for-byte, then runs the demo and the main command on the bundled example.

## Privacy

Local-first and private: the server binds only to `127.0.0.1:14090`, no external network, no CDN, no telemetry, zero dependencies (standard library only). Your inputs never leave your machine.

## Honest limits

Positions use fixed J2000 catalogue coordinates without precession, nutation or atmospheric refraction, and only 18 bright stars are included — plenty for finding your way around and printing a finder chart, not a substitute for a full planetarium or ephemeris for precision work.

## License

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
