# Positive transport spectral pooling, and a stronger unrestricted A5 arithmetic bound

This is an unrestricted theorem for actual A5 representations, not an assumed physical kernel-alignment or finite-type model. It considerably strengthens all preceding scalar spectral lower bounds, and identifies a genuine finite-group pooling structure even when the original old/free modes are arbitrary.

Let fixed h≥1, r/K→β∈(0,1), μ=1/β=q+a, q=floor μ, 0≤a<1. Let `E(μ)` denote the continuous per-column energy of the exact uniform row-one transportation maximum, denoted e(μ) in uniform-transport-majorization.md and earlier A5 packages. To avoid collision with the spectral threshold below, write E here. The single-column cap is f(t)=floor(t)+{t}², continuous strictly increasing on [0,∞). Write B=E(μ)−q, so 0≤B≤a². Then the true original minimum proportional cost satisfies, along EVERY integer sequence,

    liminf c_min(K,h,r) h²/(4Kr)
      ≥ μ / [ q+(sqrt(1+B+2a)−1)² ].                      (Bound)

At every μ with E(μ)<f(μ), the denominator is strictly below f(μ). If E(μ)=f(μ) it agrees with f(μ), and the known actual uniform upper μ/E(μ) matches it. No claim of sharpness at other ratios.

## 1. General positive transport spectral pooling theorem

The following lemma is independent of A5 geometry. Let K→∞, M/K→1, and for each K let there be any mixture (in particular an actual finite bank) of nonnegative M×K row-one tables with the SAME fixed column margins m_i≥0, Σm_i=M. Denote their raw averaged Gram by G and centered covariance by H:

    G = average(VᵀV),  H=G−mmᵀ/M,
    G≥0 entrywise, G≽0, H≽0, G 1=m.

Suppose r/K→β>0, e_K→e>0 and the spectral concentration

    Σ_{j≤r}(e_K−λ_j(H))_+ = o(K),
    Σ_j(λ_j(H)−e_K)_+ = o(K),

where decreasing eigenvalues. Then for every η>0 there is a finite integer B_η such that, for all sufficiently large K, the original K column labels contain at least (β−η)K mutually disjoint nonempty groups I of size≤B_η satisfying

    1_Iᵀ G 1_I ≥ e−η.                                     (Pool)

These are real physical score columns from the table bank, not fabricated marginal distributions. The groups can be chosen as entire connected components of a graph formed by discarding giant-margin columns and discarding below-threshold off-diagonal Gram entries. The threshold and size bound may depend on the sequence, e, η. A direct finite algorithm with these unknown bounds is not claimed. As a further structural refinement, in the local limiting groups with exact top eigenvalue e, the normalized positive top eigenvector v has effective weight ω=(Σv_i)²≥1 and pooled energy ≥eω, strictly ω>1 for non-singletons.

### 1.1. Fixed large-margin deletion

Fix L≥1. Delete all columns with m_i>L by setting their rows and columns of G to zero (retaining K vertices); set their margin marks to zero. This removes at most M/L= (1+o(1))K/L actual labels. Write G^L for the resulting PSD matrix. It is entrywise nonnegative, has retained row sums≤retained margin marks≤L, and norm≤L by the row-sum bound (Schur test). Its trace above e is o(K):

- G differs from H by one PSD rank-one matrix, so λ_i(G)≤λ_{i−1}(H) for i≥2 by interlacing. Principal compression with zero padding cannot increase decreasing nonnegative eigenvalues, and λ_1(G^L)≤L.
- Replacing e_K by e costs at most K|e_K−e|=o(K). Thus tr(G^L−eI)_+=o(K).
- Since G≽H, for any fixed ζ>0 the original G has ≥r−o(K) eigenvalues ≥e−ζ. Deleting d columns loses at most d such eigenvalues by principal interlacing. Consequently any weak subsequential empirical spectral limit of G^L is supported on [0,e] and has mass at least β−1/L at e (the lower count for [e−ζ,e+ζ] and the upper-tail vanishing, followed by closed-set Portmanteau and ζ↓0). If β−1/L≤0 the lower count is merely trivial.

### 1.2. Marked local limit and equality of spectral laws

Choose deterministic thresholds ε_j↓0, all positive, e.g. 2^−j. For each K retain the off-diagonal entries of G^L that are at least ε_j, delete all other off-diagonals, and keep its diagonal. Call this matrix A_j^K and this (undirected) edge layer j. Each vertex has degree ≤L/ε_j and each layer includes all preceding layers. Retain diagonal, margin and edge-weight real marks in [0,L], and the discrete records of membership in earlier layers. These discrete layer marks, not an after-the-fact threshold test on limiting weights, handle exact boundary ties. Each layer-j graph has operator norm≤L (PSD is NOT needed for a thresholded matrix).

