# Continuous two-phase family controls

Run `node two-margin-pure-phase-continuous-competitor-verify.mjs`.

{
  "symbolicBanks": 333,
  "actual": [
    {
      "q": 1,
      "grid": 190,
      "T": 52960,
      "M": 84736,
      "edges": 132400,
      "swaps": 0
    },
    {
      "q": 2,
      "grid": 190,
      "T": 52960,
      "M": 137696,
      "edges": 185360,
      "swaps": 0
    }
  ],
  "swaps": 0,
  "patternEdges": 317760,
  "checks": 1457220
}

333 exact rational pattern banks on the stated x interval, q=1,...,9, control every row/column mass, category slot equality, fair formula, exact strong infinite-integer-level spectral gap, and positive nonuniform energy gain. Independent endpoint arithmetic verifies u=1431/52960, gap81139/95592800, e1=619847039/477964000 and G=110663/382371200.

The x=1/38 exact patterns are additionally realized as actual sparse colored-slot matched row-one matrices at q=1 and q=2, each T=52,960, grid denominator190, M=84,736 and137,696 with132,400 and185,360 genuine nonzero cells. The chosen matching order happens to be simple without swaps; uniqueness and every row/column sum are independently checked, as are q pure rows PER COLUMN, raw fair energies and exact type cross Gram. Total317,760 actual sparse positive cells and1,457,220 exact assertions. The analytic proof, not this finite scan, proves strict cap/gain across the continuous interval and every integer level.