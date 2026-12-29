# Quadratically many strict two-point traces confined to arbitrarily thin ellipse tips

## Claim

For every affine law g(s)=λs+c₀ with |λ|<3, every integer m≥2 and every γ∈(0,1), there is a stock of 2m distinct planar points whose exact primal two-point trace hypergraph for the original ellipses contains K_{m,m}. Every one of the m² witnesses is an actual translated ellipse from this fixed affine law (no clipping required). Both included points lie at relative horizontal tip depth at most γ in the normalized major-growth direction. All incidences and exclusions are strict.

Consequently, the primal shallow trace count at depth two is Θ(n²), even in arbitrary thin tip caps. The same is true at any fixed even depth k≥2 after replacing every point by k/2 distinct sufficiently close points. This excludes any strategy that needs subquadratic *unrestricted primal shallow trace complexity*, even after all central-core queries have been serviced. It does not establish an Ω(R log R) hitting lower bound; the complete bipartite two-point system itself has transversal number m.

## Construction and scale existence

Reflect the parameter and interchange axes to replace λ by |λ|, and remove c₀ by a common similarity. Thus assume 0≤λ<3, a_s=e^{(1+λ)s}, b_s=e^{(λ−1)s}. Fix c>0 sufficiently small that if λ=1 then b_s=1 satisfies b_s²≥max(64c²,9c²/γ). For example c=min(1/32,γ/16) works. Define T_s=a_s/b_s²=e^{(3−λ)s}. Choose a finite increasing list s_j for j=1,...,m for which, writing a_j,b_j,T_j,
    b_j²≥max(64c²,9c²/γ),
    p_j=8c² T_j,
    p_{j+1}>64p_j,       p_{j+1}>2a_j.                   (1)

Both a_s and T_s tend to +∞ as s→+∞ and to 0 as s→−∞. When λ≥1, start far enough to the right that the b condition holds and inductively increase s until the two strict p comparisons hold. When 0≤λ<1, start at a final parameter s_m far enough to the left and inductively choose decreasing earlier parameters so both a_j and p_j are small enough relative to the next fixed p. In this latter direction b_s increases, preserving the b condition. This gives arbitrary finite m, although scale spans can be large.

Choose m distinct y_i in [c,2c] and let d>0 be their minimum pairwise gap. Our two point classes are
    Q_i=(0,y_i),        P_j=(p_j,0).
For each desired pair Q_i,P_j, take the ellipse with physical semiaxes a_j,b_j and center
    (a_j−δ_j, y_i),       δ_j=T_j min(c²,d²)/8.
Its leftmost tip is (−δ_j,y_i). Put u=(x+δ_j)/a_j for a tested point (x,y). Membership is equivalent to
    (y−y_i)²/b_j² < 2u−u².                               (2)
Excluded points satisfy the strict reverse inequality or lie strictly horizontally outside.

## Full incidence verification

* Q_i: its horizontal depth u=δ_j/a_j>0 is at most c²/(8b_j²)≤1/512. The left side of (2) vanishes and the right is positive.
* Q_h (h≠i): same u but its left side is ≥d²/b_j². The right side is ≤2δ_j/a_j≤d²/(4b_j²), so it is strictly excluded.
* P_j: here u=(8c²+min(c²,d²)/8)/b_j² lies in [8c²/b_j², (65/8)c²/b_j²]⊂(0,1). Thus 2u−u²≥u≥8c²/b_j², while the left side y_i²/b_j²≤4c²/b_j². Strict inclusion.
* P_l with l<j: by (1), p_l<p_j/64=c²T_j/8. Therefore u<c²/(4b_j²), the right side is <c²/(2b_j²), and the left side is at least c²/b_j². Strict exclusion.
* P_l with l>j: p_l≥p_{j+1}>2a_j, strictly beyond the entire horizontal extent [−δ_j,2a_j−δ_j] of this ellipse.

This proves the exact trace {Q_i,P_j}. Both included horizontal depths are positive and ≤(65/8)c²/b_j²<γ, by the b bound. The exact tip requirement can be as severe as desired, including the earlier γ=exp[−(ln R)^θ] regime, by choosing c and starting/ending scales accordingly.

The m² strict original witnesses are also exact traces of the correspondingly clipped tip ranges, since every included point already lies inside those tips. The finite strict list permits simultaneous tiny generic perturbation of all stock sites preserving all true/false signs and the strict tip margins. In particular the collinearity of the displayed stock is not essential. To obtain size k=2r, replace each site by r distinct points sufficiently close to it and retain the same ellipse witnesses. Strict signs and tip margins again persist; each witness then has exactly k points from two clusters, and the number of distinct traces is m²=(n/k)² for n=2mr.

## Interpretation

For every inner affine slope the shallow primal trace count, even restricted to extremal tip traces and finite strictly generic coordinates, cannot be O(n polylog n) or otherwise subquadratic at depth two. The original outer slopes |λ|≥3 remain pseudodisks with linear nets; this construction fails precisely at the missing growth T_s when λ reaches three. The geometric transition is therefore visible already in pair traces, not only in the global dual logarithmic lower bounds.

For the construction's prescribed witnesses the pair system is exactly the edges of K_{m,m}. Its minimum hitting set is m; thus the dense pair count is compatible with linear hitting cost for this subinstance. It gives an obstruction to a common proof mechanism, not a new globally sharp primal lower bound. A successful O(R loglog R) argument must use heavier structure than global shallow trace counting, e.g. a different range reduction or a controlled hierarchical decomposition.

## Independent finite controls

The companion pure Python Fraction replay chooses real-law parameters s=qk ln 2 for rational λ=p/q, so all axes, centers, stock coordinates and normalized squared distances are rational. It independently evaluates all physical ellipse inequalities, strict exclusions, exact target pairs, and actual tip depth signs. It covers eight rational slopes from 0 through 29/10 and two relative depths 1/16 and 1/4096. Near λ=3 the finite controls intentionally use smaller stocks because the valid scale spans explode; the theorem establishes arbitrary finite m. No numerical tolerance or unverified floating point geometric step enters the replay.
