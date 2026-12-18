# ARA 1409 · Star Chart Maker

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="84" alt="logo">

**Seu céu, numa roda imprimível.**

## O que faz

O Star Chart Maker calcula o tempo sideral local para latitude, longitude, data e hora UTC e posiciona 18 estrelas brilhantes de referência por altitude e azimute — os dados por trás de uma carta celeste imprimível estilo planisfério, com direção da bússola e posição no gráfico centrado no zênite para cada estrela.

- Astronomia real: data juliana, GMST/LST, ângulo horário, altitude/azimute
- 18 estrelas brilhantes com magnitude, ponto cardeal e x/y da carta
- Interface trilíngue EN/PT/ES, CLI e API JSON local

## Demonstração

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

## Como rodar

```sh
./bin/ara1409 demo
./bin/ara1409 chart exemplo/observacao.json
./bin/ara1409 serve   # http://127.0.0.1:14090
make check
```

The web interface is complete in English (default), Portuguese and Spanish — use the EN/PT/ES selector; your preference is saved locally. CLI accepts `--lang en|pt|es`.

## API local

`GET /api/health` · `GET /api/demo` · `POST /api/chart` (JSON entra, JSON sai).

## Testes

`make check` roda a suíte completa (núcleo, dicionários trilíngues da interface com chaves idênticas, links dos READMEs), regenera `assets/grafico.svg` e compara byte a byte, depois roda a demo e o comando principal no exemplo incluído.

## Privacidade

Local e privado: o servidor escuta só em `127.0.0.1:14090`, sem rede externa, sem CDN, sem telemetria, zero dependências (só biblioteca padrão). Suas entradas nunca saem da sua máquina.

## Limites honestos

As posições usam coordenadas fixas de catálogo J2000, sem precessão, nutação ou refração atmosférica, e só 18 estrelas brilhantes entram — ótimo para se orientar e imprimir uma carta de busca, não substitui um planetário completo ou efemérides para trabalho de precisão.

## Licença

MIT © 2026 allyxzs. Veja [LICENSE](LICENSE).
