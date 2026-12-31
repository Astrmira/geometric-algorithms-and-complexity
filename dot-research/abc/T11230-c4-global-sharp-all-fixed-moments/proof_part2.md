## 5. Fixed moment norms of sparse designated fallback demands

For one realized patch graph bank (of O(M) cells per side), let N_I,N_J be counts of actual active cells on each side, even without designated mask. Then any counts of factorial-bad or close-line-marked designated demands are at most N_I N_J. Under reference probabilities comparable sqrt(Lambda/M) and exact three-point local events, for any fixed integer l>=1 the l-th moment of N_I, computed by expanding ordered label products and grouping distinct cells, is bounded by C_l sum_(j=1..l) (M p_max)^j. Indeed each j distinct-cell joint probability <=C p_max^j under actual fixed n as well by exact multinomial count correction for finitely many cells. The candidate-cell count O(M) and finite partition factor depending only l give that sum. Since M p_max comparable sqrt(M Lambda)≫1 even at smallest polylog^- load, we have ||N_I||_l<=C_l sqrt(M Lambda); same for N_J. Hölder (no independence of side totals needed) gives for every fixed real v>=1,

    || N_I N_J ||_v <= C_v M Lambda.

Prior geometric and conditional factorial estimates give first-moment bounds for factorial-bad and close-line-marked demand counts of O(M^(1-eta) polylog M) with fixed eta>0 uniform over all scaled patches; extra graph angle mask preserved those estimates (§1). Each such nonnegative count X is dominated by N_I N_J, whose every fixed moment norm is O(M polylog M). For any fixed u>1, interpolate with e.g. v=2u:

    ||X||_u <= ||X||_1^a ||X||_(2u)^(1-a),
        a=1/(2u-1)>0.

Thus ||X||_u=O(M^(1-eta a) polylog M), still lower-power negligible after summing all polylog patch/levels. This handles genuine potentially correlated bad sets, not treating their counts as independent Bernoulli. Trivial good-family-size-single fallback M^.9 already deterministic, and max-bad event handled in §4. Therefore every patch/level/witness/shift's full designated actual cover obeys the same main L^u upper as its previous mean bound, plus any lower-power polylog error. The constants can depend on u and finite angular orders, fixed.

## 6. True guard counts in local arc blocks have sharp fixed moments

We give a general elementary count lemma for the OTHER global fallback classes, which sometimes have leading logarithmic order, so cannot rely on interpolation with a larger power. For h<=h_max=h0(log n)^1/5 and a deterministic arc interval I of length aI>=h, define A_(h,k)(I) as number of actual stock points IN I having at least k distinct other stock points at shorter arclength distance <=C h (fixed C>0), k=1,2,3 as needed. These are monotone counts under adding points. They are not exact-three activity; they bound any required true nearest-neighbor guards or extra outsiders. Work first with Poisson total intensity 2n mu. Partition circle into deterministic cells of mesh h up to bounded factor; for points in I use the O(1+aI/h) intersecting cells, enlarge each by a fixed number of neighboring cells enough to contain every radius-C h neighbor of any of its points. Such local blocks B have length O(h), bounded-degree overlap independent of h and can be colored into fixed finite number of colors with disjoint blocks in each color (e.g. greedy bounded overlap). The count A above is at most sum of their

    Y_B=N_B 1{N_B>=k+1},

where N_B local Poisson count (possibly includes points outside I, harmless). Indeed if p has k other nearby points its enlarged block contains at least k+1 including it; summing Y_B overcounts but valid. Uniform mean local N_B<=C' n h=o(1) for all indicated h. For any fixed integer m>=1,

    E[Y_B^m] <= C_(m,k) (n h)^(k+1):

sum explicit Poisson series from k+1 upward, using mean<=1 and bounded sum of remaining j^m/j!. Within each disjoint-block color the variables independent. Expanding m-th power of their sum by j distinct block labels yields upper C_m sum_(j=1..m) [Nblocks (nh)^(k+1)]^j (each multiplicity moment of a block bounded as above), hence by Minkowski across fixed colors for any real v>=1 (use integer m>=v),

    || A_(h,k)(I) ||_v
       <= C_(v,k) [ (1+aI/h)(nh)^(k+1)
                         + ((1+aI/h)(nh)^(k+1))^(1/m) ].

