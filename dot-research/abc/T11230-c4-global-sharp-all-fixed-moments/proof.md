# All fixed positive moments at the sharp analytic log-fifth order

## Result

With the same FIXED real-analytic strictly positively curved nonelliptic oval Gamma, comparable law mu and complete actual free-SPD pair palette E(P_n) as c4_global_analytic_sharp_log_fifth_final, the sharp order strengthens to EVERY fixed u>0:

    E[E(P_n)^u] = Theta_(Gamma,mu,u) ( n^(6/5)/(log n)^(1/5) )^u.

The lower follows from the already proved high-probability full-stock coarser-scale lower. For u<=1 mean upper and Jensen suffice. Here we prove the sharper L^u upper for u>1 rather than interpolate with the universal n^(6/5) moment bound (which would lose a log exponent).

The core new observation is that the high factorial weight integral on a physical shape patch has all fixed moment norms proportional to its shape area, after truncating the already negligible maximum-trace-bad event. To prove this we impose a harmless extra deterministic reflection-angle mask on helper incidence graphs, obtain polynomially small common-edge fraction for ANY separated pair of shapes (not only two along one anchor strip), and sum fixed m-group factorial overlaps on far-shape tuples. Near-shape tuples occupy tiny parameter measure, and their integrands on the maximum event have deterministic small-power bounds. All sparse independent fallback demand counts also obey their needed L^u orders via real local witness blocks or first/high moment interpolation. Constants, rank small multiplier and max-confidence level can depend on the fixed u, which is legitimate for a moment theorem.

This addendum uses the previously proved exact physical all-gap-scale, reflection-mask and scaled short-chord geometry; it does not replace their substantive proof or give uniform moment constants over analytic ovals. No limiting leading coefficient or fixed-multiplier high-probability upper is asserted, though all fixed moments imply stronger polynomial tail bounds for the normalized quantity.

## 1. Uniform shape patches for moment proof; extra mask does not damage helpers

Recall the two kinds of fixed macropair/separation regimes in the previous global proof.

A. On fixed positive separation domain, finitely many physical shape/root patches of fixed size, possibly near a reflection direction with analytic factor s=b+z^k H in chord height y (or k=0,H=s nonreflection). All shape areas, margins and height-coordinate Jacobians fixed positive/finite constants. Put ell=1 as a notation for their constant scale (not their literal chord length), M=1/h and local reference load Lambda=n^6h^5.

B. In short-chord dyadic bands ell<=fixed small ceiling but ell>=1/(2 log n), O(1/ell) macro patches of root arcs length Oell, shape rectangle Omega with area comparable ell³, true anchor-strip area comparable h ell², cell parameter M=ell/h and reference load Lambda=ell n^6h^5. The analytic tangent-height chart w=r² has Jacobian cost 1/ell, with s=b+z^k H(theta,w) as before. All constants uniform over this regime by preceding global proof. Here chord length comparable ell.

For both use local signed band F_Q=d_h+O(h), exact-three marked/free cell activities whose independent Poisson probabilities comparable sqrt(Lambda/M) and exact fixed-iid corrections, deterministic bounded-degree O(M)-edge graphs and shape strip normalizer lambda_Q comparable Lambda on its cutoff Omega'. Rank r=floor(c_* sqrt(Lambda log M)) whenever r>=2; small-load cases paid by actual pairs separately. All guard scales mesoscopic h between h0(log n)^-1/20/2 and h0(log n)^1/5, M0=n^6/5, h0=1/M0, so M=M0 polylog factor. Shape parameter affine coordinate transformations have uniformly bounded determinant/norm and inverse (short chord rotation and s0-shear; fixed separated finite patches). Throughout |Omega| comparable ell³ in this convention, all ell inverses at most polylog.

For the extra moment argument, in a reflection-type patch impose on EVERY deterministic potential graph edge (including helper edges) a mask |theta_edge-theta0|>=delta_n/4, with delta_n=M0^-epsilon and epsilon smaller if needed than previous finite patch angular constraints. Designated actual anchor demands remain those outside |z_e|>=delta_n as in prior proof, and original actual true pairs in thin angular bands already separately covered. In nonreflection type no mask needed; arrange larger root arcs compactly in its nonreflection angular chart away from exact reflection directions, and all height-derivative and projective chart margins hold on ENTIRE root arcs I×J, not just target anchors. This is possible by shrinking their fixed neighborhoods initially in separated case (the requisite finite nonzero derivative orders at base remain, helper nonidentity finite-order means still a positive subarc) or shrinking fixed uniform ell ceiling in short-chord case (all margins from tangent atlas).

We verify the helper mask leaves the old anchor-strip incidence geometry intact. On reflection patch fixed-separated unshifted anchored line root, previous proof gave

    theta_root-theta_e = z_e^k U(e,t,y),

