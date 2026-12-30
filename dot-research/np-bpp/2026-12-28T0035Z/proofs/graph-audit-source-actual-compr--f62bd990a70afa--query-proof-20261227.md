# Residue-correlated weighted T-join acquisition with path-share overflow certificate

This complements whole-cube fractional interval-clamp reserves. Instead of requiring safe recourse for every independent combination of residues, select a globally consistent actual residue vector minimizing a verified additive cost bound for the chosen recourse paths. Under an actual order-two graphic quotient, the residue choice is an exact weighted T-join. A strict total overflow bound below one is amplified by the integral period LP into exact old-bank membership. No universally small cost or generic graphic quotient is claimed.

## 1. Actual order-two graphic residue model

As before, the input is an exact old Boolean affine-bank query after verified complete-coin grouping, all affine offsets and old-menu dependency equations retained, Vq=d with count intervals [0,S_j] (signed intervals shifted first), integral data. Assume the actual complete column system is represented in verified integer graph divergence coordinates: each core direction is twice an oriented incidence column b_e, each exceptional direction is one ordinary oriented incidence column b_j, and exception endpoints lie in a common core component. Remove one vertex coordinate per core component, with zero total divergence on that component restored when needed. Core edges connect that component. Thus their actual image lattice is K0=2Λ, where Λ is the componentwise integer zero-sum divergence lattice; a spanning tree gives an integral basis of Λ. Every nonzero exceptional direction has order exactly two modulo K0, and enlarged period directions normalized in K0 coordinates are ordinary graph incidence, TU. Zero directions can be removed. These specific structural assumptions are checked, not extrapolated to arbitrary integer systems.

Every exception count has residues r_j in R_j={0,1}∩[0,S_j], so cap-zero columns force residue0 (they can alternatively be omitted). Signed translated bounds remain handled exactly by their target shift. The necessary and sufficient congruence condition for permitted residues is

    Σ_j r_j b_j = d mod 2Λ.

Equivalently this is a GF2 incidence boundary condition on the actual exception graph, with direction signs irrelevant modulo2. If reduced coordinates omit one root vertex, restore its required parity by the zero-total component identity, rather than leave a parity equation missing. A residue variable forced in advance to0 or1 by an actual interval or supplied exact condition is retained as fixed, not as a free flip. If d not in Λ reject before any residue processing. This congruence is necessary for any feasible original count vector, independently of the recourse certificate.

## 2. Actual real starting point and path-share cost

Find any actual real feasible q* of the original count equation and boxes, for instance by exact LP. If none, exact original query NO. This paper does not require q* to have a universal reserve or all exception points in common residue intervals. Let s_e be the actual symmetric core reserve min(q*_e,S_e−q*_e). For each exceptional direction b_j choose and verify one actual oriented core path P_j between its endpoints (exists by the core connectivity assumption). Its signed unit edge flow f^j satisfies B_core f^j=b_j, with entries0 or±1.

For each j and each actual path edge e∈P_j, assign a nonnegative rational share a_je of available reserve, with

    Σ_{j:e∈P_j} a_je ≤ s_e

on every actual core coordinate. The all-zero share assignment is always allowed. Shares and paths are checked mechanically against actual q* and actual graph. They may also be optimized by another procedure; no optimal share acquisition assumed here.

For a candidate allowed residue r, clamp q*_j to its actual real residue interval

    I_{j,r}=[r,r+2 floor((S_j−r)/2)].

Let q'_{j,r} be the clamped value and θ_j(r)=|q'_{j,r}−q*_j|/2, the actual normalized period perturbation, not the previous worst-over-all-residues bound. Define the actual nonnegative cost

    c_j(r)=Σ_{e∈P_j} max(0,θ_j(r)−a_je).

