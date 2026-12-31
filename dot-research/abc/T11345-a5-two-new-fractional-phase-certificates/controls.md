# Two new fractional-phase exact controls

Run `node two-new-fractional-phase-certificates-4over7-5over8-verify.mjs`.

{
  "actual": [
    {
      "ratio": "11/7",
      "grid": 35,
      "T": 75264,
      "M": 118272,
      "edges": 187953,
      "swaps": 0
    },
    {
      "ratio": "13/8",
      "grid": 40,
      "T": 6800,
      "M": 11050,
      "edges": 17000,
      "swaps": 0
    }
  ],
  "translationBanks": 100,
  "swaps": 0,
  "patternEdges": 204953,
  "checks": 915245
}

Exact rational frequency, slot, row/column margin, fair energy and stronger infinite-translation PSD threshold checks for both certificates. Native actually constructs simple sparse matched row-one tables at μ11/7 (T75,264, M118,272, grid35,187,953 nonzeros) and μ13/8 (T6,800, M11,050, grid40,17,000 nonzeros), verifying each column has one pure row, every row/column exact sum, every energy and raw cross overlap. The chosen category matching order happens to introduce no duplicate cells. In addition100 exact integer translation banks q=1,...,50 check both constant additive Euclidean gaps and PSD admissibility (the analytic stronger cap proves all q). Total204,953 actual positive matched cells and915,245 assertions. These are true fragment tables and exact physical upper mechanisms, not optima.