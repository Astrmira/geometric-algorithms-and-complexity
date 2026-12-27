# Tight dual residue frames as all-target chart acquisition; exact optimum difference-polytope

**Scope.** Complement to actual dual secant/projector frames and complete graph-tension certificate. A verified tight norm lower does more than certify NO or optimum: it forces every true target to obey actual integer readout/linear equality predicates, with an explicit paid slack cover if the lower falls slightly short. On verified integer graph tension lattices a complete balanced secant certificate determines the ENTIRE set of optimal integer potentials as difference constraints of width≤1 per actual edge, giving polynomial exact optimization of physical linear readouts over all exact targets. Strict analytic connected proper cubic N42K YES family has a positive-weight unique-nearest dual tightness pin reducing true high-dimensional real chart by1. This is not a claim beyond all possible local affine closure (that simple aggregate base also exposes the pin). Existing dipole family illustrates full target chart of exponential cardinality. No generic tight/slack/frame availability, no arbitrary SAT solution, no new raw search.

Credit: elementary nonnegative residual/tightness decomposition (prior physical tight residual/capacity methods), integer residue secants, rational PSD, classical difference constraints/TU, previous actual complete graph-tension dual proof. The new composition identifies target-compatible actual and virtual readout predicates from true lattice-frame slack; not a new generic LP complementary slackness theorem.

## 1. Exact identity for actual dual residual slack

Use a verified nonempty integer physical chart L=a+B Z^d inside actual positive proper cubic A x=1, retaining all exact physical targets. Genuine entire physical homogeneous basis B. Let μ=(1/3)1, c=a+B z_* orthogonal projection of μ to chart affine hull, C_0=||c−μ||², G=B^T B. Put v=z−z_* and r=B v=x−c. Exact physical integer excess

    E(x)=C_0+v^T G v−2N/9

even nonnegative, zero iff exact binary. Let R_target=2N/9−C_0. For any true target in retained chart, v^T G v=R_target exactly.

A finite measured dual affine-envelope bank as in prior proof:
B2-native-actual-dual-lattice-residue-secant-Delaunay-affine-envelope-balanced-PSD-frame-exact-N84K-energy-strict-constant-bank-gap-proof-20261227.md

For each term j, there is an actual nonnegative quadratic resource v^T P_j v (e.g. single true dual q_j, m_j=B^T q_j∈Z^d, P_j=m_j m_j^T; or projected joint true dual Q_j with M=B^T Q integral and P_j=M D^{-1} M^T). It comes with a verified affine lower line

    v^T P_j v ≥ l_j^T v+b_j

on every actual integer lattice point v=z−z_* (not necessarily on all real v). For scalar residue this is verified by nearest-integer constant or actual secant; for small joint dual profile by true profile affine minimum lower from exact/safe shifted CVP. Let λ_j≥0 rational, set
    H=G−Σ λ_j P_j,
    l=Σ λ_j l_j,
    b=Σ λ_j b_j.

A verified lower L uses exact rational PSD

    M = [ H      l/2 ]
        [ l^T/2  b−L ]  ≽0.

Then for every actual integer point in chart there is the exact NONNEGATIVE slack identity

    v^T G v−L
      = [v;1]^T M [v;1]
        + Σ_j λ_j (v^T P_j v−l_j^T v−b_j).

All summands are genuine nonnegative on this actual integer lattice. No cancellation of positive slack between blocks, no fake independence of their profiles. We may include zero λ terms but they supply no restrictions. For true targets the left side is the FIXED budget η=R_target−L. If η<0 then exact NO already. If η=0, every term with positive λ is tight and the PSD quadratic is zero.

## 2. Exact tight readouts and necessary chart refinement

When η=0, every true target satisfies M[v;1]=0, because rational symmetric PSD M has w^T M w=0 iff M w=0 (orthogonal spectral decomposition or exact congruence); this is an actual real affine linear relation in z, with known rational constants. Clear denominators to true integer equations on chart coefficients z; retain full physical map x=a+Bz. These equations may be mechanically checked for rank reduction. Do not make up a physical constraint from a zero multiplier or a non-PSD approximate matrix.

For each used scalar dual q with m=B^T q∈Z^d, define α0=q^T(c−a) rational, α=frac α0. Its genuine integer readout is m^T z∈Z, and t=q^T r=m^T z−α0∈Z−α.

