# A genuine Euclidean shared-label tensor for interval price resources

This is an exact application of OpenAI Math preprint **Euclidean geometry in the asymptotic spectrum of tensors**, November 24, 2026 edition, Theorem 1.1 (Euclidean prices), official source:
https://github.com/openai/math/blob/main/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/build/intro.tex

We use that stated theorem directly: for every field and fixed Euclidean/Hilbert placement of tensor indices, there is a compatible price H, additive on tensor products and monotone under local linear restriction, such that a q-valued diagonal label shared on sites S costs W(S) log_2 q, where W is normalized mean width giving a segment its length. Group indices at coincident sites as allowed in the theorem. All geometric and tensor bridges below are proved separately. No assumption is made that the original Erdős–Szekeres projective order-type ranks are Euclidean widths.

## Finite resource atoms and actual restriction to a star

For a stock's equality-deprice interval model (or any finite family of such intervals), let positive prices t_i be integers, w_i=2^(-t_i), intervals I_i consist of t_i unit layers among {0,...,L-1}, and assume total atom mass sum_i w_i(2^{t_i}-1)=L. For each label i and nonempty subset A of I_i, its atom has weight w_i and allowed recipients A. The resource Hall conditions are

    G(R)=sum_i w_i(2^{|I_i intersect R|}-1)<=|R|  for every subset R of layers.

This is exactly the condition for assigning the atoms fractionally to one or more of their allowed layers at total load one per layer, by the Hall/micro-flow proof in equality-deprice-interval-resource. Let B=2^T, T=max_i t_i, so B w_i=2^(T-t_i) is an integer. Form B w_i distinct unit atoms for each pair (i,A); total number of unit atoms is B L. Hall multiplied by B gives an **integral** bipartite assignment of individual unit atoms to one allowed layer, with layer capacity B and exactly B assigned to each layer (total supply equals total capacity).

Create abstract tensor parties o (source) and each layer r. Over any field k construct the actual tensor

    T = tensor product over (i,A) of Delta_{ {o} union A }(2)^(tensor power B w_i).

Each binary copy is independent of all others. Unused parties have one-dimensional factors. For any integral unit-atom assignment, for each binary copy assigned to r in A discard every other layer's copy of that label by the local linear map e_0,e_1 both to 1, leaving the two indices at o and r. Tensoring these maps/routing independent factors gives a local restriction from T to the actual graph-star tensor

    S_star = tensor product over r of Delta_{o,r}(2)^(tensor power B).

There is no cancellation even in characteristic two: source and chosen recipient remain as distinct tensor indices of each surviving diagonal copy. Each r receives exactly B copies. This is a genuine tensor restriction, not a surrogate cost model.

For arbitrary Euclidean (or Hilbert) placements x_o=0 and x_r, the theorem gives

    H(T;x)/B = sum_{i,A} w_i W({0} union {x_r:r in A}),
    H(S_star;x)/B = sum_r ||x_r||.

Therefore Hall implies the Euclidean price domination

    sum_{i,A} w_i W(0,x_A) >= sum_r ||x_r||.                  (1)

Conversely (1) for every placement implies Hall, already by binary one-dimensional placements: set x_r=v for r in R, and x_r=0 otherwise, with ||v||=1. The width of an atom's sites is 1 iff its support touches R, else 0. Thus the price inequality says atom mass touching R>=|R|. Total mass L then gives atom mass contained in the complement <=L-|R|, precisely G(R^c)<=|R^c| for every R. This proves equivalence. In particular this tensor construction does not magically establish new resource inequalities: the inequalities for all positions are **exactly** equivalent to the finite Hall premise.

## Exact gap decomposition and zero-gap placement rigidity

Write rho_r=||x_r|| and for each atom let rho_A=max_{r in A}rho_r. Let touch(R) denote total atom weight with A intersect R nonempty, and R_s={r:rho_r>s}. Define the normalized price gap g=H(T;x)/B-H(S_star;x)/B. Directly

    g = sum_{i,A} w_i [W(0,x_A)-rho_A]
        + integral_0^infinity [touch(R_s)-|R_s|] ds.        (2)

The identity is the elementary layer-cake formula for maxima and nonnegative radii. Each term of both sums/integrals is nonnegative under Hall: mean width is monotone and contains the segment to a point of norm rho_A, while touch>=cardinality.

For a finite set of vectors containing 0 and one of largest norm z, W equals ||z|| **iff every other vector lies in the segment [0,z]**. The reverse implication is equality of convex hulls. For the forward one, if a vector is outside [0,z], strict separation supplies an open set of directions where its support value exceeds the segment support. Gaussian or spherical integration of this nonnegative support increase gives a strictly larger mean width, including when the full affine span has higher dimension than the segment. The all-zero case is immediate.

