# Unified real, complex and quaternionic projective first closed Čech metric threshold

Status: analytic proof of exact homotopy pushout for RP^n, CP^n, HP^n with finite-support and completed Wasserstein topology. Independently strengthens the prior real-projective B_2 result. Internal proof audit passed. No octonionic matrix or unrestricted H(16,3) claim.

## The theorem

Let F be R, C or H, d=dim_R F in {1,2,4}, and P=FP^n for n>=1, the projective lines of the right Hermitian vector space F^{n+1}, with its usual angular metric d([p],[u])=arccos|u* p| on unit representatives (diameter π/2). Write X for the space of all probabilities supported in an actual CLOSED intrinsic projective ball of radius π/4, Wasserstein topology, and X_fin for its finite-support version.

Let G_2=Gr_2(F^{n+1}) be the Grassmannian of 2-dimensional F-linear planes. Over it let U be the rank-(d+1) real Euclidean vector bundle whose fiber U_E is the trace-free F-Hermitian endomorphisms of E, with real trace inner product. The unit sphere bundle S(U) is the flag manifold of a 2-plane E and a projective line u inside E, via the positive eigenspace of the corresponding trace-free Hermitian unit matrix. Let Sym_0(U) be the real symmetric traceless endomorphism bundle of the real Euclidean bundle U (not a second F-Hermitian bundle), and let
       Y=S(U ⊕ Sym_0(U)).
Then
  X_fin ≃ X ≃ hPushout( P ← S(U) → Y ),                (1)
where the left map forgets E and remembers its chosen projective line, and the right map is the actual inclusion of the first unit-sphere summand over the same E. Equivalently one may attach the fiberwise sphere bundle Y to P along the given flag sphere bundle using a mapping cylinder. This is an exact homotopy model in terms of finite-dimensional classical manifolds and vector bundles, not a claim of a one-sphere type when n>1.

The fiber sphere in Y has dimension s=d(d+5)/2: real 3, complex 7, quaternionic 18. The Grassmannian base has dimension b=2d(n−1). In particular X has an actual homotopy model of dimension b+s, and its top mod-2 Betti number in that degree is 1. For d=2,4 this top integral group is Z (orientable sphere bundle). For all strict smaller radii 0≤R<π/4 the corresponding closed metric thickening is homotopy equivalent to P, so π/4 is indeed the first closed metric homotopy change. At n=1 the base is a point, P=S^d and the left map identity, giving the exact hemisphere sphere S^s, as required. For d=1 the independent double-witness theorem also identifies this same X with B_2(RP^n), canonical inclusion; we give a new finite-dimensional bundle model of that result.

## 1. Hermitian density witnesses and actual rank-one witnesses

For x=[p]∈P with ||p||=1 let P_x=pp* be its rank-one orthogonal projector. A genuine witnessing line u of μ is equivalent to
       tr(P_u P_x)=|u* p|² >= 1/2 for every x∈supp μ.
Here all trace pairings use the REAL trace (for quaternionic matrices the real part of trace, cyclic for real trace); on a Hermitian matrix this equals the sum of real eigenvalues. The following spectral facts apply over R,C,H, using the usual Hermitian spectral theorem over each associative division algebra. Right F-linearity and adjoint operations are fixed throughout.

A density matrix τ means F-Hermitian PSD, real trace1. If its largest eigenvalue λ>1/2 with unique principal eigenline u and x any projective line, put a=tr(P_uP_x). Then
 tr(τP_x) <= λ a + (1−λ)(1−a).                       (2)
Indeed the other eigenvalues are nonnegative with sum 1−λ, so τ−λP_u ≤ (1−λ)(I−P_u) in PSD order. Thus tr(τP_x)>=1/2 implies a>=1/2. Hence a density witness of largest eigenvalue>1/2 always has an actual genuine principal-line witness. More generally for arbitrary density C with largest λ>1/2 and principal line v, and arbitrary density τ, the same PSD order gives
            tr(τ C) <= λ tr(τ P_v)+(1−λ)(1−tr(τP_v)).
Thus tr(τ C)>=1/2 implies tr(τP_v)>=1/2. These facts use positivity of the real trace pairing on PSD matrices, which holds by spectral decomposition over all three fields.

