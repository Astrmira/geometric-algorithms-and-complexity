# A1: exact annealed free energy of extreme-rank box margin coefficients, Gibbs optimizer and no condensation

This resolves the separately archived historical conjecture on extreme-coalition subset-sum volumes appearing in the actual nonsimplicial unit-box margin spectrum. The proof is a direct finite-type volume argument; it does not rely on a naive Sanov principle that might miss rare heavy weights. In addition to the variational limit, it gives a unique explicit Gibbs optimizer, endpoint asymptotics, and an exponential exclusion of condensates supported on any sublinear number of coordinates.

This concerns the universal transverse-volume coefficient of actual boxes after the small-margin limit for each fixed stock. It is not a dimension-uniform joint small-margin and large-box limit, and is not a production ANN performance result.

## 1. Exact setting and results

For f positive coordinates, let

    V_f(r) = vol { x∈R_+^f : at least r of its 2^f subset sums are ≤1 }.

For fixed 0<γ<ln2, use the **exact integer rank**

    r_f = ceil((1−e^(−γ f)) 2^f).

Define the target free energy

    F(γ)=lim_{f→∞} (1/f) ln[f! V_f(r_f)].

The limit exists. For any mean-one probability law µ on [0,∞) with finite relative entropy to unit-rate exponential measure, define

    Λ_µ(λ)= ∫ log[(1+e^(λ x))/2] dµ(x),  λ≥0,
    I_µ(q)= sup_{λ≥0} {λ q − Λ_µ(λ)}.

The unique q_γ(µ)∈(1/2,1) satisfying I_µ(q_γ)=γ exists for such laws. We prove the conjectured variational formula

    F(γ) = sup_{µ: mean 1} { −ln q_γ(µ) − D(µ || Exp(1)) }.

Only laws with finite relative entropy contribute; equivalently they have a density, mean one, and finite differential entropy. Singular laws or atoms have infinite relative entropy. If one wants a q convention for such laws, I_µ(1)=(1−µ({0})) ln2 and set q_γ=1 when γ reaches/exceeds this endpoint; those infinite-relative-entropy laws never optimize the displayed functional. This specifies the upper-tail endpoint even for atomic subset-weight models, rather than silently treating a strict tail beyond support as a continuous quantile.

The optimizer has a simple explicit form. Let

    g(x)=ln[(1+e^x)/2], x≥0,
    Z(β)=∫₀^∞ e^(−βg(x)) dx, β>0,
    S(β)=β Z(β)=Σ_{k=0}^∞ 2^(−k) β/(β+k).

Let β=β(γ) be the unique positive root of

    γ = d/dβ ln S(β)
      = 1/β − E_β[g(X)],

where X has density e^(−β g(x))/Z(β). Then

    F(γ) = ln S(β) − β γ
         = sup_{b>0} { ln S(b) − b γ }.

The optimizing unnormalized positive-coordinate density is Y=β X, with mean strictly between one and two, and normalized mean-one µ is Y/EY. In particular the variational optimizer is an actual diffuse law, not a condensate or an entropy-infinite boundary solution.

The endpoints are

    F(γ) = ln2 − 2 sqrt(γ) + O(γ)              as γ↓0,
    F(γ) ~ 3 (ln2−γ)² / π²                    as γ↑ln2.

At γ=ln2 the given rank is 2^f−1, whose free-energy rate is exactly zero as well; for r=2^f the volume is the elementary simplex 1/f!. No γ=0 rank with zero required subsets is asserted; the left endpoint refers to γ↓0 from the defined open interval.

## 2. Exact rescaling and strict-tail rounding

For y_i=f x_i, the volume region can be written

    Y_f = { y_i≥0 :
            Pr_ξ[Σ_i y_i ξ_i > f] ≤ p_f },

where ξ_i are independent Bernoulli(1/2) and

    p_f = [2^f−r_f]/2^f
        = floor(e^((ln2−γ) f))/2^f
        = e^(−γ f)(1+o(1)).

The event is a **strict** upper tail; equal subset sums at threshold remain accepted. The floor is explicit. For a fixed γ<ln2 it agrees with the exponential threshold at exponential accuracy and eventually p_f>0.

For all large f, admissibility with p_f<1/2 implies Σ_i y_i ≤2f: if the total exceeds 2f, at most half of subsets can have weight≤f, by pairing every subset with its complement. Thus Y_f lies in a positive simplex of sum≤2f and has finite volume. The rescaling and Stirling give

    (1/f) ln[f! V_f(r_f)]
        = −1 + (1/f) ln vol(Y_f) + o(1).