Pass to a subsequence with convergence of the uniformly rooted marked neighborhoods jointly in every finite layer and every finite radius. Here is the compactness argument: for fixed layer j and radius R the number of vertices is bounded solely by L,ε_j,R, so there are finitely many combinatorial graph types, each with finitely many bounded real marks and finite discrete membership labels. Their isomorphism quotient is compact; the probability laws have convergent subsequences. Include all earlier layer restrictions in these finite descriptors and diagonalize over (j,R). The restriction maps on these marked types are consistent and continuous because layer membership is discrete; the limiting finite descriptor laws are consistent. Equivalently via their projective product, they define a random rooted countable weighted union of nested finite-degree threshold layers. Restrict to the component of the root in the union. Each vertex is incident to at most L/ε_j edges in layer j; the limiting weights of these edges are ≥ε_j. The union contains every edge of positive limiting weight: any such edge recorded in some layer has its weight bounded away from zero, the nested union exhausts all recorded edges, and fixed-threshold edges cannot have limiting zero. An equality-to-threshold edge may enter a later layer, but this does not affect the union.

The union operator A has its marked diagonal and nonnegative symmetric union edge weights. Every finite partial row sum is ≤that vertex's mark m_i≤L by taking the finite-neighborhood limit of the corresponding actual row inequality; hence the full countable row sum≤m_i. Schur's estimate gives a bounded self-adjoint operator of norm≤L on ℓ² of the component. A_j on that same ℓ² space keeps only layer-j edges and full diagonal, so ||A_j||≤L and A_j→A strongly: on each coordinate vector the removed tail has squared norm tending to zero by summability, and uniform boundedness extends this to all ℓ². The thresholded matrices can have negative spectrum.

For any Lipschitz function φ on [−L,L], Hoffman–Wielandt plus Cauchy give an actual finite error

    |tr φ(G^L)/K − tr φ(A_j^K)/K|
      ≤ Lip(φ) ||G^L−A_j^K||_F / sqrt(K)
      ≤ Lip(φ) sqrt(ε_j M/K),

since each removed entry x<ε_j contributes x²≤ε_j x and the sum of all G^L entries≤M. For fixed j the normalized polynomial traces of A_j^K converge to the expectations of the root diagonal polynomial of A_j: powers of degree s only use finite layer-j radius-s neighborhoods and bounded marks; graph types and their polynomial expressions are continuous in the marked topology. Uniform polynomial approximation on [−L,L] extends this to continuous φ. Strong convergence with uniform norm then gives φ(A_j)→φ(A) strongly for every continuous φ, again by polynomials; bounded root diagonals allow dominated expectation. Let j→∞ in the preceding error bound. Lipschitz tests (or uniform Lipschitz approximation of continuous tests) prove that the subsequential spectral law of actual G^L equals the expected root spectral measure of A.

By Section 1.1 this expected measure is supported on [0,e]. Thus almost surely the root spectral projection onto the complement has diagonal zero. This holds at all vertices of its connected component almost surely, using mass transport below: for fixed layer j and radius R, the transport counting bad vertices in that ball has expected root outflow equal to expected inflow indicator(root bad) times the bounded ball size, which is zero. Countable union covers the entire component. Nonnegative spectral projection with zero diagonal at every coordinate is zero (its squared norm on each coordinate is the diagonal). Therefore

    0≼A≼ e I

almost surely on the entire component Hilbert space. In particular, this bound is on the full union limit, not unjustifiably on each finite thresholded matrix.

### 1.3. Mass transport and Perron-Frobenius localization

The preceding random rooted law obeys the mass-transport identity for every nonnegative measurable equivariant function F(o,v) on two roots in the same union component:

    E Σ_v F(o,v) = E Σ_v F(v,o).

For completeness, restrict first to pairs at layer-j distance≤R. The finite uniform-root law has this identity by exchanging the two summed indices. The pair measures have finite total mass bounded by the layer-j ball-size cap; bounded continuous marked local cylinder tests pass to the limit, since both root neighborhoods fit inside some larger finite layer/radius. These cylinder tests determine the doubly-rooted marked law, so all bounded measurable tests follow by measure uniqueness (or monotone class). The distance restriction is symmetric. Then let j,R increase jointly to infinity and use monotone convergence, truncating any unbounded F first. This proves the full identity without assuming locality of F itself.

