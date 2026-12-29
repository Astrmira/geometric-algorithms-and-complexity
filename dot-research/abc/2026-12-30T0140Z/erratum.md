# Erratum: the zero-old S/M quadrangle has weight −2

## Universal corrected identity

Use the joint weight w_F=S_F+O_F−2M_F, where S,M count the respective suppressed/matching boundary darts and O counts remaining-old corners. The quadrangles of three possible types have exact weights:

| Quadrangle type | (S,O,M) | w_F |
|---|---|---:|
| pure-C | (0,2,0) | +2 |
| type one | (1,1,1) | 0 |
| hidden/zero-old | (2,0,2) | −2 |

Thus if their counts are a,b_1,c_0, the exact quadrangle weight total is **2a−2c_0**, not 2a. It is always at most 2a, their pure-C old-corner count. No face-weight inequality bounding the quadrangle total from above by that pure-C corner capacity needs weakening; the error affected only occasional wording or an exact equality which omitted the nonpositive −2c_0 term.

Below refer to the immutable original research packets by their basenames. The corrected unpublished working versions incorporate the corresponding text replacements, but this note is the separate erratum to attach to any already-published originals.

## 1. General arbitrary-signed c(8)<=17

Packet: b5-t8-no-hexagon-and-general-upper17-proof.md, Section 2 and Section 3.

* Section 2 wording originally said every non-pure-C quadrangle has zero weight. Correct: type-one zero, zero-old −2. The bound on total quadrangle weight at most r−3 when an all-C hexagon's three olds have zero pure-C corners remains valid (or stronger by −2c_0). The argument that the long-face sum would be at least seven but at most six is unchanged.
* Section 3, m=9: at most four pure-C quadrangles mean total quadrangle weight **at most** eight, not necessarily exactly eight. The required long weight at least five in the absence of any all-C hexagon is unchanged.
* Section 3, m=8: write x=S_long=M_long, L the number of long faces, and a=6−L+x+c_0. The original text had the incorrect displayed equality w_long=14−2a=2+2L−2x−2c_0. Correct exact equality:

      w_long = 14−(2a−2c_0)
             = 2+2L−2x.

  Without all-C hexagons, w_long<=4 forces x>=L−1. The pure-C capacity a<=5 gives x+c_0<=L−1. Thus x=L−1, c_0=0, a=5, and every long face attains its excess bound. This is stronger than the former intermediate condition x+c_0=L−1. All exclusions of L=4,3,2 used only x<=L−1 and the long-face exact maxima, so are unchanged. L=1 still gives the single all-C octagon with c_0=0, already excluded by the exact octagon finite certificate. This yields precisely the same final bound 16<=c(8)<=17.
* The m=10 K18 support sieve already uses the necessary upper capacity and explicit side/graph tests, not the omitted negative exact term. Its complete output is unaffected. The standalone all-C octagon replay has c_0=0 in its own derived face profile, so it is unchanged.

The earlier alternate m=9 detailed packet b5-t8-hexagon-sectors-proof.md also said the other quadrangles have zero weight when proving m=9 needs a hexagon. Replace by "nonpositive weight". Its inference long weight>=5 is still true, and the subsequent sector proof is independent of that equality. The no-two-hexagons packet uses the already known necessary face-count subcases and purely local geometry, unaffected.

## 2. General arbitrary-signed coefficient 28/11

Packet: b5-general-twenty-eight-elevenths-proof.md, Section 2.

The phrase "Every quadrangle has zero weight except a pure-C quadrangle" should read "Pure-C weight two, type-one zero, zero-old minus two; total quadrangle weight at most the number P of pure-C old corners." Subsequent inequality

    2m+3r+D−4t <= r+D−δ + (12/5)X + (3/5)(H_0+H_+)

already uses only the upper bound P=r+D−δ. Its right side could be reduced by 2c_0, but it is not necessary. The existing H_0/H_+ charge, forced-sign-fiber normalization, true Jordan proof for zero pure-C corners of saturated degree-three hexagons, and final 11n<=28t−24 remain valid as written.

## 3. General arbitrary-signed coefficient 5/2

