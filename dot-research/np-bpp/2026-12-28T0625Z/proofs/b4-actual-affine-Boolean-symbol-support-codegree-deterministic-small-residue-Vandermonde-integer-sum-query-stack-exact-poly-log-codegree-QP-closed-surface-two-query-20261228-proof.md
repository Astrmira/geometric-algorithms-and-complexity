
# Deterministic Vandermonde stacks of actual bounded-integer sum queries for bounded symbol support codegree: P/QP source solver, two-query closed surfaces, and measured scope

2026-12-28. B4, root. Abstract exact rational affine Boolean source mathematics. Extends the previously proved actual noncoordinate contraction query identity and rainbow simplicial/topology control:

- `b4-c7-actual-affine-Boolean-third-symbol-noncoordinate-bounded-integer-sum-query-exact-contraction-rank-randomized-acquisition-conditional-QP-many-triangle-carrier-20261228-proof.md`.
- `b4-actual-affine-Boolean-monomial-third-symbol-rainbow-simplicial-boundary-top-homology-nonorientable-surface-allsum-injective-no-free-edge-positive-cubic-carrier-20261228-proof.md`.

Also uses C7 actual affine zero-third algebra and C4-B4-C7 fixed-degree leading-bank modular solver for arbitrary zero h-symbol (standard polynomial algebra, no novelty for Vandermonde determinants or Bertrand theorem). The new deterministic acquisition is a STACK of bounded integer linear sums with known full contraction rank for actual symbol spaces of bounded support extension codegree, even when the dimensions of those spaces are individually huge, the coefficients coupled, and no single contraction injective. Modular choice of the integer query coefficients reduces branch alphabet product from d^{O(b²)} to d^{O(b)}. No supplied pseudoexpectation, no general small b or NP inclusion.

## 1. Actual symbol and its support extension codegree

Input rational A x=b, x Boolean, real affine elimination yields x=a+N y with d free actual ORIGINAL material bits y, and row normals n_i. Let h≥2 be fixed, and S_h the homogeneous degree-h symbol: the rational symmetric h-tensors T whose contraction with n_i,n_i on two factors is zero for every original actual i. Equivalently S_h is the dual quotient to homogeneous leading span of all (n_i·y)^2 times degree-(h−2) monomials. Construct its basis by exact rational linear algebra on that explicit polynomial-size space for fixed h. Because actual free coordinates themselves occur as original readout normals e_j, any entry of T with repeated indices vanishes (contract e_j twice, use symmetry). Thus S_h consists of squarefree coefficients indexed by actual h-subsets of [d], even though their coefficients may satisfy arbitrary coupled linear constraints.

Define SUPPORT here to mean the set H of actual h-subsets Q for which T_Q is nonzero in at least one tensor T∈S_h. Compute it by scanning a rational basis for S_h and taking the union of nonzero coordinates. This is the full **symbol support in the actual chosen free-bit basis**, not merely the smaller set of nonpivot/free monomial columns after elimination. Replacing H by only free leading columns is not valid for coupled tensors; nonzero coefficients at pivot coordinates can still matter. One may use any verified superset of this true support for the conservative bound.

For a distinct-index (h−1)-subset P, put
    E(P)={i∉P : P∪{i} in H}.
Let
    b=max_P |E(P)|.
This is the actual measured support extension codegree (take b=0 if H empty). If b=0 then S_h=0 and no query necessary. If h>d, likewise no h-subsets and S_h=0. For h=3, b counts possible third indices for each actual free-bit pair, including coupled stress support. There is no generic bound small in n.

For any rational linear functional ell on y, contraction C_ell:T↦T(ell,·,...,·) lies in S_(h−1) and its coefficient at P is
    (C_ell T)_P = Σ_{i∈E(P)} ell_i T_(P∪{i}),                (1)
in the symmetric coordinate-per-unordered-index convention. Exact repeated-index zero means no other terms. The method below kills these coefficients simultaneously without requiring a single ell whose contraction injective, or a basis of independent monomial supports.