Let P_e be the spectral projection of A onto {e}. On any connected component its real eigenspace at its nonnegative top spectral bound e has dimension at most one. Indeed if x is a nonzero real e-eigenvector, entrywise nonnegativity gives

    <|x|,A|x|> ≥ <x,Ax> = e||x||².

As A≼eI, equality implies (eI−A)|x|=0. The nonnegative eigenvector |x| is strictly positive at every vertex: any zero forces all positive-edge neighbors zero by the eigen equation and propagates through the connected component. Equality also forces all signs of x to agree along every positive edge (the nonnegative termwise differences sum to zero; the quadratic forms converge absolutely by the bounded nonnegative Schur estimate). Thus every real e-eigenvector has no zero entries. Two independent eigenvectors could be linearly combined to have a zero at one specified coordinate, contradiction. The real operator gives the same dimension conclusion over complex scalars.

On an infinite connected component define F(o,v)=P_e(v,v) for every target v in that component, and zero on finite components. Spectral projection diagonals and the infinite-component flag are measurable from the union marked graph (the projection is the limit of continuous functional-calculus tests concentrated around e). The outgoing sum is ≤1 by the rank-one conclusion and the orthonormal coordinate basis. If P_e(o,o)>0 on an infinite component, its incoming sum is infinite. Mass transport forces this event probability zero. Thus the top spectral atom arises ENTIRELY from finite components that possess eigenvalue e, each of which has a unique positive unit eigenvector. On those components Σ_v P_e(v,v)=1. Sending P_e(o,o)/|C_o| to every target in the same finite component gives

    expected root spectral atom at e
      = E [ 1{|C_o|<∞ and e∈spec(A|C_o)}/|C_o| ]
      =: α_L ≥ β−1/L.                                 (ClusterDensity)

This quantity is the density of saturated components, not their total vertex density.

For every finite saturated component C, since A_C≽ e v vᵀ on it with v the positive unit eigenvector (remaining eigenvalues nonnegative),

    Σ_{u,v∈C} (A_C)uv ≥ e (Σ_{u∈C} v_u)² = eω ≥ e.

If |C|>1 then ω>1 strictly. For every finite subset I of actual columns, aggregate each table's entries over I. Each aggregate row mass lies in [0,1] and its sum is m_I=Σ_{i∈I}m_i. The elementary single-column convex cap gives 1_IᵀG1_I ≤ f(m_I). The same inequality holds for any finite subset of the limit union component, because one can approximate using all strong edges in a finite threshold neighborhood, ignoring missing nonnegative weak edges; the actual subset pooled energy bounds each finite threshold sum, and f and marks are continuous. Let the layer increase. In particular finite saturated components have m_C≥f^−1(eω)≥f^−1(e).

### 1.4. Pullback to real groups and uniform size

Fix any small ζ>0. On every finite saturated full component C, for all sufficiently large j, its layer-j component is exactly C: some finite spanning tree's edges have positive weights and appear in a finite layer, and no union edge connects outside C. Its layer-j total Gram sum converges to the full sum≥e. Choose a finite B and layer j so that, in the limit rooted law, the sum of 1/|C| over the event

    finite saturated C, |C|≤B, layer-j component=C,
    full layer-j component Gram sum > e−ζ

has expectation at least α_L−ζ. This follows from monotone convergence with increasing B and j (all matrix entries nonnegative). Forgetting the saturation requirement and just asking whether the layer-j component has size≤B and Gram sum >e−ζ can only enlarge this expectation.

The latter is a local event read from radius B of the layer-j graph: any connected component of size>B has at least B+1 vertices in that radius, or all its >B vertices at smaller diameter. Component size condition is a combinatorial graph-type property; the strict Gram inequality is an open condition on its finite real marks. For each possible size g≤B the probability has the lower Portmanteau bound in the actual finite rooted graph, and summing these bounds weighted by 1/g proves that the actual count of these disjoint complete threshold components divided by K has liminf at least α_L−ζ. They are actual subsets of columns, and their real pooled energy for the untruncated G is at least the thresholded Gram sum because all entries nonnegative. Deleted giant-margin vertices are isolated with zero diagonal, and cannot be counted if ζ<e. Thus these groups are genuine retained original columns.

Choose L large (1/L≪η), ζ small (<η and ≪η) and suppose (Pool) failed to have a uniform finite B_η along some sequence. Then for every B there would be arbitrarily large K without (β−η)K suitable disjoint size≤B groups. Pick a bad subsequence with growing size bounds B→∞, and take the marked local limit just constructed on it. It yields a fixed finite B and j with liminf actual group count density ≥β−1/L−ζ>β−η, and energy >e−ζ≥e−η. This contradicts that growing-B bad subsequence. Hence a finite B_η exists and the desired actual groups can be found for all sufficiently large K. The proof of the pooling theorem is complete.

