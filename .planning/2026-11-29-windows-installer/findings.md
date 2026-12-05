# Findings & Decisions

## Requirements
-

## Research Findings
-

## Technical Decisions
| Decision | Rationale |
|----------|-----------|

## Issues Encountered
| Issue | Resolution |
|-------|------------|

## Resources
-

O projeto empacota Windows x64 MSVC com NSIS. O host tem cargo-xwin, clang-cl e lld-link.

O OpenSSL vendorizado para MSVC exige nmake do Visual Studio durante o build. O alvo GNU x64 disponível usa o MinGW e o mesmo script de instalação NSIS. Validei o NSIS local com um pacote de prova.
