# A strict controlled-invariant counterexample to the full finite-support comparison

## Exact theorem

There is a compact countable metric space X and a 1-controlled invariant i, in the precise sense of Definition 3.12 of Adams–Mémoli–Moy–Wang (2024), such that at the strict threshold r=1 the natural inclusion

  {ν∈P_fin(X): i_X(ν)<1} → {ν∈P(X): i_X(ν)<1}

is not a homotopy equivalence: it is not injective on path components.

The accompanying `path-connectedness.md` proves the stronger assertion required by the printed question: the entire all-Radon sublevel is path connected, whereas the finite part is not, so NO homotopy equivalence exists between the two spaces.

The invariant below is defined uniformly across all bounded metric spaces by an ambient measured distance. It satisfies stronger cross-space distance stability than the printed definition requires, so the counterexample does not exploit the fact that the latter states the pushforward axiom only for finite spaces. It is deliberately constructed, not a counterexample for the ordinary VR or Čech families.

## 1. Ambient measured distance and controlled invariant

For two bounded metric-measure spaces (Y,ν) and (Z,η), with Radon probabilities, define D as the infimum, over common metric spaces M and isometric embeddings of Y and Z in M, of W_infty^M of the two pushed probabilities. D is finite (use a sufficiently separated disjoint union), symmetric, nonnegative, and satisfies the triangle inequality. Indeed take almost minimizing common embeddings for Y,Z and Z,Q, amalgamate the two ambient metric spaces along isometric copies of Z, and apply the ordinary W_infty triangle inequality. The metric amalgam uses the infimum of lengths via Z for cross distances; it preserves both spaces isometrically, and quotienting zero distances if the glued subset is nonclosed does not change that fact. Taking the infimum gives the triangle inequality. We only require D to be a pseudometric.

For two measures on the same Y, D≤W_infty^Y by the common identity embedding.

