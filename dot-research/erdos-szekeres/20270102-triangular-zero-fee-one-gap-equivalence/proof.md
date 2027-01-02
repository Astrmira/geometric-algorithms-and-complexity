# Unrestricted arbitrary-fee interiors in one outer gap are equivalent to the general weighted problem

This is an exact reduction explaining the remaining difficulty, not a proof of either unrestricted theorem. Use main `experiments/erdos_szekeres_20261231/stretch.md` legal table (D,E_i,F_i nonnegative integers, t_i=E_i+F_i-D>=0 and rank/pair constraints), equivalently path_dual D(t). The subfamily with a triangular outer hull, all three outer fees ZERO, all other points strict interior in a single consecutive outer x-gap and arbitrary nonnegative fees is already as general as the full weighted inequality W<=D+1.

## 1. Explicit actual enclosing triangle

Given any actual finite GP original planar stock P, translate/positive-uniform-scale to [-1,1]^2; all strict slope comparisons unchanged. Choose M sufficiently large that every original internal slope is strictly between -M/2 and M/2 (if <=1 point no internal restrictions; take M>=100). Set L=100, K=4M and actual points initially

    A=(-L-1, M(L+1)-K),
    B=(-L, M L+K),
    C=(L,-M L).

Thus A<B<P<C in x order. Slope A→B =2K-M=7M, above every internal slope. For any p in [-1,1]^2, every slope A→p, B→p and p→C is strictly below -M/2, hence below every original internal slope: e.g. A→p numerator -M(L-3)+y_p, denominator L+1+x_p, ratio near -0.96M; B→p near -1.04M; p→C near -M. Exact bounds from L=100 and M>=100 suffice.

Every p is strictly inside triangle ABC. Line A→C has height at x in [-1,1]
    -Mx - K (L-x)/(2L+1) <= M - 4M*99/201 < -1,
and B→C line
    -Mx + K (L-x)/(2L) >= -M+4M*99/200 > 1.
Triangle left edge lies at x in [-101,-100], all p to its right and between the two oblique sides. Thus every old p strictly above chord AC and strictly below chord BC: actual A,p,C cap, B,p,C cup. A,B,C cap since A→B high. Perturb only A,B,C generically within these strict open inequalities to avoid all collinear triples, retaining x-order and all comparisons. Finite original GP unchanged. Rational perturbation possible when needed; no extra protected geometry or symbolic vertices. Triangle is actual full hull, every original point strict interior in one x-gap B,C.

## 2. Exact legal label extension

Set new budget D'=D+3. For every original point p retain original fee t_p and put E'_p=E_p+2,F'_p=F_p+1, so S'_p=S_p+2 (S=D-F). New outer labels:
    (E'_A,F'_A)=(0,D'),    S'_A=0;
    (E'_B,F'_B)=(1,D'-1),  S'_B=1;
    (E'_C,F'_C)=(D',0),    S'_C=D'.
All three new fees exactly0; labels nonnegative.

For original p, incoming cup can prepend at most two outer points (in fact at most one, since A,B,p cap), and outgoing cap append at most C. Thus u'_p<=u_p+2<=E'_p, v'_p<=v_p+1<=F'_p. Pair H among originals unchanged because ordered intervals contain no new outer point; E'_j-S'_i=E_j-S_i, legal.

For A/B/C individual ranks: u_A=0,u_B=1; v_A<=2 (any cap from A can take B and at most one original, or one original and C; B,p,C cup and low mixed cross followed by larger internal slopes prevents cap through two originals), v_B<=1 (same low-cross reason and B,p,C cup). u_C<=2 (cup cannot include original internal edge followed by strictly lower p→C slope; can take B,p,C; A,p,C and A,B,C cap). v_C=0. Thus respective labels valid D'>=3. These bounds include original stock sizes0/1 as trivial.

All cross pair margins E'_j-S'_i>=H_ij-1:
- A→p: cup cannot include B then any original (A,B,p cap), so U<=u_p+1. Cap can contain at most B, then actual final p (cross low and original internal higher prevents taking two originals). C<=2. H-1<=u_p+2<=E'_p-S'_A.
- B→p: U<=u_p+1, C<=1, H-1<=u_p+1<=E'_p-S'_B.
- p→C: U<=1 (any original internal edge then low mixed cross is cap), C<=v_p+1. H-1<=v_p+1<=D'-S'_p=F_p+1.
- A→B actual interval just endpoints H-1=1=E'_B-S'_A.
- B→C: all original points below chord BC so C_{BC}=1. A cup cannot include two original points before C (last original internal slope above mixed right slope), hence U<=2. H-1<=2<=D'-1=E'_C-S'_B.
- A→C: all original points AND B above chord AC, U=1. Cap cannot include two original points (low incoming mixed then high original internal), cannot include both B and an original and C (B,p,C cup); hence C<=2. H-1<=2<=D'=E'_C-S'_A.

All constraints preserved exactly. No outer fee assumption violated because original main permits nonnegative t, including zero; if a different theorem requires strictly positive outer fees, this reduction not directly into that subfamily.

## 3. Exact excess preservation

New total weight W'=W+3, budget D'+1=D+4. Thus W'-(D'+1)=W-(D+1). Every general weighted counterexample would be an actual one-gap interior counterexample with exactly triangular zero-fee hull via this transformation. Conversely original theorem implies its subfamily trivially. This proves equivalence, not merely reduction losing a constant or approximate threshold. It explains why arbitrary many arbitrary-fee interiors in one gap is not just an easy extrapolation of the proved single-interior/unit-fee subfamilies: it would solve complete weighted objective via this exact padding. The original no-four-cap restricted problem is not preserved by this triangle necessarily (cap extension may add one); current task general convex-chain weighted inequality has no such restriction.

## 4. Exact controls

See verify.js (actual integer triangle construction after simple coordinate scaling, actual GP perturbation/strict comparison checks, independent cup/cap DP and original scan legal E/F). The analytic proof above establishes all sizes, not sampling.
