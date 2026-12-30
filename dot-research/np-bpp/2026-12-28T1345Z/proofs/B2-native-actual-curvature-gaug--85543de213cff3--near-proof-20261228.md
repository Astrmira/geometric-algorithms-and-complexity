# Mechanical weighted spectral decomposition of signed curvature graphs

2026-12-28 C7. Acquisition complement to deterministic signed Laplacian rounding requiring expanding residual components. Recursively find rational spectral sweep cuts, pay original cross residual weights, obtain certified normalized-gap components. Standard Cheeger sweep and expander decomposition ideas, prior spectral pruning/rounding co-credit; no general expander-decomposition novelty. Measured cut mass bound, not generic better than GW. No raw.

## 1. Actual curvature residual objective and target procedure

Use verified target-covering actual affine odd chart, F=Q3, original true W=N/3+2Q3/3. Earlier correction builds gauge cost Lambda=B0+C, with B0 unavoidable sum of min positive-curvature range bounds, and weighted signed residual graph positive weights w_e, preferred pair sign sigma_e, frustration C(eps)=sum w_e [eps_i eps_j≠sigma_e]. Optional fixed actual coordinate pin set U all assignments considered; graph on surviving variables with uniform derivative range bounds. No original physical constraints removed. Previous theorem: given any measured gauge Lambda, correct true Q3 by nonnegative equality penalties lambda/2, solve submodular each branch, then on exact YES actual legal D≤Lambda.

Let M=sum residual weights, C*=min signs C. If M=0 handle baseline exactly. Otherwise let w_min>0 be minimum positive residual edge weight in ORIGINAL graph, rational. Ignore isolated vertices (choose arbitrary signs, no residual cost). Choose rational threshold 0<gamma≤1 (smaller useful for low paid cuts). Aim decompose weighted residual graph into connected components with verified normalized unsigned spectral gap≥gamma, deleting some actual residual objective edge terms for purposes of gauge acquisition ONLY. These deletions are NOT physical material/row deletion; final gauge curvature evaluated on all original true derivative pair terms.

## 2. Exact rational spectral-gap failure yields a small-conductance sweep

At any current connected component with at least one positive edge, recompute exact CURRENT degrees d_i, diagonal D, signed/unsigned edge weights, volume v=sum current d_i=2 current edge mass, unsigned L. Not reuse original normalization after cut removals. Gap certificate is exact rational PSD

    L − gamma (D−d d^T/v) PSD,

equivalent to weighted Poincaré inequality for component (previous proof). If pass stop this component. If fail, obtain rational quadratic negative witness z via exact rational symmetric elimination as previously. Center z by its current weighted mean; call z0. Its weighted mean0, energy unchanged, and

    z0^T L z0 < gamma sum_i d_i z0_i^2.

Right norm positive (constant vector cannot negative witness). Let m a weighted median of z0 (choose rational vertex value with total degree strictly below and strictly above each ≤v/2). Put y=z0−m. Energy same, weighted square norm increases or equal since z0 mean0. Define nonnegative parts y^+=max(y,0), y^-=max(−y,0). Each positive support volume≤v/2. Norms squared sum equals that of y; edge by edge E(y^+)+E(y^−)≤E(y) (same sign equality, opposite sign sum squares≤square sum). Thus at least one nonzero part f has

    sum_edge w_ij(f_i−f_j)^2 < gamma sum_i d_i f_i^2,

support volume≤v/2. All values rational (centering/median/splitting exact). This avoids computing an approximate eigenvector.

Sweep level sets S_t={i:f_i²>t}, t≥0. They are nonempty Proper when used and each has volume ≤v/2 (connected component positive degrees). Discrete coarea identities

    integral_0^infty vol(S_t) dt = sum_i d_i f_i²,
    integral_0^infty w(partial S_t) dt = sum_edge w_ij |f_i²−f_j²|.

Right boundary sum≤sqrt( sum w(f_i−f_j)^2 · sum w(f_i+f_j)^2 ) by Cauchy; second factor ≤2 sum d_i f_i² via (a+b)^2≤2(a²+b²). Hence ratio of integrals <sqrt(2gamma), so some attained nonempty level set S has

    w(partial S)/vol(S) ≤ sqrt(2gamma).                           (1)

All sweep candidates are finitely many distinct value thresholds (tie groups together). Compute actual rational boundary weight/current volume ratios, choose minimal, certify (1) by square comparison. No irrational cut selection. Volume of complement at least vol(S), so this is conductance bound; no density or underlying physical incidence expansion assumption.