Since the full nonempty subset I_i occurs as one positive-weight atom, the first term in (2) vanishes exactly when, for every positive interval I_i, its nonzero layer vectors lie on a single ray from 0 (their norms may differ). Equivalently all atoms in that interval lie in their own farthest-point segments. Different intervals sharing only zero coordinates need not have the same ray. The second term vanishes exactly when every distinct positive-measure radius superlevel set is Hall-tight (touch(R_s)=|R_s|; endpoints of s intervals of length zero irrelevant). This gives the complete zero-gap criterion:

1. All nonzero layer vectors in each positive interval lie on a common ray.
2. Every radius superlevel set between consecutive distinct radii (and between zero and the least positive radius) is tight for touching atom mass.

Equivalently each feasible unit assignment must assign each atom to a layer r such that its vectors are all in [0,x_r]: for any such assignment compare its per-copy widths with its exact assigned-wire lengths and use nonnegativity; total equality makes each per-copy comparison exact. If some assignment has a strict atom, total gap is strictly positive. This is a new Euclidean rigidity description of the interval resource; no projective invariant claim.

For instance if G has strict slack on every proper nonempty layer subset, only the all-or-none touching sets can be tight. Then a nonzero zero-gap placement has equal positive radii at all layers (a superlevel set of zeros or smaller radii would be proper). If the overlap graph on layers joining any pair belonging to one positive interval is connected, the ray criterion forces all layer vectors identical. The statement makes no inference that this strict-Hall hypothesis holds for general equality stocks.

### Quantitative angular gap

Let R0=max_r||x_r||>0. For any two layer vectors u,v and an atom whose assigned label has vector u, its mean width excess over ||u|| is at least

    W(0,u,v)-||u|| = (||v||+||u-v||-||u||)/2
                   >= dist(v,[0,u])^2/(4 R0).              (3)

The first identity is the triangle half-perimeter formula from 379 (including collinear cases by the segment formula). For the inequality write l=||u||, let alpha be v's signed scalar projection along u, and h its perpendicular norm. If 0<=alpha<=l, put d=h; then
||v||-alpha = h^2/(||v||+alpha)>=d^2/(2R0) whenever the denominator is positive (otherwise d=0), and ||u-v||>=l-alpha. If alpha<0 the closest point is 0 and ||u-v||>=l, so triangle defect >=||v||=d>=d^2/(2R0). If alpha>l the closest point is u and ||v||>=l, so defect>=||u-v||=d>=d^2/(2R0) since d<=2R0. The case u=0 is immediate from the segment formula. Divide by two. For an atom, choose any one of its other vectors v and apply width monotonicity. Summing over any integral assignment yields

    g >= (1/(4 R0)) sum_{unit atoms a} (1/B)
                   max_{s in A_a} dist(x_s,[0,x_{assigned(a)}])^2.     (4)

Because after splitting all weights are unit 1/B this is exact.

In particular for each interval I_i containing two nonzero layers r,s, let m_rs=min(||x_r||,||x_s||) and theta_rs their angle in [0,pi]. Any ray makes angle at least theta_rs/2 with one of the two vectors (triangle inequality for spherical geodesic angle), and distance to that ray is at least m_rs sin(theta_rs/2) for one of them (if angle exceeds pi/2 its ray distance is its full norm). A segment is no larger than its ray. Every atom containing r,s incurs squared-distance charge at least this square, regardless of assigned recipient. There are 2^(t_i-2) such atoms at weight w_i for fixed pair r,s, total weight 1/4. Pick the strongest such pair separately in each interval of length at least two, so atom sums are disjoint across labels. This gives the intrinsic quantitative angular bound

    g >= (1/(16 R0)) sum_i max_{r,s in I_i, both nonzero}
                            m_rs^2 sin^2(theta_rs/2),        (5)

with max zero if fewer than two nonzero vectors. This quantifies noncollinearity of interval supports without claiming any angle identity for the original ES point stock.

## Controls and limitation

The native control uses the independently frozen equality resource example with six layers and eight length-2 intervals, and further abstract interval Hall banks. It checks integral atom matching, all binary cuts, exact rational collinear layer-cake gap decomposition, planar mean-width price inequalities via outward rational sqrt intervals, and the squared-distance gap charge (4). Formulae (1)--(5) follow from the actual tensor restriction and the stated Euclidean-price theorem, not from finite geometry samples. The remaining open bridge is how to derive resource restrictions or a price inequality directly from arbitrary old rank paths / unselectable insertion geometry without first assuming weighted validity. The tensor construction gives a rigorous common language and rigidity, not that missing ES step.
