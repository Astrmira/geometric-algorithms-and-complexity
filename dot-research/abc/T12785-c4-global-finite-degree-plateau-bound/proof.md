# Intrinsic anchored critical intensity and strict global finite-window lower plateau bound

## Scope/results

Same actual analytic nonconic near-circle oval germ at fixed positive sufficiently small e or normalized tangent (not physical circle), arbitrary comparable bounded measurable angular density f, mark annulus Γ_a. All unrestricted physical SPD allowed. Let D=n⁶ H⁴, μ=n⁶ H⁵, r≥3 fixed critical H⁻¹ μ^(r−1)→Λ∈(0,∞). Global rare coefficient C_r from previous theorem, regular full incidence R_all, shape pressures R(B),J(B). Here:
1. Exact ROOTED concurrence intensity measure and invariant Palm mass K_r(d,m) formula, ∫η K_r=r C_r. For any finite compact regular atlas the full (no transv cutoff) K_r uniformly bounded. Global K_r finite η-a.e., first term uniformly bounded, possible tails only weighted X-ray of J. Uniform angular density simplifies all anchored masses to two common functions, linear root marks.
2. At r=3 first critical, use compact multibranch empirical Poisson degree theorem to get new rigorous GLOBAL finite-Λ upper max triple matching:
 limsup_n E ν_3^all/D ≤ (1/3)∫η(dt)(1−e^(−ΛK_3(t))), 
and probability upper above this value tends0. Hence actual global integer annulus E obeys
 liminf_n E[E/D] ≥ d_a/3 + (1/6)∫η e^(−ΛK_3)
                ≥ d_a/3 + (d_a/6) exp(−3Λ C_3/d_a) > d_a/3          (A)
for EVERY fixed finite Λ>0, with probability corresponding lower. Earlier strict upper below d_a/2 for every Λ already proved. Thus whole finite transition lies strictly between adjacent plateaus in limit limsup/liminf bounds (full limit still unknown), not only sufficiently small Λ. Jensen also forces global cost lower curvature ≥ quadratic term 3C_3²/(4d_a) in small-Λ expansion beyond exact first slope, without K² integrability. No global degree law or exact finite matching claimed; uses only compact atlas degree and matching robust deletion. Fixed e statement (not uniform e_n here).

## 1. Anchored coarea formula, all r

Type t=(d=(p,q),m∈Γ_a), p<q canonical regular angular pairs. η(dt)=f³(p)f³(q) dpdqdm, total d_a. For compact atlas one may integrate η over all pair types with zero eligible root mass outside. Fix shape B, P_B canonical first-endpoint set of strict regular eligible partners q=φ_B(p); define raw S residual, A=∇_B S, s=S_q=2κ_q>0, W width; g_B(p)=f³(p)f³(q)/s. 
Underlying marked unordered r-edge intensity measure from preceding global rare theorem: in B,p_i,m_i root coordinates integrand
  (1/r!) ∏_{i=1}^r g_B(p_i) · ∑_{i<j}|det(A_i,A_j)|∏_{l≠i,j} W_l
  dB ∏dp_i dm_i.                                            (1)
For compact atlas exact m_r expectation and marked extension; for global define via monotone exhaustion; all nonnegative, total C_r finite. Rooted measure marks one of r demand vertices as distinguished, helpers unordered, so factor 1/(r−1)! with slot0 distinguished. Need disintegrate wrt η to explicit K_r.
 
Fix base macro demand d=(p0,q0). Along exact positive strong physical compatibility line portion L_d^+ (and compact incidence membership if restricting atlas), s_0>0,A_0≠0; A_0 raw affine S row depends macro d, independent B. For fixed p0, coarea B↦q0=φ_B(p0) derivative ∇_B q0=−A0/s0, so shape area dB=dq0 dℓ /( |A0|/s0) along level line, ℓ Euclidean arclength in B-plane. Multiplying root g0 cancels s0:
 g0 dB = f³(p0)f³(q0) dq0 dℓ/|A0|.
Thus after root p0,m0 integration base η(dt), kernel mass K_r given by integrating helper variables with factor 1/((r−1)! |A0|). Explicit:
 U_d(B) = ∫_{P_B×Γ_a} g_B(p) |det(A0,A_B(p))|/|A0| dp dm.
 Then
 K_r(d,m)=∫_{L_d^+} [
       U_d(B) R(B)^(r−2)/(r−2)!
     + (W_0(B,m)/|A0|) J(B) R(B)^(r−3)/(2(r−3)!)
                  ] dℓ.                                   (2)
