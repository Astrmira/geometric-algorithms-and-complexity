# Exact robust strong-net classification for every prescribed family of co-axial ellipse shapes

The fixed-relative-margin global affine phase is a specialization of a more general shape-family invariant. Let S be any nonempty collection of actual positive co-axial ellipse semiaxis pairs (a,b); arbitrary translates are allowed but no new scales are supplied unless S contains them. Fix δ∈(0,1), r=1−δ. A robust primal heavy ellipse contains at least n/R data points in its centered r-shrink; require a selected stock point in the given original ellipse. Robust dual points are those lying in the centered r-shrinks of at least m/R of the input ellipses; select original input ellipses to cover them. These are exactly the fixed-margin hitting tasks of the earlier robust affine result, not a demand to hit the shrunk region itself.

Define the coarse coordinate width
    c=1+δ/4,
    Z(S)={(floor(log_c a), floor(log_c b)) : (a,b)∈S}⊂Z²,
    w_δ(S)= width of Z(S) in coordinatewise order.
Width is the maximum size of a finite antichain, or infinity. This is a purely geometric invariant of the *actual prescribed family*, allowing arbitrary precision and irregular parameter spacing.

**Sharp classification, for every prescribed S**, with constants depending only on δ:
    P_δ(S,R) ≍_δ R log(2+min{w_δ(S), 1+log R}),
    D_δ(S,R) ≍_δ R min{w_δ(S), 1+log R}.
Unlike earlier worst-width lower bounds this lower matches the upper for every S itself, after the coarse quantization. The only baseline assumption is S nonempty; even w=1 requires Ω(R) by disjoint translations. If w=∞ the full orders are Θ_δ(R log log R) and Θ_δ(R log R), respectively (with the displayed logarithms for small R). Thus bounded coarse coordinate width is necessary and sufficient for uniform linear robust strong nets in either orientation.

The constants and the chosen bin base matter only up to fixed-margin equivalence. This does not apply to δ=0 or arbitrary zero-margin incidences. It does not require Minkowski order of the ellipse shapes themselves.

## Upper by precise geometric rounding and finite rectangle templates

Round each shape down in both axes to A=c^i, B=c^j for its bin (i,j). Center and orientation are unchanged. Then
    A≤a<c A, B≤b<c B,
    r K(a,b) ⊆ r c K(A,B) ⊆ K(A,B) ⊆ K(a,b),
because r c=(1−δ)(1+δ/4)<1. Thus a robust-heavy ellipse yields a robust-heavy rounded ellipse at the *fixed* new inside margin 1−r c>0, and any point hitting the rounded ellipse hits the original. For the dual, the corresponding labeled rounded ellipse is contained in the original and retains every original δ-robust incidence at the new margin. Repeated original shapes rounding to the same coordinates are kept as input labels.

For the rounded family, use the inscribed rectangle-template cover of the inner disk from c4-global-affine-robust-strong-net-phase-theorem.md at the new margin. There are C_δ finite coordinate rectangle templates; they are strictly inscribed and cover the required inner region. Transform by each rounded shape. For any one template, coordinatewise comparable bin pairs give Minkowski-comparable rectangles (axis lengths add), even though their rounded ellipses need not themselves be summand comparable. On any finite witness family, Dilworth partitions its bin pairs into at most w_δ(S) coordinatewise chains. The union of the transformed rectangle-template shapes therefore has Minkowski width ≤C_δ w_δ(S).

The strong-net transfer is exact for heavy witnesses: some rectangle contains at least n/(C_δ R) of a robust-heavy ellipse's data points; in the dual replacement there are C_δ labels per original ellipse and a robust-deep point lies in at least m/R rectangle labels. Applying the finite-width convex-body net theorem gives primal O_δ(R log(2+w_δ)), dual O_δ(R w_δ). Independently, the standard strong primal rectangle bound [Aronov–Ezra–Sharir, SIAM J. Comput. 2010, DOI 10.1137/090762968](https://epubs.siam.org/doi/abs/10.1137/090762968) gives O_δ(R log(2+log R)) and the dual finite-VC bound O_δ(R log R). Taking the smaller upper in each orientation proves the displayed formulas. If w_δ is infinite, use only the independent rectangle/VC bound. Infinite shape families cause no problem: for a finite stock select a finite witness per relevant trace and run the preceding exact finite reduction. In the dual problem input labels were finite from the start.

## Lower for the given (possibly irregular) family