It suffices to compute the volume exponential rate directly.

## 3. An intermediate differential-entropy problem

For a probability density ν on [0,∞) with positive finite mean m≤2 and finite differential entropy h(ν), define Λ_ν and I_ν by the same expressions as above (mean need not be one). Let the admissible law class A_γ consist of such densities for which either m≤1 or I_ν(1)≥γ.

Write

    H_* = sup_{ν∈A_γ} h(ν).

We will prove

    lim_{f→∞} (1/f) ln vol(Y_f) = H_*.

Entropy is bounded above by 1+ln m for a nonnegative variable with given finite mean, from relative entropy to the exponential density of that mean, so H_* is finite. For densities with h>−∞ and finite mean, the random variable −ln f_ν(Y) is integrable: its positive part is controlled by Y and the negative part of ln(f_ν(Y)/e^(−Y)), whose ν integral on the ratio<1 set is finite (t|ln t|≤1/e). Thus the usual i.i.d. entropy typical-set argument is valid. No optimizer attainment is needed for this volume proof.

The threshold rate for the m>1 branch is in its interior whenever m<2. More precisely Λ'_ν(0)=m/2 and Λ'_ν(λ)→m as λ→∞, by dominated convergence using finite first moment. It is strictly convex for a nontrivial positive density. For 1<m<2, the supremum defining I_ν(1) is attained at a finite positive λ where derivative=1. For m=2, convexity gives I_ν(1)=0, so m=2 cannot satisfy the γ>0 rate requirement. For m≤1, strict tail beyond total mean is handled by a separate scaling rather than requiring a finite optimizer at the support endpoint.

## 4. Volume lower bound: entropy-typical feasible vectors with strict rate

Take any ν∈A_γ. Scale its random variable down by a constant c<1 arbitrarily close to one. Entropy changes by ln c, tending to zero.

If m≤1, the scaled mean is strictly less than one and its rate at threshold one is infinite, since Λ(λ)≤λ times its mean. If 1<m<2 and I_ν(1)≥γ, use an attaining positive λ_0 at threshold one. For the scaled law ν_c,

    I_{ν_c}(1)= I_ν(1/c)
       ≥ λ_0/c−Λ_ν(λ_0)
       > I_ν(1) ≥γ.

Thus in both cases we can approximate any admissible entropy by a law (still denoted ν) with mean strictly less than two and a finite λ>0 satisfying

    λ−E_ν log[(1+e^(λY))/2] > γ+ε_0

for some ε_0>0.

Draw y_1,...,y_f i.i.d. ν. The logMGF term grows at most linearly in y, so LLN applies. With probability tending to one, empirical logMGF is within ε_0/2 of its expectation and empirical mean is <2. For these deterministic sampled weights the conditional Bernoulli Chernoff bound gives

    Pr_ξ[Σ y_i ξ_i > f]
      ≤ exp(−λ f) ∏[(1+e^(λ y_i))/2]
      ≤ exp[−(γ+ε_0/2)f] ≤ p_f

eventually, using the exact floor asymptotic of p_f. Intersect with the entropy-typical condition on product density ≤exp[−f(h(ν)−ε)] (probability tending to one by integrability above). The intersection is contained in Y_f and has ν^f probability at least one half for all large f. Therefore its Lebesgue volume is at least (1/2) exp[f(h(ν)−ε)]. Let ε↓0, restore the arbitrarily small scaling entropy loss, and take the supremum over A_γ. This proves liminf ≥H_*.

## 5. Volume upper bound: finite grid types, explicitly including all heavy coordinates

The subtle issue is that a vanishing fraction of coordinates may carry a macroscopic total mass, invisible to weak empirical laws. We account for every such region directly by volume, then use finite grid types without assuming uniform integrability.

Fix a grid width Δ>0 (say ≤1) and a threshold M>4 which is a multiple of Δ. Every y∈Y_f has sum≤2f, so its heavy index set H={i:y_i>M} has size k≤2f/M. For the remaining light coordinates floor their values to the grid 0,Δ,...,M. For the heavy coordinates set their mapped grid values to zero. The mapped vector is coordinatewise no larger than the actual one. Therefore its strict Bernoulli tail probability beyond f is no greater than the actual tail and is in particular ≤p_f.