## 2. Deterministic modular Vandermonde queries over actual integer sums

Assume b>0, d≥2. Choose prime p with d<p≤2d (standard Bertrand postulate), deterministically by scanning this interval and trial division. This numeric interval is polynomial in explicit variable count d, not a search for an enormous prime or a factoring oracle. Each candidate primality trial takes polynomial time even by the elementary divisor test through its square root. Label free coordinates i=1,...,d; these are distinct nonzero residues modulo p.

For a=0,...,b−1 define actual integer row
    ell^(a)_i = representative of i^a mod p in {0,...,p−1}. (2)
In particular ell^(0) all ones. These are just SMALL INTEGER coefficients of actual original free material bits. The modular arithmetic is solely a way to acquire integer rows with certain nonzero rational minors: the affine source and all queries remain over Q or R, not modulo p.

**Injective contraction stack.** The joint map
    T↦(C_(ell^(a)) T)_(a=0..b−1)
is injective on S_h. Indeed suppose stack zero. Fix P with r_P=|E(P)|≤b, and distinct indices i_1,...,i_r in E(P). Equations (1) for a=0,...,r_P−1 form an r_P×r_P linear matrix on actual coefficients T_(P∪{i_j}). Reduce the integer matrix of ell entries modulo p. It is an ordinary Vandermonde on distinct residues i_j, determinant ∏_{j<l}(i_l−i_j) nonzero in F_p. Thus its INTEGER determinant is nonzero (if it were zero as integer it would be zero after reduction), and matrix invertible over Q or R. It follows every coefficient T_(P∪{i})=0. All supported h-tuples occur in such sets, hence T=0. No monomial independence of S_h used. This tests the true full symbol support; bounding only a coordinate basis of free pivot columns would not justify (1).

Alternative elementary choice ell^(a)_i=i^a also works directly over Q but may enlarge the sum alphabet by d^{a+1}; (2) deliberately avoids that growth. No need prime-field symbol ranks or rational coefficient approximations.

### Exact branch chart

Every actual Boolean y satisfies integer queries
    ell^(a)·y = beta_a, a=0,...,b−1,
with each beta_a in [0,d(p−1)], regardless of whether every value achievable. Enumerate their Cartesian product, appending the corresponding b actual affine equations directly to original coordinates x (y are specific original free x bits). Coefficients ≤2d, RHS ≤2d², all encoded O(log d) bits. Real affine-inconsistent branches discarded exactly. This enumeration is complete; any actual solution survives at its own sum tuple. There are at most
    (d(p−1)+1)^b ≤ (2d²+1)^b                              (3)
branches. If desired, compute actual smaller bounds or prune partial tuples by real affine inconsistency.

For a consistent branch its free homogeneous chart y=y0+L z spans
    ker( [ell^(0);...;ell^(b−1)] ).
Exactly as in previous cubic query proof, its h-symbol is isomorphic to original S_h intersect kernel of ALL these contractions. Explicit map T'↦L^{⊗h} T'. It is injective because L is; contracting with each original normal n_i twice gives L^{⊗(h−2)} applied to the corresponding residual contraction, and contracting an appended ell gives zero. Conversely a symmetric T annihilated by all ell in one factor lies in the simultaneous kernel subspace in every factor (choose basis splitting kernel/complement, use contraction then symmetry), so uniquely lifts to a residual T'; original normal conditions equivalent. This is a purely homogeneous exact identity independent of branch offset y0, just as for h3. It uses the actual original g_i after affine reparameterization, not guesses about hidden solutions. Since joint contraction injective by §2, residual h-symbol ZERO at every consistent branch.

