# C6: a five-label local gadget sharpens binary-block refinement to limiting ratio 2/5

This improves the constructive mechanism of proof.md and addendum-distance4.md. It uses a second small tangent-derivative perturbation, allowing five ordinary macro labels to force a descent rather than eight. The finite example has 160 rational sphere vertices with an exact upper bound 77 on independence. As before it is a positive result specifically about binary substitution, not an improvement over the unrestricted known four-dimensional sublinear-fraction construction.

## 1. Parameters and result

Fix integers r>=3, K=5r, and b divisible by four. As before take b separated blocks of K macro parameters
\[
t_i=t_0+2\arctan(\epsilon i/2),\quad i=0,\ldots,K-1,
\]
with rational quarter-turn-symmetric centers and sufficiently small rational epsilon. The macro count is \(m=bK\). The same inscribed curve and \(K_0=73/25\) are used. At local residues 0,...,4 modulo five assign
\[
(B_i)=(0,0,1/5,0,0),\qquad (C_i)=(13,0,0,0,-13).
\]
Use the tangent directions
\[
v_i(\epsilon)=u'(t_i)+\epsilon^2B_i u'''(t_i)
-\frac{\epsilon^3 C_i}{6K_0}(u''(t_i)+K_0u(t_i)).
\]
The curve has constant speed, so \(u'''(t)\cdot u(t)=0\): differentiate \(u''\cdot u=-K_0\) and use \(u''\cdot u'=0\). Thus all three terms are tangent. This direction differs from u' by O(epsilon²). After fixing epsilon choose a second sufficiently small rational eta and perform the same exact spherical binary split as in proof.md.

We will prove
\[
\boxed{\alpha(Q)\le m-b(r-2)+5},
\qquad N=2m.
\]
Thus the limiting ratio for fixed r is \( (1-(r-2)/(5r))/2=2/5+1/(5r)\); letting r grow approaches 2/5. For r=b=4 we have K=20, m=80, N=160, and \(\alpha\le77<80\). All statements about existence choose fixed finite b,r first, then epsilon, then eta; no exchange to a uniform simultaneous limit is asserted.

## 2. Old local facet signs with the added third derivative

For any same-block old tetra facet given by two disjoint consecutive-index pairs, use the same strict support trig polynomial \(F_\epsilon(t)=\prod_\ell\sin((t-t_{j_\ell})/2)=h_\epsilon-n_\epsilon\cdot u(t)\) from proof.md. Its nonnegativity on all macro points, strict outside the four roots, and affine independence of the four contacts were already established there. Put \(P(x)=\prod_\ell(x-j_\ell)\). Besides the value/derivative estimates previously used, differentiation three times gives
\[
F_\epsilon'''(t_i)=\epsilon P'''(i)/16+o(\epsilon).
\]
Indeed on the local coordinate t=t_0+epsilon x, \(16\epsilon^{-4}F_\epsilon(t_0+\epsilon x)\) converges with its first three x derivatives to P on any fixed bounded interval, by Taylor expansion of the four sine factors and \(t_j=t_0+\epsilon j+O(\epsilon^3)\). Evaluating at the moving root t_i gives the stated scaling. With \(h_\epsilon\to3/8\), \(F''_\epsilon(t_i)=O(\epsilon^2)\), and the exact derivative identities \(n_\epsilon\cdot u'=-F'_\epsilon\), \(n_\epsilon\cdot u'''=-F'''_\epsilon\), this yields
\[
\boxed{\lim_{\epsilon\downarrow0}\epsilon^{-3}n_\epsilon\cdot v_i(\epsilon)
=-\big(P'(i)+B_i P'''(i)+C_i\big)/16.}
\]
For every specified facet below, these right hand sides are nonzero, so their favored clone signs equal their limits for small epsilon, giving real strict lifted tetrahedra for sufficiently small eta (the same strict normal convergence argument as in proof.md).

## 3. Five labels force a descent

