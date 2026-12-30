# Finite target-ball positive controls for additive grid incidence tables

The fixed-semialgebraic-curve dense grid obstruction proves that one fixed encoding cannot preserve the complete three-direction table as actual three-dimensional balls through infinitely fine source grid refinement. It does not say each finite table is infeasible, and does not give a sign-rank six lower bound. This packet supplies independent finite positive controls that make this distinction concrete.

## 1. Table definitions and claims

For integer q and r direction pairs \((A_i,B_i)\), take all queries \((x,y)\in\{1,\ldots,q\}^2\). Their designated labels are \((i,A_ix+B_iy)\), one on each carrier index. Retain only the scalar labels actually used in this finite grid (no extra padding in this packet). Different direction pairs are nonparallel; the pair codegree is at most one because any two different carrier label values determine the source query uniquely.

Two main direction banks are tested: the rational-angle bank \((1,0),(0,1),(-3,4)\), and the simpler additive bank \((1,0),(0,1),(1,1)\), with \((1,-1)\) as a fourth direction where indicated. They share the same kind of grid incidence as the R⁴ construction, but this packet asks only about genuine finite R³ ball traces. The target labels in the free cases need not lie on lines or low-degree curves.

The attached cases give exact rational realizations with all actual open-ball signs strict:

| Direction bank | q | r | N | Target structure | All q² actual traces |
|---|---:|---:|---:|---|---:|
| rational angle | 4 | 3 | 24 | free sites | 16 |
| rational angle | 5 | 3 | 33 | free sites | 25 |
| rational angle | 6 | 3 | 42 | free sites | 36 |
| additive | 3 | 3 | 11 | free sites | 9 |
| additive | 4 | 3 | 15 | free sites | 16 |
| additive | 5 | 3 | 19 | free sites | 25 |
| additive | 4 | 3 | 15 | three polynomial curves of degree at most two | 16 |
| additive + difference | 4 | 4 | 22 | free sites | 16 |
| additive + difference + (1,2) | 4 | 5 | 32 | free sites | 16 |
| additive + difference + (1,2),(1,3) | 3 | 6 | 32 | free sites | 9 |

In particular there is even a finite **quadratic-curve** realization with a shared curve map for every label on a carrier at q=4, three carriers and all 16 desired triples. Thus our asymptotic fixed-curve obstruction must not be interpreted as an impossibility for all finite tables at small q.

## 2. Search versus exact evidence

The finite realizations were discovered numerically by directly optimizing a ball classification score. A query with center c and free bias D had score
\[
                         2c\cdot p-\|p\|^2+D.
\]
A balanced smooth logistic penalty treated the designated labels as positives, all other labels as negatives, with separate adaptive gradient updates for site parameters and query parameters. In curve-constrained cases the target points were represented by one polynomial curve per carrier in the normalized parameter \((2m-m_{\min}-m_{\max})/(m_{\max}-m_{\min})\). Numerical optimization served only as a heuristic search. It is not the basis of any correctness claim.

Every found positive-margin candidate was then made exact: round free point/center coordinates, or shared polynomial curve coefficients and centers, to denominator \(2^{24}\). Evaluate every curve label on its rational normalized parameter. For each query compute every exact rational score \(s(p)=2c\cdot p-\|p\|^2\). The smallest designated score \(a\) is strictly greater than the largest undesignated score b in every attached case. Define
\[
                              \rho^2=\|c\|^2-(a+b)/2 .
\]
This squared radius is positive. Then actual open-ball trace \(\|p-c\|^2<\rho^2\) is exactly the designated labels, with strict squared-power margin at least \((a-b)/2>0\).

The attached data contain the actual rational points, the shared curve coefficients where applicable, all rational centers and squared radii. The independent replay recomputes the physical squared distances on every query/label pair; it also verifies distinctness of coordinates/traces, codegree one, and in the quadratic case that each actual site belongs exactly to its stated polynomial curve. This is a finite certificate, not an optimization success assertion. Across the ten cases the replay checks 184 actual balls, 4,927 exact strict physical power signs, 820 distinct cohit pairs with codegree one, and all 15 exact quadratic-curve positions; the smallest strict power in each inventory is recorded in the results. For example the additive q=5 case has positive strict minimum approximately 0.02305, and the q=4 quadratic case approximately 0.09207 in squared-power units.

## 3. Negative search observations and their limits

Other heuristic trials did not obtain a strictly feasible configuration (best iterate worst-query score gap remained negative):
- rational-angle q=4 with degree-two shared curves: 13 of 16 query margins positive at best recorded iterate;
- rational-angle q=6 with degree-three shared curves: 1 of 36;
- rational-angle q=6 or q=8 with four directions and free sites: 16 of 36 and 0 of 64 respectively;
- rational-angle q=8 and q=10 with three directions/free sites: 41 of 64 and 39 of 100;
- additive q=6 and q=8 with three directions/free sites: 23 of 36 and 22 of 64;
- additive q=4 with four directions and degree-two shared curves: 12 of 16.

These are limited optimizer outcomes (multi-start, nonconvex search); none is an infeasibility certificate, a sign-rank lower bound, or evidence of an exact finite threshold. In particular the success of a given q does not imply the optimizer found a family whose geometry scales to larger q. The fixed-curve asymptotic obstruction, the arbitrary-line support obstruction, and unrestricted finite ball realizability remain logically separate.

## 4. Reproduction format

`cases.json` and `cases_extra.json` store the independent exact certificates as rational strings. `replay.js` accepts the concatenation of the two parsed JSON arrays as its argument `cases` and an output callback `text`; for example evaluate it with `Function('cases','text',source)(JSON.parse(caseText).concat(JSON.parse(extraCaseText)), output)`. Every verification uses exact BigInt rational arithmetic. The separate `search.js` is the numerical discovery heuristic; its results are not needed for checking the certificates.
