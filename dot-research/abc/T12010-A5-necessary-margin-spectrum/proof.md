# Necessary spectral scale structure of EVERY near-optimal reciprocal gain sequence

This is an arbitrary-type structural refinement of the sharp 3/2 upper, not another tuned lower construction. It isolates the structure that any proposed exact coefficient or multi-scale optimizer must obey, even with nonpure columns, arbitrary fragmentation, unbounded individual margins and arbitrary finite type counts.

Fix q≥1,n≥2,a0=1/n. For a legal dominated-fair competitor at mean q+a0+δ, residual common energy e≥a0², let d_i=r_i−a0≥0 be its limiting full column margin excess and π_i the type proportions. Then Σπ_i d_i=δ. For every sufficiently small threshold u>0 (independently of δ) define

    p_L=Pr(d_i≤u),       p_H=Pr(d_i>u),
    m_L=Σ_(d_i≤u) π_i d_i,  m_H=δ−m_L.

There is a constant C=C(q,n), independent of type count, distributions or widths, such that

    p_L (e−a0²) ≤ C m_L [u+p_H+m_H].                   (Refined)

This is strictly more detailed than the previous generic bound C(uδ+δ²/u), and specializes to it by m_L≤δ, p_H≤δ/u,m_H≤δ. The crucial improvement is separating actual margin MASS from rare type PROPORTION, through a bilinear PSD bound for disjoint score support.

## 1. Actual interaction inequality for disjoint nonnegative scores

For any nonnegative fixed type score w, write

    M(w)=Σπ_i(q+r_i)w_i,
    Cross(w)=E Σ_rows Σ_(physical columns j≠k) w_(type(j)) w_(type(k)) s_j s_k/T.

The sums are over distinct physical col cells in the same actual row. By true common full raw column energy q+e, its type-weighted diagonal is (q+e)Σπ_i w_i². Subtract this from the actual row-score-square and apply the full dominated covariance condition:

    0≤Cross(w)≤M(w)²/(q+a)−(q+e)(Σπ_i w_i)²
              ≤M(w)²/(q+a),                          (Cross)

where a=a0+δ. This is the exact same physical diagonal subtraction underlying the previous power theorem.

Let v,w be nonnegative scores with disjoint type supports. Their actual mixed row-mass product is

    Mix(v,w)=E Σ_rows (Σ_cells v_i s)(Σ_cells w_j s)/T.

Every product here uses distinct columns because type supports disjoint. For α,β≥0 nonnegative expansion gives

    Cross(αv+βw)
       =α² Cross(v)+2αβ Mix(v,w)+β² Cross(w)
       ≥ 2αβ Mix(v,w).

Apply Cross to αv+βw and take α=1/M(v), β=1/M(w) if their positive denominators nonzero. If either denominator is zero the corresponding score has no physical row mass (all positive-density margins positive), so Mix=0. Thus

    Mix(v,w) ≤ 2 M(v) M(w)/(q+a).                     (Bilinear)

This bound does not require signed covariance estimates on a raw cross term; positivity of actual different-column interactions and optimizing a combined nonnegative score establish it.

## 2. Apply to true primary geometry, retaining actual low margin mass

We refer to the fully proved packed-column and negative-charge analysis in reciprocal-right-sharp-three-halves-gap.md, sections 1–5. We give here precisely the modifications and why they apply with arbitrary type count.

Classify low margin d_i≤u and choose τ=M0 u where M0(q,n) is the fixed large charge constant from that proof. Choose u small enough that all its good primary row inequalities hold. The packed Abel estimate for each actual low column,

    q+r_i²−Σ s²≥(1−r_i)U+r_iW,

and type-average fairness e≥a0² now give TOTAL low packed defect per T bounded by C_n m_L, not just C_n δ, since the sum only ranges over these actual low types. The proof's good-column bound

    Σ s²−q−a0²≤z'^2−a0²+τ W,  z'=min(z,r_i),

therefore has aggregate good-tail error O_(q,n)(u m_L).

Full n good-low-primary rows have total positive square-energy excess at most (n+1)u times the sum of their positive capped deviations, by making negative deviations smaller until balanced. Each capped positive deviation is≤d_i for that unique column, so this contribution is O_n(u m_L). Short rows triggered by good-tail mass≥a0/6 have count≤(6/a0) times total good-tail mass, hence positive energy O_n(u m_L). Short rows triggered by bad-low mass≥a0/6 have whole positive primary-energy gain≤B u times their bad-low column count, with B=18n(q+1)/a0. Packed gives every bad low column negative whole-energy excess≤3u−c0τ, c0=a0/2. Choosing M0≥(B+4)/c0 pays ALL those positive gains exactly as before, regardless how many bad columns there are. These deterministic estimates remain valid for any legitimate actual tables; the only normalization is by total T.

For the remaining short rows choose the disjoint scores

    v_i=d_i if i is low, 0 otherwise,
    w_i=1 if i is high, 0 otherwise.

Every such row has high-type physical mass at least a0/6, and each low good residual primary has actual mass at least a0/2. Its possible positive primary-energy gain is at most 3 times the sum of d_i over those primaries. Thus

    positive gain ≤ (36/a0²) (row v-mass)(row w-mass).

