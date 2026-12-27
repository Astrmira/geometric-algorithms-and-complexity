# E7 obstruction extends to rank≤3 joint dual envelopes; full rank6 joint frame breaks it exactly

**Scope.** Companion to fixed E7 Delaunay actual orthogonality N945 NO construction and its scalar affine residue-frame/ternary all-prime closure obstruction. Here: (i) every genuine joint dual affine-envelope block of dimension ≤3 reduces EXACTLY to scalar residue secants by the classical low-dimensional obtuse-superbasis theorem, so the pseudo obstruction persists; tight joint lattice-hull refinements also preserve the evaluation lattice via integer decomposition of actual optimum tension polytope; (ii) fixed exhaustive all 17,550 four-base-coordinate local integer Boolean lattice hulls are stable (no rank/index loss); (iii) on the same physical NO, an explicit **rank6** aggregate joint projected lattice lower combined with physical pair-member secants proves exact integer excess30K and certifies actual NO, breaking the scalar obstruction. No generic joint-rank solution, no claim minimal possible distinguishing rank4/5, no arbitrary solver lower. The carrier and its growing fixed-gap version have short physical cycles. No new stock search, only exact verification on same fixed 27-point source chart.

Credit: classical theorem every Euclidean lattice of dimension at most3 has an obtuse superbase (Voronoi first kind). Primary J.H. Conway and N.J.A. Sloane, “Low-dimensional lattices. VI. Voronoi reduction of three-dimensional lattices,” Proc. Royal Soc. London A 436 (1992), 55–68, DOI 10.1098/rspa.1992.0004, author PDF https://neilsloane.com/doc/fedorov.pdf (especially proof of three-dimensional case); and known first-kind closest-vector method McKilliam–Grant–Clarkson DOI10.1137/140952806, arXiv https://arxiv.org/abs/1405.7014. The low-dimensional lattice property is not novel here. New link is use of complete scalar affine-residue dual decomposition on the actual projected lattice and E7 pseudo certificate persistence, plus exact rank6 projected-energy contrast on actual proper cubic carrier.

## 1. Setup and preceding rigorous E7 pseudo theorem

Use already frozen:
B2-native-actual-E7-Delaunay-orthogonality-HYP-scalar-dual-secant-all-prime-local-lattice-tight-refinement-obstruction-proper-cubic-N945-proof-20261227.md

Λ=E8∩{x7+x8=0}, P1=−2e1−(e7−e8) primitive lattice anchor norm²6. Base 27 exact points p_i∈Λ with norm²=p_i·P1=2 and 45 triples each sum P1, degree5, no one-per-context Boolean solution (need9, pairwise compatible max6). Empty Delaunay sphere inequality ||q||²−q·P1≥0 for ALL q∈Λ, complete equality dictionary D={0,P1,p_i,P1−p_i}. Physical construction triplicates base exterior rows and uses 15 singleton/10 private pair-node clouds per old point (or growing K factor), actual proper distinct connected cubic N=945K; all physical pseudo vector labels in D, row vector sums P1, true integer evaluation lattice

    Eval={ F(ℓ)=(ℓ(p_j^phys)) : ℓ∈Λ^*, ℓ(P1)=1 }

contained in original integer affine chart. Genuine pseudo Gram functional Ẽ with anchor h0=P1/√6 and coordinate vectors p_j^phys/√6, Boolean diagonal, physical row affine identities, Ẽ centered norm at μ=1/3 equals binary radius 2N/9. For every current integer affine chart containing Eval, all genuine scalar dual residue affine lower lines (including arbitrary actual nonprimitive scalar readout after gcd normalization) pseudo-valid by lattice functional extension + empty sphere. Verified arity≤3 local integer hulls preserve Eval; tight scalar refinements keep Eval and adjoining virtual adjacent readout gives evaluation of a dictionary member. Pseudo coefficient residual lies in current real affine hull, hence if c projection of μ, C0=||c−μ||² then Ẽ||x−c||²=R_target=2N/9−C0. No scalar PSD-frame lower can exceed this radius. No true probability distribution claimed.