For fixed h, invoke exact deterministic zero h-symbol source solver (C7 h3 / classical fixed-degree Macaulay algorithm with verified finite quotient as in C4-B4-C7 leading-bank theorem). Its time polynomial in branch's explicit rational affine input. Each branch adds at most b≤d small integer rows in original coordinate space, so chart sizes and bit complexity remain polynomial. Root decisions: exact YES if some actual word found; exact NO iff all possible branch tuples verified NO. If counting solutions, sum exact branch counts since the query-value tuples partition the actual true Boolean solution set disjointly. Weighted optimization likewise compare exact branch optima/word weights.

Total deterministic bit/time for fixed h bounded by poly(input)·d^{O(b)}. Thus P for measured constant b, and quasipolynomial input^{O(log input)} for b=O(log input), irrespective of total symbol dimension. No generic b-small hypothesis, no generic NP inclusion. For h varying, actual bank and terminal costs d^{O(h)} must be included; stated P/QP scope fixed h. Note that using unmodded powers yields the weaker d^{O(b²)} bound and still exact, but we use (2).

This is a different parameter from prior small third-symbol dimension s, prior fractional-rank random query acquisition, and actual coordinate pin rank cover. In particular no randomness in this stack and no assumption of any injective single contraction. Some source families may be easy by other methods (e.g. high-degree leading bank with bounded clique sizes); no blanket dominance claim.

## 3. Two sums solve all closed triangle pseudomanifolds, even orientable ones

In the monomial triangle-support missing-pair source of the previous topological note, every triangle coefficient corresponds to an actual core triangle. If every edge has two incident triangles (closed triangle pseudomanifold), b=2 whether orientable or not. Then two queries suffice, and we can take simple ordinary integer coefficients (1,...,1) and (1,2,...,d) without even a prime search. Proof is the two-row Vandermonde: for pair P shared by triangles T,T' with different opposite vertices i,j, equations are c_T+c_T'=0 and i c_T+j c_T'=0, giving both zero. This holds across all edge-dual components. No private edge/free-ridge peeling needed.

Previous topology result: if triangle-dual graph connected nonbipartite, allsum unsigned incidence injective; if connected bipartite, its kernel one-dimensional (alternating triangle coefficients). On orientable closed rainbow triangulations dual bipartite, so no single contraction of ANY coefficients is injective (generic rank defect1, all-nonzero coefficient diagonal scaling, and specialization cannot increase generic rank). Yet adding the second index-weighted query kills the alternating kernel: opposite vertices of neighboring triangles have unequal labels, so their coefficients cannot remain opposite in both weighted equations. Across arbitrary many orientable components, one allsum may leave many independent amplitudes, not a small total s; the second query kills all at once. For nonorientable components first alone already injective by the prior odd-cycle proof. This yields a deterministic simultaneous two-query solver for any monomial-symbol closed triangle family with b=2, rather than assuming orientability favors or prohibits solving generally.

Fixed exact rank replay extends the previous actual barycentric surface matrices:
- Explicit projective-plane six-face-vertex triangulation (ten faces) barycentric: V31,E90,T60, all edge-degree2, allsum rank60, stacked (1,i) rank60.
- Tetrahedron boundary barycentric: V14,E36,T24, all edge-degree2, allsum rank23, stacked rank24.
Both exact rational Gaussian ranks, not approximate numeric. The RP² nonbipartite 15-chain odd cycle and sphere bipartite dual verified in previous proof. Code recomputes them.

Growing orientable carrier: take m disjoint copies of tetrahedron boundary barycentric graph as missing-pair graph for actual positive pair rows (nonedge pairs each with private z, as in previous note). There are d=14m core variables, s=24m triangle symbol, b=2, edge incidence components closed, allsum rank23m, residual ≥m under ANY one linear contraction (max rank23m by diagonal scaling and dense generic argument). Two sums rank24m. Number of actual solution words =1+m(14+36+24)=1+74m (cliques of one component), and logical row count R=binom(14m,2)−36m; physical proper cubic size N=21R by prior verified occurrence-cloud projection and backfill. All actual coordinate contractions rank≤6 for core or≤12 for a logical aux normal (a sum of two cores), so actual coordinate rank cover needs at least2m, while two queries suffice. This is still a transparent solvable family, not hard instances. The structural separation is from a single fully injective contraction or extensive coordinate coverage, with every pair shared twice and no private-edge elimination. Actual short-girth physical projection only, no raw run. Mixed nonorientable+orientable blocks also solved by two sums.

