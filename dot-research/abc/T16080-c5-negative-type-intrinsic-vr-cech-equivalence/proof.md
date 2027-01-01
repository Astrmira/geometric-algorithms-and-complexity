# Universal intrinsic p-Čech / p-VR equivalence for compact negative-type spaces; actual ambient offsets

Status: analytic theorem, internal independent audit passed. Strengthens the previous ordinary p2-VR offset theorem: the INTRINSIC p-Čech metric thickening has the same natural homotopy type for all strict scales in the entire negative-type scope, no perfect centering needed. Also universal closed completed Čech cohomology equivalences; finite closed homotopy equivalences. This is a precise broad subcase of explicit external questions, not arbitrary p/metric.

## 1. Statement

Let X be nonempty compact metric, 1≤p<∞, whose distance power d^p is conditionally negative definite (of p-negative type). Choose a real Hilbert embedding ι:X→H with ||ι(x)−ι(y)||²=d(x,y)^p (Schoenberg), in particular p=2 for every compact Euclidean or Hilbert subset with inherited metric. For measure μ put
        Q(μ)=∫∫d(x,y)^p dμ(x)dμ(y),
        g(μ)=min_(y∈X) ∫d(x,y)^p dμ(x).
For strict scale R>0 set h=R^p, V={Q<h}=VR_p(X;R), C={g<h}=Čech_p(X;R) with center constrained to actual X, not ambient. All and finite supports use Wasserstein/weak topology. Then:

(1) The actual inclusion V⊂C is a homotopy equivalence at each strict scale, for both variants. The canonical Hilbert-space barycenter b(μ)=∫ι(x)dμ(x) is defined as a map from BOTH V and C to the actual ordinary Hilbert open offset U_r(ιX), r=R^(p/2)/√2, and is a homotopy equivalence for both. All inclusion and barycenter maps commute exactly with scale inclusions; finite→completed are equivalences. Thus both metric filtrations have the same natural filtered homotopy type as actual ordinary ambient open offsets with this scale conversion. In particular for p=2 this covers EVERY compact Euclidean manifold with its EXTRINSIC chord metric, including all ellipses, ellipsoids, tori, projective/Grassmannian projector embeddings, without assumptions on smoothness, reach, or general position.

(2) For finite X the same assertions hold for CLOSED conventions Q≤h,g≤h and closed ambient offset. Here both V and C homotopy equivalent naturally to same ambient Čech complex of embedded stock at r, although the respective maximal wholly-contained subcomplexes inside the probability simplex need not coincide as complexes.

(3) For arbitrary compact X and CLOSED COMPLETED measure spaces, the inclusion V⊂C and mean b to closed ordinary offset induce isomorphisms on Čech cohomology in all degrees, naturally over scales and for any fixed abelian coefficient group. We claim universal Čech cohomology, not full homotopy equivalence or finite-support closed comparison at arbitrary compact singular subsets.

External correspondence: Adams–Mémoli–Moy–Wang, The persistent topology of optimal transport based metric thickenings, AGT 24(1) (2024), arXiv:2109.15061, §9 PDF p48 Q2 (finite-complete comparison), Q6 (other manifolds incl ellipses/ellipsoids/tori/projective), Q8 (finite VR_p onto subcomplex of label simplex). Definitions §3.1 and Definitions3.3/3.5 §3.2 use the strict convention and exactly expected power distances above. The theorem resolves Q2 and Q6 in very broad entire compact negative-type scope, and Q8 in all finite negative-type cases by actual embedded ordinary Čech subcomplex (previous packet). It does NOT resolve the printed broad questions for all p/metrics; for p=2 intrinsic geodesic distance on general manifolds not assumed negative type, so no automatic assertion. Their finite p-Čech simplicial subcomplex theorem F acknowledged. Earlier companion:
 T16065 (ordinary offset theorem) .

## 2. The conditional-negative energy inequality and the midpoint mechanism

For probabilities μ,ν define cross energy
              A(μ,ν)=∫∫d(x,y)^p dμ(x)dν(y).
Conditional negative definiteness gives
              Q(μ)+Q(ν) ≤ 2 A(μ,ν).                       (1)
For arbitrary measures on compact X this follows either approximating by finite measures or directly Hilbert identity: difference 2A−Q(μ)−Q(ν)=2||b(μ)−b(ν)||²≥0. Note also g(μ)≤Q(μ) since minimum of pointwise costs no larger than average over μ. Thus V⊂C for either inequality convention.

Suppose μ∈C and ν is ANY probability supported on feasible witness centers W(μ)={y:g_y(μ)<h}, where g_y(μ)=∫d(x,y)^p dμ(x); closed variant uses ≤. Then
      A=A(μ,ν)<h in strict case, ≤h in closed;
for strict, every integrand<h implies strict average (even if support infinite, positive continuous gap on support compact is enough; only finite ν will be needed). By (1), Q'=Q(ν)≤2A−Q with Q=Q(μ).