The supplementary local-check basis is Λ's genuine integer basis in seven coordinates (x1,...,x6,t), t=x7,x8=−t, given previously. Pair complement and constants are dealt with in all projection preservation rules. Physical row counts actual and fixed.

## 2. Every joint affine envelope of dimension t≤3 decomposes into scalar residue secants

Let current true physical chart x=a+B z (complete actual integer basis, homogeneous real span K, G=B^TB), center c=a+B z_*. Take any t independent true dual vectors Q in K (matrix columns), D=Q^T Q SPD, M=B^T Q integer. For physical residual r=x−c, profile p=Q^T r belongs to W−v0 where

    W=M^T Z^d ⊂ Z^t,    v0=Q^T(c−a)=M^T z_*.

Here W has full rank t because B spans K and Q independent. W may be nonprimitive (do not replace with all Z^t unless deliberately weakening). For any measured rational slope s, its true best joint affine lower of projected norm is

    p^T D^{-1} p ≥ s^T p + β,
    β = min_{p∈W−v0}(p^T D^{-1} p−s^T p).

Need prove pseudo nonnegativity for this **exact joint affine envelope at arbitrary slope**, not just constant profile minimum. Complete square:

    F(p)=p^T D^{-1}p−s^T p
        = (p−D s/2)^T D^{-1}(p−D s/2)−s^T D s/4.