For a nonempty actual witnessed compact support A, set
 D(A)={τ PSD, tr τ=1, tr(τP_x)>=1/2 for every x∈A}
and D_2(A) its subset of rank<=2 (F-linear rank). The latter is nonempty because an actual witness gives rank1. We claim D_2(A) is contractible.

If the F-linear span of A has dimension >=3, then every τ∈D(A) has largest eigenvalue>1/2. Otherwise each trace constraint forces equality at a maximal eigenvalue 1/2, every line of A would lie in the 1/2 eigenspace, and this space has dimension at most2 by trace1. This is a contradiction. The principal eigenprojector is then continuous on the entire convex set D(A); by (2) it is itself a valid witness. The mixture (1−t)τ+tP_u stays in D(A), fixes rank-one points, and preserves rank<=2 because P_u lies in the original range. Thus D(A) and D_2(A) both deformation retract to the SAME true principal-line witness space W(A) (rank-one points). Since D(A) convex contractible, the common retract W(A) is contractible, hence D_2(A) is also.

If the span E of A has dimension j<=2, use L_t=(1−t)I+tP_E and
              τ_t=L_t τ L_t^*/tr(L_t τ L_t^*).
The denominator stays positive, because tr(P_E τ)>=tr(P_x τ)>=1/2 for any x∈A; it is also <=1 by contraction. The numerator pairing with any P_x for x∈A is unchanged, since L_t fixes E. Hence every constraint remains valid after division, rank cannot increase, and the resulting τ at t=1 is supported in E. There interpolate linearly to P_E/j, whose pairing with each P_x is 1/j>=1/2. This entire interpolation stays supported in E and rank<=2, hence feasible. These two stages contract D_2(A), including j=1 and exactly two orthogonal lines. This proves the claim for every actual support.

## 2. A proper density-incidence equivalence

Define the compact completed incidence
 T={ (τ,μ): τ density rank<=2, μ∈X, tr(τP_x)>=1/2 for all x∈supp μ }.
It explicitly requires μ to be in X (genuine rank-one witness exists), NOT simply the relaxed τ inequalities. This is essential over balanced rank2 τ, whose inequalities alone would allow arbitrary whole projective-line support. Its projection q:T→X is onto, with exact fiber D_2(supp μ), contractible by §1.

First restrict μ to at most N atoms (N>=1), giving T_N→X_N. All these spaces and fibers are compact semialgebraic under finite moment coordinates of the compact projector point space. For quaternionic matrices represent them as real matrices commuting with right multiplication by i,j,k; F-Hermitian becomes real self-adjoint, rank<=2 means real rank<=2d, and real representation trace divided by d gives the specified trace. Thus PSD via principal minors, rank via minors, trace and pairings are finite polynomial conditions just as in real/complex settings. Projector coordinates P_x form compact semialgebraic unit trace rank-one set. For measures with at most N atoms, moments of real coordinate monomials through degree max(2,2N−1) distinguish measures: interpolate a polynomial product of linear factors to isolate each of at most 2N union-support points. Compactness makes this embedding a homeomorphism. Finite weights and projector nodes, actual witness existence, and τ inequalities at positive weights are semialgebraic, so their finite images are semialgebraic. All fibers contractible and locally contractible (the latter also from semialgebraic triangulation). X_N connected: an individual witnessed support lies in the cap of its chosen u, where projection-contraction toward u via linear scaling of perpendicular components preserves cap and support count; afterward any Dirac can move to any other along P. The incidence is connected because compact domain, connected base, connected fibers, and locally path connected semialgebraic domain. Stephen Smale's proper mapping theorem for homotopy plus Whitehead for finite CW type therefore gives q_N:T_N→X_N an actual homotopy equivalence for every N. Source: https://webhomes.maths.ed.ac.uk/~v1ranick/papers/smale3.pdf, main theorem.

We pass to the actual completed and finite unbounded-measure spaces with a compatible finite support approximation, not assuming arbitrary infinite-dimensional ANR.

Cover P by finitely many tiny projective chart balls U_j of radius <π/4 with a continuous nonnegative partition of unity φ_j of compact support within them. For μ define λ_j=∫φ_j dμ. When λ_j>0, form the bin density
             C_j=(1/λ_j)∫φ_j(x)P_x dμ.