Apply Bilinear to bound the expected total high-trigger gain per T by C_n M(v)M(w)/(q+a). Here

    M(v) ≤ (q+a0+u)m_L,
    M(w) = (q+a0)p_H +m_H.

This yields exactly O_(q,n)(m_L(p_H+m_H)). No threshold-dependent clipping of high margins is needed, so this is useful even if some high margins are arbitrarily large.

Combine these bounds to obtain Refined, since the sum of actual low energies above baseline per T is p_L(e−a0²) by type fairness. Limit conventions for rounded actual margins are unchanged from the previous theorem: classify scores by fixed limiting types, apply packed bounds with actual margins differing by o(1), use strict slack in row-count/bad-charge conditions, normalize and pass to the limit. All bounds are independent of number of types, width, and support; only q,n are fixed.

## 3. Rescale the column margin BUDGET, not type count

Consider ANY sequence of legal competitors with δ_j→0 and a nonvanishing sharp-order gain

    liminf_j (e_j−a0²)/δ_j^(3/2) ≥ γ>0.

In particular every asymptotically optimal sequence has such a positive γ by the earlier true lower theorem and E(a0+δ)−a0²=Oδ². Define a probability law on [0,∞] (compactified positive ray)

    ν_j = Σ_i (π_(j,i) d_(j,i)/δ_j) · pointmass(d_(j,i)/sqrt(δ_j)).

This tracks where the MEAN MARGIN EXCESS is stored; zero-margin types have zero mass here. Individual widths, types, coordinates and labels can change arbitrarily with j. By compactness choose any weakly convergent subsequence ν_j⇒ν.

For any positive finite u that is a continuity point of ν, apply Refined with threshold u sqrt(δ_j). Markov gives p_L≥1−sqrt(δ_j)/u→1, and the actual definitions give exact identities

    m_L/δ_j=ν_j([0,u]),
    p_H/sqrt(δ_j)=∫_(v>u) v^-1 dν_j(v),
    m_H/sqrt(δ_j)≤sqrt(δ_j).

The inverse weight is bounded on (u,∞] and extends continuously to the compactification point ∞ by zero; its only possible discontinuity is u, which has no limiting atom by choice of u. Therefore weak convergence and Refined yield the necessary scale-profile law

    γ ≤ C ν([0,u]) [u+∫_(v>u) v^-1 dν(v)]             (Profile)

for every such u. The same C(q,n) as before suffices. This is a necessary condition on the entire limiting arithmetic margin spectrum, not an isolated threshold counterexample.

## 4. Structural consequences

**A genuine mesoscopic band is unavoidable.** Choose a continuity point u in [γ/(8C),γ/(4C)] and any V≥4C/γ with V>u. Since ν([0,u])≤1 and ∫_(v>V) v^-1 dν≤1/V≤γ/(4C), Profile forces

    ∫_(u<v≤V) v^-1 dν(v) ≥ γ/(2C),
    ν((u,V]) ≥ u γ/(2C)>0.

Thus every weak limit must place a nonzero fraction of the TOTAL margin-excess budget on a bounded positive band of scaled margins d_i/√δ. In particular neither all margins o(√δ) nor all margin budget escaping to d≫√δ can sustain a nonzero sharp-order coefficient. The conclusion is on margin budget, not simply a rare-type count.

**A smaller-scale source is also necessary.** For every positive continuity u, Profile demands ν([0,u])>0. Hence if ν has no atom at scale zero, its support must accumulate at zero through infinitely many positive scales. A finite list of only positive-scale margin-budget atoms cannot have a nonvanishing sharp coefficient. One cannot simply put all the margin mass on a fixed finite collection of √δ-scale rare types and set ordinary columns at the saturated reciprocal margin.

**If there is no zero-scale atom, the small-scale tail must be heavy.** More quantitatively, a law ν with

    ν([0,u])=O(u^α) as u↓0 for some α>1/2

cannot satisfy Profile with γ>0. To see this, bound its inverse tail on (u,1] by dyadic intervals (2^j u,2^(j+1)u], using the given mass bound, and the part (1,∞] by 1. The inverse tail is O(u^(α−1)) for 1/2<α<1, O(log(1/u)) for α=1, and O(1) for α>1. Multiplying by O(u^α) makes the entire right side of Profile→0 along continuity u↓0, contradiction. This is a necessary square-root-scale accumulation constraint, not a claim that such a heavy-tail law is sufficient or that no atom at zero is possible.

These consequences distinguish a serious structural possibility: finite-type sharp examples like our mixed tail constructions have a positive atom at scale0 (small ordinary margin budget) and at positive finite scale (rare tail reservoir). A fundamentally multi-scale competitor without a zero atom must instead use an infinite margin hierarchy accumulating at least as heavily as the square-root threshold. That possibility remains genuinely open; the new theorem rules out many superficially plausible single-scale mechanisms with no assumptions on column purity or actual row architecture.

## 5. Scope

The theorem does not assert every sequence with Profile is realizable, nor does it determine the optimal gap coefficient. It gives an independent necessary geometry-plus-spectral law for ALL actual near-optimal competitors, beyond the explicit primary architectures. In particular it leaves open whether a real infinite margin hierarchy can outperform the best finite spectral slack construction, or whether the profile constraint plus further current/flow laws force reduction to a simpler optimizer.
