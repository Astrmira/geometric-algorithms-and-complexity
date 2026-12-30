# Exact restricted strong-net table for 9 through 16 points on at most four parallel lines
## Main theorem
Write H_PL4(n,3) for the maximum threshold-three strong hitting number over stocks of n distinct points in R³ lying on at most four mutually parallel lines (distinct lines if used; singleton lines allowed). Then
[
H_{PL4}(n,3)=
\begin{cases}
n-4,&9\le n\le11,\\
n-5,&12\le n\le13,\\
n-6,&14\le n\le16.
\end{cases}
]
This closes a natural restriction class, not unrestricted ordinary-ball H(16,3), which remains in {11,12}. A safe set here contains no strict ordinary ball trace of exactly three labels. A threshold-three net is equivalently the complement of a safe set: if any ball misses the net and contains at least three sites, a sufficiently small generic center/radius change and then shrink realizes an exact three-subset of those sites. The strict triple hits every such ball equivalently. Any exact triple of a full stock is also an exact triple of every restriction retaining its three labels. Thus a safe subset in the restriction remains safe when viewed as a subset of the full stock; and an upper bound on the maximum safe-set cardinality of a fixed stock holds for every substock. This restriction monotonicity direction is essential.

## Upper bounds
Use the companion four-parallel-lines theorem and nearest-height interval-depth DP. For n=9, the identical recurrence over all sorted partitions into at most four line sizes and all adjacent-midpoint interleavings is independently replayed here: 413 order words, minimum maximum depth-two nonconsecutive selection four. Every such selection is genuinely safe by convexity and common unique-nearest height. Direct mask enumeration for every order reproduces all per-partition histograms. Hence any n>=9 in the class contains a safe four by restricting to nine. The companion n=12 theorem similarly ensures a safe five (14,192 ordered interval profiles; independent analytic argument), and n=14 ensures a safe six (154,820 profiles). This gives exactly the required upper bounds n−4, n−5, n−6 on the three ranges.

## Sharp sixteen-point physical construction
The sixteen actual integer coordinates, sorted within four vertical lines, have planar bases
`(0,0), (60,0), (30,5), (42,-7)`
and respective height lists
`[140,295,346,360], [-21,18,177,398], [22,116,159,398], [143,255,293,393]`.
The unique affine dependence of these four spanning planar bases is lambda=(5,7,-7,-5), with K=9660. The exact four-line trace reduction from the companion package (affine u-hyperplane intersecting open box of per-line powers) gives exactly 100 ordinary strict ball triples, 195 safe six-sets, and NO safe seven-sets among all C(16,7)=11440 candidates. The code uses ordinary rational sphere centers and positive squared radii constructed for each of the 100 traces using strict interval clipping and the affine dependence equation; all 1600 actual squared-power inequalities are tested. It performs 185 relevant box checks. This is a true physical stock with maximum safe omission six, so threshold-three strong hitting number exactly 10. A second independent full catalogue from four-point spheres enumerates all C(16,4)=1820 supports (412 affinely dependent, 1408 independent), 22,528 exact physical squared-power tests, and no extra zero at any independent sphere. Its complete 100 masks exactly match the trace reduction. The proof of completeness for this support method is in the companion package: strict chambers' closures pointed with rank-four parameter normals, so every chamber has a support vertex, and no extra zero means all boundary sign choices are feasible by independent perturbation. No stability or general position is assumed for the physical point stock; its collinearity is essential and explicitly handled.

Restrict this same stock to 15 or 14 sites, deleting e.g. {15} or {0,15} in zero-based labels. No safe seven can appear in either restriction, because every seven-subset has a true three-trace in the original stock, and that triple persists. Thus by the universal six-omission lower bound both substocks attain maximum omission exactly six. Additionally the finite 195 original safe six masks are all intersected by deletion {4,5,8}. The retained 13 sites therefore contain no original safe six, and every six-subset already had a true triple in the original. Its triple persists, so no safe six in the restriction. Delete label0 additionally to obtain the 12-point lower example. The universal five-omission bound gives exact omission five on sizes 12,13. The deleted labels are zero-based in the original sixteen-point explicit stock and are not relabeled during deletion.

## Sharp nine through eleven
The original explicit eleven-point integer four-line stock from the companion package has planar bases (0,0),(4,0),(0,3),(-32,24) and heights [-9,19,77],[-17,59,117],[39,81,121],[31,81]. It has 60 exact triple masks, 72 safe fours, no safe five, and two independently reproduced physical catalogues. Deleting original labels {0} or {0,1} gives ten- and nine-point stocks; no safe five can appear. Universal safe four from the n9 DP completes both.

## Independent deletion controls
Even though trace persistence suffices mathematically, every restricted stock is recomputed as actual collinear ordinary-ball geometry by both classifiers with full mask agreement and no extra zero support. The exact safe-count results (n, b3, maximum-size safe set count, one-size-larger count) are:
9,40,10,0; 10,51,34,0; 11,60,72,0; 12,67,26,0; 13,75,80,0; 14,81,34,0; 15,91,77,0; 16,100,195,0.
All 11/16 original stocks use identical integer coordinates here as in the separate package/certificate. The replay independently computes the sixteen-point exact witness catalogue from scratch, checks all 195 masks meet {4,5,8}, recomputes the six restricted true stocks, and checks n9 ordered word DP and direct masks against stored data. The 11-point original full result was separately independently checked in the companion proof. The current physical source is generalized only to permit non-orthogonal second planar base in the inverse affine equations, and arbitrary target safe-set size; all power tests remain exact rational.
