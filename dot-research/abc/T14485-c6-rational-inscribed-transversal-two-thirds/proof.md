# Actual rational inscribed four-polytopes with transversal ratio tending to 2/3: an all-parameter atomic construction

## Main theorem

For every pair of integers m,k≥2 there is a full-dimensional simplicial four-polytope with N=3mk distinct rational vertices, lying on one fixed rational two-dimensional Clifford torus in S³, with exact maximum facet-independent set size and transversal size
alpha = mk+m+k,
T = 2mk−m−k.
The same affine oriented matroid is realizable on the fixed product-parabola surface F(x,y)=(x,x²,y,y²) and in every arbitrarily small patch of every nonumbilic C² sphere surface point.

In particular with m=k=j→∞ the transversal ratio is exactly
T/N = 2/3−2/(3j)→2/3.
This gives a new substantially stronger physical constant bound, not the unrestricted alpha=o(N) or polynomial-improvement theorem.

## 1. Exact coherent atomic block

Let n=3m, use local labels i=0,...,n−1 on p_i=(i,i²,i³). Write atom j for its two endpoint labels A_j={3j,3j+2}, and call the intervening label 3j+1 its middle. Let
H=n^11, h_i=i^4+H·1_{i≡1 mod 3}.
These are exact integer coherent lower heights.

All projected four-row minors are positive Vandermonde determinants. Every increasing five-row determinant of (1,i,i²,i³,h_i) is V+H Z, where V=prod_{a<b}(i_b−i_a)>0 is the integer Vandermonde, V<n^10<H, and Z is the integer determinant with last column the middle indicator. If Z=0 it remains positive, and if Z≠0 its magnitude cannot cancel V. Thus the full lifted stock is affine generic.

We characterize every lower tetra of this local lift.

(A) The tetra containing no middle labels are exactly the lower cyclic tetra of the ordered compressed 2m endpoint labels: every union of two disjoint adjacent pairs in compressed endpoint order. Indeed for four increasing endpoint roots I={i1,i2,i3,i4}, their cubic height interpolant l_I(t) through t^4 satisfies
t^4−l_I(t)=prod_{r∈I}(t−r).
It is strictly positive at all other endpoint labels iff the first two and the last two roots are consecutive pairs in compressed order. The only negative intervals are between the first two and between the last two roots. For every other middle label its actual residual adds H; the product has absolute value<n^4, so residual remains strictly positive. This proves the complete old-endpoint-only catalog. At m=2 the endpoint stock consists of exactly four labels and its unique tetra is understood as its trivial lower triangulation.

In particular, for ANY two distinct atoms j,l the union A_j∪A_l is a strict lower tetra.

(B) For each atom j with a=3j and middle mu=a+1, add two potential ear tetra: {0,a,a+1,a+2} and {a,a+1,a+2,n−1}, discarding those with a repeated label (first atom's first-extreme ear and last atom's last-extreme ear). There are 2m−2 ears, and each is a strict lower tetra.

To verify this directly, let s be its global extreme (0 or n−1) and define the ordinary cubic Lagrange coefficient for the raised middle,
L_mu(t)=(t−s)(t−a)(t−a−2)/[(mu−s)(mu−a)(mu−a−2)].
At every outsider t∈{0,...,n−1} not on this tetra, the factors (t−a)(t−a−2) have positive product because the sole integer label strictly between the atom endpoints is the marked middle. If s=0 the numerator is strictly positive and denominator strictly negative. If s=n−1 the numerator is strictly negative and denominator strictly positive. Thus L_mu(t)<0 in both cases. Since numerator and denominator are nonzero integers and |denominator|<n³, we also have −L_mu(t)>1/n³ (a weak ≥ bound suffices).
The actual outsider residual from the ear plane is
prod_{r∈I}(t−r)+H·(1_{t≡1 mod 3}−L_mu(t)).
The quartic product has absolute value<n^4, while its additional height term is strictly greater than H/n³=n^8. Hence all ears have strict positive residual.

(C) There are no other lower tetra. Start with the projected convex hull of the compressed endpoint moment-curve stock. Its lower cyclic tetra from (A) form its actual regular triangulation, or just the lone simplex at m=2. Add each missing middle in its own atom's gap once, in any order. The first and last global labels stay fixed, and the two atom endpoints remain consecutive among current labels until their own middle is inserted.

For a generic ordered three-dimensional moment-curve convex hull, each boundary triangle is the first label plus a consecutive pair or the last label plus a consecutive pair, omitting degenerate repeats. This follows directly from the alternating four-row sign: for the first-extreme triangle all old outsiders occur on its positive side except labels strictly between its other two vertices, and for the last-extreme triangle the sign is reversed. Inserting a point in one consecutive-label gap consequently sees exactly the one or two existing boundary triangles consisting of the gap's two endpoints and a global extreme. The new portion of the convex hull is the union of the tetra pyramids over these visible triangles, with pairwise proper intersections, by elementary convex-hull insertion. These are precisely the ears listed in (B), one for an end atom and two for each interior atom. Repeating covers the entire full projected hull by the old lower tetra plus exactly the ear tetra. Since all of these are strict actual lower faces of the final generic lifted stock, and the latter lower graph is a triangulation of that same projected hull, no additional full-dimensional lower tetra can occur.