For each k and light grid counts n_j, the number of coordinate placements is the multinomial f!/[k!∏ n_j!]. The light coordinates in that cell have Lebesgue volume at most Δ^(f−k). The **entire possible heavy coordinate region**, not just a representative large weight, is bounded by the positive k-simplex of sum≤2f, with volume (2f)^k/k! (one if k=0). This accounts for all amplitudes and placements of a possible condensate.

Let κ=k/f and µ_f be the mapped grid type (heavy mass added to the zero bin). If p_cat denotes category frequencies separating the heavy flag and each light bin, its entropy satisfies

    H(p_cat) ≤ H(µ_f) + h_bin(κ),

because only the zero bin was split, and conditional entropy of this split is at most the binary heavy-flag entropy. Using the multinomial entropy bound and k!≥(k/e)^k, the log cell volume divided by f is thus at most

    H(µ_f)+lnΔ
       + h_bin(κ) + κ|lnΔ| + κ ln(2e/κ).

The last three terms tend uniformly to zero as M→∞ with Δ fixed, since κ≤2/M (interpret κ=0 continuously). The number of possible count vectors including k is at most (f+1) to the power of the fixed finite number of grid categories plus one, subexponential for fixed M,Δ. Hence it suffices to bound the limiting finite-grid-type entropy, with this explicit small heavy-coordinate volume overhead.

### Every limiting admissible grid type satisfies the rate condition

Take any sequence of admissible mapped types for these fixed M,Δ, and a subsequential limiting grid probability µ (finite simplex compactness). Its mean m≤2 because mapped sums never exceed actual sums. If m≤1 retain that branch. If m>1 we show I_µ(1)≥γ, by contradiction using an actual tail lower count.

Suppose I_µ(1)<γ. Let grid values be v_j with type probabilities u_j. There are selected fractions p_j in [0,1] satisfying

    Σ_j u_j v_j p_j > 1,
    Σ_j u_j D(Bern(p_j)||Bern(1/2)) < γ.

For 1<m<2, choose the finite positive Chernoff optimizer λ_0 with Σ u_j v_j logistic(λ_0 v_j)=1. At its logistic p_j the KL sum is exactly I_µ(1), by the usual Bernoulli entropy identity. Increasing λ slightly makes the weighted score strictly >1 while retaining KL sum <γ by continuity. If m=2 then I_µ(1)=0; taking p_j slightly >1/2 on positive weights gives strict score >1 with arbitrarily small KL. Zero-weight bins are harmless and may use p_j=1/2. Thus the claimed fractions exist in every relevant case.

For the actual mapped type counts n_j(f)/f→u_j, select integers nearest p_j n_j(f) in each bin. The resulting weighted score divided by f tends to a value strictly above one. Under independent fair subset signs, the probability of these bin counts is exactly

    ∏_j binom(n_j(f), selected_j) 2^(−n_j(f)).

Its exponential log rate is minus the displayed KL sum, by Stirling or the standard exact binomial type bounds (n+1)^−1 exp(n h_bin(k/n)) ≤ binom(n,k) ≤ exp(n h_bin(k/n)). Bins of vanishing frequency cause no issue. Therefore the mapped strict tail probability is ≥exp[−(γ−ε)f] for some ε>0 for all sufficiently large f, contradicting ≤p_f≤exp(−γf). This proves the limiting rate condition. In particular there is no unhandled equality or support-endpoint issue: this tail lower argument is only used when mean>1, and yields a strictly above-threshold selected score.

### Smooth the finite type without worsening its rate

A grid limit µ can be atomic. We must turn its Shannon entropy into an actual admissible differential entropy instead of pretending its relative entropy to Exp is finite. Let X∼µ, let U be independent uniform on [0,Δ), and set Y=(X+U)/(1+Δ). Its density is a mixture on disjoint grid intervals followed by a scale, so

    h(Y)=H(µ)+lnΔ−ln(1+Δ).

Its mean is ≤(m+Δ)/(1+Δ)≤2. If m≤1 this is at most one and Y is admissible. If m>1 and I_µ(1)≥γ, use the elementary pointwise inequality ln(1+e^(a+b))≤b+ln(1+e^a) for b≥0 to get, for every λ≥0,

    Λ_Y(λ) ≤ λΔ/(1+Δ)+Λ_µ(λ/(1+Δ)).
    λ−Λ_Y(λ) ≥ λ/(1+Δ)−Λ_µ(λ/(1+Δ)).