Derivation split sum in (1):
 determinant involving root0: r−1 choices helper i, other r−2 widths; factorial (r−1)/(r−1)!=1/(r−2)!;
 both determinant slots helpers: binom(r−1,2) choices, root W0, other r−3 widths; factor 1/[2(r−3)!].
All root choices exact unique compatible line (transverse determinant vanishes on same line), area/coarea locally smooth; countable compact exhaustion yields global a.e. disintegration. At compact regular chart equivalent earlier conditional Palm kernel but no arbitrary anchor choice. Root marks affect only W0 (linear in two total half-gap sums weighted κ ratios), first term independent marks. Thus K_r affine linear in root mark sums, no hidden asymmetry except through geometry of p,q.

Identity ∫η K_r=r C_r from rooted measure by construction. K_r finite η-a.e. because C_r finite. For nested compact atlas exhaustion filling regular strong incidence, R,J and U nonnegative increasing at each B as allowed incidence stocks increase, root positive line portion increases; (2) monotone ⇒ K_r^compact↑K_r^all a.e. (root η outside atlas contributes 0). Same from monotone rooted measures; shape overlap counted once. 

## 2. Uniform bound of first term and compact total Palm intensity; uniform-density simplification

Let unit e_d tangent along fixed affine compatibility line L_d. For helper root q=φ_B(p), |det(A0,A)/|A0||=|A·e_d|, so
 g_B(p) |det(A0,A)|/|A0| = f³(p)f³(q) |∂_ℓ φ_B(p)|.
Fix first endpoint p, integrate over L_d^+ eligible B where helper root exists. For any q-value with derivative ≠0 along L_d, its own exact compatibility line L(p,q) transverse to L_d ⇒ unique intersection B. If helper line coincides with root line, derivative along L_d zero, contributes zero. 1D area formula on countable local root intervals thus ∫ |∂_ℓ φ_B(p)| dℓ ≤ angular length of feasible q>p, at most L−p. Hence
 A_d:=∫_{L_d^+} U_d(B) dℓ ≤ L_a ||f||∞^6 L²/2,
L_a=vol Γ_a; this remains valid global, unbounded tangent ray, near-parallel etc, no uniform gradient required. In fact A_d exact weighted angular measure of other regular canonical helper pairs whose compatibility line intersects L_d transversely at physical strong shape for BOTH base d and helper (coarea multiplicity1), marks integrate L_a. Thus for uniform f, A_d=d_a π(d), conditional physical two-pair exact compatibility probability given macro d.
Since global R(B) uniformly bounded (prior strong partner pressure theorem), first term K_r ≤A_d Rmax^(r−2)/(r−2)! uniform. 

Second term weighted X-ray (line integral) of J over base ray, factor W0/|A0| raw root-strip width; global tail possible if X-ray concentrations along some rays. For finite compact regular atlas, A0 norm bounded below, W0 bounded, B domain bounded, J,R bounded uniformly (finite charts, s_i positive lower, gradient rows bounded), line portions total length ≤diam enclosing convex compact rectangle, so entire K_r uniform bounded across eligible root types, no transv cutoff needed to bound limiting mass. This strengthens prior compact Poisson mixture statement, which only needed a.e. finiteness. No full multibranch local weak tree asserted from bounded degree.

For uniform f, R(B)=R0 a.e. B by previous full partner theorem, but must justify replacing on base line for η-a.e. d: root coarea above sends shape Leb-null sets to zero η×dℓ measure with density 1/|A0|· etc (also root regular s positive); exhaust compact then Fubini, so a.e. base d line-a.e. replacement valid. Then define
 B_d(m)=∫_{L_d^+} (W_0(B,m)/|A0|) J(B) dℓ.
 Formula simplifies
 K_r(d,m) = R0^(r−2) A_d/(r−2)! + R0^(r−3) B_d(m)/[2(r−3)!].  (3)
These SAME two functions of base type govern every rare critical hierarchy. B_d linear in m's sums, may be unbounded but finite a.e. (integral below). Coarea ∫η A_d =∫J(B)dB=Jtot; ∫η B_d=∫J(B)R(B)dB=R0 Jtot (root factor (|A0|^{-1}) cancels by reverse coarea). Then ∫η K_r yields r C_r consistently. This identifies global rooted degree law tails as sole weighted-X-ray term if seeking second rare moment or global branching spectral threshold. No claim all moments finite.

