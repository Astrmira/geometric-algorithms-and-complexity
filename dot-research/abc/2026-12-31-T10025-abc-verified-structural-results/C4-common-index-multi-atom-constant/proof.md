# Exact leading palette coefficient for finite or countable conic-atom families with a common scalar shape index

## Result

Let Γ be a fixed C² strictly positive-curvature oval and μ comparable to arclength. Among its genuine positive-arclength conic atoms choose a finite or countably infinite family of ONE of the following types, after one common invertible affine transformation of the entire plane:

1. circles of arbitrary centers and positive radii (equivalently a family of homothetic/translated ellipses with a shared affine normalization);
2. parabolas with parallel axes, in a common chart y=a_i x²+b_i x+c_i, a_i≠0;
3. hyperbolas with common two asymptote directions and common sign of the product constants, in one chart (x−a_i)(y−b_i)=c_i≠0, with all c_i same sign. Each atom is effectively on one branch by convexity.

Let K_family(P) be the actual minimum SPD palette for all pairs lying on one common atom of this family, testing every outsider in the ORIGINAL whole actual stock (including other atoms outside the chosen family). We obtain an exact leading limit, including all fixed positive moments:

    K_family(P_n)/n^(6/5) → C_family in probability,
    E[(K_family(P_n)/n^(6/5))^u] → C_family^u   (u>0),

where

    C_family = c_* ∫ [ Σ_i (f_i³*f_i³)(s) ]^(1/5) ds,
    c_* = 1/[15^(1/5) Γ(6/5)].                           (1)

Here each f_i is the subprobability parameter density of μ restricted to its atom, in the following COMMON index calibration:

* circles: the angle-turn coordinate in the common transformed plane, modulo 1 (cyclic convolution);
* parabolas: u_i(x)=a_i x+b_i/2, ordinary real convolution;
* hyperbolas: u_i(x)=log|x−a_i|−(1/2)log|c_i|, ordinary real convolution, same-sign constant family as above.

Finite and countably infinite families are allowed; each individual density bounded on its compact support (possibly irregular subset), and the integral in (1) is finite even for a countable family by the universal physical upper. If the chosen family exhausts all positive conic atoms, this is the exact coefficient of the FULL original all-pair palette E(P_n), since all cross-atom requests cost little-o. If other atom types also exist, this result applies only to the specified within-family requests against all original outsiders; separate families may share global SPD shapes, so adding their coefficients is not generally correct.

This is a true multi-atom exact formula, not an independence assumption for chosen shapes. It follows because every physical matrix has ONE common scalar index for all members of the family, and that common index can be represented by the SAME near-rank-one direction for all actual retained pairs. Local renewal intensities therefore superpose before taking their fifth root. The joint integral can be strictly between maximum and sum, or equal sum for disjoint summed-support regions.

## 1. Common scalar index in each family is exact

The shared index requirement is necessary for any full-stock SPD selector of a guarded retained pair, by applying the exact conic characterizations in c4_conic_atom_leading_decomposition_final/proof.md to that retained stock. We must additionally check the coordinate calibrations and common rank-one form; this is the main subtlety in sharing shapes.

A. **Homothetic ellipse / common circle family.** After one shared affine transform, each conic is a circle. Its individual map to unit circle is translation and a positive uniform scaling, so it changes Q only by a positive scalar factor, not its eigenvector orientation. Thus the doubled larger-eigenvalue axis index is literally the same cyclic coordinate for all circles, measured in a common global reference (use each circle's center as parameter origin but common angular reference). A round Q serves no guarded nonadjacent pair. Given an index, its common rank-one form n nᵀ (n the corresponding axis) serves all compatible retained guarded pairs in ANY of these circles: subtract the isotropic part of a nonround SPD selector in each circle's metric, adjusting its affine terms, or directly use the exact circle window criterion. For narrow windows the axis lies within O(h) of the actual chord normal for every such pair.

B. **Parallel-axis parabola family.** For atom y=a_i x²+b_i x+c_i, write t=x. Restrict any quadratic shape Q plus affine terms to this parabola. The leading two quartic coefficients are

    a_i² Q₂₂,    2a_i (b_i Q₂₂+Q₁₂).

The four real guarded roots exhaust degree as in the earlier proof. Thus half their sum in t coordinate is −(b_i+Q₁₂/Q₂₂)/a_i. Transform parameter by u_i=a_i t+b_i/2: then half of the sum of the same four u roots is

    (a_i/2) Σ t_roots + b_i = −Q₁₂/Q₂₂.

This single real index I(Q)=−Q₁₂/Q₂₂ is common to all atoms. If a_i<0 simply reverse parameter order; the open Voronoi interval endpoints reorder, and their sum condition is unchanged. Conversely any I in the retained pair's u-Voronoi-sum window permits extra roots within the two true guard intervals; use them in a quartic with these prescribed leading two coefficients, and choose the remaining three affine-adjustable polynomial coefficients. As established previously (or after the parabola's affine transformation) this gives a strict retained selector. More explicitly, the b_y y+b_x x+c affine terms permit arbitrary t²,t,const adjustments since a_i≠0. This sufficiency remains true for the common rank-one

    Q_I=(-I,1)(-I,1)^T,

