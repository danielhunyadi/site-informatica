#!/usr/bin/env bash
# Copiază documentele de pe site-ul vechi în public/docs/. Rulați din rădăcina proiectului.
set -euo pipefail
B=https://stiinte.ulbsibiu.ro/info/info
get() { mkdir -p "public/docs/$(dirname "$2")"; curl -fsSL --retry 2 -o "public/docs/$2" "$B/$1"; echo "ok  $2"; }

A=oferta_educationala/admitere/2026/docs
get "$A/regulament-ulbs-2026.pdf"               admitere-2026/regulament-ulbs-2026.pdf
get "$A/Ghid-admitere.pdf"                      admitere-2026/ghid-admitere.pdf
get "$A/anexa%208-2026.pdf"                     admitere-2026/anexa-8-2026.pdf
get "$A/calendar%20criterii%20licenta%202026.pdf" admitere-2026/calendar-criterii-licenta-2026.pdf
get "$A/calendar%20criterii%20master%202026.pdf"  admitere-2026/calendar-criterii-master-2026.pdf
get "$A/acte%20necesare%20licenta.pdf"          admitere-2026/acte-necesare-licenta.pdf
get "$A/acte%20necesare%20master.pdf"           admitere-2026/acte-necesare-master.pdf
get "$A/taxa-licenta.pdf"                       admitere-2026/taxa-licenta.pdf
get "$A/taxa-master.pdf"                        admitere-2026/taxa-master.pdf

L=info_studenti/licenta_disertatie/2025
get "$L/tematica_licenta_informatica_2025.pdf"     licenta-disertatie-2025/tematica-licenta-informatica-2025.pdf
get "$L/fisa_inscriere_licenta.pdf"                licenta-disertatie-2025/fisa-inscriere-licenta.pdf
get "$L/fisa_inscriere_disertatie.pdf"             licenta-disertatie-2025/fisa-inscriere-disertatie.pdf
get "$L/declaratie%20originalitate.pdf"            licenta-disertatie-2025/declaratie-originalitate.pdf
get "$L/formatul%20lucrarii%20de%20licenta.doc"    licenta-disertatie-2025/formatul-lucrarii-de-licenta.doc
get "$L/formatul%20lucrarii%20de%20licenta.pdf"    licenta-disertatie-2025/formatul-lucrarii-de-licenta.pdf
get "$L/formatul%20lucrarii%20de%20disertatie.doc" licenta-disertatie-2025/formatul-lucrarii-de-disertatie.doc
get "$L/formatul%20lucrarii%20de%20disertatie.pdf" licenta-disertatie-2025/formatul-lucrarii-de-disertatie.pdf
get "$L/evaluare_licenta_disertatie.pdf"           licenta-disertatie-2025/evaluare-licenta-disertatie.pdf
get "$L/indrumar_evaluare_lucari.pdf"              licenta-disertatie-2025/indrumar-evaluare-lucrari.pdf

B=https://stiinte.ulbsibiu.ro get "oferta-educationala/pdf/structura-anului-universitar-2026-2027.pdf" orare/structura-anului-universitar-2026-2027.pdf