Delete crossing residual graph edges ∂S; split remaining graph into its actual connected components, ignore isolated nodes for spectral steps. Recurse with new degrees/volumes. Every split reduces nontrivial component size, finite ≤n−1 splitting events. Each nontrivial retained component certified PSD gap≥gamma; rational separation/sweep computations polynomial bit in original edge data and gamma (all new weights original, degrees sums, witness bit bounds). No assumption final components balanced signed, only unsigned expansion.

## 3. Actual paid mass and logarithmic charge

Let P=sum weights of all original residual edges deleted across splits; each edge deleted once. This is exact measured mass, used in final result whether or not worst-case estimate favorable.

For a split with smaller-volume side S from sweep, charge crossing mass to its vertices proportionally to CURRENT degrees:

    charge_i = w(partial S) d_i / vol(S) ≤ sqrt(2gamma)·d_i,

so total charge exactly actual crossing mass (vol(S)>0). Every time a given vertex is charged it goes into a descendant component entirely inside S, whose NEW volume after removing cut edges and possible disconnection is ≤old vol(S)≤old component volume/2. Intermediate recursions without charging cannot increase component volume. Any nontrivial component before a charge has volume at least 2 w_min (one surviving original positive edge). Once vertex isolated it never charged again. Original starting component volume≤2M. Thus a vertex charged at most

    J = 1+ceil(log2(2M/w_min))

times (conservative, ≥1). At each charge its current degree ≤its original residual graph degree. Summing all charges,

    P ≤ sqrt(2gamma) J sum_original vertices d_i
      = 2 sqrt(2gamma) M J.                                    (2)

Also P≤M trivially. J uses actual weight ratio, not vertex count; for arbitrary rational weights can be large relative log n but bounded by polynomial in total input bit lengths (compute integer ceil log ratio exactly by powers/comparisons). No implicit all weights comparable or integer needed. Measured P may be substantially below (2); do not replace by an assumed small cut mass.

## 4. Expander signed rounding and deterministic physical near condition

On each retained nontrivial component use previous deterministic signed Laplacian sign rounding with certified unsigned gap gamma, exact rational signed Rayleigh witness accuracy eta. If component's signed optimum C_c^*, edge mass M_c, actual rounded signed frustration

    C_c ≤ (32 C_c^*+16 M_c eta)/gamma.

Sum restricted component optima ≤global original C* (restrict any optimum original sign assignment; cross deleted edges ignored), sum retained M_c≤M. Combine component gauges and isolated signs arbitrarily. Every deleted cross edge contributes at MOST its weight to actual original residual frustration; no parity/gauge constraint forgotten. Therefore measured final original gauge cost obeys

    C_out ≤ P + 32 C*/gamma +16 M eta/gamma,
    Lambda_out ≤ B0 + P +32 C*/gamma +16 M eta/gamma.             (3)

One may further align whole-component gauges on cross graph (standard signed objective), only improve measured C; not required. Always evaluate actual original residual graph C/curvature Lambda exactly, including all deleted edges. If measured acceptable, prior equality-penalty submodular correction uses original TRUE Q3 and all original surviving-pair derivative bounds, not only retained graph. All U pin assignments considered (if U supplied), find actual odd candidate. On true YES actual legal D≤Lambda. Therefore sufficient measured condition B0+P+32C*/gamma+16M eta/gamma<epsilon N gives deterministic fixedgap solver relative target coverage. Whole algorithm exact rational graph/weight calculations, spectral witness and SFM, polynomial in explicit graph/chart data, measured derivative bound acquisition and eta/gamma bit lengths plus 2^|U| branch factor. No generic small C* or P.

For example can choose gamma conservatively small enough to force worst-case bound (2) below a chosen mass budget, then require corresponding small C*/gamma and eta/gamma. Or test several gamma and choose actual smallest verified Lambda. Worst-case logarithmic splitting cost and inverse-gap penalty may be worse than square-root GW rounding: no general better-than-GW claim. Advantage deterministic, mechanical expansion acquisition and measured actual cut cost can be much better on structured signed graphs; no initial graph-expansion assumption or uniform cut bound independent of weights. Gauge criterion failure is UNKNOWN not native NO. Verified small Lambda only triggers original actual legal-gap bound; all physical rows/weight checked.

No new raw stock; standard Cheeger and expander decomposition credited, prior signed Laplacian proof reused.