* A constant nearest residue line t²≥δ² with δ=dist(α0,Z) is tight only at the nearest one or two integers m^T z to α0. If α≠1/2 there is exactly one, giving actual integer affine equality on z. If α=1/2 two adjacent integers remain. This can expose a nonlocal affine phase pin, not just a physical coordinate bit.
* A true adjacent secant t²≥(2l+1)t−l(l+1), l=k−α (integer k), is tight exactly at t∈{l,l+1}. Thus m^T z∈{floor α0+k,floor α0+k+1}. This is an actual target-compatible adjacent integer readout, potentially with arbitrarily many physical coordinate coefficients. It can be represented by a new **virtual** Boolean bit b=m^T z−(floor α0+k), b∈{0,1}. Such a bit is only a verified auxiliary readout, not a physical row/material, contributes no degree, weight or objective. In expanded integer system keep the exact defining equation and include b in subsequent local cube/lattice closure if useful. For a general verified secant convex combination, equality means equality of every positively weighted constituent, so intersection of their allowed sets (possibly singleton). If a genuine line is supplied by other method, compute/check its exact actual equality set, never presume nearest residues if not warranted.
* For a joint projected affine-envelope term Q, D=Q^T Q, M0=B^T Q integer, p=M0^T z−Q^T(c−a). A tight exact affine lower p^T D^{-1} p ≥ s^T p+β means p attains the genuine shifted integer-profile CVP minimum in its actual image group M0^T Z^d−v0. When measured profile dimension/ranges permit, enumerate all such minimizing profiles. This is a finite actual menu because metric positive definite and shift fixed. Retain exact menu as a verified necessary condition, or add integer affine/lattice hull of that menu (weaker safe relation), or branch its actual alternatives. If β is only a lower bound and its equality set empty, detect exact NO if verified; no assumption that every bound tight on some actual profile. Profile membership in the actual integer image (HNF) matters.

All new equations/readout predicates hold for EVERY true target by slack identity. Multiple virtual readouts share the same coefficient/physical variables and must be kept globally consistently. Cross-field integer extension on new virtual Boolean coordinates must treat their definitions as actual necessary algebraic constraints, not fake physical clauses. Exact physical objective is still on original A rows. Retain all true targets, and recompute actual lattice/center/basis/frame if new equations imposed; previous geometric certificate may not retain same K and dual basis after reduction. A measured finite bank can be processed in polynomial bit time excluding any separately measured profile enumeration, and independent nonempty affine constraints strictly reduce rank (at most current physical rank many rank drops). No claim of generic termination/large reduction when indefinitely generating new readouts; existing finite local lattice-hull saturation theorem covers its own bounded arity domain.

## 3. Paid slack support with small measurable budget

If η>0, target still obeys total nonnegative slack budget η. For each used predicate compute certified lower γ_j>0 on any nonzero weighted slack on actual integer profiles, or leave it unpriced/unconstrained. Scalar adjacent secant slack is exactly

    (t−l)(t−l−1)=n(n−1),  n∈Z,

so zero or at least2, multiplied by λ_j. For constant nearest-residue bound, if α≠1/2 next-nearest squared gap is |1−2α|>0 (at α=0 gap1); at α=1/2 two ties and next positive gap2. This gives exact positive minimum weighted gap. Other fixed rational lines/profile quadratics take values with fixed bounded common denominators on their integer variables, so nonzero slack is at least inverse of an explicitly computed integer common denominator (possibly tiny, use measured value); exact next-gap enumeration may be stronger. For joint CVP envelope, exact tight menu and smallest positive gap can be bounded from actual finite profile enumeration plus a safe tail, or use denominator bound; do not assume constant gap. A rational PSD quadratic [v;1]^T M[v;1] also takes rational values with a fixed denominator on integer z, so positive minimum has such a certified lower (again may be tiny). If this bound exceeds η, PSD must be exactly tight and its linear zero equations follow.

For priced predicate set P with all γ_j≥γ>0, at most floor(η/γ) predicates in P can be non-tight in ANY true target. More precise actual weighted support knapsack bound Σ_{non-tight} γ_j≤η. Enumerate subsets J⊂P of size≤floor(η/γ) (or feasible knapsack subsets); in each branch impose tightness of all predicates not in J, leave J unrestricted. If treating PSD zero as a priced predicate, include its one ID. The union of these branches contains all true targets; one branch chooses the actual non-tight predicates for each. This does not pretend J must be non-tight; allowing extra paid support harmless. Each retained equality/virtual bit/menu constraint certified exactly as §2. Subsequent exact solvers on all branches may prove NO or find true target. With polynomial #predicates, measured non-tight count O(log input) yields quasi-polynomial number of branches, but no claim each resulting affine/Boolean chart is solvable quickly. Unpriced terms retain only global bound, not forced. No universal small η, denominator, frame bank, or useful rank decrease. This is a target-compatible support acquisition on genuine nonlocal residue tests, not a generic approximation by deleting original physical rows. Near physical words outside chart not covered.

## 4. Entire optimum integer target polytope of verified graph-tension lattice