For aI>=h, main scale aI n^(k+1) h^k. If this quantity≥1, the bound simplifies to C_(v,k) aI n^(k+1) h^k. It is uniform in location I, including circular wrap, and applicable when aI is full fixed circumference (take one full interval). For small global B_h close pair count (# actual distinct pairs shorter sep<=C h), analogous bound via enlarged blocks N_B² 1{N_B>=2}, each fixed moment <=C (nh)^2, #blocks O(1/h), giving ||B_h||_v<=C n² h when mean scale≥1 (otherwise add fractional moment term). 

All these counts are monotone under adding points, including X_B block count bound or original A/B. Couple fixed iid n to first N points of iid sequence, N independent Poisson(2n); event N>=n has failure exp(-c n). On success count for fixed n dominated by Poisson stock count, on failure use deterministic n for A or n² for pair count B. Thus same L^v bounds with negligible exponentially small additive term hold under actual fixed-n law. We only need scales for which main mean scale diverges by fixed power n, so no concern about tiny mean term obscuring log exponent. This proof also does not assume independence between counts of overlapping macro arcs; we will use triangle inequality/Hölder, not factorization.

A useful pair consequence: for any h in mesoscopic scale band [h_min/2,h_max] and aI macro length a>=c/(log n) (and a<=fixed circumference), number N_(a,h) of actual pairs whose shorter arclength separation <=C a and BOTH endpoints have at least two other stock points within C' h has

    ||N_(a,h)||_u <= C_u a n^6 h^4,                          (15)

for every fixed u>=1. To see, partition circle into O(1/a) consecutive macro cells of lengths comparable to a (integer adjust), with each enlarged by a fixed number of neighboring macro cells to contain every possible partner at distance C a. Then N<= sum over enlarged intervals I of A_(h,2)(I)^2; each interval length O(a) and >=c a. Main scale a n³ h²≫1 uniformly in these bands because h>=n^-6/5(log n)^-1/20/2 and a>=c/log n gives at least c n^(.6) log^(-1.1)n. Thus ||A_(h,2)(I)^2||_u=||A||_(2u)^2<= C (a n³ h²)^2. Minkowski over O(1/a) enlarged intervals gives (15). This count bound allows both selected points to themselves be among each other's nearby neighbors; actual exclusions may require distinguish four outsiders but are a subset of the above monotone broad condition, so upper valid. It only overcounts, no need conditional independence between selected pair neighborhoods. In our target exclusions after very-close removal the original guards are indeed distinct outsiders, but the moment lemma does not rely on that extra fact. 

## 7. Global L^u assembly

Apply the scaled patch L^u bound of §§4–5 in place of its expectation bound throughout the already proved global mean construction, with same subdivisions and angle bands. For fixed m,u choose common small c_* across finite analytic angle/root patches and fixed separation fields, all moment constants uniform over dyadic short chord and guard scales. The following shows every fallback count retains its correct L^u rate.

* Coarse true Rpair>=h_max covered by deterministic rank-one direction grid O(M0 L^-1/5) actual SPD perturbation; L=log n, no randomness in cost bound.
* Very close selected endpoint pairs at separation<=C h_max count B_(h_max) has ||.||_u<=C n² h_max=O(n^(.8)L^.2)=lower order by §6.
* Fine remaining Rpair<h_min (chord>h_max after very-close removal) entails both endpoints at least two nearby outsiders within h_min. Count <=A_(h_min,2)(whole circle)^2, whose L^u norm <=C (n³ h_min²)^2=C n^6 h_min^4=C M0 L^-1/5 by §6, since main n³ h_min² diverges. 
* Thin reflection angular bands cost deterministic direction mesh O(delta_n/h_min+1)=o(M0 L^-1/5); shrinking epsilon for moment far separation makes exponent smaller but fixed positive so remains negligible.
* Tiny chord macro r<ell_min=1/L among intermediate pairs implies shorter separation O(ell_min) and both endpoints two real guards within h_max (because chord>h_max). Broad monotone count N_(ell_min,h_max) of (15) dominates it, with L^u <=C ell_min n^6 h_max^4 = C M0 L^-1/5. This establishes the same log leading rate for those individually paid demands, not by first moment alone.
* Extra nearby outsider demands excluded across all intermediate h levels: any such demand has one endpoint >=3 neighbors within b h (h<=h_max) and the other >=2 within 2h, so the UNION of these demands is bounded by A_(h_max,3)(whole circle)*A_(h_max,2)(whole circle), using sufficiently large fixed radius constant. We can pay each actual pair once; even with a multilevel upper the product per h and geometric sum would work. Hölder and §6 give norm <=C n^4 h_max³ · n³ h_max² = C n^7 h_max^5=C n L=o(M0 L^-1/5). Both main means n^4 h_max³ and n³ h_max² diverge. 
* Small local rank R<2 loads (at chord band ell, guard level h): their actual pairs have endpoint separation <=C ell, both at least2 neighbors within2h. Moment count (15) with a=ell>=1/(2L) bounds # by L^u<=C ell n^6 h^4. If R=floor(c_* sqrt(ell n^6h^5 log M))<2, then h<=C h0 (ell L)^-1/5 since log M comparable L. Sum L^u costs geometrically over eligible h at fixed ell gives <=C M0 ell^(1/5)L^-4/5, and sum dyadic ell finite ->o(M0 L^-1/5). This uses Minkowski across real pair subfamilies and no independence between their counts.
* Fixed-positive-separation portion: use finitely many scaled notation ell=1 shape patches including complete reflection band reduction. Main per level L^u from §4 is O(n³ h^(3/2)/sqrt L) with power-small errors; sum dyadic h<=h_max gives O(M0 L^-1/5). Required coarse/fine/extra/reflection counts above apply already globally; overlapping separate palettes fine. Small-load levels for fixed separation with ell=1 have r<2 only at sufficiently fine h if any, count by global A_h² or (15) with a fixed macro length; same M0 L^-4/5 bound. At each separated patch, arbitrary-shape geometry for W moments proven in §§1–4 with fixed area and finite-order height Jacobians, so no assumption that previously proved fixed-separation mean upper automatically has equal moment order.
* Short-chord main dyadic bands ell>=1/(2L) and h intermediate, R>=2: previous **pathwise actual cover** per patch with weight W' etc now has L^u <=C ell^(3/2)n³ h^(3/2)/sqrt L plus lower-power errors by §§4–5. Number O(1/ell) patches, fixed types/shifts. Minkowski gives per chord band/guard level total norm <=C ell^1/2 n³ h^3/2/sqrt L plus errors. Sum dyadic h by geometric h^(3/2), then dyadic ell by geometric ell^(1/2), yielding total <=C M0 L^-1/5. All lower-power errors negligible despite O(L) patches per chord band and O(loglog n) bands/levels, since M=M0 polylog and each exponent remains strictly <1 for fixed u.

All constituent valid actual shape covers may be unioned; E(P_n) never exceeds their cost sum on any realized stock where the per-patch deterministic cover exists, with exceptional event single fallback as stated. Thus their L^u upper costs sum via Minkowski for u>=1, with no sample independence between scales, shifts, shape weights or macro patches. We obtain

    ||E(P_n)||_u <= C_(Gamma,mu,u) M0 L^-1/5

for every fixed u>=1. For 0<u<1 Jensen from expectation gives same statement interpreted as positive u-th moment (norm notation not triangle), and all lower bounds follow from high-probability coarser-scale actual palette lower. This proves full claimed fixed-moment order.

The argument also gives for normalized E(P_n)/(M0L^-1/5) uniform finite fixed positive moments, hence for every fixed power v polynomial tail <=C_v t^-v. It does not prove uniform exponential-tail constants across v, deterministic leading coefficient, or concentration relative to mean; rank c_* and constants freely depend on fixed u. All actual physical shapes, guards and full outsider tests are as previously proved, not a relaxed graph moment.

## Dependencies

* c4_global_analytic_sharp_log_fifth_final: complete actual short-chord and global analytic mean proof (geometry, scaled areas, masks, dyadic sums), for which this is a strict moment strengthening.
* c4_reflection_bands_fixed_separation_sharp_final and c4_nonreflection_analytic_sharp_local_final: separated/reflective angle factor, local small-ball geometry and actual complete fixed-separation proof; here helper graph mask established and arbitrary-shape overlap.
* c4_log_rank_epoch_sharp_all_scale_local_final: refined component counting for two shapes, here extended to fixed m with all pairwise overlap small; logarithmic-rank weighted cover, actual realization/dummy regularization.
* c4_positive_curvature_oval_power_final: base universal local count blocks (here reproved restricted macro block moments), physical full pair direction guarantee and true shape selection.
* c4_global_coarser_scale_log_fifth_lower_final: matching high-probability lower, remains valid for all moment lower bounds.
* New §1–4: harmless extra full-graph angle mask, arbitrary-shape projective common-edge bound, fixed m far factorial and integrated shape-area moments on max event; §5–7 sharp real fallback count moments and global L^u cost assembly. No global leading constant or uniform varying-curve moment claim.