For μ_t=(1−t)μ+tν, quadratic expansion gives exactly
    Q(μ_t)=(1−t)² Q+2t(1−t)A+t²Q'
           ≤ (1−2t)Q+2t A.                               (2)
For t=1/2 this is ≤A, hence μ_(1/2)∈V for either strict or closed. Moreover throughout 0≤t≤1/2:
- If μ already in V, formula (2) is convex combination of Q and A (both satisfy bound), hence μ_t∈V.
- Otherwise Q≥h in strict case (Q>h in closed case), so Q'≤2A−Q<h in strict case (≤h in closed). Then average over y sampled ν of their center-cost against μ_t is
          ∫g_y(μ_t) dν(y)=(1−t)A+tQ'
   satisfying required bound. Minimum center-cost ≤ that average, so μ_t∈C.
Thus the midpoint and entire half-segment homotopy have a robust property: for any chosen feasible center distribution, they move Čech into VR and preserve VR if starting there. This is the key distinction from just contracting each μ to some discontinuously chosen center.

## 3. Strict metric homotopy equivalence, including finite supports

The strict Čech space C is metrizable, paracompact. Its open cover by sets C_y={μ:g_y(μ)<h}, y∈X, is valid because center costs continuous (kernel continuous bounded). Choose locally finite continuous partition of unity on C subordinate to a locally finite open refinement of this cover, with each function assigned one actual center y_i∈X whose C_yi contains its support. Define
               ν(μ)=Σ_i φ_i(μ) δ_(y_i).
This is continuous (locally finite sum) and finite-support at each μ, with actual feasible centers only. It works on entire completed C, and restricting to finite-support domain still yields continuous finite-support output; no separate choices needed. Then midpoint map
               a(μ)=(μ+ν(μ))/2 ∈ V
is continuous. Formula (2) and subsequent case split give an actual homotopy between inclusion∘a and id_C within C by varying t from0 to1/2, and restricted to V gives homotopy between a∘inclusion and id_V within V. Thus inclusion is homotopy equivalence, both finite and completed.

Next let b(μ) Hilbert mean, V_μ=Q(μ)/2. For any μ, its nearest distance from b(μ) to ιX is squared at most V_μ (minimum≤average). Its intrinsic center-cost minimum is exactly
       g(μ)=V_μ+dist(b(μ),ιX)²
by Hilbert variance decomposition and minimization over actual ιX. Hence if g<h, nearest-distance²<h/2: if V_μ<h/2 use min≤V_μ, and otherwise use g−V_μ<h−V_μ≤h/2. Thus b maps all C into U_r for r=√(h/2). The previous ordinary offset theorem proves b|_V:V→U_r is homotopy equivalence for every strict scale (two-sided convex witness-center incidence in the Hilbert ambient). Since b|_C composed with inclusion is b|_V and inclusion equivalence just proved, 2-out-of-3 gives b|_C equivalence. Same finite variants. All these forward maps—actual inclusions and fixed b—are EXACTLY natural across scales; inverse/partition choices need not be simultaneous. Finite→completed equivalences follow from their common b comparison and compatibility. This proves (1).

Notice this also removes any perfect-centering restriction from the bare p=2 equality of intrinsic Čech and VR filtered homotopy: such geometric conditions in earlier packet are only useful for explicit common face-skeleton geometrical models, not needed for equivalence to offsets.

## 4. Closed finite metrics: actual homotopy equivalence at every exact boundary

For finite X, probability space is finite simplex. g=min linear continuous concave; Q continuous concave on simplex because D is conditionally negative on sum-zero tangents (equivalent to inequality (1)). The previous packet proved that for ANY continuous concave f on this simplex, the inclusion of its maximal wholly-contained face subcomplex is homotopy equivalence into either strict or closed sublevel; closed even strong deformation retract. The strict boundary-only bad case there treated by compact exhaustion, and prior Theorem F handles g too. In particular there are finitely many facewise maximum thresholds for Q and for g.

Fix any h≥0. Choose ε>0 such that no facewise maximum of EITHER Q or g belongs to (h,h+ε) (finite sets). Then for each function its closed sublevel at h and strict sublevel at h+ε have IDENTICAL full-face simplicial subcomplex S, and the inclusions of S to both are equivalences. Therefore actual inclusion
      {Q≤h}→{Q<h+ε} and {g≤h}→{g<h+ε}
are homotopy equivalences by 2-out-of-3. There is natural strictly commuting square of V→C at h closed and h+ε strict. The strict horizontal equivalence from §3 and vertical equivalences imply closed inclusion equivalence. No generic perturbation of metric or omission of exact endpoints. At h=0 both are only Diracs (metric positive off-diagonal), same conclusion trivially.

