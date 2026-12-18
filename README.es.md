# ARA 1409 · Star Chart Maker

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="84" alt="logo">

**Tu cielo, en una rueda imprimible.**

## Qué hace

Star Chart Maker calcula el tiempo sidéreo local para latitud, longitud, fecha y hora UTC y ubica 18 estrellas brillantes de referencia por altitud y acimut — los datos detrás de una carta celeste imprimible estilo planisferio, con dirección de brújula y posición en el gráfico centrado en el cenit para cada estrella.

- Astronomía real: fecha juliana, GMST/LST, ángulo horario, altitud/acimut
- 18 estrellas brillantes con magnitud, punto cardinal y x/y de la carta
- Interfaz trilingüe EN/PT/ES, CLI y API JSON local

## Demostración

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

## Cómo ejecutarlo

```sh
./bin/ara1409 demo
./bin/ara1409 chart ejemplo/observacao.json
./bin/ara1409 serve   # http://127.0.0.1:14090
make check
```

The web interface is complete in English (default), Portuguese and Spanish — use the EN/PT/ES selector; your preference is saved locally. CLI accepts `--lang en|pt|es`.

## API local

`GET /api/health` · `GET /api/demo` · `POST /api/chart` (JSON entra, JSON sale).

## Pruebas

`make check` ejecuta la suite completa (núcleo, diccionarios trilingües de la interfaz con claves idénticas, enlaces de los README), regenera `assets/grafico.svg` y lo compara byte a byte, y luego ejecuta la demo y el comando principal con el ejemplo incluido.

## Privacidad

Local y privado: el servidor escucha solo en `127.0.0.1:14090`, sin red externa, sin CDN, sin telemetría, cero dependencias (solo biblioteca estándar). Tus datos nunca salen de tu máquina.

## Límites honestos

Las posiciones usan coordenadas fijas de catálogo J2000, sin precesión, nutación ni refracción atmosférica, y solo incluye 18 estrellas brillantes — ideal para orientarse e imprimir una carta de búsqueda, no reemplaza un planetario completo ni efemérides para trabajo de precisión.

## Licencia

MIT © 2026 allyxzs. Consulta [LICENSE](LICENSE).