In a fully occupied five-index group, choose any one of the present clones at each position. A sequence of their +/- bits with no descent from plus to minus is monotone: k initial minuses followed by pluses, for some k=0,...,5.

Relative to its five consecutive local indices 0,...,4 (translation changes neither derivative expression evaluated at roots), consider the three old same-block facets 0123, 0134, 1234. Their predicted favored bit tuples are
\[
----,\quad --++,\quad ++++,
\]
respectively. These follow by direct substitution: \(P'(i)=\prod_{j\in F,\,j\ne i}(i-j)\) and \(P'''(i)=6(4i-\sum_{j\in F}j)\). On facet 0123 the middle index 2 has \(P'+(1/5)P'''=-2+12/5=2/5>0\), and on facet 1234 it has \(2-12/5=-2/5<0\); the endpoint C shifts give the other strict signs. On 0134 the four P' values are −12,6,−6,12, and adding C gives 1,6,−6,−1. Thus none involves equality.

These three forbidden lifted tuples cover all monotone five-bit choices: k=0,1 gives the all-plus tuple on 1234; k=2,3 gives --++ on 0134; k=4,5 gives all-minus on 0123. Therefore any fully occupied five-group in an independent subset must have a descent on one of its four internal adjacent pairs.

Next, for two same-block adjacent pairs (i,i+1),(j,j+1) with d=j−i>=6, the P' magnitudes are at least d(d−1), while \(|B_kP'''(k)+C_k|\le(12/5)(d+1)+13\). For d=6 the former is 30 and the latter 29.8, and the strict inequality only strengthens for larger d. Hence the favored tuple of this strict lifted tetrahedron is (+,−,+,−), the unperturbed alternating derivative signs. Two selected descents with starting positions separated by at least six local indices are forbidden.

Two fully occupied five-groups separated by at least one intervening group have descent starting positions separated by at least \(10-3=7\), contradiction. Thus the indices of fully occupied groups have diameter at most one, and there are at most two. Every microblock must have at least r−2 empty macro clusters. This conclusion continues to hold when arbitrary occupied clusters have both copies: choose one present copy for the argument, which is a subset of the alleged independent set.

## 4. All cross-block double-double pairs remain strict