Take a maximum finite antichain of bin pairs, or any desired available finite antichain in the infinite-width case. Sorted by increasing first index, the second indices strictly decrease; both changes are at least one in integer bin units. Choose one actual source shape representing each bin. Let Q>1+64/r be the axis-separation factor required by the robust lower drawings (take e.g. Q=1+128/r), and choose the fixed integer K so c^(K−1)≥Q. Retain every Kth member of the sorted antichain. If bin pairs (i,j),(i',j') are K or more steps apart, then i'−i≥K, j−j'≥K, hence their actual axes satisfy
    a'/a ≥ c^(K−1) ≥ Q,
    b/b' ≥ c^(K−1) ≥ Q.
No hypothesis on regularity, span, or a geometric progression of the source ratios is used. The retained actual shapes are precisely an opposing-axis separated list of length at least ceil(w/K) (or arbitrarily long if w=∞).

This list supports the two actual robust ellipse drawings proved in c4-global-affine-robust-strong-net-phase-theorem.md. Those proofs used only the opposing factor Q, not the affine law itself. For primal choose T=min(retained length,floor(log_2(R/2))) successive separated shapes, orient them with a decreasing and b increasing, and apply the balanced splitting construction with k=floor(log_2 T/8), then separated translations of the whole local table. Every included record has normalized distance <r, every nonincident point >2. For sufficiently large T the cost is Ω(R log T); bounded T has the linear baseline. This is Ω_δ(R log(2+min(w_δ,1+log R))), since K is a constant depending only on δ.

For the dual use increasing a and decreasing b from the same list, and d=min(retained length−1,floor(log_2 R)). At depth d the real robust both-even dyadic table has N=2^d square-grid side, M=(d+3)N/4 input ellipse labels. Copy it J=floor(R/N) times far apart. The threshold J M/R≤M/N, and the avoiding-path lemma forces at least M/2 selections per copy. This gives Ω(R(d+3))=Ω_δ(R min(w_δ,1+log R)), including the linear baseline if d=0. Again all incidences are deeply robust. The source is exactly the prescribed axis pairs, not a larger family chosen to attain a worst-case lower.

## Robust coarse-width invariant and mechanical evaluation

For a finite list, compute exact bin pairs and sort distinct pairs by increasing first coordinate, breaking ties by increasing second coordinate. The size of a longest strictly decreasing subsequence of the second coordinates equals the maximum antichain length: equal first-coordinate ties cannot both appear in such a subsequence, and increasing first with decreasing second is precisely incomparability in this two-dimensional product order. Thus after binning the invariant is computable by the standard O(n log n) monotone subsequence algorithm. No arrangement or ellipse-intersection search is needed. Exact positive rational axes and rational c can be binned by exact power comparison and integer binary search, including negative exponents. For other real data the definition remains geometric.

For any two fixed bases c1,c2>1, an antichain of bins at the first base can be thinned by a constant stride to obtain actual axes separated enough to yield an antichain at the second base, by the same factor-gap argument. Hence finite vs infinite coarse width, and its value up to constant multiplicative factors, do not depend on the arbitrary fixed base choice. Constants for the displayed robust net law are allowed to depend on δ.

Examples: a full one-fixed-axis family or any both-coordinate-monotone family has w=1, despite possibly very large ordinary Minkowski width. The global affine law with opposite monotonic axes has infinite coarse width, exactly recovering the robust phase. Any bounded axis-ratio interval with free common scaling has bounded coarse width: bin differences i−j lie in a fixed finite integer interval determined by log_c(a/b), and each fixed difference is a chain. This explains why its fixed-positive-margin strong-net behavior is linear, even though the monograph proves non-linear zero-margin behavior for the full bounded-bucket ellipse family.

## Exact independent controls

The standard-library Fraction replay builds three irregular *prescribed* rational stocks (2,627/827/627 actual shape pairs, including multiple shapes per bin and arbitrary additional bins). It computes all bins by exact power comparisons, verifies the physical down-rounding and transformed robust inclusion inequalities for every actual axis pair, independently compares longest-decreasing antichain width against bipartite maximum matching (Dilworth), and verifies the extracted actual 7/9/9 opposite-axis subfamilies satisfy the required large separation. The physical robust primal/dual incidence realizations and actual normalized margins for opposing-factor axes are separately checked in c4-global-affine-robust-strong-net-phase-replay.py. Together they verify geometry and finite extraction independently. The proof above gives arbitrary-family and asymptotic validity.