Let A be true integer lattice basis of W, u=A y with y∈Z^t, p=u−v0. Metric lattice of A columns in inner product D^{-1} has dimension t. By Conway–Sloane low-dimensional theorem, t≤3 implies an obtuse superbase exists. Equivalently an integer unimodular basis change A→A T, T∈GL_t(Z), gives basis Gram in this metric with nonpositive offdiagonals and nonnegative row sums. Write A' = A T, G' = A'^T D^{-1} A', rotated integer label y'=(A')^{-1}u. Set center b_*=(A')^{-1}(v0+D s/2) rational. Then

    F(p)=(y'−b_*)^T G'(y'−b_*)−s^T D s/4.

This is verified graph tension if a superbasis chosen. Existence suffices for this pseudo-validity proof; no algorithmic generic superbasis recognition needed. Let w_e≥0 such that G'=Σ_e w_e n_e n_e^T on rooted superbase graph as prior proof, n_e integer unit differences. At a true integer minimizer y_opt (exists by positive definite metric), previous complete graph-tension dual theorem supplies rational supporting residue secant slopes s_e at t_e^opt=n_e^T(y_opt−b_*) with Σ w_e s_e n_e=0. Each scalar affine residue line

    (n_e^T(y'−b_*))² ≥ s_e n_e^T(y'−b_*) + [ (t_e^opt)²−s_e t_e^opt ]

is valid on true integer y'. Weighted sum gives EXACT joint affine lower β (after subtract constant s^T D s/4), because slopes cancel and all equalities hold at minimizer. Moreover every such scalar line is on a genuine integer-dual readout of the ORIGINAL current physical lattice: since A' is basis of entire W=image M^T,

    J=(A')^{-1} M^T

is an integer t×d matrix. Therefore n_e^T y'=n_e^T J z, full readout m_e=J^T n_e∈Z^d, physical dual q_e=B G^-1 m_e. Shift n_e^T b_* merely changes the affine residue translate; adjacent integer secant slack is still (n)(n−1) on a true integer readout of the physical chart. The E7 scalar pseudo theorem applies exactly, including arbitrary integer offset, nonprimitive scalar image normalization, and convex combinations of adjacent secants. No false assumption that arbitrary real field shifts preserve residue.

Thus pseudo expectation of F(p)−β is nonnegative, as a sum of pseudo-valid actual scalar secant slacks. Any certified weaker intercept remains pseudo-valid. This proves EVERY joint profile affine lower line of rank t≤3 is pseudo-valid on current Eval-containing chart. Consequently any PSD projector/affine-envelope frame of scalar and rank≤3 blocks also cannot give positive excess lower: evaluate its PSD and profile slacks in the same pseudo Gram, radius attained at pseudo expectation. This includes nonprimitive W and arbitrary rational chosen slopes, not just zero-slope joint norm lower or base coordinate readouts.

For t≥4 not every lattice is first kind, and this proof gives no general reduction to scalar lines. If a specific joint metric lattice of higher dimension is verified first-kind, the same decomposition actually holds there too. We do not infer absence of all rank4/5 separating dual projections from their dimension alone.

## 3. Tight joint-profile refinement preserves EVAL for these decomposed envelopes

Suppose an exact rank≤3 joint affine profile line appears with positive weight in a frame reaching exact radius on the pseudo. Its nonnegative pseudo slack must vanish, so EVERY positive-weight edge scalar supporting secant slack in the exact decomposition §2 vanishes (with both adjacent components if slope is interior). From preceding E7 theorem:
- a single tight adjacent residue secant defines integer readout n in {0,1} on true targets; on EVAL it is evaluation of one of the 56 dictionary entries (empty sphere equality);
- if both adjacent secants tight, their common integer readout is pinned and EVAL obeys that pin (two neighboring dictionary points differing by P1 can only be anchors);
- all such virtual dictionary labels preserve local integer hull closure.

This already proves persistence if implementing joint equality via its equivalent edge interval predicates/virtual bit definitions. We further prove persistence if adding the **integer affine lattice hull of the entire joint minimizer menu** directly, even without explicitly adjoining all its edge readouts.

The true set of minimizing profile lattice coefficients y' is exactly the integer points of the rooted graph difference polytope

    l_e ≤ n_e^T y' ≤ u_e,

where l_e,u_e are the adjacent integer tightness intervals from complete graph-tension secant certificate (width≤1, fixed if interior slope). This follows from previous all-optimal target-polytope theorem: every minimum must make all positive-weight supporting lines tight, and conversely equality on every edge attains exact β. This finite polytope P is nonempty bounded, coefficient matrix TU (graph incidence transpose with root column removed, include signed row copies), integer RHS, so integral vertices.

Let L'_Eval be the affine image of EVAL under y'=J z, a genuine affine integer coefficient set (some repeated/constant directions possible). Let \bar y be its pseudo mean; p_i Delaunay dictionary mean values on affine evaluation mean ℓ_c(P1)=1 are exactly 0 for0,1 for P1,1/3 for base p_i,2/3 for complements. In any single-edge interval width1, the associated adjacent readout n_e^Ty'−l_e on EVAL is a dictionary evaluation by scalar tightness. Thus at \bar y the corresponding value is either 0 or1 if dictionary endpoint constant, or strictly internal 1/3,2/3 otherwise. Fixed-width0 edges hold identically on EVAL. Therefore \bar y lies in P. Every inequality tight at \bar y (including both sides of a fixed edge) holds as an equality on the ENTIRE affine span of L'_Eval, because its dictionary readout is constant on EVAL. Every other inequality has strictly positive slack at \bar y. For any direction in aff(L'_Eval), tiny real perturbations of \bar y in both signs preserve those equalities and all strict inequalities (finite list). Hence

    aff_R(L'_Eval) ⊆ aff_R(P).

Next the difference polytope P has **full-lattice integer decomposition property**. For integer Z∈kP, k≥2, find actual integer y satisfying P and Z−y∈(k−1)P simultaneously. For each edge normal n_e these impose

    max(l_e, n_e^T Z−(k−1)u_e) ≤ n_e^T y
       ≤ min(u_e, n_e^T Z−(k−1)l_e).

All RHS integer, same TU matrix. Real y=Z/k feasible, bounded by P. Thus an integer vertex exists (TU); subtract, induct. This proves full ambient IDP on all integer points of scaled P, not merely decomposability in lattice already generated. It implies the affine lattice hull of all integer points in P is saturated in its real affine hull: let S finite nonempty integer points, take sum w of S and its average in relint P (P integral, includes all vertices). For any integer direction h in parallel span of P, sufficiently large m gives m w+h in m|S|P integer. IDP decomposes into m|S| elements of S, subtract m copies of sum S to express h as integer difference combination. Fix a base point in S for the affine shift. This is the same elementary relative-interior IDP principle used in earlier Graph TU proof, applied here to graph tension optimum menus.

Every evaluation y' is integer and belongs to aff_R(P), hence belongs to integer affine lattice hull of actual joint minimizer coefficient points. Mapping by A' back to original profile p, its evaluation image belongs to integer affine hull of actual joint **unshifted integer** profile minimizer menu (or appropriate affine shifted rational profile if recorded with integer offset). Thus a necessary refinement adding the inverse integer hull of all true joint-minimizing profiles retains EVAL. This is also true for weaker real affine hull. No actual target removed. The joint frame PSD-zero term still retains full affine Eval by preceding proof. If statement uses an **inexact weaker intercept** than actual β and positive multiplier, pseudo expectation strictly exceeds it since exact β is pseudo-valid; such a term cannot occur tight in an exactly-radius frame. So tight positive terms may be treated as exact joint minima in this proof.

Important: adding full Boolean global menu constraints or branching arbitrary alternatives is not the integer-affine hull operation. We only claim persistence of affine/lattice hull or adjacent designated virtual bits, not solving those virtual bits globally or enforcing all bounded intervals as hard nonaffine constraints on the integer lattice itself. With any subsequent arity≤3 local Boolean lattice closure (arity≤4 now below), virtual edge readouts remain dictionary evaluations by scalar tightness, and evaluation lattice persists. This establishes combined exact obstruction under any finite unbranched sequence of local integer hull closure and tight scalar or rank≤3 joint dual affine-frame refinements of these specified types. Not a universal algorithmic lower. General larger joint blocks potentially cut this pseudo (indeed rank6 below).

## 4. Fixed exhaustive arity-four base local integer hull check

Same previous explicit 27 actual p_i and seven integer basis coordinates; no search/tuning or different stock. Evaluation affine lattice ell(P1)=1 (p1 basis coord last1), free six coefficients after pivot. For each of the 17,550 base coordinate subsets I of size4, compute exact integer projected direction lattice W_I by HNF, integer offset a_I, enumerate all16 binary patterns, check their admissibility by HNF membership, and compare integer affine hull generator HNF to W_I. Also compute saturation index via gcd of all maximal-rank row minors of the r-column HNF basis (rank r≤4). Exact complete result:

    projected rank | saturation index | Boolean points | hull equal | multiplicity
         3                    1                 6           yes          1350
         4                    1                16           yes         16200.

Zero rank loss, zero finite-index loss, zero empty menu, zero nonprimitive projected lattice. All subsets accounted1350+16200=17550. Root independently checked identical counts by maximal-minor gcd arithmetic, no lattice hull failure. This extends earlier base arity≤3 stable counts (all already frozen) to arity FOUR, hence physical Eval preservation under any local integer Boolean lattice hull at most4 coordinates (dictionary signed/complement/repeated mapping uses at most4 base labels exactly as prior proof). In particular joint rank≤3 tight virtual/refinement persistence from §3 can alternate with arity≤4 local closure.

This is a result about local Boolean profiles of base coordinate **evaluations**, including their complements/constants. It does NOT establish arbitrary rank-four joint dual affine-envelope validity: arbitrary dual linear combinations are different projections, dimension4 lattices need not first-kind, and possible joint violations not ruled out by this fixed coordinate check. No arity-five or arbitrary subspace enumeration claimed in this note. The t4 check is purely local lattice hull stability (even all-prime); not a general Boolean feasibility local-to-global theorem.

Fixed supplemental replay verifies HNF counts, base rank and generator completeness, projected tight frame and aggregate energy constants below. Parent also independently reproduces rank4 HNF via exact minors. No variant search or retuning.

## 5. Exact rank-six joint aggregate lower BREAKS scalar obstruction on same physical instance

Stronger exact arithmetic on already fixed base45×27 incidence A_base: actual real/rational rank21, kernel dimension6. All 27 actual point coordinate columns generate Λ integrally: HNF of their 7×27 integer basis-coordinate matrix is I_7 (verified exact). They span real Λ subspace, and real eval affine ℓ(P1)=1 dimension6; it already satisfies all actual row equations. Thus full real base chart EQUALS eval of all real linear functionals ℓ(P1)=1. An integer solution gives integral evaluations on every p_i, which generate Λ, hence its ℓ is in Λ^*. Therefore the full base integral chart is EXACTLY the base evaluation chart (not only containing it). This uses exact rank/HNF, no hidden target.

Identify ℓ with Euclidean vector in Λ real span. Its centered part θ=ℓ−P1/6 orthogonal to P1, six-dimensional. Put p_i^⊥=p_i−P1/3. Direct exact frame computation on actual 27 coordinates gives

    Σ_i p_i^⊥ (p_i^⊥)^T = 6 P_{P1^⊥}.

Here usual Euclidean operator on seven-dimensional Λ span; in the seven-coordinate metric diag(1,...,1,2), the exact operator is Σ p_i^⊥(p_i^⊥)^T M =6 I−P1 P1^T M (because ||P1||²=6). This identity verified by exact rational arithmetic on doubled coordinates, and can be checked directly from displayed Q/R sign symmetries. Hence base integer point has squared distance from uniform1/3

    Σ_i (ℓ(p_i)−1/3)² =6 ||θ||².

Base exact-one actual degree5 ⇒ sum base integer values9. Thus base scalar-coordinate excess E_base=Σ x_i(x_i−1)=6||θ||²−6, even nonnegative. Base NO combinatorially proved ⇒ E_base≥2. Explicit actual integer ℓ0(q)=q_2−q_7 produces sixteen zero values, ten ones, one minus-one (verified exact evaluation), E_base=2; Euclidean representative e2−d/2, θ norm²=4/3 (also from formula). Therefore

    min_{base integer eval ℓ(P1)=1} ||θ||² = 4/3 exactly.

This is a true exact profile lattice minimum, not an upper candidate alone. Pseudo aggregate center corresponds norm expectation1 (six-dimensional isotropic projected frame), so full six-dimensional joint profile can distinguish.

Consider actual N=945K physical cloud expansion as previous proof, including arbitrary connected clouds with 15K singleton,10K private pair nodes per old root. Actual full real/INTEGER chart decomposes into exact base eval plus unrestricted integer pair-split coordinates, by raw pair equations. Let U span actual 270K pair anti-directions e_u−e_v (orthogonal). Orthogonal complement within full physical homogeneous space K_phys is the six-dimensional aggregate direction space K_agg. For aggregate difference \(d_v=\ell'(p_v)\) (homogeneous ℓ'(P1)=0), its orthogonal physical lift has singleton values d_v and both pair member values −d_v/2 (subtract half split). Physical aggregate norm contribution per base coordinate d_v is15K +10K*(1/2)=20K times d_v². Hence for actual physical residual x−μ, its K_agg-projection depends only on base aggregate values (anti split independent) and has squared norm

    ||P_agg(x−μ)||² = 20K·6 ||θ||² ≥ 160K,

exact minimum160K by ℓ0 eval (any integer pair split yields actual integer full lift). This is a genuine rank-six projected-lattice minimum. To phrase in precise joint dual frame terms, use true full physical integer basis B consisting of actual pair anti columns and integral lifts of six genuine homogeneous base-eval integer coefficients (ℓ(P1)=1 primitive, six free coefficients). Define six physical dual columns Q=B G^-1 M selecting the six actual base coefficient readouts (M columns unit on these aggregate basis indices, zero anti). B^T Q=M integer, these dual vectors annihilate the anti span and independent, thus span K_agg. Their joint integer profile image is all Z^6 because actual full basis verified and these six coefficients free. Its projected norm is exactly the above, giving constant joint affine-envelope lower ℓ_Q=160K with resource P_agg. No need numeric CVP search to find min. Everything in actual homogeneous physical metric, no artificial aggregate weighting.

Pseudo expectation on that subspace is only120K. Direct check: on singleton directions pseudo residual vector p_i/√6−h0/3, on aggregate-projected pair members both −one half of it (pair sum vector p1−p_i). Each base vector residual squared norm2/9; actual weight20K per old point gives 20K·27·2/9=120K. Thus this true rank6 joint lower strictly separates earlier pseudo solution from genuine integer chart; scalar/rank≤3 lower-family proof does not extend to it. This is not just a mismatch of pseudo distribution at arbitrary projection metric.

Even stronger, rank6 joint block gives exact full physical min integer excess when combined with the physical pair-member scalar secants, not merely separation of pseudo profile. Let q_i=P_Kphys e_i for every **pair-member** physical coordinate i. All actual center residues α_i=1/3. Its central scalar secant slope1/3 and intercept2/9. Use weight1 for all 540K pair-member secants. Resource sums to

    Σ_pair-members q_i q_i^T = P_anti + (1/4) P_agg.

Proof: for each physical pair, anti projection portion ±b/2 (norm² b=2) yields one full anti projector when summing both members. Aggregate projection terms for both identical derivative of pair member =−1/2 of aggregate singleton readout, so pair cross anti/aggregate cancels and aggregate resource for a whole old cloud is10K pairs ×2 entries ×(1/2)^2=5K times its aggregate readout outer product. Singleton counterparts account for15K times same aggregate form, total20K; sum all physical coordinate readouts over K_agg equals identity, hence 5/20=1/4. These true coordinate slopes also cancel in full K_phys because on any homogeneous physical direction sum of all pair-member changes is −10K Σ_v aggregate change d_v, and homogeneous base row-degree5 sum forces Σ_v d_v=0. Anti sum zero separately. Thus pair-member affine intercept contributes 540K·2/9=120K with exact slope cancellation; no negative slack overlooked.

Pack the joint block projector P_agg at weight3/4 using remaining global resource. Its constant lower160K gives extra120K; total exact lower

    ||x−μ||² ≥ 120K + (3/4)·160K = 240K.

Exact binary radius2N/9=210K, hence E≥30K and exact NO from this joint profile frame. This value is tight: use base integer eval ℓ0 with sixteen zeros, ten ones, one minus-one and balanced integer pair splits. Each old zero cloud squared physical norm contribution10K, each old one cloud15K, old minus-one cloud 15K singleton square +10K pairs each (1,1) squares2 =35K. Sum physical ||x||² =16·10K+10·15K+35K=345K, sum physical x=N/3=315K, E=30K. Actual centered norm²=240K. Thus exact full lattice minimum certified by this measured rank6 joint frame, not merely existence of separating inequality. Parent independently verifies counts/frame arithmetic if desired; fixed N945 raw/source data already archived.

This is a strict **rank separation of the methods covered**: all scalar and all rank≤3 joint affine envelopes pseudo-valid (even with tight affine lattice-hull refinements above); one rank6 joint profile lower certifies exact min. We do not assert rank4 or rank5 arbitrary joint blocks cannot break it; only t4 base local menu hull stable, different claim. No general bound that rank6 suffices on arbitrary native instance, and physical fixed-gap independent prior direct proof remains distinct.

## 6. Reproducibility, final boundaries

Exact arithmetic data for base and physical carrier already frozen in preceding proof:
    c7-native-E7-Delaunay-27-45-orthogonality-N945-all-scalar-secant-obstruction-20261227-data.json
    c7-native-E7-Delaunay-27-45-orthogonality-N945-all-scalar-secant-obstruction-20261227-replay.py.

Additional fixed arithmetic replay for all17,550 four-subsets, rank21/HNF generator, projected tight frame and ℓ0 values is separate, with no changed seed or instance. Parent independently checked arity-four rank/index/menu counts. No raw larger lift; explicit K extension analytical. Classical dimensions≤3 first kind theorem cited precisely; our use is a joint-envelope decomposition on actual integer projection lattice, not claim every high-dimensional physical lattice admits such superbase.

All-pseudo persistence concerns precisely affine lattice closure of at most four actual/virtual **dictionary evaluations** and tight scalar/rank≤3 joint affine-envelope refinements preserving full evaluation sublattice by tightness and integer hull. It does not extend to arbitrary branching hard Boolean virtual bits, arbitrary larger finite-degree nonlinear constraints, or additional true equations inferred by another method. Positive physical fixed-gap family remains lowgirth construction; no universal solver or complexity separation.