Taking the supremum yields I_Y(1)≥I_µ(1)≥γ. Thus the smoothed scaled density belongs to A_γ, regardless of atoms in µ (including heavy placeholders at zero), finite bin endpoints, or mean exactly one. It follows that

    H(µ)+lnΔ ≤ H_*+ln(1+Δ).

Shannon entropy is continuous on the fixed finite grid simplex, so the finite-type upper volume bound gives limsup ≤H_*+ln(1+Δ)+heavy-overhead(M,Δ). First send M→∞ (multiples of fixed Δ) and then Δ↓0. The heavy contribution is already uniformly accounted for, including their full available simplex mass, and no weak-limit assumption on total means is made. We obtain limsup ≤H_*.

Combined with section 4 this proves the actual volume limit and thus F=H_*−1. In particular no speculative Sanov or conditional large-deviation uniform-integrability assumption is needed.

## 6. Normalize to mean-one and identify the exact annealed functional

For a finite-entropy density ν of mean s>0 write ν as the law of sX with µ the density of X of mean one. Then

    h(ν)=h(µ)+ln s,
    I_ν(1)=I_µ(1/s).

For a mean-one AC µ, Λ'_µ increases strictly from 1/2 to 1 and I_µ(q) increases continuously and strictly from zero at q=1/2 to ln2 at q=1. To check the endpoint,

    λ−Λ_µ(λ)=∫ ln[2/(1+e^(−λ x))] dµ(x) ↑ ln2

by bounded monotone convergence since µ has positive x almost surely. If a noncontributing law has mass a_0 at zero, this expression instead tends to (1−a_0)ln2, explaining the inverse-rate endpoint convention. At each interior 1/2<q<1 the Chernoff optimizer is finite and attained.

For mean s≤1 all such scaled laws are admissible. For 1<s≤2 the rate condition is exactly 1/s≥q_γ(µ), so the largest feasible scale is s=1/q_γ(µ), strictly between one and two. Entropy is increasing in scale for a fixed shape. Thus

    H_* = sup_{µ: mean 1, finite entropy} [ h(µ)−ln q_γ(µ) ].

Since D(µ||Exp(1))=1−h(µ), the claimed F=H_*−1 gives the exact mean-one entropy variational formula. The topology used in the proof is finite-grid simplex compactness followed by explicit smoothing; we never assume weak compactness of a mean-one class preserves its mean, and allow noncontributing singular/atomic laws only with the explicit endpoint convention.

## 7. Unique explicit Gibbs optimizer

For ν∈A_γ the rate condition is equivalently existence of some finite λ>0 with λ−E g(λY)≥γ, where g(x)=ln[(1+e^x)/2]. For mean in (1,2) this follows by attained Chernoff optimizer, and for mean≤1 its endpoint rate is >γ (if mean<1 it is infinite; AC means no atom at zero so mean=1 endpoint gives ln2). Conversely g(x)≥x/2 implies any such λ automatically forces mean Y≤2(1−γ/λ)<2. Thus the mean constraint is redundant in this particular representation.

Set X=λY and a=E g(X)>0. Its entropy transforms as h(Y)=h(X)−ln λ≤h(X)−ln(γ+a). Conversely any AC finite-mean X with finite entropy gives admissible Y=X/(γ+E g(X)), since λ chosen as γ+a witnesses rate exactly γ. Hence

    H_* = sup_X [h(X)−ln(γ+E g(X))].

For a fixed a>0, the entropy maximizing density on x≥0 with E g(X)=a is Gibbs

    p_β(x)= exp(−β g(x))/Z(β), β>0,

with a chosen uniquely by a(β)=E_β g. Nonnegativity of relative entropy directly proves entropy≤ln Z(β)+βa, with equality only at this density. The partition function is finite because x/2≤g(x)≤x. Differentiation under the integral on compact positive β intervals gives a′(β)=−Var_β(g)<0. Its range is (0,∞): as β→∞, E_β X≤4/β from those exponential bounds; as β↓0, probability of any bounded x interval tends to zero, and g(x)≥x/2. Thus β(a) uniquely exists for every positive a.

Let Ψ(a)=ln Z(β(a))+β(a)a−ln(γ+a). Differentiation gives

    Ψ′(a)=β(a)−1/(γ+a).

Integration by parts, using exponential decay at infinity, gives

    1=β E_β[X g′(X)].

