# Extension of the exact eventual deficit to the full orthoplex-fit range

The preceding general-eventual-deficit.md proved for r≥2, n≥2r+4, d=n−r−1 that the eventual worst minimum total directed edge count is n(n−1)−2(r+1). This supplement closes its two borderline sizes: **the same exact result holds for every r≥2 and n≥2r+2 (equivalently d≥r+1)**. The explicit orthoplex lower and compactness framework are unchanged. The case r=1 remains the different deficit-two theorem of proof.md. The regime n>2d lies outside this result.

Use the preceding proof's limit stock and simultaneous omission principle at λ_l→∞. Let D=2(r+1). We need only n=2r+2 (D=n) and n=2r+3 (D=n−1). Every mentioned removal has either a strict retained nearest-limit witness (hence is safe for actual sufficiently late bad queries) or comes from the separate finite n=d+2 theorem applied to a substock.

### Safe substock combination

If a subset S has at least d+2 distinct actual sites in R^d, select d+2 of them. For λ sufficiently large the prior finite explicit theorem supplies an admissible graph on that selected substock omitting two arcs. This implies two omissions are admissible within S if all other arcs are retained: whenever an omitted arc is the target responsible for actual badness, the source and that target are in the chosen substock, which has an improving retained neighbor. This also works after adjoining other sites if all inter-substock arcs under consideration are retained. Below we combine such two omissions with limit-witness omissions on disjoint arc families whose witnesses belong to retained cross-substock arcs; for any actual bad target, choose either the appropriate substock certificate or the appropriate strict-limit closer witness. Thus no unjustified simultaneous deletion of dispensable same-row edges is used.

## 1. Equal limit nearest radii

If all limit nearest radii are zero, the earlier cluster argument removes at least 2n−4≥D, unchanged. If their common value R>0, the long-edge spectral inertia lemma yields at least r+1 longer unordered edges. Write e for their number. If e≥D, the nearest-witness forest removes at least e≥D. If e<D and every longer pair has a common short neighbor, all longer arcs can be omitted keeping all short edges, ≥2(r+1) removals.

The only previously unhandled possibility is n=2r+2, e=n−1, and some longer pair u,v without common short neighbor. Indeed no common short neighbor requires at least n−1 longer edges, whereas for odd n=2r+3 we have e<D=n−1. In this exceptional even case every remaining site must be incident to a long edge from u or v; since e=n−1, each remaining site has exactly one such incident long edge and there are no further long edges. Thus the long support is a double star with central edge uv. If all leaves attach to the same center, it is a weighted star with positive inertia 1; by compression it cannot supply affine nullity r≥2. Hence there is at least one leaf on each side. For any leaf-edge from u to a leaf x, a leaf y attached to v is short to both u and x, and analogously on the other side. Omit all peripheral long arcs, retaining the central long pair and all short arcs. This is 2(n−2)≥D safe removals. Thus equal-radius limits are fully handled in the border range.

## 2. Unequal limit nearest radii: the ordinary class sizes

Let C be the set of labels of smallest nearest radius R, h=|C|≥2. Each outside source can remove ≥ceil(h/2) arcs to C by the earlier nearest-witness forest within C. If 3≤h≤n−3, their total (n−h)ceil(h/2) is ≥D for both borders: for n≥9 use h(n−h)/2≥3(n−3)/2≥n; the finite n=6,7,8 cases follow directly (h=3 for n6 yields 6; and h=3,4 for n7 yield 8,6; h=3,4,5 for n8 yield 10,8,9).

Only h=2,n−2,n−1 remain.

## 3. Lowest class of size n−1

Let C have size m=n−1 and a its single outside source. At a the witness forest removes at least ceil(m/2)=r+1 arcs to C.

If R>0, C is a distinct stock of affine nullity at least r−1 in R^d, hence has at least one longer unordered edge by the inertia lemma. Write e for the number of its longer edges. If e≥r+1, the within-C witness forest removes at least e more, independently of the source a, reaching D. If e≤r, then m≥2r+1>2e, so some C vertex j₀ is not an endpoint of any long edge. It is at exactly the minimum distance R to every other C label. At source a keep the arc to j₀ and omit every other C arc, producing m−1=n−2 removals since the nearest radius of a exceeds R. Also within C omit both arcs of any one long edge, retaining all short arcs (j₀ is their common short witness). These two independent omissions give at least n≥D in total.

If R=0 and there are multiple coincident clusters within C, each of size at least 2, there are at least 4m−8 nonnearest directed C pairs, and their witness forest removes at least 2m−4≥D in the border range r≥2. If all C labels coincide in the limit, source a keeps one C arc and omits the other n−2 by the same strict limit witness (a is strictly far from the common cluster). The actual C substock has m≥d+2 distinct actual sites, so the safe substock combination removes two additional arcs within C for large λ. Total≥D.

## 4. Lowest class of size n−2

If n is odd, h=2r+1, and the two outside sources' baseline removals 2ceil(h/2)=2r+2 already reach D.

