# One infinite rational stock with four fixed strict ordinary balls whose cap triangles never extend to a same-vertex triangulation

## Theorem

There is an infinite sequence of distinct rational points in R³, with the first eight specified integers and every finite prefix in ordinary and lifted affine general position, and four fixed ordinary open balls such that for every prefix N≥8 these four balls realize the same four strict three-point traces of the original eight labels. The corresponding four geometric cap triangles in the parabolic lift cannot be simultaneously faces of ANY triangulation on that prefix's own N lifted vertices. No regularity needed. Every proper subset of the four requested triangles DOES extend to a regular triangulation on the same prefix, so the obstruction remains minimal as a four-request family for all N. Thus adding arbitrarily many real ordinary sites does not rescue same-vertex triangulation extension. No claim about allowing additional Steiner vertices after choosing the stock. This does not imply a twelve-hit witness for H(16,3); the open cap-extremal problem remains distinct.

An explicit actual rational N=16 stock is provided below and independently verified at both primes (all 6188 five-augmented determinant tests separately nonzero at each) with exact strict sphere powers. Uniform sign control and an infinite generic rational choice give the general theorem, not extrapolation of that finite control.

## 1. Original eight integer sites and the fixed four balls

Use the previous tiny counterexample coordinates
 0=(2,-3,-3), 1=(-3,3,-4), 2=(-2,-2,3), 3=(3,4,3),
 4=(-1,0,0), 5=(2,0,2), 6=(2,0,-1), 7=(-1,-1,-1).
The matching required by four trace triangles is e=04,15,26,37. The tiny packet already enumerates exact all35 traces, proves the strict support boundary F=0127 forces 4-simplex U=01237, whose inner tetra R=0137 has no compatible opposite-side maximal simplex. It uses the five exact Radon rows summarized below. We retain that contradiction uniformly while adjoining new points.

Keep three previous balls unchanged:
 T=046: center(13/4,3,-13/4), R²=303/8.
 T=026: center(8,-20,0), R²=877/2.
 T=347: center(-5/2,15/4,7/4), R²=265/8.
Each originally has strict powers, and all exclude point5 strictly (powers at5 respectively −1/4, −3/2, −5/4).

Replace ball T=135 by the FIXED new ball center c=(0,9,2), squared radius 85+1/2048=174081/2048. The sphere through old point5 with this center and squared radius85 has powers
 (-88,4,-41,50,-1,0,-9,-25)
 on labels0,…,7. Increasing squared radius by the fixed delta=1/2048 therefore includes exactly labels1,3,5 strictly, others unchanged negative. The new ball remains bounded and nonempty.

The new rational points have the form
 q(t)=(2+t, t², 2+t³), with t∈[1/2048,1/1024].
Set epsilon=1/1024. For sphere through point5,
 ||q(t)-c||²−85=4t−17t²+t⁴+t⁶>3t≥3/2048>delta.
Thus every q(t) strictly outside the new 135 ball, with uniform margin independent of count. The other three unchanged balls strictly exclude all q(t) by explicit polynomial interval certificates in §2. Consequently the four balls are fixed once and for ALL prefixes, not resized per N.

## 2. Uniform polynomial geometric signs and preservation of the obstruction

Use augmented lift V(x)=(x,||x||²,1), and determinant ordering with a four-tuple facet J followed by one vertex. The only new-coordinate variable in these determinant computations is q(t), whose lifted components are polynomials of degree≤6. For a polynomial P(t)=Σ a_j t^j with first nonzero coefficient a_k, the exact sufficient interval sign test
 |a_k| > Σ_{j>k} |a_j| epsilon^{j−k}
 implies sign on every 0<t≤epsilon equals sign(a_k). The verifier computes all listed coefficients by exact symbolic integer/rational determinants and verifies this inequality. No sample fitting or rounding.

Boundary J=F=(0,1,2,7) determinant against V(q(t)) is
 4078+733t+696t²+361t³−5t⁴−5t⁶ >0.
This is the original same strict inner side as all old nonboundary labels. Hence F remains a strict supporting tetrahedral hull facet even after adding arbitrarily many q(t); no new label lies on its hyperplane.

Inner tetra R=(0,1,3,7) determinant against q(t) is
 188+349t+794t²−1571t³−153t⁴−153t⁶ >0.
This is the original opposite side to forced U=01237's extra label2 (det −7886). The old signs remain strict, so R stays an inner ridge. (Its original positive labels4,5,6 have det294,188,3524.)

The previous shared blocker B on labels (0,1,2,5,6,7) is the Radon row with negative pair26, positive side0157. Replace label5 by q(t). Signed cofactors on ordered labels (0,1,2,q(t),6,7), as degree≤6 polynomials, have exact coefficient lists from constant to t⁶:
 at 0: (660,−340,470,70,−50,0,−50);
 at 1: (174,−36,−332,−62,−40,0,−40);
 at 2: (−1752,−197,−14,−749,−55,0,−55);
 at q: (2950);
 at 6: (−4078,−733,−696,−361,5,0,5);
 at 7: (2046,1306,572,1102,140,0,140).
All signs uniform (+,+,−,+,−,+), so actual affine Radon dependence has pair26 opposed to four labels (0,1,q(t),7). This relation exists independently for EVERY new point. Any simplex containing those four positives is incompatible with the required edge26. In particular both candidates F+q(t) and R+q(t) contain them, and are forbidden in any triangulation containing our four required trace-triangle edges.