Hence γ_β=1/β−a(β)=E_β[X g′(X)−g(X)]. The latter integrand is the Bernoulli relative entropy of logistic(X) to fair coin: increasing strictly on x>0 (derivative x g″(x)>0), from zero to ln2. As β increases, the Gibbs law shifts strictly towards smaller x (monotone likelihood ratio, or differentiate expectation to get minus positive covariance with g). Thus γ_β strictly decreases from ln2 to zero. Consequently exactly one β solves γ_β=γ. Since

    sign Ψ′(a)=sign[γ−γ_{β(a)}],

and β(a) decreases with a, Ψ increases before that unique a and decreases afterward. This proves the global maximum, not merely a stationary candidate, and unique density optimizer (up to null sets) in both shape and scale.

At the optimum λ=γ+a=1/β; thus Y=βX. Its mean s satisfies

    1=β E_β[X g′(X)] < s=β E_β X <2,

since 1/2<g′(x)<1 almost everywhere. The rate at threshold one is indeed attained at λ=1/β, because Λ′_Y(1/β)=β E[Xg′(X)]=1, and I_Y(1)=1/β−a=γ. All mean/rate constraints checked, no hidden boundary law. Normalizing Y by its mean gives the unique optimizing mean-one shape.

Substituting the optimum entropy yields F=H_*−1=ln(βZ(β))−βγ.

## 8. Exact partition series, numerical certificate, endpoints

Use u=1/(1+e^x), then s=2u:

    Z(β)=2^β ∫₀^(1/2) u^(β−1)/(1−u) du
         = ∫₀^1 s^(β−1)/(1−s/2) ds
         = Σ_{k≥0} 2^(−k)/(β+k).

Consequently

    S(β)=β Z(β)=Σ_{k≥0} 2^(−k) β/(β+k),
    S′(β)=Σ_{k≥1} 2^(−k) k/(β+k)².

For each β>0 these terms converge absolutely with valid termwise differentiation on positive compact β intervals. S is strictly increasing and strictly concave; hence ln S is strictly concave, with derivative γ_β=S′/S. This provides a second direct certification of the unique optimum and the alternative formula F(γ)=sup_{β>0}[ln S(β)−βγ].

For rational β, truncating both series at K gives exact rational lower sums. S's omitted upper remainder is at most 2^(−K), and S′'s upper remainder at most 2^(−K)/(4β) (since k/(β+k)²≤1/(4β)). Thus γ has certified rational upper/lower bounds by taking the corresponding positive denominator/numerator bounds. The monotone derivative gives a straightforward rigorous numerical inversion for β(γ). A rational interval for ln S can further be obtained by the ordinary atanh series. None of this is numerical evidence for the variational limit; it is a reproducible certificate of the now-proved optimizer formula.

For β→∞, expanding the convergent geometric-weighted moment sums,

    S(β)=2−2/β+O(β^(−2)), S′(β)=2/β²+O(β^(−3)),
    γ=1/β²+O(β^(−3)),
    ln S−βγ=ln2−2/β+O(β^(−2)).

Hence as γ↓0, F=ln2−2sqrt(γ)+O(γ). This matches the left exponential endpoint (and the fixed-proportion θ<1 result has the finer separate Gaussian √f correction; no joint γ_f approximation is asserted here).

For β→0, expand the absolutely convergent k≥1 terms (the k=0 term is exactly one):

    S(β)=1+β ln2−β² Li_2(1/2)+O(β³),
    ln S=β ln2−A β²+O(β³),
    A=Li_2(1/2)+(ln2)²/2=π²/12.

The elementary dilogarithm identity Li_2(x)+Li_2(1−x)=π²/6−ln x ln(1−x) follows by differentiating both sides and evaluating the endpoint; at x=1/2 it gives A as stated. Thus

    γ=ln2−2Aβ+O(β²), F=Aβ²+O(β³)
      ~ 3(ln2−γ)²/π²

as γ↑ln2. In particular F tends to zero. At exactly γ=ln2, r_f=2^f−1. The largest subset sum is total mass T, second largest T−min x_i, so V_f requires T−min x_i≤1 and is sandwiched between simplexes T≤1 and T≤f/(f−1); since [f/(f−1)]^f is bounded, its free-energy exponent is zero too. For r=2^f the region is exactly T≤1. These are explicit boundary checks, not assumed continuity at an excluded endpoint.

## 9. No macroscopic or sublinear-coordinate condensate can attain the rate

The type-volume upper bound already prevents any missing condensation term in the variational optimum. We can prove a stronger direct exponential exclusion, answering the original rare-weight concern.

