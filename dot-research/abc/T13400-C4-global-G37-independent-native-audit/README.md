# Independent global G37 certificate replay

All seven exact coarse classes have been replayed with threshold 37. Class 0 has precisely the single uncovered order63; classes 1–6 have none. The original 1057 order counts sum to 119+119+119+119+221+180+180. The G36 full rank-prefix tree and G37 69 replacement leaves independently replayed, all original 209 reused leaves compared at threshold 37. This proves the uniform strict lower 37 < g8*. The previously verified T2300 actual strict upper remains g8* < 39.80147061.

Inputs: `../T13150-C4-global-K8-contrast-G33/manifest.json` (SHA256 fa76e5a0999dd405f9532cfdb704b20eaa774898d1ff340fca09d20b88c1995d), `../T13375-C4-eight-point-G36-rank-prefix-certificate/manifest.json` (fe0a45e8359af0a7e28f0e77fccdc0a65101ce8e18e9d0d45948a8af7d44d78b), `../T13385-C4-eight-point-G37-rank-prefix-upgrade/manifest.json` (d345a2e0e00b96ca71731306af278504181cda2db1bf477a36bc07a61be29307).

Reproduce with `python3 -B ../T13385-C4-eight-point-G37-rank-prefix-upgrade/check-global-g37.py <old-global-manifest> <old-rank-manifest> <new-manifest>`. Audit output records local full G36 replay, all coarse classes at G37 and G37 override-only replay performed after G36 full replay. No floating-point optimization was required for verification. Numerical display is not the certificate.