## 2. Strong unrestricted arithmetic energy bound

Apply the theorem to the exact repaired table bank of the real unrestricted spectral transportation theorem (unrestricted-spectral-transport-arithmetic-bound.md). In that predecessor every actual bounded-cost geometric subsequence with C_K→C<∞ and height ratio subsequence θ→θ0∈(0,1] gives

    e_K=b/(cS²) → e=μ/(C θ0²) ≥ μ/C,

and both spectral concentration conditions of Section1. The exact total slack gives nuclear O(1) old Gram error, rank free deficiency forces r near-saturated old modes, true full score row repair has nuclear error o(K) giving actual row-one fixed-margin tables. Those arguments already checked unrestricted physical quantifiers. No alignment or finite-type hypothesis enters here.

For η>0 small, choose T=min{r, number of available pooled groups} of the mutually disjoint real groups of (Pool). Thus β−η−o(1)≤T/K≤β+o(1), and every group has m_I≥y_η=f^−1(e−η) by the actual pooled single-column cap. Summing their masses gives M≥T y_η. Let K→∞ and η↓0 to obtain μ≥y=f^−1(e), i.e. e≤f(μ).

A stronger bound uses the available number of rows. For EACH actual table, pool its original entries over each of these same T disjoint column groups. The resulting genuine nonnegative M×T matrix has row sums≤1 and fixed column sums m_I, independent of table in the bank. It has average total squared energy ≥T(e−η), even though any individual table need not satisfy that energy lower. Let t=M/T. Trim each column with m_I>t nonnegatively by precisely m_I−t. Since all entries≤1, squared energy lost is ≤2(m_I−t) per such column. All retained row sums≤1 and column sums≤t; fill equal total row/column deficits nonnegatively to form an actual uniform row-one M×T table (no further deletions). Its total squared energy is at most T E(M/T) by the known exact uniform transport theorem. Thus for each table the initial pooled energy≤T E(t)+2Σ_I(m_I−t)_+. This inequality also holds averaged over the actual bank.

Here t≥y_η by the total margin bound (M≥T y_η), and ALL chosen group margins satisfy m_I≥y_η; consequently Σ_I(m_I−t)_+≤Σ_I(m_I−y_η)≤M−T y_η. Therefore the actual averaged energy gives

    e−η ≤ E(t)+2(t−y_η).

Taking η↓0 after the large K limits yields, by continuity of E, t→μ, y_η→y,

    e ≤ E(μ)+2(μ−f^−1(e)).                             (Strong)

This is a much stronger structural bound than applying independent individual score energy caps to margins. In particular if E(μ)<f(μ), equality e=f(μ) is impossible, since it would make f^−1(e)=μ and contradict (Strong). The nonzero slack can be made explicit immediately below.

## 3. Closed form and numeric illustrations

Write μ=q+a, B=E(μ)−q∈[0,a²]. If e≤q, the bound follows at once; if e>q, e≤f(μ)=q+a²<q+1 unless a=0, so write e=q+x with 0<x≤a² and f^−1(e)=q+sqrt x. Substituting into (Strong) gives

    x+2sqrt x ≤ B+2a,
    x ≤ (sqrt(1+B+2a)−1)².

The integer case a=0, or E(μ)=f(μ), follows consistently. Since e≥μ/C for the actual representation, this proves (Bound) after taking the liminf subsequence; unbounded C is trivial. At all E(μ)=f(μ), the known all-sequences actual upper μ/E(μ) gives the matching exact asymptotic constant, not only reciprocal integer μ.

For illustration, μ=8/5 has E=162/125, so B=37/125 and 1+B+2a=312/125. At μ=11/7, E=437/343, B=94/343 and 1+B+2a=829/343. These give explicit respective unrestricted normalized cost lower bounds near 1.197 and 1.202, both exceeding earlier inverse-margin leverage bounds. The true strict upper examples remain near 1.233, so the general gap is not closed.

This proof only uses elementary positive top-eigenspace localization and the real score-bank geometry already derived. The main new phenomenon is that high spectral mass cannot be carried by infinite positive connected components, even when arbitrarily weak diffuse entries contribute global type structure. The actual finite pooled groups therefore exist without presupposing q alignment or any old/free cluster architecture; the result does not assert that the entire unrestricted solution reduces to the weighted dominated-fair physical subclass.