If n is even, h=2r, baseline removals n−2 require two more. For r≥3, C has n−2≥d+2 actual sites, so combine with the safe substock two removals inside C. The baseline limit witnesses at outside-source rows are unaffected (they use retained arcs from the outside sources to C).

For r=2,n=6,h=4 the additional argument is elementary. If R>0 and the C substock has at least two longer unordered edges, its witness forest removes at least two arcs; if it has exactly one, the other C vertices are common short witnesses for both directions, so again remove two. If C has no long edges, it is equidistant at R, and each outside source can keep one C arc and omit the other three directly, producing six removals. If R=0 and C has multiple coincident clusters, its internal witness forest gives at least two removals. If all C coincides, each outside source again keeps one and omits three. This completes h=n−2.

## 5. Lowest class of size two

Call its two labels C and write Z for the outside n−2 labels. Each outside source can omit either one of its arcs to C while retaining the other, which is a strict closer limit witness. This gives n−2 baseline removals.

For r≥3, the actual Z substock has n−2≥d+2 distinct actual sites. Combine the finite substock theorem's two additional omissions within Z with the baseline. They affect separate target families; every baseline closer witness is in C and retained at its source, and the substock witnesses use only vertices of its own subgraph. Thus the total is at least D.

For r=2, n=6 or 7, it suffices to prove there are additional nonnearest arcs to Z targets in at least two distinct source rows (for odd n only one extra is needed). Suppose instead that all such additional nonnearest arcs lie in at most one source row s*. Every target in Z has positive nearest radius (strictly above the C radius R). For each such target, every source other than itself and possibly s* is nearest and hence all those distances equal the target radius. We now use the rank constraint to rule out this single-exception pattern.

- If s*∈C (or choose any C label if there are no extra rows), the mutual distances of Z all equal a common positive R₀, and the distances from the other C label to each Z label also equal R₀. The only deviations from this baseline can be edges incident to s*, including the short C pair. After dividing distances by R₀, E is a signed weighted star: E=e_s wᵀ+w e_sᵀ with w⊥e_s. Such a real symmetric matrix has at most one positive eigenvalue (its only possible nonzero eigenvalues are ±||w||). Its compression JEJ cannot have the required two eigenvalues 1, a contradiction.
- If s*∈Z, the other Z labels (at least three) have mutual distances all equal a positive R₀, and distances from each C label to those Z labels also equal R₀. The target column of s* is itself full, because all additional exceptions are supposed to originate at s*, so every distance incident to s* equals some R_*≥R₀. The inequality follows since the other Z targets have nearest distance R₀. Thus E consists of a uniform nonnegative star at s* of off-diagonal weight a=R_*²/R₀²−1≥0 and the single short C pair of negative weight. The star is a(e_s 1ᵀ+1 e_sᵀ−2 e_s e_sᵀ), whose centered compression is the negative semidefinite matrix −2a J e_s e_sᵀ J. The signed short pair has just one positive eigenvalue, hence their sum after compression has positive inertia at most one. Again the affine nullity r=2 is impossible.

Thus at least two distinct source rows have an additional nonnearest arc to some Z target. Select one such extra removal per such row, keeping a closer limit witness for it. If its source is in C, there was no baseline omission in that row. If its source is in Z and its chosen witness is a C vertex, choose the baseline omission to be the *other* C vertex; if its witness is in Z, the baseline choice does not affect it. At most one extra arc per selected row is omitted, so there is no conflict with another extra witness at the same source. All the baseline removals plus these two are therefore simultaneously safe by the limit principle. This reaches n≥D and completes h=2.

## Conclusion

All possible limit stocks in the two border sizes permit D=2(r+1) simultaneous omissions at sufficiently large actual λ, or contradict the assumed affine dimension. Therefore the eventual exact global deficit theorem holds over the entire n≤2d and n≥d+3 regime (r=n−d−1≥2): n≥2r+2 is precisely n≤2d. The remaining n>2d regime cannot use the same orthoplex lower construction and is not claimed.

## Effectivity of the eventual threshold

For fixed integers n,d and deficit D, the set of λ>1 admitting a stock whose minimum admissible graph needs more than n(n−1)−D edges is semialgebraic over the rationals. Indeed existentially specify distinct real site coordinates. For each of the finitely many candidate directed edge subsets with at most that count, require a witnessing bad source/query/target for its inadmissibility. The source/target indices are finite disjunctions; the witness conditions are polynomial inequalities after squaring Euclidean distances, including the strict badness ||q−s||²>λ²||q−i||² and all closed sink inequalities. The finite conjunction over graphs may introduce a separate real query vector for each graph. Tarski–Seidenberg quantifier elimination therefore gives a semialgebraic subset of the λ line. Since the compactness theorem proves this bad-parameter set bounded above, its supremum (when nonempty) is a finite real algebraic number over Q, computable by exact quantifier elimination. Thus an eventual sufficient λ threshold is effective in principle, not merely an undefinable compactness constant; no practical runtime or sharp explicit dimension formula is claimed.
