# Eight-label true different-pair counterexample to any fixed finite common planar-projection cover

The preceding trigonometric macro theorem proves a planar even-bank graph cover for reciprocal contacts using the **same unordered local pair** at both macros. A natural but false strengthening would cover every different-pair product by the union of the even and odd planar projection graphs, or by a larger finite family of such projections fixed in advance. This packet supplies a small strict physical counterexample to that extension and its exact arbitrary-finite-direction scaling argument. It leaves bank-adaptive projections and genuinely different global methods open.

## 1. Exact local data and two strict opposite-parameter pairs

Use the following eight local labels, with axial coordinates as their names:
\[
\begin{array}{c|rrrrrrrr}
x&4&5&9&10&11&13&14&15\\ \hline
Y&14&148&-21&-154&-122&97&-27&-1\\
Z&-180&-703&-252&91&23&535&584&357 .
\end{array}
\]
At \(t_0=1/37\), use the exact heights from the preceding trigonometric physicalization
\[
           H_x(t)=x^2+(1-5t^2)Y_x/2-5t Z_x.
\]
The pair \(\{10,14\}\) is a genuine strict lower pair in H(t_0); the pair \(\{5,10\}\) is a genuine strict lower pair in H(-t_0). Subtracting the affine interpolant through each pair, the minimum residual over all six other local labels is respectively \(125779/5476>0\) and \(8831/6845>0\). These values are recomputed directly in the rational checker.

Choose the three local labels \(S=\{5,10,14\}\). Both of these different lower pairs belong to S. We next show that S is independent in **both** three-dimensional ordinary hull graphs \((x,x^2,Y_x)\) and \((x,x^2,Z_x)\), in a strong sense excluding even weak pair support.

## 2. Six small exact nonface certificates

For any scalar projected feature L, and putative supported pair a,b, eliminate the affine constant and the coefficient of x by interpolation through a,b. The residual two-vector at another label j is
\[
 R_j(a,b;L)=\left((j-a)(j-b),\;
       L_j-\frac{(b-j)L_a+(j-a)L_b}{b-a}\right).
\]
If there were any nonzero supporting affine functional through the pair in the ordinary lift \((x,x^2,L)\), orient its support score nonnegative at all labels. Its coefficients on x²,L would form a nonzero vector with nonnegative dot product at every residual R_j. (If both coefficients were zero, an affine linear function of x vanishing at two distinct coordinates would identically vanish.)

Thus a strictly positive combination of three residuals equal to zero, with those residuals spanning R², is an exact certificate of impossibility of any such weak support. The following six witness triples have this property. In each row the three coefficients are positive and multiply the listed residuals in the specified order:
\[
\begin{array}{c|c|c|c}
(a,b)&L&j_1,j_2,j_3&\text{positive weights}\\ \hline
5,10&Y&4,9,11&(4026/5,\ 8604/5,\ 342)\\
5,10&Z&4,9,11&(10062/5,\ 27258/5,\ 1622)\\
5,14&Y&4,13,15&(12682/9,\ 17900/9,\ 182)\\
5,14&Z&4,9,15&(8610,\ 10360,\ 12110)\\
10,14&Y&4,11,15&(16,\ 4275/2,\ 2181/2)\\
10,14&Z&4,9,13&(288,\ 11721/2,\ 31055/2).
\end{array}
\]
One convenient verification is that the three cyclic two-by-two determinants of each residual triple have the same nonzero sign; their absolute values are the weights, and the two-dimensional cofactor identity gives the exact dependence. Nonzero determinants also supply their spanning property.

Hence no pair among S lies in either projection hull graph, and the union of those two planar graphs does not cover the local product hyperedge formed by \(\{10,14\}\) at t_0 with \(\{5,10\}\) at −t_0.

## 3. True strict sphere tetrahedron

Use the rational trigonometric macro curve and identical local-template sphere formula of the preceding proof. For three macro half-angle parameters take \(u_A=0,\ u_B=1/t_0=37,\ u_C=1/2\). Their pair parameter \(\cot((b-a)/2)=(1+u_Au_B)/(u_B-u_A)\) is exactly \(t_0\). The local banks are precisely the table of §1, identically rotated into all three macro frames.

