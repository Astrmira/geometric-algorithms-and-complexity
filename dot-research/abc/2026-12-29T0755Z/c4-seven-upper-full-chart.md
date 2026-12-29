# Local optimality of the published upper degeneration without a prescribed crossing coloring or split-rate regime

**Stronger boundary-local theorem.** Consider physical seven-site full-pair realizations converging, after common affine normalization, to the published labeled five-location double-collision configuration at g_circle, with the two indicated oriented splitting directions also converging to their published limiting directions and both endpoint metrics converging to the published pair. For all sufficiently close distinct-site realizations in this direction-resolved neighborhood, their ratio g is strictly greater than g_circle. This no longer assumes the original crossing/owner pattern, that site 0 is displaced to its original side of the line, that the ratio of split slopes to that displacement remains bounded, or any relative rate of the three small separation parameters. It closes the whole local direction-resolved neighborhood, not the global seven-site extremal problem. Different limiting locations, directions, or metrics remain possible; the global lower bound is still 2.14.

The source is the pinned `05-seven-upper.tex` and `05-seven-stationary.tex`. The previously proved `c4-seven-upper-local-slack.md` identifies the five all-active equations with that three-parameter family, and its positive slack derivatives. The present proof uses actual finite divided determinants as in `c4-seven-upper-finite-split.md`, but removes that proof's same-coloring and finite blow-up-slope condition.

## 1. Stable crossings and forced signs in the entire neighborhood

Normalize to the Euclidean first endpoint, second Q=[[1,B],[B,C]], origin at site 6, site 1 on the negative x-axis, and site 0 with x=−1. Write actual coordinates

    P0=(-1,e), P1=(p,0), P2=(x,y), P3=(-a,-a s),
    P4=(z,w), P5=(z+b,w+b d), P6=(0,0),

where a,b>0 from the oriented split-direction limits, while e and s initially have no prescribed sign. At the limit e=a=b=s=0, p<-1 and the other eight variables have the precise published values. The direction P3−P6 approaches (-1,0) and P5−P4 approaches (1,d_star), so this chart covers all nearby physical configurations with the indicated direction limits. The normalization is available continuously near the limiting metric and locations.

For every triple containing both 3 and 6, subtract the row of 6 from that of 3 and divide the signed-area determinant by a. Likewise divide a triple containing both 4 and 5 by b after subtracting row 4. These operations preserve area signs because a,b>0. At the limit the divided rows are respectively (−1,0,0) and (1,d_star,0). The exact rational interval checker evaluates the resulting limiting signed areas. The following five proper crossings are **stable**, since every relevant limiting divided triple has strict nonzero sign independent of e and s:

    02/14, 05/34, 23/46, 15/24, 35/46.

These are precisely the quads 0124,0345,2346,1245,3456 whose determinant slacks were previously used. The corresponding complementary endpoint signed determinants are strictly nonzero at the limit (Q rows for the first three, and I rows for the last two with the appropriate sign). Therefore near the limit the owner in that endpoint is forced, and full-pair coverage forces the other endpoint to supply the other chord. In particular the five weak signed determinant constraints c1,...,c5 from the previous proof are necessary throughout the neighborhood, regardless of any additional crossing pattern or coloring. The checker certifies all five complementary limiting signs with rational nonzero intervals.

Next e=0 is impossible, because 0,1,6 are three distinct collinear points with site 0 between the other two, so convexity prevents their outer pair from being exact. If e<0 then sign(016)<0 (since p<0); all other divided triple signs of q=0126 are stable. The checker gives proper crossing 02/16 on this side. However the limiting determinants of q=0126 in both I and Q lie in the same strict positive interval [38.05248438,38.05248439]. Their signs persist in a neighborhood, so the two crossing chords cannot exchange owners, contradiction to full-pair coverage. Therefore e>0.

The triple 036 has exact oriented area a(e+s). If e+s=0, site 3 lies in the relative interior of 06 for sufficiently small a>0, again preventing full-pair coverage. If e+s>0, using sign(036)>0 and the stable signs of the other relevant divided triples gives these five proper crossings:

    06/23, 23/46, 46/05, 05/34, 34/06.

Their crossing graph is an odd cycle of length five on the chords 06,23,46,05,34. Every crossing requires opposite exclusive owners in the two metrics, so an odd crossing cycle cannot occur in a full-pair realization. The checker verifies each one of these five crossings directly from the stable interval area signs and the positive sign of 036. Consequently e+s<0. We have proved the existence of four genuinely positive small physical parameters

    e>0, a>0, b>0, f=−e−s>0,

independently of the original owner pattern or relative shrinking rates. In particular f can be much larger than e; no assumption on m=s/e is made. The first split slope is exactly s=−e−f.

## 2. Four finite split directions in addition to five active slacks

Use the coordinates e,a,b,f as independent parameters in the finite divided four-row determinants. A divided row for site 3 (if both 3 and 6 occur) is (−1,−s,a(1+2Bs+Cs²),0), with s=−e−f; a divided row for site 5 (if both 4 and 5 occur) is (1,d,2(z+Bw+(Bz+Cw)d)+b(1+2Bd+Cd²),0). These are exact identities at finite positive a,b and continue regularly to zero. At e=a=b=f=0 the old equality locus is exactly recovered, and its dependent Jacobian J in the coordinates p,y,d,B,C is nonsingular (determinant in [0.12291858,0.12291859]).

The inverse function theorem gives smooth coordinates (x,z,w,c1,...,c5,e,a,b,f) near the limit. Holding x,z,w and c fixed, the derivative of F=(1+C)²/(C−B²) in each split parameter t is −lambda^T c_t as in the earlier finite-split proof, where lambda=J^(−T) grad_dep F. The new rational interval automatic-differentiation checker, now with nine derivative variables, gives the following exact outward intervals:

| Variable | Partial derivative of F in the local coordinates |
|---|---|
| c1 | [0.62138312,0.62138313] |
| c2 | [3.51620303,3.51620304] |
| c3 | [3.02413584,3.02413586] |
| c4 | [0.04975863,0.04975864] |
| c5 | [0.90782768,0.90782769] |
| e | [3.21431688,3.21431689] |
| a | [1.17106788,1.17106789] |
| b | [3.15233208,3.15233209] |
| f | [10.62792701,10.62792704] |

All nine are strictly positive. The exact file records the rational endpoints, the limiting area/crossing signs, the complementary determinant signs, and the same-sign wrong-side obstruction. (The upper endpoint on the f derivative in the JSON is 4151534/390625=10.62792704.)

By continuity these nine partial derivatives stay positive on a sufficiently small product neighborhood in the inverse coordinates. Every actual full-pair realization in the direction-resolved physical neighborhood has c_i≥0 and e,a,b,f>0 by section 1. Lowering these nine coordinates to zero with x,z,w fixed lowers F strictly. The intermediate algebraic coordinate points need not themselves be physically feasible; only the objective and its derivatives in the neighborhood are used. The final all-zero point lies on the original three-parameter family, whose F is at least F_circle by the source's exact minimization theorem. Therefore the original physical configuration has F>F_circle, equivalently g>g_circle.

Replay `python3 c4-seven-upper-full-chart-replay.py` (standard library Fraction, integer square root, and permutation determinants only). It independently checks the area signs, wrong-side obstruction, odd cycle, complementary determinants and all derivative signs. The supporting equality-locus proof and exact identities are in the prior local-slack evidence; the exact finite division identities were independently checked as well. This is a local obstruction in the natural direction-resolved compactification of the specific published degeneration. No claim concerns other boundary strata or the whole physical configuration space.