whose Q₂₂=1 and I(Q_I)=I. The atom's chord slope at endpoints t_p,t_q is a_i(t_p+t_q)+b_i=u_p+u_q, so the common axis is O(h) from its chord normal for every narrow window. Thus common index AND common usable rank-one shape are established, not just an affine relation between indices.

C. **Common-asymptote same-sign hyperbola family.** In the shared chart translate separately by atom's a_i,b_i, t=x−a_i and y−b_i=c_i/t. Each atom lies on one admissible sign branch t≠0 up to null; earlier opposite-branch support exclusion after affine normalization proves this. Translation does not change Q. Multiply its restricted quadratic by t²>0: the leading and constant quartic coefficients are Q₁₁,c_i² Q₂₂, respectively. The four real roots in their two disjoint guard intervals all have the same sign (this atom's branch) and exhaust the quartic. Thus half their sum in u_i=log|t|−(1/2)log|c_i| is

    (1/2)log(|product t_roots|) − log|c_i|
           = (1/2)log(Q₂₂/Q₁₁).

This common real index I=half log diagonal ratio gives the exact u-Voronoi-sum window. For sufficiency choose the two additional roots within their same-sign guard intervals with specified product; the fixed t⁴,t⁰ coefficients match and the remaining three coefficients adjustable by affine terms (b_x t³, c_affine+2c_i Q₁₂ in t², c_i b_y t; c_i≠0). The common rank-one form is

    Q_I=(1,  sign(c_i) exp(I))(1, sign(c_i) exp(I))^T.

It is the SAME for all atoms by same-sign assumption, and realizes this index. The actual chord between branch points t_p,t_q has slope −c_i/(t_pt_q), hence its normal direction proportional to (1,t_pt_q/c_i)=(1,sign(c_i) exp(u_p+u_q)), so narrow windows again give a near chord-normal common direction. On a negative t branch parameter log|t| reverses physical x order; Voronoi interval reordering is harmless. The compact actual oval intersects a fixed atom only in t bounded away from 0 and infinity, so the log charts have bounded regular density and speed.

All these arguments concern actual strict selectors; when using rank-one forms as intermediate, the eventual single shared form is perturbed to SPD after testing the finite actual assigned requests, by the exact physical argument below.

## 2. Reduce actual full-outside within-family cost to ONE union window transversal

First take a FIXED FINITE subfamily of atoms. For its retained stock within each line-type atom, use the guarded nonadjacent interior sum windows; for circles use all nonadjacent circular sum windows. Form their UNION in the common scalar index line or circle, counting physical identities. Let τ_union be its minimum hitting number and ν_union its maximum disjoint packing (equal on line, difference≤1 on circle). Necessity in §1 gives

    K_family(P) ≥ τ_union(P) ≥ ν_union(P),

since any full physical palette shape that serves a within-atom window has its common scalar index inside that window. Round-circle shapes simply serve none of the relevant requests. This uses no assumption about outsider atoms: removing all but the chosen atom only weakens selection conditions.

For the reverse leading bound use c4_conic_atom_leading_decomposition_final/proof.md on the finitely many atoms. Discard, for within-atom requests, the coarse/fine/near-diagonal classes and critical pairs with any true guard off its selected atom, with the same arbitrary-small normalized cost after fixed-parameter limits; include any line-endpoint/adjacent exceptions at O(n) if useful. There are only finitely many atoms and each canonical affine/parameter map fixed, so these discard bounds sum to o(M) in all moment norms after the same parameter optimization, M=n^(6/5). All good retained windows are narrow and their actual true guards lie on their atom, endpoint separation controlled.