By the preceding product-sufficiency lemma, the four labels \(A_{10},A_{14},B_5,B_{10}\) form an actual strict exposed tetrahedron at all sufficiently small sphere perturbation scales. Here the checker independently uses the literal radius-\(\sqrt2\) rational chart formula with perturbation \(2^{-20}\), verifies all 24 points on that sphere, forms the affine support cofactor of the four specified contacts in ambient four dimensions, checks that it is nonzero (the contacts are affinely independent), and verifies every other label's score is strictly on the same side. This is a genuine physical facet of the full stock, not merely the first-order selector condition.

Selecting the same local subset S in each macro avoids the ordinary even and odd projection hull edges but still completely selects that actual tetrahedral facet. Thus the simple even+odd graph-cover extension fails for different local pairs even with identical physical child templates.

## 4. Arbitrary finite predetermined scalar projections

The same example defeats any finite nonzero directions \(d=(d_y,d_z)\) fixed **before** choosing the local micro feature bank, if the proposed cover uses all ordinary hull edges of \((x,x^2,d_yY+d_zZ)\) for those directions.

For arbitrary sufficiently small rational \(0<t'<t_0\), define
\[
     Y'_x=\frac{1-5t_0^2}{1-5t'^2}Y_x,\qquad
     Z'_x=\frac{t_0}{t'}Z_x .
\]
The actual local height formulas at +t' and −t' are exactly the former heights at +t_0 and −t_0, respectively, at every label:
\[
                H'_x(t')=H_x(t_0),\qquad
                H'_x(-t')=H_x(-t_0).
\]
Thus both strict local pair witnesses and their margins are unchanged. Place the two contacted trigonometric macros at half-angle parameters 0 and 1/t', keep the third at 1/2, and use the new common finite child template. At each fixed t' the same positive product theorem supplies the strict physical tetrahedron for sufficiently small perturbation; there is no assertion of a uniform perturbation scale as \(t'\to0\).

For any fixed direction d, its scalar projected feature on the new bank is \(L'_d=d_yY'+d_zZ'\). If \(d_z=0\), this is a nonzero scalar multiple of Y, so all Y nonface certificates remain valid by the invertible scaling in the third projection coordinate. Otherwise divide the projected feature by the nonzero scalar \(d_z t_0/t'\). Then it tends entrywise to Z as \(t'\downarrow0\), because the coefficient on Y tends to zero. Invertible scaling of an ordinary lift does not change its support-edge graph, even for a negative factor. The Z certificates have three cyclic residual determinants of one common nonzero sign, so they remain exact nonface obstructions throughout a sufficiently small open neighborhood of Z (the determinant formulas and cofactor identity are continuous and polynomial). The common finite collection of fixed directions therefore admits one sufficiently small positive t' at which S avoids **every** ordinary projection graph in that collection, despite still containing all four contacts of the same true different-pair physical facet in the respective two macros.

This excludes a fixed finite direction family chosen independent of the bank. It does not exclude choosing the projection directions adaptively from the local bank, taking a number of directions growing in some relevant way, or a completely different graph cover. The example is not a small independence-number construction for all facets; it identifies a specific failure of a plausible extension of the same-pair even-bank theorem.

## 5. Exact replay

The checker verifies the six table certificates from literal 2x2 determinants, both local strict pair margins, and the full actual supporting tetrahedron at three rational angle parameters \(t'=1/37,1/1024,1/1048576\). Each physical stock has 24 actual sphere points and all 20 outsider scores are strictly separated. The last stock at perturbation \(2^{-40}\) additionally verifies all three nonfaces for seven predetermined projection directions, including strongly anisotropic slopes; all 21 certificates are literal positive dependences of exact residual vectors. Together the three physical stocks have 12 true contacts and 60 strict outsider comparisons. The finite checks illustrate the arbitrary-finite-direction limit proof rather than replacing it.
