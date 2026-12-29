# Complete pair traces on a narrow palette of only n−2 fixed ratios

For every n≥3 and every desired ratio span 0<w≤1, there exists a stock of n planar points and an explicitly chosen palette of n−2 fixed axis ratios, all within multiplicative factor 1+w, such that every unordered pair of stock points is the exact trace of some actual ellipse whose ratio belongs to that palette. All pair incidences/exclusions can be made strict. Moreover the stock can be chosen with rational coordinate bit length O(log n + log(1/w)). Thus the minimum number of fixed ratios required to realize a complete two-point trace graph K_n is Θ(n), even in arbitrarily narrow prescribed ratio buckets. This is a trace/metric threshold result, not a superlinear epsilon-net lower bound (the complete pair graph itself has hitting number n−1).

## 1. Physical hyperbola and quartic sign realization

Choose a rational t>1 close to one and put q=t¹². Take the n positive hyperbola points
   p_i=(x_i,x_i^(−1)),    x_i=q^i,    i=1,...,n.
For any positive r, the elliptical polynomial
   r x²+y²+C x+D y+E
restricted to these points, after multiplying by the positive x², is exactly
   r x⁴+C x³+E x²+D x+1.                                 (1)
Conversely every quartic of this form realizing a strict negative point defines an actual nonempty axis-parallel ellipse: complete the square to get center (−C/(2r),−D/2), positive level W=C²/(4r)+D²/4−E, semiaxes sqrt(W/r),sqrt(W). Its actual aspect a/b is 1/sqrt(r). Thus a quartic sign witness with prescribed positive leading coefficient and constant one is a physical ellipse witness, not merely a lifted relaxed halfspace.

## 2. Every nonadjacent pair uses one ratio determined only by floor((i+j)/2)

Fix i<j with j≥i+2. Let s=i+j, m=floor(s/2), and Δ=4m+1−2s∈{−1,+1}. Define four positive roots by their q-logarithms:
   u₁=i−1/3+Δ/4,   u₂=i+1/3+Δ/4,
   u₃=j−1/3+Δ/4,   u₄=j+1/3+Δ/4.
The roots q^{u_k} are strictly ordered, with u₁∈(i−1,i), u₂∈(i,i+1), u₃∈(j−1,j), u₄∈(j,j+1). Therefore the positive-leading quartic
   Q(X)=r_m ∏_{k=1}^4 (X−q^{u_k}),   r_m=q^{−(4m+1)}
is strictly negative exactly at the two chosen stock abscissas and strictly positive at all other stock abscissas. Their exponent sum is 2s+Δ=4m+1, so Q(0)=1 exactly. Equation (1) gives the actual legal ellipse.

For a nonadjacent pair, 4≤i+j≤2n−2, and hence 2≤m≤n−1. In particular all nonadjacent pairs use just n−2 possible coefficients r_m.

## 3. Adjacent pairs can reuse any one already allowed ratio

For adjacent i,i+1 take positive roots L=q^{i−1/3}, U=q^{i+1+1/3}, so only these two stock abscissas lie strictly between them. Reuse the existing r_*=r_2. Choose two negative roots −1 and −1/(r_*LU). Their product together with LU is 1/r_*, so the resulting positive-leading quartic with coefficient r_* again has constant one. Because the negative-root factors are strictly positive at each positive stock abscissa, its sign is negative exactly between L and U. Thus each adjacent pair also has an actual ellipse with the same allowed ratio 1/sqrt(r_*).

All n−2 listed ratio values are actually used by nonadjacent pairs: for each m=2,...,n−1 some nonadjacent i,j have i+j=2m (choose i,j around m within the range). The ratio palette is explicitly
   ρ_m=1/sqrt(r_m)=q^{2m+1/2},   2≤m≤n−1.
Its multiplicative span is q^{2(n−3)}, tending to one as q→1. All roots and physical polynomial coefficients before rounding can be rational when t is rational (the exponents of t are integral).

## 4. Finite-coordinate-bit form with strict quantitative margin

Choose dyadic t=1+τ with τ within constant factors of w/(2000n), so σ=q−1 is within constant factors of w/n and q^n≤exp(w/100)≤1.02 for the chosen constants. All positive stock abscissas and all positive roots then stay in [1,2], including the last outer root (adjust constants harmlessly). The nonadjacent root exponents differ from every integer stock exponent by at least 1/12. By the mean value theorem each root-to-stock distance is at least (ln q)/12≥σ/24. The quartic leading coefficient r_m=q^(−O(n)) is bounded below by a positive absolute constant; consequently the absolute quartic value at every stock abscissa is at least c σ^4, with c>0 absolute. After division by x²≤4 this is also an exact lower bound of the same order on the original physical ellipse residual in (1). For adjacent pairs the two positive-root distances have the same type of lower bound, the negative-root factors are uniformly bounded below and above on the positive stock, and therefore their strict residual margin is at least c' σ²≥c' σ⁴.