Use the prior complete graph-tension dual certificate:
B2-native-actual-graph-tension-integer-common-threshold-convex-envelope-exact-dual-secant-flow-complete-certificate-twin-cloud-physical-backpropagation-proof-20261227.md

In verified actual integer obtuse-superbasis representation, true coefficient potential graph on vertices 0,...,d, one root fixed, positive integer weights w_e on connected graph, integer edge normal n_e=e_i−e_j (e_root=0). Real center coefficient z_*; full squared residual norm is Σ w_e[n_e^T(z−z_*)]^2. Let z^opt be actual global closest integer coefficient word (verified by residual interval flow or full exact solver). At z^opt choose slopes s_e between its adjacent unweighted residue secants as in preceding theorem, with exact conservation Σ w_e s_e n_e=0. This yields balanced frame with all positive edge weights, exact Gram resource, and equality at z^opt, hence lower = exact min residual norm.

Let d_e=n_e^T z^opt integer actual edge difference, t_e*=n_e^T(z^opt−z_*). Every optimum integer coefficient vector must make each positive-weight residue supporting line exact by §1 with budget0:
- if 2t_e*−1 < s_e < 2t_e*+1 (strict interior), slope is positive combination of adjacent secants with distinct second endpoints; intersection equalities force edge difference d_e exactly;
- if s_e=2t_e*−1 (left endpoint), equality allowed exactly differences d_e−1,d_e;
- if s_e=2t_e*+1 (right endpoint), allowed exactly d_e,d_e+1.
These are exact rational comparisons, with integer bounds l_e,u_e, width≤1. The endpoints distinct because weight positive (unweighted slopes differ2); zero weight edges omitted. Conversely any integer coefficient vector satisfying ALL these difference intervals has each balance inequality tight, so its original actual squared norm equals exact optimum. Thus **the entire set** of optimum integer lattice coefficients is exactly the integer points of the polytope

    l_e ≤ z_i−z_j ≤ u_e    on every actual positive tension edge,
    z_root=0.

No extra “optimality flag” or unknown hidden target. This may have exponentially many integer points; we describe them implicitly. If the min physical E=0 and original exact targets retained, it is precisely the set of all physical exact binary word coefficients, bijective via verified B. If min E>0, it analogously describes all closest integer chart words (not binary targets).