Packet: b5-general-five-halves-proof.md, Section 4.

The proof already writes the total-weight **inequality** using P as quadrangle upper bound, rather than equality. If describing the exact total, it is P−2c_0, and the same displayed inequality

    2m+3r+D−4t <= P + 2X+H

remains valid. The nine occurrence-indexed local face clause unsatisfiability controls have no dependence on quadrangle weight counting. Consequently n<=2t+X+D and Euler still give 2n<=5t−4. No change of result, code, or control counts is needed.

Likewise previous general 13/5 and pure 28/11 / pure 5/2 global coefficient proofs use upper bounds on quadrangle weight by pure-C capacity, not an equality. Dropping a nonpositive zero-old contribution is valid in each.

## 4. General K17 maximum-m=10 exact profile reduction and final finite exclusion

Packet: b5-t8-k17-m10-profile-reduction-proof.md, Sections 1–3.

The required **exact** long-face weight, using δ=r+D−P, is

    w_long = 2n−4t + δ + 2c_0 = 2+δ+2c_0

at n=17,t=8. The prior textual expression 2+δ is always a valid **lower bound**. Every inequality using just that lower bound remains safe. This also strengthens two subcases explicitly:

* m=11 exclusion: every allowed long face has nonpositive weight, contradictory to the lower bound >=2 unchanged.
* m=10, X=2,D=1: let h count positive pentagons. Correct comparison is

      2+δ+2c_0 <= h <= 2+δ_U <= 2+δ.

  Hence c_0=0, all inequalities are equalities, as already used to get h=2 or4 and δ=0 when h=2. If deleting the semantically redundant edge merges those two pentagons, the existing eight pure-C corners remain while D drops to zero and the pure-C capacity drops to seven, impossible; otherwise another degree-three positive pentagon permits increasing m, as before. No case added.
* m=10,X=3,D=b=0: r=7 gives odd δ>=1. The exceptional-face reduction used required total long weight >=3, still true. The two only remaining long-face patterns each have exact total long weight three; hence 3=2+δ+2c_0 forces δ=1,c_0=0. The same three pure-C quadrangles and thirteen type-one quadrangles result (the latter also follow independently from S/M side counts). There is no change to the two exact profiles, the 1,028-bank basic sieve, its three target survivors, or the final three-bank profile exclusion. The final profile sieve already specifically uses c_0=0 derived from that profile's side counts and covers all its indexed type-one and old long corners.

The pure K17 positive-pentagon profile reduction is not based on the omitted weight term: it uses the independently frozen pure face-profile list, maximal m contact deletion, and the forbidden newly merged long-face type.

## 5. Pure eight-pair exact c_pure(8)=16

Packets: b5-t8-pure-k18-proof.md, b5-t8-pure-k18-replay.js and b5-pure-k17-final-proof/replay.

The previous pure K18 proof's m=8 formula w_long=2+2L−2x is the **correct** exact expression (after accounting for both +2a and −2c_0). The independent pure K17 face-profile replay uses the exact S-side, M-side, old-corner, face-number, and type balances directly:

    Bm+2Cm = 2dm−(S−Hs),
    Bh+2Ch = 2hs−Hs,
    A + Bm + Bh + Cm + Ch = qf,
    2A+Bm+Bh+O = 3r+D,

together with necessary pure/saturation/color-corner bounds. It does not assume zero weight for the hidden quadrangles. The outcome of 27 necessary profiles and its three aggregate degree/homogeneous/S-count classes is unaffected. The new standalone pure K17 witness-preorder certificate relies on precisely those aggregate classes, actual support graph exclusions and exact pure sign-predicate witnesses, with no face-weight equality in its solver. All 25,872 raw inventories, the first-stage 241 survivors, 94 canonical target families and their complete zero-survivor final replay counts remain unchanged.

## Conclusion

The error is only the local exact weight of a zero-old two-S/two-M quadrangle and occurrences of that shorthand. Correcting it strengthens all relevant upper inequalities, preserves the explicit face-count reductions and every finite certificate's necessary domain, and changes no proved theorem above. The correct exact identity 2a−2c_0 should be used for all future face-profile enumeration.