All coefficients of these expanded physical polynomials are bounded by absolute constants: the positive roots are bounded, r_m is comparable to one, and the adjacent negative-root magnitude 1/(r_*LU) is bounded. Thus their gradients on a fixed box containing the stock are uniformly bounded. Round both coordinates of every site down to a dyadic grid of spacing at most c'' σ⁴ for a sufficiently small absolute c''. The uniform strict residual margins ensure that **every actual original pair ellipse witness remains exactly a pair trace** after rounding, with the same prescribed shape ratio, center and scale. The original x-coordinate gaps are at least cσ, so sites remain distinct. All rounded coordinates have O(log(1/σ))=O(log n+log(1/w)) bits. The ratio palette span q^{2(n−3)} is ≤1+w by the chosen t. This is a genuine finite physical stock construction, not a bit bound on the parameters q^{i} before rounding (those denominators can be much larger).

## 5. Exact n−2 optimality on the unrounded geometric hyperbola, and general lower

On *any* strictly increasing positive hyperbola stock (not necessarily geometric), every exact pair (i,i+2) needs four distinct positive polynomial roots in the four gaps 
   (x_{i−1},x_i), (x_i,x_{i+1}), (x_{i+1},x_{i+2}), (x_{i+2},x_{i+3}),
with x₀=0 and x_{n+1}=+∞. This follows from the alternating strict signs and from Q(0)=1 and positive leading coefficient, even for endpoints; any exact open/closed trace can first be strictified by shifting E. The product of roots is exactly 1/r from constant one. Therefore the logarithm of that product lies in the open interval
   (log x_{i−1}+log x_i+log x_{i+1}+log x_{i+2},
    log x_i+log x_{i+1}+log x_{i+2}+log x_{i+3}).
For i=1,...,n−2 these intervals are pairwise disjoint (consecutive endpoints coincide, with infinities at the outer ends). Thus ANY palette covering all pairs on the exact hyperbola needs at least n−2 distinct metrics. Our unrounded geometric hyperbola construction attains this exact minimum. Rounding preserves the exhibited upper palette but not necessarily this exact lower disjointness; the following general planar bound still applies to rounded stocks.

For fixed ratio, a diagonal stretch maps the ellipse family to disks. Its exact strict pair trace graph is planar: if a disk contains exactly p,q strictly and excludes every other stock site, shrink its radius about the same center until the farther of p,q lies on its boundary; then shrink within this disk along the segment moving its center toward that boundary point until the other point also lies on the boundary. (The intermediate disks are contained in the initial shrunk disk, the first point stays on their boundary, and the second starts inside and ends outside.) This yields an empty disk through exactly p,q, hence a Delaunay edge. Strict original signs ensure there are no additional boundary sites. The ordinary planar Delaunay graph has at most 3n−6 edges on noncollinear stocks, and collinear points have only adjacent empty-pair edges. Thus a union of m fixed-ratio families covering all binom(n,2) pairs necessarily has m≥binom(n,2)/(3n−6)=Ω(n) for n≥3. The rounded construction achieves m=n−2 (one ratio for n=3). The exact n−2 minimum above applies to the unrounded geometric hyperbola, not to arbitrary planar stocks; for those and after rounding only the asymptotic lower Ω(n) is asserted.

The complete pair graph gives a particularly transparent finite-precision distinction between very narrow palettes and a single fixed-ratio family: despite the arbitrarily small ratio span, enough distinct ratios can realize every pair, whereas one ratio cannot do so once n is large. This does not refute the earlier ultra-narrow precision collapse (its sufficient width is far smaller than 2^{−O(B)}) and does not prove superlinear strong nets.

## 6. Independent exact controls

The companion Fraction checker constructs every actual pair ellipse by completing the square from its explicit quartic, verifies all original positive hyperbola point residuals, computes a dyadic rounding resolution from their exact strict margins and global polynomial Lipschitz bounds, and evaluates every rounded point against every original legal ellipse again. It also checks exactly n−2 ratio coefficients and the desired palette span, distinct rounded sites and residual gap. These controls validate the full physical incidence table rather than just polynomial signs. Stock sizes 4,7,16,32 and widths 1/8,1/65536 give all 71852 strict physical pre/post-rounding signs, 2572 true post-rounding signs, and exact n−2 ratio counts. The largest stock uses 30 actual ratios and 124 rounded coordinate bits at the narrower width, with every one of its 496 intended pairs preserved.