Choose a minimum hitting set of τ_union common scalar indices. For each such index use its common rank-one matrix described in §1. It serves every associated good retained request of ANY member atom (with request-specific affine terms). Since each good actual pair has the same closest guards as its retained conic and this axis is near its chord normal, the previous full-stock extrema lemma extends the rank-one boundary selector to all actual outsiders (same fixed common affine chart, other atoms or nonconic pieces irrelevant). For these finitely many assigned requests perturb that single shared rank-one form to a single SPD form with a sufficiently small common positive regularizing scalar, strictly preserving every assigned actual selector. Thus one common index still costs ONE physical shape across different atoms. The same hitting bank therefore covers every good actual within-family request. Adding discarded requests gives

    ||K_family(P_n)−τ_union(P_n)||_u=o(M)                (2)

for all fixed positive u: the difference nonnegative, bounded by full E, and the mean little-o argument with all-moment universal upper yields the norm assertion as in the single-conic reduction. This is valid whether or not other conic atoms or nonconic parts are outside the chosen family; their points were tested in the physical extrema lemma.

## 3. Exact renewal coefficient of the finite UNION of atom windows

Use the local Poisson interval process proof of c4_line_conic_renewal_single_atom_constant_final. In the original Poisson sample of intensity nμ, restricting to the distinct chosen positive-mass conic atoms gives independent point processes: their contact sets are pairwise μ-null in intersection, so one may remove a null overlap and use disjoint Poisson thinning. Their parameterized intensities are n f_i, where f_i is the bounded compact line density or bounded cyclic density specified above (translation/scaling parameters fixed for each atom; positivity of actual contact mass, regularity and compactness suffice as before). Thus their retained pair-window processes are independent in this Poisson reference model (not generally in fixed-size original stock).

For a finite family, at the common h=n^-6/5 scale and local scalar sum s₀, each atom's pair-window process converges to Poisson process of intensity

    (4/3)(f_i³*f_i³)(s₀) ℓ³ ds dℓ,

uniformly local centers in a fixed compact real-line total range (or the circle). Independence under Poisson thinning gives joint convergence to independent limits (e.g. multiply their mixed count generating distributions), so their union local limit is a homogeneous Poisson interval process with intensity

    (4/3) [Σ_i(f_i³*f_i³)(s₀)] ℓ³ ds dℓ.

This also follows via superposing independent PPPs; local second moment bounds sum by the finite family, giving uniform integrability of contained-block packings. All finite-family sum convolution densities continuous and bounded. Repeat the exact open interval block-cut argument for the UNION: packing of intervals wholly contained in distinct blocks combines, and any cross-block packed arc uses a distinct cut interior, at most #boundaries. Take first n→∞ with fixed block length in scaled coordinates, Riemann sum over scalar domain, then let block length→∞. The union PPP has exact greedy renewal increment survival

    exp{− [Σ_i(f_i³*f_i³)(s₀)] t⁵ / 15},

and renewal density c_* [Σ_i(f_i³*f_i³)(s₀)]^(1/5), by the start-time independent increment argument already proved. Hence the Poisson mean ν_union/M has limit (1) for this finite family.

De-Poissonize to n iid original μ trials (not independent fixed counts across atoms) by the same inclusion monotonicity: adding an original point adds or shrinks relevant within-atom windows of this union, never reducing packing lower bound; absent from selected family changes nothing. Compare to Poisson totals (1±ε)n of original draws, then ε→0. Thus fixed-n mean has same limit.

For concentration use Efron–Stein on the actual union packing ν. A chosen optimal disjoint window depends on at most six original sample sites (its retained endpoints and their immediate retained neighbors within its own atom). Removing one original site belongs to at most ONE retained atom almost surely, because conic intersections μ-null, and cannot affect other atom windows. The sum of all nonnegative deletion losses is at most 6ν (unaffected chosen windows remain), and any individual loss at most 3n (only windows using the point or whose selected endpoint is its immediate retained neighbor within that atom). Replacement comparison as before gives Var ν≤18n Eν. Since its mean is O(n^(6/5)), normalized variance tends to zero. Hitting number differs by at most one on circle and equals packing on line. All normalized higher moments uniformly bounded by the universal full actual palette upper (τ_union≤K_family≤E(P_n)); hence probability limit and uniform integrability yield every fixed positive moment convergence of τ_union. Combine with (2) to get the same actual physical K_family limits. This proves the finite-family exact formula (1).