Thus this is a complete exact catalog, not merely a prescribed lower subfamily.

## 2. Exact local independence numbers

Let alpha_loc be the largest locally lower-tetra-independent set, and beta_loc the maximum such set with no two consecutive labels in the original 3m-label path. Then
alpha_loc=2m+1, beta_loc=m+1.

Because every pair of full atoms forms a forbidden lower tetra, any independent set can select at most one full atom. Hence at most m+1 endpoints in total, and at most all m middle labels; this gives alpha_loc≤2m+1. A path-independent subset may select both endpoints of one atom but cannot then select that middle; a group where the atom is not fully selected contributes at most one label, since the three labels are consecutive and the only independent pair of them is the atom endpoint pair. Thus beta_loc≤m+1.

The following explicit witnesses attain both bounds and BOTH omit local label 0:
* A_loc: take every middle, every second endpoint (3j+2), and the first endpoint of the last atom (3m−3). This has 2m+1 labels. Its compressed endpoint selection has only one consecutive triple at the end and hence no two disjoint adjacent pairs. Thus it contains no old-only lower tetra. Its only full atom is the last one, whose sole ear requires omitted label 0; no other ear is contained.
* B_loc: take every middle EXCEPT the last atom's middle, and both endpoints of the last atom. This has m+1 labels and no consecutive pair in the full local order. It contains only two endpoint labels total, hence no old-only lower tetra. Its only full atom's middle is omitted, so no ear is contained.

These prove the exact numbers without enumeration.

## 3. Physical repeated blocks and exact global independence

Apply the earlier fully proved coherent-block implantation on the fixed product-parabola surface (c6-nonumbilic-sphere-diagonal-model-local-transfer/proof.md Theorem B). Use k disjoint ordered blocks, common local u=0,...,3m−1 and the above heights z_u=h_u, centers T_b=2b+1. With a sufficiently small common positive rational epsilon use actual parameters
x=T_b+epsilon u,
y=(T_b+epsilon u)^3+epsilon^4(z_u−15 T_b² u^4)/(−18 T_b³).
Take the actual points (x,x²,y,y²) on the fixed surface. The prior theorem proves their three-coordinate projection (x,x²,y) is alternating; every intrablock lower tetra is exactly the prescribed local coherent lower catalog; there are no intrablock upper tetra; and every mixed tetra has exactly its ordinary lower/upper cyclic four-polytope facet status on the globally ordered labels. In brief the local residual under the cubic Taylor interpolant has nonzero y-derivative −18T³ and fourth Taylor coefficient 15T²; normalize local projection derivatives by epsilon,epsilon²,epsilon³ and height residual by epsilon⁴. The strictly positive fourth derivative of t^6 on positive t and confluent Vandermonde show all mixed five-determinants preserve their signs. Every five-point determinant is nonzero for sufficiently small epsilon. These are actual hull vertices: each has its own strictly exposing affine function induced by (x−x_i)²+(y−y_i)² on the surface.

The mixed lower tetra are exactly unions of two disjoint globally consecutive pairs; the mixed upper tetra are exactly the two global extreme endpoints together with one adjacent interior pair.

For any independent set in the full hull, two distinct blocks cannot each contain an internally consecutive selected pair: their union would be a mixed lower tetra. Thus all but at most one block contribute at most beta_loc=m+1 and the exceptional block at most alpha_loc=2m+1. This gives
alpha≤(k−1)(m+1)+(2m+1)=mk+m+k.

Conversely select A_loc in block 0 and B_loc in every other block. They are locally independent. No selected adjacent pair lies across block boundaries because EVERY block omits its first local label. All selected adjacent pairs therefore lie inside block 0 alone, so no mixed lower tetra is contained. The first global label is omitted, so no mixed upper tetra is contained. This gives exactly mk+m+k independent labels. Both inequalities close for every m,k≥2.

## 4. Exact rational inscribed transfer; explicit finite parameter choice

The earlier nonumbilic local transfer theorem (same proof.md Theorem A) transplants the whole generic finite oriented matroid to every arbitrarily small patch of every nonumbilic C² surface in S³. In particular it is realized physically on one fixed Clifford torus. For exact rational points use
c(s)=((1−s²−2s),(1−s²+2s))/(2(1+s²))
with ||c(s)||²=1/2, and take (c(x/B),c(y/B)) for one sufficiently large integer B. To see the full oriented-matroid convergence directly, put w=1/B. Apply the invertible affine coordinate map on each circle pair which converts difference/(2w) and minus (sum−1)/(2w²) to
x/(1+w² x²), x²/(1+w² x²)
on the first circle, and correspondingly y,y² on the second circle. These tend to the diagonal model; all finite nonzero determinant signs persist for sufficiently large B. The orientation of this affine coordinate map is common to all determinants.