Mean b maps closed C to closed U_r by the nonstrict same variance argument, and its restriction to closed V is a homotopy equivalence by previous finite closed ordinary offset theorem (proper semialgebraic convex fibers). Thus b on C too is equivalence. Finite embedded negative-type stock spans finite-dimensional Hilbert subspace; ordinary offset in full ambient retracts onto its finite affine-span offset by projection of orthogonal complement, preserving distance, so finite closed result applies without Hilbert dimension issues. Natural maps and complete/finite identity (finite X all measures finite) as before. This proves (2).

The maximal full-face subcomplex for V is exactly ambient Čech on original labels after embedding and scale conversion by variance/MEB identity. For C the full-face subcomplex threshold is its mixed-center minimax value; individual faces may differ. Our theorem does not claim equality of these combinatorial complexes, only actual inclusion and canonical mean homotopy equivalence compatible at every scale.

## 5. Arbitrary compact spaces at closed thresholds: Vietoris–Begle cohomology

Now allow arbitrary compact X, closed h≥0, ALL probabilities. Both V,C compact Hausdorff metric by weak continuity of Q,g. Consider witness incidence
       T={(μ,ν): μ∈C, ν a probability supported on W(μ)},
       W(μ)={y:g_y(μ)≤h}.
The condition is closed: equivalent to ∫max(0,g_y(μ)−h) dν(y)=0, since W closed and integrand nonnegative continuous. This integral continuous jointly in μ,ν on compact probability spaces (kernel and parameter continuous uniformly on compact sets). Thus T compact. Projection π:T→C is surjective, each fiber all probabilities on nonempty compact W(μ), convex contractible. Restrict to T_V=π^(-1)(V) and q:T_V→V, same properties. Both proper closed surjections have acyclic fibers. By the classical Vietoris–Begle mapping theorem for compact metric spaces, they induce isomorphisms in Čech cohomology with any fixed abelian coefficient group. (This use is only Čech cohomology; no infinite-dimensional manifold/ANR hypotheses assumed.)

The midpoint map a:T→V is continuous, and §2 proves π homotopic in C to i∘a (i inclusion V→C), and a|T_V homotopic in V to q. Denote j:T_V→T inclusion. On cohomology,
           π^*=a^* i^*,          q^*= j^* a^* .
Since π^* is surjective, a^* is surjective; since q^* injective and factors through a^*, a^* is injective. Therefore a^* iso and i^* iso. This proves closed completed VR/Cech cohomology equivalence without a globally continuous selection of boundary-only witnesses.

To compare closed V with ordinary closed offset U_r of ιX in Hilbert H, use incidence
       E={(μ,y): E_μ||ι(x)−y||² ≤ r²}.
It projects onto V and U_r. In finite-dimensional H compactness of X and boundedness of y imply E compact, so the same convex-fiber Vietoris–Begle argument directly gives mean b cohomology iso (projection toward μ even graph deformation retraction via mean). In infinite-dimensional Hilbert, U_r may be noncompact, so instead first restrict y to compact closed convex hull K=cl conv ιX. This K is compact: approximate ιX by finitely many points uniformly, every convex combination in corresponding finite polytope up to uniform error; hence K totally bounded and closed complete. Metric projection of y onto nonempty closed convex K is unique continuous and satisfies ||proj_K y−x||≤||y−x|| for every x∈K. Linear interpolation y→proj_K y preserves each distance bound to x∈K by convexity, so U_r deformation retracts onto U_r∩K. The mean b lies in K. Restricted incidence E_K with y∈K is compact and still surjects both bases. Its projection to μ retracts onto mean graph (mean belongs K); projection to U_r∩K has nonempty convex compact fiber of probabilities for each y there (nearest x exists by compactness). Vietoris–Begle gives cohomology iso for mean, and retraction of U_r onto restricted offset extends to full closed offset. Since i:V→C iso and b on C defined to closed offset by variance inequality, b|_C iso by naturality. All forward maps fixed across radii, so induced isomorphisms natural across entire closed filtration. For h=0 U_0=ιX and only Diracs, same.

This proves (3). The conclusion is intentionally in Čech cohomology (for arbitrary compacta singular vs Čech can differ). There is no claim that cell-like maps in arbitrary infinite-dimensional spaces automatically give ordinary homotopy equivalences, nor a claim for the noncompact finite-support closed subspace.

## 6. Scope

The mechanism uses exactly conditional negative definiteness (1), equivalent to variance geometry in a Hilbert embedding. For p=2 inherited Euclidean metric all compact manifolds and stocks satisfy it, and for p in [1,2] inherited Euclidean also by Schoenberg; for arbitrary geodesic or p>2 Euclidean distances may not be negative type. General 2024 question outside this scope and reversal for closed arbitrary finite-support compact spaces remain separate. The main equivalence connects ordinary ball unions and relaxed metric topologies directly; it does not close unrestricted finite H(16,3).