## 4. Countably infinite common-index family

If the chosen family is infinite, enumerate it C₁,C₂,..., let K_J denote the actual full-outsider palette for its first J atoms and K_tail,J the actual cost of pairs within the remaining family atoms. The preceding finite result yields constants

    C_J=c_* ∫ [Σ_(i≤J) (f_i³*f_i³)]^(1/5).

They are nondecreasing and bounded above by a finite constant since K_J≤full E and the universal upper gives uniform normalized mean bounds independent of J. By monotone convergence,

    C_J ↑ C_∞=c_* ∫ [Σ_(i≥1) (f_i³*f_i³)]^(1/5) <∞

with integral over the common line or circle (finite truncations on line may have growing compact ranges, handled by monotone convergence of nonnegative functions). The actual full-outside family cost satisfies K_J≤K_family≤K_J+K_tail,J. The tail atom estimate in c4_conic_atom_leading_decomposition_final applies to any subfamily of omitted atoms and yields for each u>0:

    lim_(J→∞) limsup_(n→∞) ||K_tail,J(P_n)/M||_u =0,

because Σ_(i>J)m_i²→0 and one may take fixed coarse/fine truncation parameters first (then let J→∞ and improve truncation; higher moments by the universal upper and interpolation). This estimate does NOT require any uniform curvature/density constants in individual canonical atom charts.

For probability convergence squeeze K_family/M from below by K_J/M and above by K_J/M+tail, taking J large and tail Markov. For u≥1 Minkowski with same inequalities gives norm convergence to C_∞; for 0<u<1 use probability convergence and higher moment uniform integrability. Thus the exact countable-family formula holds. If the chosen family exhausts the positive conic atoms, add cross-atom requests at o(M) moment cost as previously, proving (1) for the entire full E. If other types exist, retain the scope K_family only; no leading additivity across separately indexed families is asserted.

## 5. Concrete nonadditive and additive common-index examples

Take two concentric circle atoms of unequal radii, supported on equally long small angular arcs around opposite directions (centers θ and θ+1/2 in turns); one fixed C∞ radial plateau oval construction as in the prior additive example gives exactly those atoms, with small flat transitions and nonconic bumps elsewhere. The doubled scalar sum ranges now coincide modulo one. Under uniform original arclength, each f_i is uniform in angle on its arc, with retained mass m_i. The two convolution densities f_i³*f_i³ are scalar multiples m_i⁶ of one common triangular shape supported on the same circular sum interval (no self-overlap if arcs sufficiently short). The integral of the fifth-root triangular shape under unit mass gives 5/3, as in the line renewal theorem. Hence the exact full physical coefficient is

    C = (5/3)c_* (m₁⁶+m₂⁶)^(1/5).

For positive m₁,m₂ this lies strictly above max((5/3)c_*m_i^(6/5)) and strictly below their sum, as a direct consequence of the concave fifth root under superposed local interval intensity. It demonstrates an exact leading interaction even without transverse different index pencils, and is stronger than a mere strict subadditivity witness.

If instead their sum support ranges are disjoint, formula (1) separates across them, giving the previous exact additive circles coefficient. Partial overlap continuously interpolates via the pointwise convolution-intensity sum, rather than one universal maximum or sum rule. The analogous conclusion for parallel-axis parabolic or same-asymptote/sign hyperbolic atom families uses ordinary line convolution in the exact index calibration of §1.

The common-index assumption is essential to this proof. With different scalar maps, e.g. the rotated-ellipse interior intersection family, a single matrix can realize different indices simultaneously; a one-line hitting process no longer captures all couplings. Nor do hyperbolas of opposite product-sign necessarily have the same usable rank-one direction even though one diagonal-ratio scalar coincides; we expressly restrict to common sign. General mixed atom interaction remains open.

Dependencies: c4_conic_atom_leading_decomposition_final/proof.md (actual nearest-guard and full-outside reduction, tail control); c4_line_conic_renewal_single_atom_constant_final/proof.md (bounded density marked renewal processes); c4_multi_atom_exact_additive_circles_final/proof.md (disjoint-index special example); c4_multi_atom_strict_nonadditivity_final/proof.md (different-index interaction boundary). New here are common scalar calibrations for parallel conic families, exact UNION hitting/physical reduction, independent Poisson renewal superposition, and countable-family limit.