## 3. Compact atlas positive-degree upper and global exhaustion at finite Λ

Now r=3, any fixed finite Λ. Take arbitrary compact regular strict actual incidence atlas R. Previous multibranch Poisson-degree theorem (cut transversality then remove expected few edges) gives actual count of isolated demand vertices with degree≥1 in eligible triple hypergraph:
 N_R^+/D → ∫η(dt)(1−e^(−ΛK_R(t)))
in mean/probability (bounded degree indicator), where K_R exact rooted mass as (2) for r=3. Any disjoint triple family in this graph occupies three distinct positive-degree vertices per triple, so ν_R≤N_R^+/3 deterministically. 
For ENTIRE unrestricted all-SPD matching ν_3^all over ALL actual annulus demands, apply exact same compact angular K + positive-ray deletion and boundary-exhaustion proof from global rare matching theorem (not degree law of original stock):
 - remove demand vertices outside compact regular angular K (omitted area ε), nonisolated or coincident-guard demands, and near-triad demands. E removed≤C_f εD+o(D). Any chosen global disjoint matching loses at most number removed, regardless huge removed degree;
 - on max-gap event (failure o(D/n²)), remaining triple co-serving actual shapes captured by positive-ray mesh gates which are matchings after triad deletion, genuine all-outside localization;
 - shapes near physical boundary or one ray endpoint σ=0,∞ counted directly by all 18 distinct-label guard/root motifs in mesh; total bad EDGE count E ≤C_K ε_K(δ) ΛD+o(D), ε_K(δ)→0, as earlier;
 - all other good triples have common serving shape and incidences in one finite compact regular strict atlas R_{K,δ} (with enough branch charts, cross-sharing accounted). A disjoint family of good retained actual edges is therefore a genuine matching of eligible R hypergraph on same actual stock. Thus stronger version of earlier comparison:
 ν_3^all ≤ M_del + ν_{R_{K,δ}} + M_bad_edges
on good event. No comparison of full raw global vertex degree distribution under deletions; those may drastically alter degrees. We only need bound on matching.
 
By compact positive-degree law and K_R≤K_3 (rooted intensity monotonic), fixed Λ take n→∞, then δ↓0 for fixed K, then ε↓0:
 limsup Eν_3^all/D ≤ (1/3)∫η(1−e^(−Λ K_3)).
Likewise probability upper above RHS by any fixed threshold tends zero: compact N_R^+ convergence, Markov residual removed vertices+bad edges arbitrarily small choosing K,δ at fixed Λ, failure event n² harmless. This does not require compact atlases approach entire graph degree law uniformly; only monotone upper comparison. Since K_3 finite η-a.e., integral strictly below d_a; positive measure η and each e^(−ΛK)>0. 

By global hereditary pair reduction E=(D_actual−ν_3^all)/2+o_L¹(D), D_actual/D→d_a, obtain first inequality (A). Jensen exp convex and ∫ηK_3=3C_3 give ∫η e^(−ΛK_3)≥d_a exp(−3Λ C_3/d_a), proving second and strict gap every finite Λ. Earlier global triple bonus via separated bank gave opposite strict below d_a/2 for every fixed Λ>0. Thus although full limiting matching coefficient still unknown, neither plateau reached at ANY finite positive Λ in mean bounds (and lower strict away from d_a/3 also in probability). As Λ↑∞ this lower correction may vanish; no rate for true optimum. 
Expand elementary Jensen lower at small Λ:
 d_a/3+(d_a/6)e^(−3Λ C_3/d_a)
 = d_a/2−(C_3/2)Λ+(3 C_3²/(4d_a))Λ²+O(Λ³).
Combined exact first rare slope, this gives rigorous lower bound on second-order deviation in mean (liminf inner then Λ↓0), even if global K² infinite or second derivative absent. Not assert exact second coefficient or finite curve.

Scope: shape-parameter fixed e/tangent; could extend uniform via compact sequential degree laws, not proved here. For r≥4 rooted formula valid but finite compact critical degree mixture not yet proved general r, so positive-degree global finite-Λ upper specifically r=3.