## 4. Coupled actual affine support example and scope of support computation

A small actual Boolean affine chart (no claim proper cubic here) has independent actual core y_1,...,y_4 and two additional actual affine readouts
    x_5=y_3+y_4,     x_6=y_1+y_3+y_4.
Their Boolean constraints give diagonal-zero second stress and T_34=0, T_13+T_14=0 (since T_34 already zero). Third symmetric symbol has only coefficients for triples 123,124,134,234 a priori. Any triple with 34 pair zero, and the slice fixing 2 gives T_123+T_124=0. Other contractions introduce no further restriction because repeated indices and the 34 pair terms vanish. Thus S3=span of the coupled tensor with T_123=1,T_124=−1,T_134=T_234=0. Third rank1, support TWO triples sharing pair12 (b=2), not simply the single free leading monomial. Actual source feasible (e.g. allzero). Replay explicitly constructs all normal double-contraction equations on four squarefree cubic coordinates, exact rational rank3, checks the displayed generator vector [1,−1,0,0], and evaluates (1,i) contractions. This demonstrates why the procedure uses the full support across coupled coefficients and not just free-coordinate count. In this particular toy example allsum already injective via its other pairs; bounded support stack remains valid regardless, not a claimed strict necessity of b queries for every coupled space.

General h-symbol upper/lower relationships (method boundaries only). Write s=dim S_h. Since coordinate support embeds the tensor subspace,
    s ≤ |H| ≤ b·binom(d,h−1)/h,                              (4)
because every supported h-subset contains h (h−1)-subsets and each of the latter extends to ≤b supported tuples. Also each single linear contraction lands in at most binom(d,h−1) squarefree coordinates, so any stack whose whole rank is s needs at least
    ceil(s/binom(d,h−1))
rank slots, regardless of coefficient design. These are necessary dimensional limitations of this rank-compression method, not solver lower bounds. E.g. unconstrained d-bit cube has every h-subset supported and b=d−h+1, so the small-b assumption fails strongly. There is no generic low-codegree inference from high girth or sparsity of the original readout equations. The degree-h support can be dense under linear elimination.

For comparison only, the previously measured C4 fixed N40320 giant GF(2) chart reported d=115, squarefree third symbol dimension s=232945; arithmetic (4) gives b≥ceil(3·232945/binom(115,2))=107, and the stack dimension lower bound gives at least ceil(232945/6555)=36 scalar contraction rank slots. This calculation uses supplied earlier measured **GF(2)** data only; no stock rerun or claim that rational normals share that symbol or that the rational integer-sum solver operates on the GF(2) chart. The support and rank counting inequalities alone are field-independent where actual squarefree symbols have the stated representation. It illustrates honest possible obstruction to small support codegree, not a logical hardness statement.

## 5. Scope and consequence

Deterministically choose b integer sums using a prime p just larger than actual coordinate count; their bounded alphabet branch stack annihilates any actual verified support-codegree≤b symbol via the exact Vandermonde argument. Terminal exact affine Boolean solver applies without supplying any moment law. Fixed b polynomial, logarithmic b quasipolynomial. Two queries always suffice on actual closed triangle incidence monomial-symbol carriers, independent of orientation; one-query topological distinction remains sharp. No generic actual source codegree guarantee, and no claim this supersedes all other symbolic elimination/entropy or pin methods. In particular a source with bounded codegree may already have small higher standard monomial sets (any supported larger h-clique has limited extension choices); this is a distinct small-alphabet affine branching method that returns to a fixed-degree terminal instead of computing a full higher-degree monomial grid. No unconditional NP inclusion.