Since every chart point has squared projection onto its fixed chart center uniformly >1/2 (use a sufficiently small fixed chart radius), C_j has largest eigenvalue >1/2. Its principal projective line v_j is continuous in C_j. Replace bin by λ_j δ_{v_j}, giving a continuous finite measure A(μ) with at most M=number of bins atoms. Terms λ_j→0 disappear continuously. For any ORIGINAL density witness τ (including every actual rank1 witness) its linear trace against C_j is >=1/2, since it was against every support point. By the second inequality following (2), tr(τP_{v_j})>=1/2. Thus the approximation preserves **ALL original density witnesses**, and in particular every actual cap.

The mixture H=(1−t)μ+tA(μ) preserves every such witness, so gives compatible homotopies on X and T (keep τ unchanged). In particular X_fin→X is a homotopy equivalence, with A:X→X_fin homotopy inverse by restricting these homotopies to finite measures (also ensures T_fin→T equivalence). The full spaces are genuine completions: the defining incidence constraints are closed via integrated continuous negative parts, project out compact witness space to obtain closed X; every measure in a witnessing cap admits finite approximants within that cap. The completed T is closed in compact density×probability space, so compact.

For explicit proof that q:T→X is a homotopy equivalence, use the compatible maps r_T:T→T_M, r_X:X→X_M given by A, inclusions i_T,i_X, and the homotopy equivalence q_M:T_M→X_M. They satisfy exactly q_M r_T=r_X q and q i_T=i_X q_M. Also i_T r_T≃id_T, i_X r_X≃id_X by the mixture homotopies. If h is a homotopy inverse of q_M then i_T h r_X is a homotopy inverse to q: compose either way, use the commuting square and the preceding homotopies. This does not require any assertion that the bounded-support inclusions X_M→X_{2M} are equivalences (unlike the separate circle proof). The same argument works with unbounded finite support. Hence it suffices to compute the exact actual completed incidence T topology.

## 3. Balanced rank-two density and the topological cover

For τ rank<=2, let t(τ)=2λ_max(τ)−1∈[0,1], continuous. The case t=1 is precisely pure rank1; t=0 precisely balanced rank2, τ=P_E/2 for its unique 2-plane E. Whenever t<1 the rank is2 and its range E varies continuously (spectral gap between its two positive eigenvalues and the remaining zeros). For t>0 its principal line u is continuous.

Choose 0<a1<a2<1. Cover T by the two open sets
     A={t<a2},       B={t>a1},
with intersection I={a1<t<a2}. We give explicit homotopy equivalences of this cover diagram.

### B retracts onto P

At t>a1 the principal line u is a genuine witness for μ by (2). For each support point deform projectively by L_z=P_u+(1−z)(I−P_u), 0≤z≤1, normalizing the resulting vector. It is nonzero as |u* p|²>=1/2. This operation preserves the true cap about u and the original τ inequality. Indeed put a=|u*p|², λ=λ_max, b from τ's orthogonal eigenspaces, 0≤b≤(1−λ)(1−a)≤λ(1−a). The new trace after scaling q=1−z is
            (λ a+q² b)/(a+q²(1−a)).
It is nondecreasing as q² decreases by the last inequality (differentiate or cross-multiply). Thus all τ traces remain >=1/2, and cap holds too since the principal squared projection only increases. Push all μ forward continuously along this point transformation; at z=1 the measure becomes δ_u. Then deform τ linearly toward P_u, keeping μ=δ_u, increasing t and preserving rank<=2 and pair constraint. This stays in B, fixes its pure τ and Dirac locus, and retracts it onto P as (P_u,δ_u).

In I do only the first measure contraction, then move t along the same fixed E and principal line u to a chosen midpoint t0∈(a1,a2). It stays in I and retracts onto the flag manifold F of (E,u line in E). This will be S(U) below. Both constructions are continuous at each permitted rank because the principal eigenprojector is continuous, including the pure case; E is only needed for t adjustment inside I where rank exactly2.

### A retracts onto the bundle of first critical projective lines

