# A1 — unrestricted-dimension exact separator group-size law

This theorem concerns ordinary strict finite Euclidean site navigation with a specified separator of k actual gate sites. The query ball is B(q,R), L=min gate distance from q, λ=L/R>1. Count the components of the graph after removing the gates that have a point in the open (or closed) query ball. For directed strict graphs, use weak components. The earlier packets give sharp arbitrary-k query spherical codes, exact planar two-gate and partial triple-gate count laws. Here the dimension may be large enough; an explicit construction uses at most the final representative count dimensions. The result is not an arbitrary fixed-low-dimension law or a guarantee of external greedy ANN search.

## 1. Exact phase statement

For a prescribed list of nonempty nearest-gate class sizes m₁,…,m_h (each ≥1), let N=sum m_i, with h≤k. The following theorem exactly determines whether such a list can occur for representatives of distinct near components in some Euclidean dimension. If feasible, it is attained by a true finite strict navigator in dimension at most N, with exactly k actual gates after adding any unused distant gates. Therefore the resulting maximum counts are also exact for every dimension d≥N at the claimed maximum.

For each m_i≥2 put

    b_i=2m_i/(m_i−1).

Require λ²<b_i. Set

    c_i=[λ+sqrt((b_i−1)(b_i−λ²))]/b_i           if m_i≥2,
    c_i=1                                      if m_i=1,
    A_i=(1−λ²)/2+λ c_i.

There exists a real positive-semidefinite h×h matrix K with

    K_ii=c_i²,          K_ij<min(A_i,A_j) (i≠j)             (G)

if and only if this group-size list is feasible in unrestricted dimension. All off-diagonal inequalities are strict. No other combinatorial constraints are needed.

In particular this reduces to an elementary explicit phase law:

1. If 1<λ≤√2, **every finite group-size list** is feasible in dimension ≤N. Thus with even one gate the unrestricted-dimension capacity is unbounded (not unbounded for a fixed dimension).

2. If √2<λ≤Λ∞=(1+√3)/√2, the unrestricted-dimension capacity for k gates is k M, where M is the largest positive integer strictly less than λ²/(λ²−2). Equivalently M=ceil(λ²/(λ²−2))−1. All group sizes at most M can coexist; no additional aggregate constraint. This maximum is realized in d≤kM.

3. If Λ∞<λ<2, only singles and doubles are possible. For t double groups and s single groups, t+s≤k, let

    c=[λ+sqrt(3(4−λ²))]/4,
    A=2c²−1<0,            B=1−(λ−1)²/2>0,
    P=c²+(t−1)A.

For t=0, any finite s is feasible. For t≥1, require P>0; when s≥1 also require

    P[1+(s−1)B] > ts A².                                   (H)

These are exact strict conditions. The sharp unrestricted-dimension maximum is max(2t+s) over these integer choices with 1≤t+s≤k. For any particular t≥1 with P>0, if tA²−PB≤0 then all single counts s are allowed, otherwise their exact additional restriction is

    s < P(1−B)/(tA²−PB).

A maximum is attained in dimension at most 2t+s (in particular d≥2k suffices uniformly in this phase).

4. If λ≥2, only singles are possible, and the exact unrestricted-dimension count is k for 2≤λ≤1+√2. For λ>1+√2 it is the maximum positive integer s≤k with 1+(s−1)[1−(λ−1)²/2]>0 (one always allowed). This is the usual strict spherical simplex bound in unrestricted dimension; at λ≥3 the count is one. It agrees with the earlier arbitrary-gate code result when the dimension is sufficiently large.

The theorem gives a finite-dimensional geometric construction, not a limit as dimension goes to infinity. For a given lower dimension than N, (G) provides necessary conditions but its sufficiency need not respect that dimension. These results concern maximum possible number of components in arbitrary genuine graphs, not sparse or plane graphs.

## 2. Exact reduction to the centroid Gram law

Normalize q=0,R=1. Choose one actual representative per component meeting the ball. The earlier strict cross-component lemma says every pair of different representatives x,y satisfies

    |x−y| > min_{gates} |g−x|,    |x−y| > min_{gates}|g−y|.   (1)

Both inequalities follow by taking directed strictly decreasing paths between different components through the separator. Move all gates radially down to radius λ (distance to each representative cannot increase) and reassign each representative to its nearest moved gate, deduplicating moved gates if necessary. This gives at most k nonempty classes and retains (1). The count theorem uses these moved nearest classes. In fact the necessity proof works for any class assignment whose gate of norm at least λ satisfies both ordered strict comparisons for all representatives, not necessarily nearest. Thus if one cares about the original nearest classes, moving each original gate and **retaining** the original assignment also gives necessity. The construction below has true original and moved nearest assignments identical.

A harmless dimension lift removes all variation of representative radii. For each x with |x|≤1 add a private orthogonal coordinate of length sqrt(1−|x|²), with all gates and the query extended by zeros and different representatives having different orthogonal coordinates. The resulting representatives are unit vectors. Squared distance between any two representatives increases by the sum of their two nonnegative norm deficits; squared distance from any gate to a representative increases just by its own deficit. Hence strict (1) and the specified gate assignments are preserved. This is an unrestricted-dimensional necessity step, not the invalid planar radial push.