For a map f:Y→Z between finite metric spaces, write Δ=dis(f)=sup_{y,y'}|d_Y(y,y')−d_Z(f(y),f(y'))|. For any h>Δ/2, put the two spaces into their disjoint union, with cross distance

  d(y,z)=inf_{a∈Y}[d_Y(y,a)+h+d_Z(f(a),z)].

This defines a metric preserving the two original metrics. For the only non-obvious triangle inequalities involving two cross edges, use |d_Y(a,b)−d_Z(f(a),f(b))|≤Δ<2h, together with the original triangle inequalities; the other cross triangle inequalities follow directly from the infimum. Distinct cross points have distance≥h>0. The graph coupling between ν and f#ν has distances ≤h, so D((Y,ν),(Z,f#ν))≤h. Letting h↓Δ/2 proves D≤Δ/2.

Fix the compact countable subset of the real line

  X={0,4,1}∪{1+2^{−j}: j=1,2,...},

with induced metric. Define probabilities for t∈[0,1] by

  μ_t = ((1+t)/4) δ_0 + (1/4)δ_4 + (1/4)δ_1
        + ((1−t)/4) ∑_{j≥1} 2^{−j} δ_{1+2^{−j}}.

They have total mass one and full support X for t<1. For t=1 the support is {0,1,4}. They depend weakly continuously (indeed linearly) on t. Put ε_0=1/16 and ε_t=t/16 for 0<t≤1.

For every bounded metric space Y and Radon probability ν on Y, define

  i_Y(ν)=1+ inf_{t∈[0,1]} [ D((Y,ν),(X,μ_t))−ε_t ].

This real function is bounded below by 15/16 and is finite because D is finite. By the triangle inequality, the infimum of these cones is 1-Lipschitz with respect to D: each individual distance function is 1-Lipschitz, uniformly in t, so both directional inequalities follow by infimizing. Hence on each bounded Y,

  |i_Y(ν)−i_Y(ν')|≤W_infty^Y(ν,ν'),

and for finite-space pushforward,

  i_Z(f#ν)≤i_Y(ν)+Δ/2.

These are stronger than the required inequalities with L=1 (the printed stability constants are LΔ and 2L W_infty). In particular the construction is a genuine 1-controlled invariant uniformly defined for every bounded metric space, also invariant under marked metric-space isometries. The strict threshold set is the union of the D-open template balls because an infimum is negative iff at least one term is negative:

  U_Y={ν:i_Y(ν)<1}=∪_{t∈[0,1]}{ν:D((Y,ν),(X,μ_t))<ε_t}.

## 2. Every template ball on X identifies mass at the endpoints, and increasingly many isolated labels

Take ν∈U_X and choose t and a common-space embedding/coupling realizing a W_infty upper bound strictly below ε_t. Since both copies of X are compact, the coupling support lies on paired points of X. In their original coordinates, every pair (x,y), (x',y') of coupling support satisfies

  ||x−x'|−|y−y'|| < 2 ε_t ≤ 1/8.

Here x is a template label, y a target label. For each positive-mass template atom one may choose a partner because the corresponding row of the coupling has positive mass and Radon support has full mass.

Template labels 0 and 4 have positive mass and distance 4. In X, the only pair of distance>3 is {0,4} (all nonendpoints lie in [1,3/2]). Thus any chosen partners of template 0 and 4 must be 0 and 4 in some order. The order cannot be reversed: template label 1 has positive mass and would require a partner within 1/8 of 3 by comparing distances to the partner of template 0 (which would be 4); no point of X is so close to 3. Therefore there are paired support points (0,0) and (4,4). Comparing every paired (x,y) to (0,0) gives

  |x−y| = ||x−0|−|y−0|| < 2 ε_t.

This inequality also prevents any other x or y from sharing endpoint 0 because its separation from the rest of X is at least 1. Hence ν({0})=(1+t)/4, and similarly ν({4})=1/4. In particular t is uniquely recoverable from ν by

  τ(ν)=4ν({0})−1∈[0,1].

This parameter is weakly continuous because {0} is clopen in X.

For any fixed isolated cluster label x_j=1+2^{−j}, its distance to X\{x_j} is a strictly positive number s_j. Whenever 2ε_t<s_j, the paired-support inequality prohibits transport into or out of x_j except along its own diagonal; therefore

  ν({x_j})=((1−t)/4)2^{−j}.

This also holds if the template mass is zero: no other template point can transport to that label. Consequently, if ν_m∈U_X with τ(ν_m)>0 and τ(ν_m)→0, every weak limit in P(X) must be μ_0. Indeed t_m=τ(ν_m), so ε_{t_m}→0, forcing the displayed identity eventually for every fixed isolated label. Mass at 0 and 4 tends to 1/4 each, and then all masses at x_j tend to μ0 values. Since each isolated singleton is clopen, weak continuity gives its exact limit mass; the only remaining point 1 must have the residual 1/4. This uniquely determines μ0.

## 3. A pair of finite measures joined in the full U_X but not in its finite part

Choose N large enough that 2^{−N}<ε_0. Replace in μ0 all tail atoms x_j with j>N by the point 1, retaining all other masses. Denote the resulting finitely supported probability by ν0. The explicit tail-collapse coupling yields W_infty(ν0,μ0)≤2^{−(N+1)}<ε0. Thus ν0∈U_X and τ(ν0)=0. The straight-line homotopy from ν0 to μ0 stays in the same template ball: mixing the tail-collapse coupling with the identity coupling gives W_infty distance to μ0 at most this same bound. Then the path t↦μ_t lies in U_X because D(μ_t,μ_t)=0<ε_t for every t. It reaches the finite measure μ1 at τ=1. Hence ν0 and μ1 are in the same path component of U_X.

Suppose a continuous finite-support path γ:[0,1]→U_X∩P_fin(X) joined ν0 to μ1. The continuous function τ∘γ is zero at 0 and one at 1, nonnegative everywhere. Let (a,1] be the component containing 1 of its strict-positive preimage in [0,1]. Then a∈[0,1), τ(γ(a))=0, and there is a sequence t_m↓a with positive τ(γ(t_m))→0. By continuity, γ(t_m) converges weakly to γ(a). Section 2 forces γ(a)=μ0, which has infinite support. This contradicts the path's finite-support requirement. Thus ν0 and μ1 lie in different path components of the finite-support subspace. The actual inclusion is not injective on π0, so cannot be a homotopy equivalence.

The argument does not require the entire U_X to be path connected, only this exhibited pair.

## 4. Relation to the printed questions, and zero interleaving

Adams, Mémoli, Moy, Wang, *The persistent topology of optimal transport based metric thickenings*, Algebraic & Geometric Topology 24:1 (2024), 393–447, DOI 10.2140/agt.2024.24.393, journal primary https://msp.org/agt/2024/24-1/agt-v24-n1-p11-p.pdf, Definition 3.12 (printed pp.409–410), and preprint https://arxiv.org/pdf/2109.15061, Def.3.12 PDF pp.20–21 and §9 Q2 PDF p.48. The journal definition explicitly requires pushforward distortion stability only between finite metric spaces and W_infty stability on all bounded metric spaces; the construction satisfies both and is also globally D-Lipschitz. Q2 compares all-Radon strict sublevels and their finite-support counterparts for totally bounded X, including the arbitrary controlled-invariant version. This counterexample answers that arbitrary version negatively. The ordinary p-VR and p-Čech comparisons are not contradicted: their strict finite-p branches follow the open-subspace theorem, and ∞ branches follow the separate countable mass-open support-cover theorem.

No contradiction with Corollary 5.3's zero interleaving: this is a same-threshold discrepancy, not a positive-length persistent feature. Indeed on any totally bounded X and any η>0, choose a finite η-net and continuous finite partition of unity subordinate to balls of radius 2η. Replacing each measure by its finite partition masses at the net representatives is continuous weakly and admits a coupling moving every point by at most 2η. The straight-line homotopy has the same W_infty bound by mixed couplings, hence our i changes by at most 2η, arbitrarily small. The natural inclusion and this finite approximation supply an arbitrarily small shifted comparison, consistent with zero interleaving infimum. This construction cannot guarantee preservation of the *exact* level r=1, as the path obstruction above demonstrates.

This is a formal counterexample to the arbitrary-controlled-invariant assertion under its published definition, and does not assert that any common natural geometric invariant lacks an analogous equivalence. No priority or exhaustive literature claim is made.
