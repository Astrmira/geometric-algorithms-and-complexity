# C4 order 0/63: complete constant-coordinate-parabola flags strengthen the exact log lower to 33.56

**Scoped theorem.** In orientation class0, projection-order index63 of the original strict complete K8 dual-coaxial-metric problem (T13040), the relative contrast cannot be at most 839/25=33.56. The finite exact support gives a uniform rational lower on log g, whose exponential is approximately 33.56739591867275. This is one order-case theorem. A global upgrade requires the separately complete coarse support cover on every other order; the companion check-global-upgrade.py explicitly replays that original corpus plus this replacement local packet, so no global claim is inferred from a single order. The old G33 package is left untouched.

## Full nested determinant flag geometry

Every column space below is a real evaluation column space of the actual stock's lifted matrix [1,x,y,x²,y²]. The named spaces, ranks and actual maximal minors are:
- L=[1], rank1, minors 1, log 0, positive sign.
- X=[1,x], Y=[1,y], rank2: signed coordinate gaps.
- A=[1,x,y], rank3: actual area minors.
- P_x=[1,x,x²], P_y=[1,y,y²], rank3: signed true Vandermonde determinants. For any ordered triple the minor is the product of its three signed coordinate gaps. Thus its log magnitude is the sum of their existing log variables, and its sign is fixed by the actual axis order.
- U=[1,x,y,x²], V=[1,x,y,y²], rank4: existing true rank-one determinants U,V up to their uniform column permutation signs (these cancel in the relations).
- W=[1,x,y,x²,y²], rank5: actual mixed determinant.

Use every nested pair in this lattice: L⊂all other spaces; X⊂A,P_x,U,V,W; Y⊂A,P_y,U,V,W; A⊂U,V,W; P_x⊂U,W; P_y⊂V,W; U,V⊂W. For P of rank r contained in Q of rank s, take a common ordered prefix S of r-1 labels and k=s-r+2 further distinct labels a_1,...,a_k. The exact cofactor identity is
    Σ_i (-1)^(i-1) P(S,a_i) Q(S,a_1,...,omit a_i,...,a_k)=0.
Indeed the linear functional f(a)=P(S,a) is an evaluation column in the smaller column space, hence in Q. It vanishes on every prefix row. The (s+1)-row determinant with columns [f,Q] is zero; expand along f, using its zero prefix rows, to obtain the displayed identity (up to a harmless common sign). This argument also covers rank gaps >1, with as many as six terms before sign filtering.

Additionally use every pure rank-two X,Y and rank-three P_x,P_y three-term Plücker identity, alongside the earlier A,U,V,W flag/Schur and Jensen relations. All actual signs of these monomials are fixed by the known orientation and axis orders. Whenever there is exactly one minority sign, the corresponding positive magnitude equals the sum of all other positive magnitudes. Keep that full positive-sum identity; discard other sign splits without making any assumption. All sign patterns in this case are exactly consistent. Origin0/63 has 5,646 prior canonical positive-sum identities (including the new Jensen stage), and the full flag construction gives 9,584 canonical identities, 3,938 more. Three previous rational strict physical stocks exactly verify all added positive identities (3,954,3,986,3,968, total11,908) by direct rational minors, signs, products, and sums.

## Exact entropy support

The arbitrary rational entropy row for A=ΣB_j, with nonnegative integer p_j, q=Σp_j>0, is the same valid weighted-AM-GM inequality used in the G33 local Jensen packet:
    Σ p_j log B_j - q log A <= -q log q + Σ_{p_j>0} p_j log p_j.
The right side is conservatively rounded upward (equivalently a rounded-down exact rational entropy lower), using positive atanh log bounds after powers-of-two normalization. It is valid for any number of terms, including the four positive summands now appearing in the full flags. Search is untrusted and the checker uses only actual identity indices, integer p_j and exact rational arithmetic.

The packet contains 84 selected original T13040 coarse rows and 152 arbitrary entropy rows; 41 of those entropy rows use newly added full flag relations. Their combined support has 236 unique strictly positive rational multipliers with no free variables. Sparse exact rational recovery eliminates all 381 variables except -e_gamma and shows a rational log lower strictly above the certified atanh-series upper of log(839/25).

Run independently using T13040 model.py and the same three witness bank:
    python3 -B flag-check.py flag-packet.json final-exact-witnesses.json
This proves only the one necessary order case. The companion exact combined upgrade checker, staged with the previous global G33 manifest and all its support parts, old model.py, plus flag-check.py and flag-packet.json, can replay:
    python3 -B check-global-upgrade.py manifest.json
or class subsets as before. It verifies all previous coarse duals exactly, additionally keeps only those above log(839/25), and fills any remaining hole only if it is the new exact order0/63 packet. The previous independent G33 native coverage already established that order0/63 is the sole coarse hole even at log37; the new combined threshold is lower than that, and the new local packet is above it. This proves a finite uniform global margin above 33.56 when joined with the previously complete exact base. It does not compute the true critical endpoint or exclude contrast37.