Although the asymptotic construction already suffices, a deliberately conservative explicit integer denominator is available for every m,k, without searching epsilon. Let n=3m, K=2k, S=K+n+H+1, C=10^6 S^20. For each row of the diagonal model in epsilon-polynomial form, multiply by (18 T_b³)² to obtain integer coefficient polynomials in epsilon. Every entry among (1,x,x²,y,y²) has coefficient l1 norm at most C: x norm≤K+n, x² norm≤(K+n)², y norm≤(K+n)^3+(H+n^4+15K²n^4), y² norm≤the square of that bound, and the positive row multiplier is ≤324K^6. These elementary bounds are all dominated by C for S≥1. Every four- or five-row determinant polynomial has l1 norm≤120 C^5 by the determinant expansion. Its first nonzero integer coefficient has magnitude at least one. At epsilon=1/q with integer q=240 C^5+1, the total magnitude of subsequent coefficients after factoring the least power is <1/2. Thus the first nonzero sign (proved in the implantation theorem) is retained simultaneously for every projected and full basis, at this explicit rational choice.

Write x=X/D,y=Y/D with integer D=18 T_b³ q^4, X=18 T_b³ (T_b q+u)q^3, Y=18 T_b³ (T_b q+u)^3 q −(z_u−15T_b²u^4). All |D|,|X|,|Y| are bounded by C1=C q^4. For the above transformed torus coordinate row in w, multiply by positive R_x R_y, R_x=D²+X²w², R_y=D²+Y²w². The resulting integer polynomial row is
(R_x R_y, X D R_y, X² R_y, Y D R_x, Y² R_x).
All entries have l1 norm≤4 C1^4, so determinant coefficients have norm≤120(4 C1^4)^5. The constant determinant has the nonzero diagonal sign. Taking integer B=240(4 C1^4)^5+1 therefore gives an explicit rational torus realization for every m,k. These enormously conservative denominators are not efficiency claims; the small exact banks below use much smaller sufficient parameters.

## 5. Reproducible exact controls

The standalone checker verifies local blocks for m=2,3,4,5,6. It checks every projected and full basis, every lower tetra predicate, every atom-pair facet, and the exact ear-plus-old catalog. It exhaustively enumerates respectively 64,512,4096,32768,262144 local subsets to verify alpha_loc and beta_loc, also checking both explicit witnesses. Lower counts are 3,10,21,36,55 (old-only counts 1,6,15,28,45 and ear counts 2,4,6,8,10).

The full actual diagonal and rational Clifford torus controls are:
* m=3,k=2,N=18: q=10^20,B=10^50; 98 lower and 15 upper tetra; 3060 four-subset identities, 8568 lifted signs all preserved on sphere; exact alpha=11.
* m=4,k=2,N=24: q=10^22,B=10^55; 183 lower and 21 upper tetra; 10626 four-subset identities, 42504 lifted signs all preserved; exact alpha=14.
* m=3,k=3,N=27: q=10^20,B=10^50; 267 lower and 24 upper tetra; 17550 four-subset identities, 80730 lifted signs all preserved; exact alpha=15.

All 131802 global five-point determinants compared between actual rational diagonal and torus banks, no zero and one common orientation sign +1 in each. Every true sphere norm is checked exactly. The global independent witnesses are verified directly against every actual facet; the exact upper follows from the local proof. Run node check.js and compare control.json.

## 6. Published problem context and precise nonclosure

Dobbins–Lee, arXiv:2603.16298v1 (17 March 2026), §1.3 Question 1.3 asks for the optimal transversal ratios of simplicial polytopes and spheres in fixed dimension; §1.4 Conjecture 1.4 specifically proposes that in dimension four both suprema equal one. Their Theorem 1.1 settles dimensions at least five only. Their §1.3 identifies the previous cited 4-dimensional sphere lower bound as 4/7 (Novik–Zheng, arXiv:2407.19693v2 Theorem 5.5). Our family proves the stronger rigorous 4-dimensional polytopal lower bound of 2/3, even for actual rational inscribed polytopes on one fixed tame surface. It improves the lower bound established in our earlier physical block packets; it does NOT resolve Dobbins–Lee Conjecture 1.4 or the stronger original research question of sublinear/polynomially smaller independent sets. No claim of an independently verified latest literature record beyond these cited results is made.

The new general mechanism is to preserve a complete family of joins of endpoint pairs while raising intervening middle heights, instead of using isolated parity-tetra patterns. It yields an exact tunable family with two independent size parameters, not an observed trend from finite search.