where U= -Q_ee(theta_e)[H(theta_e,y)-H(theta_e,y_e)]/B_theta with B_theta bounded away and smooth. This implies

    |theta_root-theta_e| <= |z_e|/8

on ALL root arcs after shrinking fixed local margins if needed: |U| uniformly small because H difference O(height-neighborhood size) with bounded derivative and Q_ee fixed bounded, B_theta inverse bounded, and |z_e|^(k-1) bounded on chosen small angular chart. We may also reduce physical interior t segment a (still positive fixed) as desired. Shrinking arcs/shape rectangle retains relative helper argument of prior theorem by constructing it inside that smaller patch, using finite-order normalized nonidentity. This is not an extra n-dependent shrink. For short-chord patch the same exact root angular formula gives

    |theta_root-theta_e| <= C ell² |z_e|^k · O(ell²)
                        <= |z_e|/8

for uniform sufficiently small ell ceiling (k>=1, z bounded), by bounded H derivative and height interval length Oell². So both have uniform relative root angle closeness. Shift to actual level d_h and transverse shape u within S_e^h (incident to anchor e), and consider any potential center edge there. Its q coordinate is within O(h) of the unshifted root at that p because q partial uniformly bounded away, signed-level and anchor-line shifts O(h); chord angle variation across such q shift is O(h), uniform even short chords by analytic tangent coordinates. Since h<<delta_n, and |z_e|>=delta_n for designated anchors, ANY potential incidence on its anchor strip thus has angle distance at least |z_e|-|z_e|/8-O(h)>=delta_n/2 for large n. Every helper edge used in original sweep is therefore retained by the mask, as are the actual anchor edge and all other incidences on that strip.

We may replace deterministic graph E_Q everywhere by this extra masked E_Q without affecting old anchor-strip area/normalizer lower or conditional Z_e geometry for any designated anchor: on its whole S_e both banks coincide in incidence edges, not merely one helper subset. After restriction define Omega' using new masked lambda_Q lower threshold c Lambda; unchanged lower on S_e and graph upper everywhere. Outside S_e restriction only deletes potential edges, keeps physical sufficiency, cannot increase deterministic graph degree. All old mean construction and maximum-edge estimates still apply (net graph with same deterministic angle mask and enlarged signed band contains masked original). Its purpose here is to ensure arbitrary shape-pair common edges live away from exact reflection degeneracy, not to impose an unsupported restriction on actual target pairs. All real pairs inside original tiny reflection bands already handled by direct direction mesh, as before.

## 2. Any two sufficiently separated shapes have few common potential edges

Use Frobenius symmetric matrix coordinates for trace-one physical shape Q,Q', and take their affine coordinates difference distance d comparable to Frobenius norm difference uniformly on each patch. For any common edge center with its true coefficient L, both signed bands imply |Q.L|,|Q'.L|<=C h because level d_h=O(h). Hence with T=Q'-Q traceless,

    |T.L|<=C h,    |Q.L|<=C h.

Let t_hat=T/|T| for distinct Q,Q'. Its dot with L magnitude <=C h/d. The component Q_perp of Q perpendicular to t_hat has norm >=1/sqrt(2), since Q trace1 has fixed orthogonal trace component and t_hat traceless; Q norm uniformly bounded (trace-one PSD). Thus Q_perp.L likewise O(h+h/d)=O(h/d) since d bounded by a fixed constant. In the orthogonal span of t_hat and Q_perp, L has norm O(h/d). Its distance to their common orthogonal one-dimensional line is therefore O(h/d). Always |L| bounded above/below (det L=-1 in chord frame and s bounded). For d >> h, any such common edge's projective coefficient [L] lies within O(h/d) of the same projective line (sign irrelevant). Our local projective chart from [L] to anchor slope/intercept is uniformly Lipschitz on actual coefficients (F_u lower bound), so choosing one common edge as center if any, all other common edges have line params within

    rho=C h/d

of it. If no common edges trivial, and all graph edges in reflection-type patches obey extra mask from §1.

We choose a fixed small far-separation exponent eta_shape>0 and consider d>=M^-eta_shape. Then rho<=C h M^eta_shape≪delta_n in reflection chart for eta_shape+2epsilon<1, and rho≥c h because d bounded; grid-cell enlargement changes radius only by constant factor. The actual projective small-ball counts of preceding reflection and scaled chord theorems apply to the ENTIRE root arcs now. In fixed-separated chart, line ball of radius rho around a masked pair has preimage area <=C rho^(1+1/j) delta_n^-k/j (j-th height derivative of H bounded below; k=0 no factor). In short-chord scaled chart, area gains ell^-1 from (theta,w) Jacobian. The deterministic candidate grid count in short chord (mesh b h) hence at most

    C M² ell^-3 rho^(1+1/j) delta_n^-k/j,