Within A the 2-plane E=range τ is continuous (its second eigenvalue uniformly separated from 0 on t<a2). Use L_z=(1−z)I+z P_E on every point in supp μ and push to its normalized projective line. It is nonzero because the original τ trace is >=1/2 with τ supported E. The numerator of τ trace is unchanged by L_z, denominator nonincreasing <=1, so the relaxed constraints persist. For t>0 the same original principal line u in E witnesses μ, and its squared projections only increase under this scaling; hence the genuine cap condition holds as well. For balanced t=0, all original support already in E (trace(P_E P_x)/2>=1/2 forces E containment), so no change. Thus A retracts onto its subspace with μ supported inside E.

For any such μ supported in E, it is genuinely witnessed in P iff it is witnessed in the projective line FP(E) itself: project any ambient witness into E, which is nonzero by positive dot and increases absolute projections after normalization. For t>0, the relaxed τ inequalities for points within E are exactly the hemispherical constraints in Bloch coordinates, independent of positive t. This is shown explicitly in §4. Therefore once μ is confined to E we may shrink t continuously to zero with fixed E and principal direction, retaining μ; all constraints persist until t=0, at which point balanced τ allows all projective-line points while μ retains its actual cap. In matrix coordinates τ moves linearly toward P_E/2, so continuity even at t=0 is immediate, without choosing a principal direction there. We have retracted A onto the bundle
      Z={ (E, μ): μ supported in FP(E) and admits a genuine π/4 witness there }.
Combined with the retraction I→F, the induced maps from intersection have exact homotopy description: at the representative (t0,E,u,δ_u), retraction to B yields u in P, retraction to A yields (E,δ_u) in Z. Thus the map F→Z is the actual Dirac embedding in each projective line, and F→P forgets E.

A metric-space open cover is numerable; the usual two-open-set homotopy pushout of A←I→B maps by a homotopy equivalence to their union T. For clarity this follows from the double mapping cylinder model and a partition of unity subordinate to A,B: section chooses the interpolation parameter by the two functions (zero/one outside intersection), and interpolate each interval coordinate to that section. Choosing functions depending only on t with transition contained in (a1,a2) supplies such a partition. Thus replacing the three spaces of the diagram by the explicit homotopy retracts (and using the described homotopies on maps) gives
            T ≃ hPushout( P ← F → Z ).                (3)
No closed infinite-dimensional cover cofibration assumption is needed; both covering sets are actually open.

## 4. Bloch sphere and the projective-line bundle topology

On each 2-plane E, U_E is the real vector space of F-Hermitian traceless endomorphisms, dimension a=d+1 (one real diagonal parameter and one F offdiagonal parameter). Inner product is real trace. Every pure line projector in E maps to
             x([p])=sqrt(2)(P_p−I_E/2)∈S(U_E).
This is a homeomorphism onto the unit sphere: every tracefree Hermitian unit A has eigenvalues ±1/sqrt(2), hence P=I_E/2+A/sqrt(2) is the pure positive eigenline projector, unique. The exact relation on lines is
           tr(P_p P_q)= (1+<x(p),x(q)>)/2.
Indeed expand trace, using trace1 of P and trace0 of x. This proves angular π/4 projective balls correspond to closed hemispheres in the Bloch sphere. For t>0 rank2 density on E can be written τ=I_E/2+(t/sqrt(2))v with v∈S(U_E) its principal Bloch vector; on projective points inside E,
           tr(τ P_p)=1/2+(t/2)<v,x(p)>.
Thus the inequality is independent of positive t, as used in §3. At t=0 balanced constraints are automatically equalities on E.

These identifications are natural under F-unitary changes of frames of E (orthogonal for R, unitary for C, quaternionic unitary for H): conjugation acts by orthogonal transformations of the real Hilbert space U_E. Hence F is precisely S(U), and Z is the associated bundle of the completed actual closed hemispherical metric thickenings of S(U_E). Local trivializations are genuine using local orthonormal frames for the tautological 2-plane bundle; applying their isometries to probability measures is continuous in Wasserstein topology. One can equally identify it as the compact closed measure subspace over the Grassmannian.

The previous independently proved equivariant hemisphere theorem
 T15880 (O(k)-equivariant moment-sphere theorem)
