# C6: a four-time joint divided-difference obstruction on five ordered labels

This is a new necessary temporal geometry condition, strictly stronger than the repeated-edge-span condition of c6-temporal-path-nonrealizability. It holds for arbitrary unequal abscissa spacing and arbitrary increasing parameter times. Its proof couples several divided differences from one height bank.

## Theorem

Let \(x_0<x_1<x_2<x_3<x_4\) be any real abscissas and let
\[
H_i(v)=x_i^2v^2+\beta_i v+\gamma_i
\]
with arbitrary real \(\beta_i,\gamma_i\). Write a lower hull path as the increasing list of its strict lower-hull vertices, using the usual strict edges (no other site on the supporting line). It is impossible to have the following four consecutive *observed* path states, at any real parameters \(v_1<v_2<v_3<v_4\):
\[
0234,\quad014,\quad034,\quad0124.
\]
Extra unobserved switches or hull states between these four parameters are permitted. In fact the proof remains valid in larger banks, provided all named active labels are strict lower-hull vertices at the indicated times and the long edges 02,14,03,24 are strictly exposed at their corresponding times. Additional labels need not participate.

This word has all its nonadjacent edges distinct: only 02 at the first time, 14 at the second, 03 at the third, and 24 at the fourth. Hence it satisfies the repeated-edge-span exclusion condition. Moreover for each fixed triple a<b<c of the five labels, the individually required positive sign of the chord residual at b (whenever ac is the strict hull edge) occurs at most once; required negative signs (whenever b is strict active) occur at disjoint times. A separate strictly concave quadratic with its prescribed leading coefficient can realize these signs for each triple independently. Indeed if a positive time is prescribed, center a narrow positive interval at that time, excluding all other observed times; if none is prescribed, take a strictly negative concave quadratic. Thus the individual sign tests pass but the common coefficients are impossible.

## Proof

For the four distinct labels 0,1,3,4 take the third divided difference
\[
L(v)=\sum_{i\in\{0,1,3,4\}}w_i H_i(v),
\qquad
w_i=\frac{1}{\prod_{j\in\{0,1,3,4\},\,j\ne i}(x_i-x_j)}.
\]
The signs of these weights, in their increasing-index order, are −,+,−,+. The functional annihilates all polynomials of degree at most two in x; this follows, for example, by taking the top-degree coefficient in the Lagrange interpolation formula on four distinct nodes. Therefore \(L(v)\) is affine in v, with its v² coefficient exactly zero. Subtracting any affine function of x from the heights at an observed time leaves L unchanged.

Write the four successive positive label gaps as
\[
a=x_1-x_0,\quad b=x_2-x_1,\quad c=x_3-x_2,\quad d=x_4-x_3.
\]
We show four sign implications.

### Path 034 always gives L>0

Subtract the affine line through labels 0 and 3. The new heights of 0,3 are zero. Label 1 lies strictly above that line because 03 is a strict lower-hull edge. Label 4 also lies strictly above its extension because 4 is a strict lower-hull vertex to the right of the edge (equivalently strict slope increase for active 0,3,4). Both remaining weights w_1,w_4 are positive, hence L>0.

### Path 014 always gives L<0

Subtract the affine line through labels 1 and 4. The new heights of 1,4 are zero. Label 3 lies strictly above the line of the strict lower edge 14, and label 0 lies strictly above its extension by strict convexity of active 0,1,4. Both remaining weights w_0,w_3 are negative, hence L<0.

### Path 0234 gives L>0 whenever b(a+b)>=c(c+d)

Subtract the line through 0 and 2. Thus H_0=H_2=0 in these new temporary heights. Strict edge 02 gives H_1>0; the strict convex slopes of the active labels 0,2,3,4 imply H_3>0 and
\[
H_4>\frac{x_4-x_2}{x_3-x_2}H_3=\frac{c+d}{c}H_3.
\]
Consequently
\[
L=w_1H_1+w_3H_3+w_4H_4
> w_1H_1+\left(w_3+w_4\frac{c+d}{c}\right)H_3.
\]
To check the coefficient of H_3, calculate
\[
\frac{-w_3}{w_4}
=\frac{(x_4-x_0)(x_4-x_1)}{(x_3-x_0)(x_3-x_1)}
=\frac{(a+b+c+d)(b+c+d)}{(a+b+c)(b+c)}.
\]
All denominators are positive. The numerator of the difference \((c+d)/c-(-w_3)/w_4\), on multiplying by \(c(a+b+c)(b+c)\), is exactly
\[
(c+d)(a+b+c)(b+c)-c(a+b+c+d)(b+c+d)
=d\,[b(a+b)-c(c+d)].
\]
Thus the assumed gap inequality makes the coefficient nonnegative. The w_1H_1 term is strictly positive, so L>0 also at equality of the two gap products.

### Path 0124 gives L<0 whenever c(c+d)>=b(a+b)

The reflected argument is identical; explicitly subtract the line through 2 and 4, giving H_2=H_4=0. Strict edge 24 gives H_3>0. Strict convexity of active 0,1,2 gives H_1>0 and
\[
H_0>\frac{x_2-x_0}{x_2-x_1}H_1=\frac{a+b}{b}H_1.
\]
Hence
\[
L=w_0H_0+w_1H_1+w_3H_3
<\left(w_0\frac{a+b}{b}+w_1\right)H_1+w_3H_3.
\]
The ratio \(w_1/(-w_0)=(x_3-x_0)(x_4-x_0)/[(x_3-x_1)(x_4-x_1)]\). The numerator of the difference \((a+b)/b-w_1/(-w_0)\), on multiplying by \(b(b+c)(b+c+d)\), is
\[
(a+b)(b+c)(b+c+d)-b(a+b+c)(a+b+c+d)
=a\,[c(c+d)-b(a+b)].
\]
The assumed inequality therefore makes the first displayed coefficient nonpositive; w_3 H_3<0 gives L<0 even at equality.

### Contradiction

Always L(v_2)<0 and L(v_3)>0 from paths 014 and 034. If \(b(a+b)\ge c(c+d)\), then also L(v_1)>0. A real affine function cannot have sign pattern +,−,+ at three increasing points. If \(c(c+d)\ge b(a+b)\), then L(v_4)<0 and the last three signs are −,+,−, equally impossible. One inequality must hold, including the equality case. This proves the theorem without any assumption on schedule spacing or general position beyond the stated strict named vertices/edges. \(\square\)

## Consequence for three observed states

The same proof gives a useful necessary kind of abscissa-spacing constraint even on just three states: if 0234,014,034 occurs in that order, then necessarily \(b(a+b)<c(c+d)\); if 014,034,0124 occurs in that order, then necessarily \(c(c+d)<b(a+b)\). The four-state word imposes both, and no spacing can satisfy them. These inequalities are strict, and they can be used as exact additional tests in searches for geometric path systems.

## Scope and independent replay

The theorem identifies a linear-in-time divided difference jointly controlled by several different triple constraints; testing each triple separately can never find this obstruction. It does not claim a complete temporal characterization or a stronger asymptotic geometric independent-number lower bound.

The independent rational replay checks both gap-product identities for arbitrary rational positive gaps, explicitly builds height configurations in all four path cones and recovers the literal strict lower hull, checks the required signs and opposite-case counterconfigurations, and checks every single-triple prescribed sign against an explicit concave quadratic with arbitrary rational observed times. The signs/identities, not a numerical LP failure, give the theorem.