using h^-2 ell^-1=M² ell^-3 and small disjoint cell squares. For fixed separation same formula with ell=1 constant. These area/grid counts are valid since common center masked angle distance≥delta_n/4, rho<<delta_n, all candidates in enlarged ball at least delta_n/8 from reflection axis; chart derivative and height sublevel bounds uniform, even for short chords where r~ell. This is precisely the earlier demand-coincidence count but applied to arbitrary potential edge lines, no requirement anchor good or sampled.

With h=ell/M (ell=1 convention for fixed separation), delta_n>=M^-2epsilon, for d>=M^-eta_shape this yields

    |E_Q∩E_Q'| <= polylog(M) *
                  C M^[2-(1-eta_shape)(1+1/j)+2epsilon k/j].

Choose eta_shape so eta_shape(1+1/j)<=1/(8j) uniformly across finite charts (e.g. eta_shape<=min 1/[8(j+1)]), epsilon so 2epsilon k<=1/8 for all reflection factors (more restrictive than before allowed; band mesh still negligible), and eta_shape+2epsilon<1. The exponent <=1-3/(4j), so after polylog losses this is <=C M^(1-gamma) for some fixed gamma>0 uniform across all patches, e.g. gamma smaller than min 1/(2j). Thus any far-separated shape pair in Omega (and hence Omega') has a polynomially small FRACTION of all local M potential edges in common. This differs from the earlier within-one-anchor-strip estimate: arbitrary far pairs now controlled by linear algebra plus extra global-edge angular mask. Shape near pair measure in full Omega is tiny: for fixed first point, second within M^-eta_shape has area O(M^-2eta_shape) in 2D affine shape coords, so relative to Omega area >=c ell³ it's O(ell^-3 M^-2eta_shape), a fixed power saving despite shrinking short-chord shape domain.

## 3. Fixed m-group factorial moment on far-shape tuples

We extend the refined factorial component counting of the logarithmic-rank theorem to any FIXED integer m>=2, for a tuple of graph choices G_1,...,G_m whose shapes all pairwise far-separated as in §2. Each graph max degree bounded uniform Delta, O(M) edges, normalized load lambda_i comparable Lambda on Omega' cutoff. Reference independent cell probabilities p_v comparable sqrt(Lambda/M), Lambda and reciprocal polylog. Rank r=O(log M), same for all groups within this patch/level. Let D_i active edge count of G_i. We prove uniform upper

    E prod_i (D_i)_r / prod_i lambda_i^r <= 1+O(M^-gamma_m),

for some fixed gamma_m>0 (conditional not needed; m fixed).

Expand into internally distinct ordered r-edge lists per group, total m r labeled occurrences. Group components by shared actual vertices exactly as earlier two-group refined argument. Activation weight factors across components of full realized occurrence graph because their vertices disjoint. For an upper bound we may sum each component's normalized weights independently and drop actual disjointness constraints across components; positive terms only overcount. Singleton component (one edge occurrence) normalizer sum exactly1, so no combinatorial overhead on unaffected labels. Defective components have k>=2 occurrences and split two cases:

* Two-vertex component: one identical edge repeated in k DISTINCT graph groups (since each group's list internally distinct), 2<=k<=m. Its sum over edge choices common to those groups, normalized by product of their lambda_i, is <= C_m |intersection G_i|/(M Lambda^(k-1)), from p_u p_v<=C Lambda/M. Any two distinct shapes of tuple are far, so by §2 |intersection|<=C M^(1-gamma). Since k<=m fixed and Lambda reciprocal polylog, component normalized weight <=M^-gamma/2 for large M, hence <=M^(-gamma k/(2m)).
* Three-or-more-vertex connected component: v>=3, k occurrences. Union of m deterministic graphs has max degree<=m Delta, actual edge repeated at most m groups. Thus k<=m² Delta v (loose fixed constant) and v<=2k. Its assignments for fixed set of k labeled occurrence positions enumerated by a connected edge exploration: first edge O_m(M), order labels in <=k! ways, each subsequent occurrence either existing edge or new edge meeting some previously present vertex, O_m(k) choices per step since bounded union degree. Total <=C M (C k)^{C'k}. Each actual activation p^v<=M^-v/2 polylog^{O(v)}; divide each occurrence by its group normalizer>=c Lambda to get normalized weight sum <=M^(1-v/2)[C k (log M)^C]^{C'k}, absorb at most 2k possible v. Since v>=3, v/2-1>=v/6>=k/(6 m² Delta), polylog factor per k negligible versus M fixed-power, so bound <=M^-c_m k with some c_m>0 uniformly k<=m r=O_m(log M).

Thus every defective component has normalized weight <=M^-c k for one fixed c>0 depending on m,gamma,Delta (use min of both cases). If total K affected labels among m r, choose and partition them into components in at most (m r)^(2K) ways. This polylog per label costs negligible; combined bound <=M^(-c K/2) for large M, sum over K>=2 yields O(M^-c) (no defect requires K=0). All singleton components normalized sum1. Hence total far product upper 1+O(M^-gamma_m). We did not need an uncontrolled (C r)^{C r} factor for all m r positions, nor unrestricted repeat-component sums for near shape tuples. This argument uses genuine overlap bounds of deterministic geometry, and every probabilistic activation still on independent candidate cells, not edges.

For actual fixed n marked/free exact-three activity, any term here uses at most 2m r=O_m(log M) distinct cells. Multinomial correction exactly as previous theorem, log error O(j²/n+j² h+n j²h²)=O(M^-1/2) uniformly, for j that many (n~M^5/6 polylog and h<=C/M). Positive terms retain relative comparison, so far product expectation bound applies under actual iid sampling. No independence across shape graph choices required. This completes the fixed m bound.

## 4. Integrated high-factorial weights have all fixed moments at area scale on maximum event

Define w_Q=(D_Q)_r/lambda_Q^r on masked Omega' (zero outside) and W_tot=∫_Omega w_Q dQ. For fixed u>1 choose integer m>=u (may increase for fallback interpolation), and choose constants of graph maximum event with desired arbitrary confidence exponent J. The previous proof gives Max_good={all D_Q<=C_J log M} except probability O(M^-J), unaffected by mask. On Max_good actual weight densities bounded by M^(C_1 c_*) uniformly, from r<=c_* sqrt(Lambda logM) and r log(C logM/Lambda) <= C_1 c_* logM via bounded sqrt(x)log(C/x); constants C_1 depend on fixed J, normalizer cutoffs, finite patches, but not h,ell,n. Choose c_*>0 sufficiently small ALSO depending on m and eta_shape, while retaining all previous conditional single/far/near anchor estimates and logarithmic-rank cover conditions. This only changes fixed multiplicative rank constant and small-load threshold, acceptable for fixed moments.

By Fubini for nonnegative integrals,

    E[ W_tot^m 1{Max_good} ]
       = ∫_(Omega^m) E[ prod_i w_(Q_i) 1{Max_good} ] dQ_1...dQ_m.

Split far tuples all mutual shape distances>=M^-eta_shape vs near any mutual distance smaller. Far expectation bounded by C_m by §3 (drop Max_good indicator), gives <=C_m |Omega|^m. Near tuple volume at most C_m |Omega|^(m-1) M^-2eta_shape by pair-distance ball area and union over pairs, regardless of Omega'. On Max_good integrand <=M^(C_1 m c_*). Choose C_1 m c_*<=eta_shape (or smaller). Then near contribution <=C_m |Omega|^m · ell^-3 M^-eta_shape =O(|Omega|^m), since |Omega| comparable ell³ and ell inverse polylog. Thus

    || W_tot 1{Max_good} ||_m <= C_m |Omega| <= C_m ell³.     (14)

This retains the crucial shrinking shape-area factor in HIGH moments. Exact all-shape mean need not itself be concentrated; near high-weight tuples controlled by deterministic measure and max multiplicity. There is no requirement to bound unrestricted high-factorial moment at one individual shape, which could be much larger.

On Max_good for each realized stock the previous weighted physical rounding theorem bounds optimal designated patch cost deterministically by C W' plus singleton fallout, where W'=(const Lambda/(h ell² r))W_tot (fixed separated ell=1 conventions). Thus from (14) its L^u main cost <=

    C Lambda/(h ell² r) * ell³
       = C ell² lambda/(h r)
       <= C_u ell^(3/2) n³ h^(3/2)/sqrt(log n),

same as preceding mean upper, using r comparable sqrt(ell lambda log M) at levels with r>=2. All codegree/dummy controls unchanged under mask and smaller c_*. On maximum bad event physical single fallback at deterministic target O(M²) demands has L^u norm <=C M² (P bad)^(1/u)=O(M^(2-J/u)), choose J arbitrarily large relative to u, negligible. Decreasing c_* accordingly preserves main order with constants depending on u. Good-family-size fallback M^.9 likewise lower-power.

It remains to bound bad demand and other actual exclusion counts in L^u; this is done next, with genuine pair/guard geometry. The weighted cover's abstract random procedure is used only for existence of a cover with stated deterministic cost on each realized weighted family, so our moment argument does not assume its random choices independent of stock or add algorithm randomness to E's distribution.