The difference-constraints matrix is TU (transpose of graph oriented incidence with root column deleted, and signed row duplicates), RHS integer. An elementary proof of TU uses expansion of any square submatrix along a row with at most one nonzero, else all rows have two opposite signs giving dependence; one can equivalently transpose and use standard incidence proof. Rooted positive graph connected, all l_e,u_e finite; feasible set bounded by path sums of these intervals. Nonempty by z^opt. Hence its real polytope is exactly the convex hull of its integer points (integral vertices by TU and Cramer's rule). Any actual rational linear functional of z or physical x=a+B z can be minimized/maximized exactly by rational LP, with actual integer achieving vertex if desired. In particular all physical coordinate ranges, any measured readout ranges, exact all-target pins and signed aliases (evaluate x_i−x_j, x_i+x_j over polytope) can be acquired deterministically in polynomial time after certificate. For binary target chart, range constant0/1 gives pin; pair difference always0 gives equality, pair sum always1 gives complement. More general affine hull of all optimum coefficient points can be acquired by polynomially many LP calls: start feasible point, maintain discovered rational affine span, choose basis of normals to span, optimize each normal both signs, add any point outside current span; dimension increases at most d. If all normal extrema constant at current values, polytope contained in span and equality. This computes full affine hull of all target integer points because polytope integral. No claim such general optimum polytope exists without complete graph-tension frame.

For graph potential differences specifically, upper bound on z_i−z_j is exact shortest-path distance from j to i in constraints digraph (arc j→i with upper u_e and reverse i→j with upper −l_e); minimum is negative of reverse shortest distance. Feasible constraints imply no negative cycle; both directions across connected graph give finite path distances. To attain max difference, set potentials to distances from j, shift root to0; distance satisfies every edge inequality (triangle inequality) and integer bounds, giving z_i−z_j exactly that shortest distance. Thus exact all-pair potential difference ranges also mechanical without generic LP. Physical readouts may be arbitrary linear combinations, for those use TU LP.

Example: prior connected proper cubic dipole family with t pair nodes/owners, integer parameters a (common owner bit) and z_i (pair anti coefficient), particular a=0,u_i=1,v_i=0, center β_a=1/3, β_i=−1/3. Verified graph weight1 on z_i–a and z_i–0, weight t on a–0. Choose oriented edges z_i−a with s=+1/3 (secant through residues −1/3,2/3), z_i−0 with s=−1/3 (through residues −2/3,1/3), a−0 with s=+1/3 (weight t). Slopes conserve at each z_i (+1/3−1/3) and a (−t/3+t/3). Equality intervals exactly

    −1 ≤ z_i−a ≤0,    −1 ≤ z_i ≤0,    0≤ a ≤1.

With integer coefficients, a=0 permits arbitrary z_i∈{−1,0}; a=1 forces every z_i=0. This is precisely 2^t+1 actual physical exact words (one true member per pair at a0, all owners true at a1). Nonempty, exact E0, no seed enumeration. This analytic all-target chart is implicit despite exponential count. It has full affine span dimension t+1, so no rank-reduction claim from this particular dipole example. It is a direct counterpoint to just returning one solution.

## 5. Strict high-dimensional YES rank drop from tight positive dual residue

A separate analytic actual base N6 (lowgirth, no new raw search): four materials A1..A4, two B1,B2. Rows (A_u,A_v,B1) for K4 edges 12,13,24; rows (A_u,A_v,B2) for edges14,23,34. All six rows proper distinct, every variable degree3, connected. Equal pair sums with B1 force A2=A3 and A1=A4. Equalities for B2 include sums2A1 and2A2, hence all four A equal a. Then B1=B2=1−2a. Conversely these values satisfy all actual rows. Real dimension1, integer a∈Z. Primitive actual direction k=(1,1,1,1,−2,−2), sum0, norm²12. Unique aggregate exact binary choice a=0 (A0,B1), other integers not all binary.

Apply the preceding verified connected twin-column cloud construction to each of the six aggregate materials with K exterior copies of each actual row. Each cloud has 3K singleton materials and 2K private pairs, using any connected simple (3,2)-incidence bipgraph (e.g. subdivision of connected loopless cubic multigraph on 2K vertices), pair+singleton physical rows. Every external occurrence assigned its own singleton (each aggregate degree3, K copies gives 3K slots). Actual N=42K materials, 36K pair rows +6K exterior =42K, proper distinct, cubic connected. No highgirth assumption. Entire integer chart exactly scalar a plus 12K independent pair anti directions (every pair sum1−aggregate value); thus real and integer direction rank12K+1. Exact target exists at a=0 with every A-cloud pair sum1 balanced binary and B-cloud pair sum0 both0.

As previous N84K computation, use genuine saturated basis U anti columns b_i=e_u−e_v and global g with singleton derivatives k_v, lift pair derivative −k_v to one member. Orthogonal off anti direction g' has norm²4K Σ k²=48K. Real center corresponds a=1/3, physical x0 integer particular at a=0, hence true dual q0=g'/48K has dot0 with anti, dot1 with g, residue distance δ=1/3 (unique nearest residue t=−1/3). Let P_anti, P_global denote the two actual orthogonal direction projectors. For all 24K physical pair MEMBER coordinate duals q_i=P_Kspace e_i, use central secants (α=1/3) with weight1. Their total resource P_anti+P_global/4 by the exact same pair projection identity (2K pairs per old variable and norm denominator4K Σ k²). Their slopes cancel because Σ k=0. Intercept 24K*2/9=16K/3. On q0 use constant nearest residue bound with weight36K=3/4·48K, remaining global projector resource, contribution36K/9=4K. Total exact norm lower

    16K/3 + 4K = 28K/3 = 2N/9.

True exact target exists, so η=0. Every true target must make this positive-weight q0 constant residue bound tight, forcing q0·(x−μ)=−1/3, i.e. a=0. Hence a genuine nonlocal actual affine coefficient readout pin from dual frame reduces the physical homogeneous rank from12K+1 to12K, preserving all true targets. Subsequent physical coordinate pins/splits may reduce further; no need for them to establish this strict rank drop. The highdim target set includes independent choices within all A-cloud pairs.

This is a verified analytic YES rank reduction, not merely a proposed chart or unattained lower. It does not claim separation from every preexisting inference: the simple aggregate N6 equations and binary aliases can also expose a=0 locally after quotient. We use it to establish actual dual equality acquisition is realizable on connected growing dimension, not a hard benchmark, highgirth, or universal progress. No new raw search.

## 6. Conclusion

A dual norm bound strictly above radius gives exact NO; tight radius gives algebraic readout/PSD-zero refinements on all targets; a small measured slack gives finite disjunction cover of paid non-tight predicates. On a globally optimized true graph-tension subchart, complete secant dual identifies whole optimum polytope via width≤1 integer differences, supporting exact all-target readout ranges and affine hull. These are target-space acquisition tools, not promises every input has helpful frame or small measured parameters. All physical row checks, integer chart integrity, tie/offset/PSD validity, and exact target-safety remain essential. No near physical lower outside chart, no NP inclusion.