Write the actual centroid of class i as p_i, its norm as C_i, and average within-class squared variance V_i=1−C_i². Let its designated gate be g_i of norm λ. Mean squared distance to this gate is

    E_i=λ²+1−2 g_i·p_i ≥ λ²+1−2λ C_i = D_i.

For m_i≥2, average the strict pair inequalities over the ordered distinct pairs in that class. The exact mean pair distance-squared is 2m_i V_i/(m_i−1), by the centroid variance identity. Therefore

    D_i < b_i(1−C_i²),                                      (2)

while for a singleton C_i=1. For two different classes i,j, average all cross comparisons. The average cross distance squared is 2−2p_i·p_j > max(E_i,E_j)≥max(D_i,D_j), so

    p_i·p_j < min((1−λ²)/2+λ C_i, (1−λ²)/2+λ C_j).         (3)

The centroid Gram matrix is PSD. Inequality (2) is the strict quadratic

    b_i C_i²−2λ C_i+λ²+1−b_i<0.

Its discriminant requires λ²<b_i (because b_i>1). The larger root is exactly c_i in §1. It lies in (0,1) for λ>1 and λ²<b_i: the root pair peaks in the interior, the quadratic has positive value at C=1 equal (λ−1)², and the vertex at λ/b_i∈(0,1). Thus C_i<c_i for a nonsingleton. Increasing all these centroid squared diagonal entries from C_i² to c_i², holding off-diagonal entries fixed, preserves PSD (add a nonnegative diagonal matrix) and only improves the upper bounds (3). This gives (G), including zero original centroids.

Conversely suppose (G) holds with the required discriminants. First make K positive definite while retaining its diagonal and all strict inequalities: mix K with a sufficiently small positive proportion of its diagonal, whose entries are strictly positive. For each nonsingleton shrink c_i slightly to an interior feasible value C_i<c_i for (2); for a singleton retain C_i=1. Scale Gram rows and columns by the positive factors C_i/c_i. The matrix remains positive definite; continuity preserves every strict inequality (3). Realize the resulting Gram with h linearly independent centroid vectors p_i in R^h.

For each class m_i≥2 add a private orthogonal (m_i−1)-dimensional space, orthogonal also to all centroid vectors. Place m_i leaves

    x_{ia}=p_i+sqrt(1−C_i²) v_{ia},

where v_{ia} are vertices of a centered unit regular simplex in that space. For a singleton use x_i=p_i. These leaves have norm one. Every within-class pair has squared distance b_i(1−C_i²), and every cross pair has squared distance 2−2p_i·p_j. Give class i the gate g_i=λ p_i/C_i. The gate's squared distance to any of its leaves is D_i. Inequalities (2),(3) imply all ordered strict service comparisons. Its own gate is genuinely the unique nearest gate: since all centroids are linearly independent, p_i·p_j/C_j<C_i for i≠j, and gate distance comparisons for unit leaves are equivalent to these dot comparisons. The total dimension is h+sum(m_i−1)=N.

All strict comparisons, including unique nearest assignments, survive a sufficiently small common inward scaling of the leaves, with gates unchanged. This places every representative strictly inside B(q,1). Join every gate to every other gate and every representative; no leaf-leaf edges. A leaf directed toward another leaf improves via that target's own gate by the established inequality; any source or target gate is directly adjacent. Hence this is an actual strict navigation graph. Removing the gates leaves exactly the distinct singleton components. If k>h, add distinct sufficiently distant gates (still directly connected to every site), which cannot change any leaf's nearest gate among the serving gates. This proves sufficiency. The same constructed stock gives the closed-ball result because it is already open.

## 3. All positive-cap phases

At a nonsingleton's c_i upper root, D_i=b_i(1−c_i²). When m_i≥3, the discriminant strictness gives

    c_i > sqrt((m_i−1)/(2m_i)),

the value at the maximal single-class λ=√b_i. This is seen from the decreasing upper branch of F(C)=C+sqrt(b_i−1)sqrt(1−C²) from its peak at 1/√b_i; λ>1 implies the upper root is on that branch. Therefore D_i<(m_i+1)/(m_i−1)≤2 and A_i>0. For m_i=2, c_i=[λ+sqrt(3(4−λ²))]/4; A_i=2c_i²−1. The cap is nonnegative exactly for λ≤Λ∞, with equality at the endpoint c_i=1/√2. Singleton cap is positive for λ<1+√2. Thus whenever 1<λ≤Λ∞, all permitted group sizes have A_i≥0.

Choosing K diagonal works whenever all caps are positive. At zero caps, choose every off-diagonal entry a common sufficiently small negative number; positive definiteness follows, for example, from strict diagonal dominance, and all cap conditions hold. Consequently no aggregate restriction remains. For λ≤√2 all finite m_i satisfy λ²<2m_i/(m_i−1), and for √2<λ≤Λ∞ this condition is equivalent to m_i<λ²/(λ²−2), as claimed. The upper bound for a single class can also be proved directly by the same centroid variance identity without any dimension lift.