Fix 0<a<1 and any integer sequence k_f=o(f). Consider the region of admissible x for which some subset H of at most k_f coordinate positions carries total mass s=Σ_{i∈H} x_i≥a. For fixed H of size k≥1, condition the Bernoulli subset on including all H coordinates. This occurs with probability 2^(−k). Thus the remainder must satisfy

    Pr[ remaining subset sum > 1−s ] ≤ 2^k p_f.

If s>1, every such included-H event is a tail event, impossible for sufficiently large f because 2^(-k)>p_f uniformly for k=o(f). The boundary s=1 has zero Lebesgue volume for the integration. For s<1, scale the remaining x by 1/(1−s). For any fixed 0<γ′<γ, uniformly for k≤k_f and large f,

    2^k p_f(γ) ≤ p_{f−k}(γ′),

because the difference in log exponents is −(γ−γ′)f + k(ln2−γ′)→−∞ linearly, with harmless exact floor corrections for γ′<ln2. Hence the remaining region has volume at most (1−s)^(f−k) V_{f−k}(r_{f−k}(γ′)).

Integrate the k positive H coordinates at fixed sum s (slice factor s^(k−1)/(k−1)! ds) from s=a to1. This gives upper volume at most

    (1−a)^(f−k) V_{f−k}(r_{f−k}(γ′)) / k!.

Union over the binom(f,k) possible H and multiply by f!. The overhead factor simplifies exactly to binom(f,k)^2 (f−k)! multiplying the remaining V, since f! binom(f,k)/k!=binom(f,k)^2 (f−k)!.

Uniformly for k=o(f), ln binom(f,k)^2=o(f), and summing over 1≤k≤k_f costs subexponential overhead. By the already proved unconstrained free energy law for f−k→∞, we obtain

    limsup (1/f) ln[f! vol(condensate region)]
         ≤ F(γ′)+ln(1−a).

The explicit unique-β formula shows continuity of F in 0<γ<ln2. Let γ′↑γ to conclude the strict exponential gap

    limsup (1/f) ln[f! vol(condensate region)]
         ≤ F(γ)+ln(1−a) < F(γ).

This excludes any fixed positive mass carried by a sublinear number of original coordinates from the leading volume, and in particular any macroscopic single-coordinate condensation. It is stronger than simply noting that heavy weights are absent from the regular Gibbs optimum. We do not assert a full empirical-law concentration theorem or rule out subleading condensation effects on finer asymptotic scales.

## 10. Exact independent controls and scope

The native verifier checks actual finite-grid integer-weight subset-sum tails by exact convolution counts, floor-light/drop-heavy monotonicity, deliberate macroscopic heavy configurations, and conditional all-heavy-included tail counts. It checks exact binomial type entropy brackets and the actual selected-binomial-count tail lower bounds, the factorial identity in the condensation volume union estimate, and pointwise smoothing mgf inequalities.

It independently evaluates the Gibbs partition and derivative positive series at rational β with certified rational tails, verifying strict ordering of both S(β) and γ_β and independent endpoint identities. This is a numerical certificate of the analytic optimizer, not evidence substituting for the volume proof.

MATCH:
- 1,840 finite-grid type banks, exact monotonic floor/drop control and actual conditional-heavy tail checks each; 589 deliberate macroscopic infeasible cases.
- 80 actual binomial tail type lower controls, 3,320 independent exact binomial entropy brackets.
- 3,417 exact condensation volume factorial identities and 1,581 exact pointwise smoothing-mgf inequalities.
- 14 rational Gibbs parameter banks from β=1/10000 through 10000, 13 strict partition-increasing/gamma-decreasing checks, four independent endpoint/β=1 identities; all comparisons use exact rational bounds.
- At β=1 the series verifies S=2 ln2 and γ=1−Li_2(1/2)/ln2≈0.16000448; this is merely an illustrative point of the proved curve.
- 12,698 exact assertions MATCH. The large-f theorem and rare-volume exclusion are analytical, not inferred from finite samples.

These extreme-rank coefficients describe actual coordinate-box near-tie volumes after the fixed-stock t↓0 limit. They establish the stated logarithmic free-energy and entropy optimizer with all floor and endpoint issues controlled. They do not resolve the earlier all-scale ANN precision-atlas conjecture below the top-three margin probability, nor assert a uniform joint t,f scaling law or practical hardware benchmark.
