# Exact curvature-palette strong-net law for rank-three parabolic-cylinder ranges

This closes a natural intermediate model in the Lorentz rank-three approach, not free C1–C3 or the short-bit problem. The "curvature" below is a normalized coefficient of a canonical SCORE, not the radius of the ordinary sphere after the chart conversion.

## 1. The unrestricted precision phase diagram

Let P be N distinct points (x,y,z) in real three-space. A query is the strict negative region of
                  E = α x² + β x + y + γ z + e.
The palette consists of at most K distinct real values of α over all queries; β,γ,e are otherwise arbitrary. Let H(N,r,K) be the supremum minimum strong transversal for the traces with at least r labels, 1≤r≤N and K≥1 an integer. Write R=N/r. Then
      H(N,r,K) = Θ(R min{r, ln(2+R), ln(2+K)}).                  (1)
The constants are absolute. Closed-negative regions obey the same law (each finite trace can be turned into a strict one by changing its intercept alone without changing α). In particular the full logarithmic factor requires a polynomially large normalized curvature palette when r≥c ln R, and such a palette suffices in this model.

Upper bound: for fixed α the points lift to (x,y+αx²,z) and every query is an ordinary halfspace in dimension 3. On every m-label restriction each class has O(m(j+1)^2) distinct traces of size ≤j, including geometric degeneracies by perturbation for the finite collection of traces. The K-class union therefore has shallow coefficient O(K). The ambient range VC dimension is absolute by the four-coordinate lift (x,x²,y,z). Apply the monograph's Theorem "Approximation by shallow traces" (paper/geometric-transversals/chapters/10-proxies.tex, Theorem thm:proxy-net), with the same family as exact proxy and a=b=1, giving O(R ln(2+K)). The ordinary VC sample bound O(R ln(2+R)) and all N labels give the other two terms. No union of K separately built nets is needed.

## 2. A base true strict score bank

The standard Pach–Tardos even/even dyadic rectangles on the integer leaf grid of size n×n, n=2^d, are indexed by levels i=0,…,d, and blocks [s,s+2^i)×[t,t+2^{d-i}) with both block indices even. They number M=(d+3)2^(d−2). For any chosen set S of at most M/2 rows, there is an unhit grid-leaf query incident to at least M/2^d=(d+3)/4 rows. One way to see this is PT Lemma 2.1: group the canonical rectangles at each level into parity blocks. Use matching parities when the block's even/even rectangle was not selected, and opposite parities when it was selected. At the boundary levels only the existing parity of the nontrivial coordinate is needed. Every even/even row outside S is retained; no row of S is retained. These retained rows split into n/2 leaf paths (horizontal bits are removed, vertical bits appended, and the parity rule gives exactly one earlier and later matching state through each internal step). Averaging the M−|S| unselected even/even occurrences over the n/2 paths gives the claim. Thus at threshold h=floor((d+3)/4), the base transversal is ≥ M/2.

Reference: J. Pach, G. Tardos, "Tight Lower Bounds for the Size of Epsilon-Nets," Lemma 2.1, https://cs.nyu.edu/~pach/publications/EpsilonNetAMS041311.pdf . Restrict the already established strict rational dyadic score construction (main note 48, reproduced in preceding rank-three and separable-score packets) to these rows. It has points (x_R,y_R,z_R) and scores
           E_R(s,t)=(a_s−x_R)^2+c_t y_R+g_t z_R, c_t>0,
with exact incidence and rational O(d²)-bit coordinates/coefs. Specifically the known high-bit model has c_t=T_t², g_t=T_t. Dividing by c_t gives the displayed canonical score with α=1/c_t. There are at most n different such α values (one per t), rather than n² queries. This is a genuine 3D rank-three score representation; the positive-kernel sphereization gives genuine ordinary balls, but this count refers to score curvature only.

## 3. Exact dilation and disjoint copies without increasing the palette

Let ell=ceil(r/h), with h≤r. Clone each base point ell times within sufficiently small rational perturbations in its y coordinate, maintaining every original strict sign. The finite strict gaps and distinct base points permit all clones to be distinct. The h-heavy queries now contain ≥ell h≥r actual labels. A transversal to these queries projects to a base transversal, so has size ≥M/2. One copy has size N0=ell M≤C r n for an absolute C because M/h=Θ(n).