gives a full O(a)-equivariant homotopy equivalence of the completed metric hemisphere thickening to S(R^a⊕Sym_0(R^a)), not merely ordinary fiber-type equivalences. Therefore it induces an actual bundlewise homotopy equivalence Z→Y=S(U⊕Sym_0(U)), with fiberwise inverse/homotopies (apply the equivariant maps to associated bundles). This use of COMPLETED is important because its full compact-group equivariance is available; the finite-support variant was only proved equivariant for finite groups. We already proved non-equivariant X_fin→X equivalence in §2.

The canonical equivariant moment map of that theorem sends a Dirac at x∈S(U_E) to normalize(x,xx^T−I/a). Scaling the second vector summand continuously to zero gives an equivariant homotopy within the representation unit sphere to (x,0), because the first vector never vanishes. This is fiberwise continuous over all E. Hence the F→Z map in (3) becomes, up to homotopy, the standard inclusion S(U)→S(U⊕Sym_0(U)), and F→P is its actual positive-eigenline forgetful map. This proves (1).

## 5. Nontrivial first phase and high-degree integral/mod2 consequence

For a strictly smaller radius R<π/4 write threshold h=cos²R>1/2. Every feasible density witness has λ_max>=h>1/2. From (2), tr(τP_x)>=h implies a>=h because
 [h−(1−λ)]/(2λ−1)−h=(2h−1)(1−λ)/(2λ−1)>=0.
So the true witness intersection retracts from the convex full density constraint body by the principal eigenspace map, hence contractible, including all degenerate supports. A double-measure incidence as in the real/circle proofs with one atom on witness side now gives X_N≃P, actual canonical Dirac inclusion, for each finite N; semialgebraic and fiber arguments identical. Or directly use density incidence and principal deformation. The bin approximation preserves the stronger threshold by the displayed inequality for C_j too. Thus the full metric versions are homotopy equivalent to P at every strict smaller radius (at zero only Diracs, automatic).

In (1), base G_2 is a connected compact Grassmannian of real dimension b=2d(n−1), including a point for n=1. The sphere Y is a connected total space of a smooth sphere bundle of fiber dimension s=a+(a(a+1)/2−1)−1=d(d+5)/2. Thus Y is a compact closed connected manifold of dimension b+s. The other spaces in the homotopy pushout have dimensions dim P=dn and dim S(U)=b+d, both strictly below b+s−1 where needed: b+s>dn, and b+s−1>b+d because s>d+1 for d=1,2,4. By the Mayer–Vietoris exact sequence of a homotopy pushout, H_{b+s}(X;F2)≅H_{b+s}(Y;F2)=F2 (all adjacent groups from P and S(U) vanish in those high degrees). A finite-dimensional homotopy model is immediate from this pushout of finite-dimensional compact smooth manifolds (triangulate and take cellular models of the maps), with dimension at most max(b+s,dn,b+d+1)=b+s. Thus this top degree is sharp and strictly above the original project's dimension, proving a first closed topology change. For F=C,H the base Grassmannian is orientable (its canonical complex or quaternionic tangent representation has orientation), and the structure group of the tautological 2-plane bundle is connected U(2) or Sp(2), whose induced real orthogonal representations U and Sym_0(U) preserve orientation. Therefore Y is orientable and the same top exact sequence over Z gives H_{b+s}(X;Z)=Z. We make no general real-case integral orientation assertion here.

## Literature and scopes

Heim 2020 thesis, *Metric thickenings and group actions*, https://api.mountainscholar.org/server/api/core/bitstreams/7d984ed2-45ec-4ff2-834d-afb9b41ba9ca/content, establishes prior real-projective small-radius Cech quotient and first Rips critical model in different parameter convention. Its Question6.0.1 asks abstract Čech at larger scales; our separate abstract RP first endpoint packet answers that endpoint, not this metric theorem. Focused prior searches did not locate the above rank-two density and projective-line bundle homotopy model for closed metric R/C/H projective spaces, but no comprehensive priority assertion is made.

All proof steps used associative division algebras and their Hermitian spectral theorem; we do NOT claim an octonionic OP^2 extension by naive matrix operations or any arbitrary larger radius. The theorem is a genuine ordinary metric ball geometry result, separate from the original free finite C5 H(16,3).