## 4. Negative pair cap phase and exact two-type condition

For Λ∞<λ<2, λ>√3 so groups of size ≥3 violate λ²<b_i. Thus all classes are singletons or doubletons. If t,s denote their counts, the pair centroid squared norm is c², singleton norm squared one, and the caps are A=2c²−1<0 for all pair-pair or pair-single off-diagonals, B=1−(λ−1)²/2>0 for singleton-single off-diagonals. Every feasible Gram can be averaged over permutations separately within the two types, preserving PSD and every strict cap. The resulting constant off-diagonal entries are a<A between pairs, b<B between singletons, and γ<A between types; missing entries for type of size one are omitted.

The pair-contrast eigenvalue c²−a is positive; the singleton-contrast eigenvalue 1−b is positive if that type has at least two members (B<1). The remaining normalized type-constant space has Gram

    [[c²+(t−1)a,   sqrt(ts) γ],
     [sqrt(ts) γ,  1+(s−1)b]].

For t≥1,s≥1, put P=c²+(t−1)A and Q=1+(s−1)B. Its diagonal entries imply P>0 (for t=1 this is c²>0, for t>1 strict a<A). The determinant condition requires their diagonal product≥ts γ²>ts A², while their product≤PQ; therefore PQ>ts A². Conversely when P>0 and PQ>ts A², choose a,b,γ just below their respective caps, so the resulting two-by-two matrix is positive definite, with the two contrast blocks also positive. This gives (G). If s=0,t≥2 only the pair-constant eigenvalue must be nonnegative, equivalent to allowing a<A with c²+(t−1)a≥0, i.e. P>0. For t=1 that condition is automatic. If t=0, B>0 allows any finite s. This completes (H). The rearranged strict inequality for single count follows by expanding P[1+(s−1)B]>ts A² and using P>0,1−B>0.

For λ≥2 every feasible class is singleton (discriminant argument even at m=2). The constant cap is B=1−(λ−1)²/2. When B≥0 a sufficiently small negative offdiagonal Gram or an orthogonal stock is feasible in enough dimensions. When B<0, a matrix of s unit centroids with every offdiag<B can only be PSD if 1+(s−1)B>0 (test all-ones vector, strict for s≥2). Conversely choose a constant offdiag between −1/(s−1) and B to give positive definite Gram. This establishes the last phase.

## 5. A striking dimension-independent sharp threshold for multiple double classes

For any t≥2, if t gates each serve at least two distinct near components, necessarily

    λ < Λ_t = [sqrt(t−1)+sqrt(3t)]/sqrt(2t−1).             (I)

This upper bound holds in every original ambient dimension. To see it, select two representatives per such gate, drop the other near components in this inequality argument, and use the necessity of (G) for these t pairs. If λ≤Λ∞ the bound is automatic since Λ_t>Λ∞. In the negative pair phase their constant-type necessary condition is P=c²+(t−1)(2c²−1)>0, or c²>(t−1)/(2t−1). Since the upper root c is decreasing for λ>1, this is exactly λ<Λ_t (substitute C*=sqrt((t−1)/(2t−1)) into λ=C+sqrt(3)sqrt(1−C²)). λ≥2 is already impossible even for one double.

The threshold is sharp in every dimension d≥2t−1, one less than the general construction bound. Use a genuine centered 2t-vertex unit regular simplex in R^(2t−1) and partition its vertices into any t disjoint pairs. Every pair centroid has squared norm C*²=(t−1)/(2t−1), all leaf mutual squared distances are 4t/(2t−1), and the gate along each pair centroid has distance squared λ²+1−2λ C* to its own leaves. At λ=Λ_t this last quantity equals 4t/(2t−1); at any 1<λ<Λ_t it is strictly smaller. Each leaf's own pair gate is uniquely nearest by the regular simplex dot products. A common inward shrink and the actual gate/leaf navigation graph give the claimed stock with t double classes. Extra distant gates can be added as before. Thus the t-double threshold (I) is an actual geometric extremum, not a mere upper bound per individual gate.

For example Λ₂=1/√3+√2≈1.99156, Λ_t decreases to Λ∞. Consequently once λ≥Λ₂ no more than one gate can serve two near components, regardless of how large the dimension or gate count may be. In the whole high-dimensional negative pair phase a finite aggregate budget on doubled classes persists, even though the unrestricted query-centered spherical code bound at λ<2 by itself permits arbitrarily many components in large dimensions. Singles mixed with pairs may impose the additional exact restriction (H).

## 6. Scope and replay

The companion native script uses exact rational/surd decisions for the phase and two-type determinant inequalities; floating Cholesky/simplex algebra is used only to propose real finite stocks, then rational stereographic points, norm bounds, unique nearest assignments, and all strict squared-distance comparisons are certified exactly. Analytic PSD/variance arguments, not finite tests, establish universal necessity. This packet is ordinary finite navigation and a potential ANN separator index geometry theorem; it does not state an external-query greedy search guarantee, an actual index latency result, or a fixed-low-dimensional exact characterization.