Crucially, arbitrarily many isolated copies can be formed without introducing ANY new curvature. For real translation A_j=Tj use the point map
          x'=x, z'=z+A_j, y'=y+2A_j z+A_j².
A query targeted to copy l has
          α'=α, β'=β, γ'=γ−2A_l, e'=e−γ A_l+A_l².
On copy j its score is its original score plus
          (A_j−A_l)²+(A_j−A_l)(2z+γ).                          (2)
For j=l this is exactly zero added. For j≠l, take T > max|2z+γ|+sqrt(max|E|)+1 over the finite cloned stock and queries; the quadratic increment dominates the original absolute score strictly. Thus no query in one copy hits another. Taking T also greater than the full z-span separates all copies geometrically. The leftover N−floor(N/N0)N0 labels can be inserted at x=z=0, with distinct sufficiently large y so that every listed query misses them. These labels do not matter to the transversal. Notice that the same query curvature appears in any number of copies; arbitrary ordinary Euclidean translations in the canonical score chart would not be enough for this isolation.

Define L=min{r,ln(2+R),ln(2+K)}. If L is bounded, set α=1 and put points on the x-axis in floor(N/r) widely separated r-point groups. Small interval queries using that one α give ≥floor(R)=Ω(R). If L is large, choose d=floor(c L) for a sufficiently small absolute c, so that 2^d≤K, h≤r, and C2^d≤R/2. Thus N0≤N/2 and the number of copies J=floor(N/N0)≥N/(2N0). The hard union requires
             ≥JM/2 ≥ N/(4ell) ≥ Nh/(8r)=Ω(R d)=Ω(R L).
All points are distinct, all query scores strict, exactly as required. Together with the upper bound this proves (1) for all parameters.

## 4. Bit-sensitive real-ball consequence

The base stock and query coefficients have rational bit-height O(d²). For the clones, a common rational y increment with denominator 2^{O(d²+ln ell)} can enforce distinctness and all original strict signs. Choose T a sufficiently large integer (indeed a power of two suffices) of bit-height O(d²+ln ell), and the copied query/row coordinates plus padding have bit-height O(d²+ln N) since all formulas have fixed degree and |j|≤N. A sufficiently small rational dyadic chart parameter also has O(d²+ln N) bits. The explicit rank-three map from the preceding packet then transfers the complete finite strict bank to ordinary spheres, with rational point coordinates, centers and squared radii of O(d²+ln N) bits. Distinctness follows from the injective chart: w=(x,λy−1,λz), followed by inversion and rescaling away from w=0.

For d=floor(c min{L,sqrt(ln(2+N))}) except the trivial bounded case, this gives genuinely log-bit ordinary balls and the LOWER bound
       Ω(R min{r,ln(2+R),ln(2+K),sqrt(ln(2+N))})
with the same palette in score preimages. No corresponding log-bit upper bound is claimed, and physical radii need not have only K values. There is no new free C2 closure. The square-log separable score lower still stands; the present construction only uses the previously proved O(d²) score mechanism.

One conceptual consequence: rank-three curvature complexity, even in an ideal limit of Lorentz rank five, is governed by logarithmic palette size rather than by the number of distinct physical query parameters. Isolation in the y,z parabola preserves α while providing arbitrary mass multiplicity. This isolates a potential bottleneck in any deeper curvature–entropy theorem.

## 5. Independent exact control

check.js constructs the full explicit integer dyadic score bank at depths 2–5 rather than supplying Boolean incidence masks. It restricts to actual even/even parity rows, checks original strict scores, reconstructs the integer score numerators for perturbed rational clones, applies the independent physical affine shear (2), pads with outside points, checks all actual queried signs, distinctness and the palette. At depths 2 and 3 it independently exhausts all 4,128 row subsets for the PT avoided-path inequality. At depth 2 it also constructs the actual rational ordinary ball chart for the entire copied/padded stock, checking squared-radius positivity and true sphere-power signs via integer homogeneous coordinates. The actual ball center is not treated as an ideal parabolic score. 4 banks, 73,552 base score signs, 162,208 clone signs, 1,459,072 exact shear identities, 972,608 strict other-copy misses, 23,136 strict padding misses, 1,459,072 fixed-curvature halfspace identities, 736 actual ball signs, and 32 positive squared radii. These are finite controls for implementation identities, not a proof of the asymptotic upper/lower theorem. See results.json.