For the fixed three old balls, their powers on q(t) have coefficient lists (constant to t⁶):
 046: (−1/4,5/2,5,−21/2,−1,0,−1);
 026: (−3/2,12,−41,−4,−1,0,−1);
 347: (−5/4,−9,13/2,−1/2,−1,0,−1).
All strictly negative by the same interval test. Thus all new labels strictly outside all four fixed balls and trace sets unchanged.

Recall the five original Radon rows block original competitor cells 01247,01257,01267 and 01347,01357,01367 (01257 and01357 share row B). Old rows are unchanged with extra sites. Now EVERY newly possible F-neighbor simplex obtained by adding one new q(t) is also blocked by its replaced row B. Hence boundary F in any same-vertex geometric triangulation containing the four required pair edges still forces U=01237. Its inner ridge R=0137 still requires an opposite-side neighbor. Every original alternative (extra4,5,6) is blocked as before, and all added points are on that opposite side yet every R+q(t) forbidden by the same replaced row. Contradiction for every prefix of any size. There is no assumption that new points are inside the original convex hull (they are paraboloid extreme); the preserved actual global supporting signs are what matter.

## 3. Infinite rational sequence in general position and same four requests

The fixed rational interval (1/2048,1/1024) contains infinitely many rational parameters. The curve q(t) is not contained in a nontrivial affine hyperplane of R³ because its coordinate functions together with constant span degrees0,1,2,3. Its parabolic lift is not contained in a nontrivial affine hyperplane of R⁴: an affine form a·q(t)+b||q(t)||²+c has leading t⁶ coefficient b, so if identically zero first b=0, then a=0,c=0 by the preceding independence. Thus each actual original-space affine hyperplane through three previous points and each lifted affine hyperplane through four previous lifted points meets the parameter curve in only finitely many values. The original eight stock is GP, and at each next insertion choose a distinct rational parameter in the same interval avoiding these finitely many forbidden roots and any previous value. This recursively constructs a single infinite rational sequence all finite prefixes affine-GP in both senses. Equivalently avoid all augmented five-row hyperplanes including the pole; the image curve is nondegenerate in homogeneous lift, so each forbidden determinant is a nonzero polynomial. No measure-zero heuristic needed. Every one of its prefixes retains the same fixed four balls and the same forced ridge obstruction by the uniform certificates.

## 4. Proper subsets of four remain coherent even after new vertices

We must not assume all original hull edges remain hull edges when adding paraboloid sites. The exact certificate separately checks that every nonmatching edge occurring in those four trace triangles is still an original hull edge of the enlarged stock, because at least one old tetrahedral hull facet containing it remains strictly supporting. Specifically choose supporting facets:
 edge02→0123; edge06→0136; edge13→0123; edge34→1234;
 edge35→2345; edge46→1346; edge47→1247.
For each facet all original outside signs are strict and uniform as checked. The oriented determinant against each new q(t) has strict original inside sign by interval polynomial dominance. For the special edge35 its chosen facet2345 contains old point5, so the polynomial's constant term is zero; the first-order leading coefficient318, oriented inside, strictly dominates all higher terms (coefficients (0,318,−196,−178,46,0,46)). Thus that facet survives too. All seven nonmatching pairs remain actual hull edges for every prefix, not merely compatible geometric segments.

The four original matching difference directions remain linearly independent (their original exact determinant −19338); any subset inherits independence. Each proper subset of the four requests uses at most3 of these matching edges. The general matching theorem in R⁴ says at most three independent matched pairs always jointly occur in some regular triangulation of ANY affine-GP convex stock (proof via peeling, no closed core because ≤6 labels at most one six-circuit). Every new parabolic point is an extreme vertex. Thus for each prefix, any proper subset of the four traces has all required matching edges simultaneously regular, and all its other edges are surviving hull edges. The earlier cap-edge extension equivalence for actual strict cap triangles makes the triangles themselves faces of that same triangulation. This explicitly preserves minimality for all N, not only the original eight.

## 5. Exact N=16 instance, native controls and scope

For a simple concrete N=16 stock take precisely eight additional t values (8,9,10,11,12,13,14,15)/16384. They lie in [1/2048,1/1024] and are distinct. The independent finite checker constructs all16 rational points and verifies all C(17,5)=6188 augmented determinant subsets including ordinary pole nonzero separately modulo 1,000,000,007 and 1,000,000,009. All fixed-ball exact Fraction signs verified: the minimum positive/negative absolute power for the new 135 sphere is1/2048, and other balls have strict recorded rational margins. This explicit N=16 geometry inherits our uniform forced-ridge contradiction and proper-subset coherence theorem.

The polynomial checker independently computes all determinant, cofactor, ball, and surviving-facet signs symbolically over rationals with epsilon=1/1024. Large coefficient fractions retained as raw exact strings. The sequence proof remains independent of the small N=16 control. This eliminates even a nonregular same-vertex triangulation representation for the full strict three-point ball traces at every size N≥8, including the critical C5 N=16. It does not imply H(16,3)=12 (that would need no safe five-set, a separate trace-hitting problem), and does not claim any bound on Steiner completions or the global omission constant.