For any allowed residue tuple satisfying congruence, choose these actual clamps and change the core counts by

    Δ_e = −Σ_j ((q'_{j,r_j}−q*_j)/2) f^j_e.

In original divergence coordinates, applying 2B_core cancels precisely the exceptional changes, so Vq'=d exactly. All exception counts remain in their correct real residue intervals; period k'_j=(q'_{j,r_j}−r_j)/2 may be fractional. On any actual core edge, overflow outside its original interval is bounded by

    overflow_e ≤ max(0, |Δ_e|−s_e)
               ≤ max(0, Σ_{j:e∈P_j} θ_j(r_j)−s_e)
               ≤ Σ_{j:e∈P_j} max(0,θ_j(r_j)−a_je).

The last inequality follows from s_e≥Σ shares and the sum of positive parts dominating the positive part of a sum. Summing over actual core edges gives total real overflow ≤Σ_j c_j(r_j). This accounts safely for overlapping paths and shared physical capacity; no edge reserve is spent twice beyond its explicit share budget. Opposite signed path cancellations can only strengthen the actual result. Exact costs and the actual resulting correction can be checked using rational arithmetic.

## 3. Exact weighted residue selection via T-join

For each exception choose a cheaper allowed residue r^0_j under c_j (tie deterministic). If its allowed set is singleton, that choice is forced; it supplies its actual boundary contribution and cannot be flipped. Let t be the required binary divergence d mod2 minus the incidence boundary of r^0 (same as XOR). On every freely flippable exception edge choose nonnegative weight

    w_j=c_j(1−r^0_j)−c_j(r^0_j).

Any other permitted residue tuple is obtained by flipping a subset J of precisely these free edges. It satisfies the necessary congruence iff the GF2 odd-degree vertex set of J is the support T of t. Its total cost is

    Σ_j c_j(r^0_j) + Σ_{j∈J} w_j.

Thus optimizing the additive bound is exactly a minimum nonnegative-weight T-join in the actual free-exception graph. Fixed edges are not available in that graph after their known baseline contribution. If a free component has an odd number of required T vertices, no T-join exists and actual residue congruence is impossible; this is exact necessary NO, not failure of a heuristic. Otherwise solve each component by shortest-path distances among T vertices and minimum perfect matching, taking XOR of corresponding paths, as proved for planar dual joins earlier. The decomposition argument supplies exact minimum cost in any graph here; no planarity/genus assumption needed. For empty T choose no flips. All arithmetic rational polynomial bit, and original residue bits reconstructed and checked. No extra dummy is necessary after restoring one omitted root parity per component; if using an implementation with explicit component root, it must carry the restored required parity rather than an unconstrained dummy.

If minimum actual total cost <1, use its chosen residues and the fixed actual paths to obtain the real period point with total core overflow <1. Apply the established overflow LP: in-box core variables x plus duplicate positive/negative column overflow variables p,n∈[0,1], actual exception period intervals, integral RHS and TU. Minimize Σ(p+n). The real witness has objective<1; integral optimum is zero, so exact original integer counts follow. Complete-coin reconstruction then yields actual old Boolean evaluation bits, verified on the full original query. If optimized total cost≥1, the sufficient bound on this q*, paths and shares is not strong enough; original query UNKNOWN by this certificate. Sometimes the actual constructed correction has smaller overflow due to cancellation, which may be directly checked and used instead if <1. There is no generic small cost assertion.

## 4. Strict growing supplied simplex carrier

Take a root o and n≥3 leaves, connected core star with oriented root→leaf edges. Each actual core direction is twice incidence, each count interval [0,1]. Add a directed cycle through all leaves as exceptional directions of ordinary incidence, each interval [0,1]. Use an explicit stable simplex with exactly 2n old coordinate bits, one for each core or exception potential form, root pinned. The supplied current integer chart maps n leaf potentials injectively into Z^{2n}; all actual coordinate forms have offset0, and the zeroth barycentric form has offset1. A specified zero-offset query excludes that zeroth bit. Every group is a singleton complete-coin group, core lattice 2Λ, exception order2, period matrix ordinary incidence. This is an abstract old-menu example, not a native physical compiler.

Request d=2Σ_{core} b_e, the saturated star divergence. Every original real feasible point has all core counts1: evaluating at the root cut gives 2Σ_core q_e=2n, since exceptions never touch root and q_e≤1. Thus actual symmetric core reserves are zero for every feasible point. Each exception count lies in [0,1], its residue intervals are singleton {0} and {1}; previous worst clamping factor is at least1/4 for each j. Any cut separating a single leaf has positive demand from the two incident cycle edges but zero core reserve. Hence the true independent worst-bound variable-demand reserve polytope is empty. Its upward-reserve/downward-demand grid test M>m_c(m_d+1)=n(n+1) also rejects every explicitly feasible candidate: reserves round to zero, at least one crossing demand rounds to strictly positive. The failure does not depend on choice of q* or LP center.

Nevertheless choose actual q*_core=1 and q*_exception=x=1/(10n) on every directed cycle edge. Exception contributions circulate, so the original real target is satisfied exactly. The required residue divergence is even (d mod2=0); on the simple leaf cycle its permitted residues are all0 or all1, since each vertex must have an even number of chosen incident edges. Choose actual core path between each adjacent pair of leaves via root, length two. Reserve shares zero. For residue0, θ=x/2, path charge x; for residue1, θ=(1−x)/2, path charge 1−x. The weighted T-join optimum chooses all0 (the individually cheaper baseline already has even boundary) and total cost n x=1/10<1. Its actual path corrections cancel by circulation, so even the real clamped core vector stays at1; the advertised upper bound safely overcounts. The integral period solution with all core1, all exception0 is an exact old-bit witness. All counts and query normal verified directly.

This growing example has positive fractional exception counts and genuinely global residue cycle consistency; the actual chosen pattern beats every independent worst-residue cube reserve center, including the bounded-genus grid test. It is easy by other methods, and the weighted join here chooses a trivial zero-flip baseline, not a claim of difficult parity optimization. It establishes a strict distinction in sufficient query certificates, not a solver lower bound.

## 5. Limits

The order-two scaled graphic core is a verified structural hypothesis; an arbitrary finite quotient need not have graph-incidence residue equations or binary choices. Path-share costs are conservative, and low actual optimum may require better paths, shares or q*. No generic mechanical small cost or favorable chart acquisition is asserted. The integral overflow amplifier is essential: a fractional clamped count is not itself a Boolean bank witness. The final actual period matrix and original complete-coin menus guarantee exact old-bit reconstruction. This is not an arbitrary NP inclusion or fixed-gap result.