The proof of section 4 of proof.md holds with the deviation of the split direction now O(epsilon²) rather than O(epsilon³). For clarity: fix two distinct block centers. The old bitangent normal \(n_0\) from \((1-\cos(t-a))(1-\cos(t-b'))\) has rank-three chord/tangent constraints uniformly conditioned as epsilon→0 for these distinct centers, so the perturbed chord/tangent orthogonal normal differs by O(epsilon²). At other macros in either endpoint block, the original bitangent gaps are Θ(epsilon²), and the relative gap error (normal change dotted with a displacement from the tied endpoint) is O(epsilon²)*O(epsilon)=O(epsilon³). At macros in any other block the old gaps have strictly positive limits. Thus all cross-block pairs have genuine old strict supporting normals perpendicular to their two split directions; after fixing epsilon, actual sufficiently small eta produces strict refined 2+2 facets. Finiteness of the chosen b and r makes all conditions simultaneous.

## 5. Same-block double-double pairs at distance at least five

Use the exact half-angle monic-quartic interpolation setup of addendum-distance4.md. At a root \(x_i=i\) the tangent equation now is
\[
F_\epsilon'(t_i)+\epsilon^2B_i F_\epsilon'''(t_i)
+\frac{\epsilon^3 C_i}{6K_0}(-F_\epsilon''(t_i)+K_0h_\epsilon)=0.
\]
Writing \(z=\epsilon x/2\) and \(D=1+z^2\), the normalized derivatives satisfy
\[
16\epsilon^{d-4}F_\epsilon^{(d)}(t)=(D\,d/dx)^d(P_\epsilon(x)D^{-2}),
\quad d=0,1,2,3.
\]
This follows iteratively from \(dx/dt=D/\epsilon\). Thus after scaling the tangent equations by \(16/\epsilon^3\), their limiting monic-quartic constraints are
\[
P(i)=P(j)=0,\quad
P'(i)+B_iP'''(i)+C_i=0,\quad
P'(j)+B_jP'''(j)+C_j=0.
\]
Writing d=j−i>=5, z=x−i, every monic quartic satisfying the values has the form
\[
P(x)=z(z-d)[z(z-d)+a z+b].
\]
Substituting the two derivative conditions gives
\[
a=\frac{12d(B_i-B_j)-(C_i+C_j)}{d^2+6(B_i+B_j)},
\qquad b=\frac{6B_i(a-2d)+C_i}{d}.
\]
The denominator is positive (all B are nonnegative), proving uniqueness of this monic limiting solution. Hence the four-dimensional finite coefficient system is invertible for sufficiently small epsilon and converges continuously to these coefficients, exactly as in the earlier addendum.

It remains to show strict positive values of P at every other integer local index. Write \(L(z)=az+b\) for the linear adjustment. The parameter pairs obey a useful disjoint-support condition: either B=0 and C∈{−13,0,13}, or B=1/5 and C=0.

- If both B are zero, then \(|a|\le26/d^2\le26/25=1.04\) and the endpoint values of L are \(C_i/d,-C_j/d\), each of magnitude <=2.6.
- If \(B_i=1/5,B_j=0\), then \(C_i=0\) and \(|a|\le((12/5)d+13)/d^2\le1\) for d>=5. One endpoint is \(b=(6/5)a/d-12/5\), of magnitude at most 2.64; the other is \(-C_j/d\), magnitude at most 2.6. The reverse case \(B_i=0,B_j=1/5\) has the same absolute estimates, directly from a and the endpoint formula \(L(d)=-(6B_j(a+2d)+C_j)/d\).
- If both B are 1/5, both C are zero and \(a=0,b=-12/5\).

Thus uniformly \(|a|\le1.04\), and the absolute values of both endpoint adjustments are <=2.64. For integer 1<=z<=d−1, \(|L(z)|\le2.64<d-1\le |z(z-d)|\); the adjustment cannot change the negative bracket sign. For an integer outside [0,d] at distance w>=1 from the nearer endpoint, \(|L(z)|\le2.64+1.04w<6w\le w(d+w)=z(z-d)\). The bracket remains positive. This proves the strict positivity of P at all other integer positions.

By continuity, the finite epsilon trig polynomial is strictly positive at every other local macro point, and converges to \(\sin^4((t-t_0)/2)\) away from that compressed block, giving strict positive gaps to all other blocks. The four affine-linear contact/tangent equations in the five trig coefficients have rank four because their normalized submatrix on the four lower-order coefficients is invertible. Thus the chord plus the two split directions have rank three. The same exact support-and-convergence mechanism proves every such same-block distance-at-least-five pair yields a genuine strict 2+2 facet after sufficiently small eta.

## 6. Global count and finite geometry

Any doubled macro clusters lie in one block by section 4. By section 5 their local indices have diameter at most four, so there are at most five doubled macros globally. Every compressed block has at least r−2 empty macro clusters by section 3. Counting a subset as m minus empty plus doubled yields \(\alpha\le m-b(r-2)+5\). The rationality and option of further generic rational sphere perturbations, preserving every specified strict facet, are exactly as in proof.md.

In the finite instance b=r=4, K=20, choose the four quarter-turn centers and the rational small scales given in results-five.json, with the tangent directions above. The accompanying replay instantiates every vertex rationally and literally tests all relevant old supports, local sign patterns, and actual strict tetrahedral facets at eta. It certifies the asserted low independence bound independently of any floating-point solver or asymptotic extrapolation.

This remains a one-stage partial-substitution construction, not an established iterative multiplicative improvement. Its constant 2/5 architecture rate is weaker than the known global dimension-four shrinking fraction, but gives a more restrictive near-curve mechanism with a nontrivial full-independence bound and explicit local unsatisfiable occupancy constraints.

