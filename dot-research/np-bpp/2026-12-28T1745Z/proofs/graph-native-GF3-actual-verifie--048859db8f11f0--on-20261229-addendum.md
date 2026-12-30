# Exact degree-D acquisition for the verified triangular fresh-mode circuit

This simple but stronger deterministic bridge subsumes the preceding conditional sparse-interpolation acquisition *when the verified raw triangular selector schedule is available*. It does not claim a polynomial degree verifier for arbitrary evaluation oracles or arbitrary circuits. It extends our earlier exact degree-two substitution theorem to general cap D, in conjunction with the complete rank-k virtual local selector acquisition.

## 1. Direct recurrence certificate

Fix the previous full raw GF3 homogeneous row schedule, whose f fresh native ternary selectors are independent and whose cheap modes are uniquely determined by earlier selected physical row bit profiles. Initial forced modes are constants. For each fresh row, its three actual onehot indicator functions are 1−(z−m)^2 for the actual mode labels m, total reduced degree at most 2.

Maintain exact reduced ANFs of each selected actual row bit, with cap D≥2. For a subsequent cheap selection, its actual mode is an affine combination of earlier selected bit readouts (coefficients come from exact held raw affine equations). Therefore, as long as previous cap holds, mode degree≤D. Compute each of its three actual onehot indicators 1−(mode−m)^2 by exact polynomial multiplication and reduction z_i³=z_i. Before reduction ordinary expansion degree≤2D; after reduction collect coefficients exactly. If its actual reduced degree exceeds D, record the specific selected material ID/function and stop this cap backend. If all three stay≤D, preserve their true exact coefficients. Inductively each computed function is the genuine selected material bit on the entire independent fresh domain. No sampled coefficient inference. Number of candidate monomials ≤f^{O(D)} under fixed cap (each expansion only doubles current degree); polynomially many schedule steps, exact GF3 arithmetic, total N^{O(D)}. For D=2k+2 and k=O(log N), QP.

If all steps pass, the particular actual raw affine response from selected bit profiles makes every actual material readout degree≤D. Residual signed class orientation adds only constants. Thus this acquires an exact explicit entire actual readout polynomial bank with verified bound, not merely a truncation. Feed it to the preceding complete virtual rank-k local selector algorithm and, when low-risk basin premise holds, the native quadratic-character positive-basin sampler. The actual witness and defect checker remain mandatory. For this verified triangular workflow, direct recurrence avoids any unverified degree promise at acquisition. Equivalently one may recover candidate coefficients via sparse oracle interpolation and then verify every local polynomial recurrence identity inductively, but direct expansion is simpler at the same asymptotic parameter bound.

A strict cap failure at a selected actual bit refutes the proposed **all-original-readout** local virtual rank≤k hypothesis for D=2k+2, since any readout with such a selector has total reduced degree≤2k+2 by degree invariance and adapted-coordinate monomial bound. The failed selected bit is itself an original material readout. This does not refute a condition placed only on retained risk rows, an alternative chart whose independent variables differ, or a solver that ignores some intermediate readouts; cancellations might occur elsewhere if an intermediate high-degree function is permitted. In particular cap failure is not exact NO or fixed-gap NO; report UNKNOWN for the witness backend.

## 2. Strict actual positive/negative from prior interpolation controls

In the earlier actual AND-chain source, a cheap satellite with input Boolean x,y and y'=1−y has rows (U,V,W),(U,y',P),(V,x,P). Its selector is x+y−1. Compute actual indicators via the recurrence above in the canonical reduced GF3 ring, independently compare with identities U=xy, V=(1−x)(1−y), W=XOR, P=1−V−x=(1−x)y. The next satellite uses U as x and another independent native chosen-bit indicator as y. Thus after two satellites the selected material U has genuine degree-six.

Positive f6/f9 physical controls N441/567 with chain length3, D6, certified first/second selected bit degrees4,6, all actual physical particular responses follow affinely. The previous interpolation note verifies all 729/12,259 actual sparse mode queries (321,489/6,950,853 literal original row checks), exact legal W147/189 D0. Negative f5/f7 chain length5/7, N1050/1470 (proper cubic connected), D4. Low-support interpolation previously gave U=0 prediction despite actual full-degree product on off-sample tuple; this recurrence check instead rejects immediately at the second satellite whose selected bit degree6 exceeds4. No truncated polynomial is accepted as exact. The actual underlying stocks still have exact words; the prior note's mismatched all-one candidate gives actual legal defects225/315 and is rejected by physical threshold. All previous finite physical controls retained; no raw external data.

New exact recurrence replay compared canonical coefficient identities of all three selected bits and link output P at every visited satellite, with independent product formulas. Positive cases pass full recurrence, negative cases stop immediately at first actual selected-bit violation:
[
  {
    "f": 6,
    "len": 3,
    "D": 6,
    "steps": [
      {
        "i": 1,
        "selectorDegree": 2,
        "actualBitDegree": 4,
        "outputDegree": 4,
        "largestTerms": 9
      },
      {
        "i": 2,
        "selectorDegree": 4,
        "actualBitDegree": 6,
        "outputDegree": 6,
        "largestTerms": 15
      }
    ],
    "capFail": null,
    "identityChecks": 8,
    "degreeCertified": true
  },
  {
    "f": 9,
    "len": 3,
    "D": 6,
    "steps": [
      {
        "i": 1,
        "selectorDegree": 2,
        "actualBitDegree": 4,
        "outputDegree": 4,
        "largestTerms": 9
      },
      {
        "i": 2,
        "selectorDegree": 4,
        "actualBitDegree": 6,
        "outputDegree": 6,
        "largestTerms": 15
      }
    ],
    "capFail": null,
    "identityChecks": 8,
    "degreeCertified": true
  },
  {
    "f": 5,
    "len": 5,
    "D": 4,
    "steps": [
      {
        "i": 1,
        "selectorDegree": 2,
        "actualBitDegree": 4,
        "outputDegree": 4,
        "largestTerms": 9
      },
      {
        "i": 2,
        "selectorDegree": 4,
        "actualBitDegree": 6,
        "outputDegree": 6,
        "largestTerms": 15
      }
    ],
    "capFail": 2,
    "identityChecks": 8,
    "degreeCertified": false
  },
  {
    "f": 7,
    "len": 7,
    "D": 4,
    "steps": [
      {
        "i": 1,
        "selectorDegree": 2,
        "actualBitDegree": 4,
        "outputDegree": 4,
        "largestTerms": 9
      },
      {
        "i": 2,
        "selectorDegree": 4,
        "actualBitDegree": 6,
        "outputDegree": 6,
        "largestTerms": 15
      }
    ],
    "capFail": 2,
    "identityChecks": 8,
    "degreeCertified": false
  }
]

Scope: verified actual triangular circuit, measured k cap, exact finite coefficient operations and actual final physical verification. No universal low degree, local selector rank or positive basin.
