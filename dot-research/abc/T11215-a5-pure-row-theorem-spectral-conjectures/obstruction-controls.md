# Exact controls
Run `node pure-row-fixed-margin-spectral-obstruction-verify.mjs`.

{
  "checks": 765379,
  "info": [
    {
      "q": 1,
      "e": "25/24",
      "cross": "5/48",
      "threshold": "5/48"
    },
    {
      "q": 2,
      "e": "81/40",
      "cross": "9/80",
      "threshold": "9/80"
    }
  ],
  "actual": [
    {
      "q": 1,
      "T": 34920,
      "M": 52380,
      "edges": 134808,
      "swaps": 47161
    },
    {
      "q": 2,
      "T": 17550,
      "M": 43875,
      "edges": 71751,
      "swaps": 7530
    }
  ],
  "swaps": 54691,
  "patternEdges": 206559
}

Exact pattern and actual physical table certificate. Native matches the specified row/column fragment frequencies into actual sparse nonnegative row-one matrices without any duplicate row-column pair. q=1 uses T=34,920 actual columns, M=52,380 rows, 134,808 nonzero cells, 47,161 colored slot swaps; q=2 uses T=17,550, M=43,875, 71,751 nonzeros, 7,530 swaps. It verifies all row/column integer sums, slot types, fair energies 25/24 and81/40, exact cross PSD threshold equality5/48 and9/80, and pure fixed-margin incompatibility. Total 765,379 assertions, 206,559 actual matched nonzero cells. These are physically realized abstract score tables via exact fragment matching, and the previously proved finite-type bridge supplies the geometry if desired; not unrestricted optimality.