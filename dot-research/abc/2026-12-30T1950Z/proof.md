# A4/A5 — Four-dimensional angular-margin directed gap: sharp three-by-three layered template near \(0.39315\)

The fully directed shared-site high-angular-margin theorem guarantees LP integrality at margin \((\sqrt{97}-5)/12\simeq.40407148\) or more in every dimension. The earlier explicit three-dimensional lower family reaches margins strictly below \(1/3\). This establishes a much stronger directed lower bound in **dimension four**, and proves the exact supremal margin of a natural seven-label layered incidence template. It must not be confused with either the three-dimensional lower bound or the now separate exact true-relative-Euclidean-margin threshold.

## 1. Exact result and model

Use original nonzero shared stations \(p_i=v_i/r_i\), \(\|v_i\|=1,r_i>0\), at one origin and unit costs. Service \(i\to j\) iff \(v_i^\top v_j>r_j/(2r_i)\). Every ordered comparison has angular margin at least \(\gamma>0\) in the normalized dot-threshold sense. In this note the seven roles are one top label \(P\), three intermediate labels \(B_i\), and three bottom labels \(S_i\) (\(i=1,2,3\)). The inverted radii are equal within each triple and satisfy \(r_P>r_B>r_S>0\). The service matrix, in that order, is
\[
 \begin{pmatrix}
1&1&1&1&0&0&0\\
0&1&0&0&0&1&1\\
0&0&1&0&1&0&1\\
0&0&0&1&1&1&0\\
0&0&0&0&1&0&0\\
0&0&0&0&0&1&0\\
0&0&0&0&0&0&1
\end{pmatrix}.
\tag{1}
\]
No pair within an intermediate or bottom triple serves another; each intermediate serves the two bottom labels other than its corresponding index. The top is mandatory and serves the three intermediates only.

**Theorem.** The exact supremum of possible normalized angular margins for template (1), allowing arbitrary Euclidean dimension with its equal-within-group radial sizes, is
\[
             \boxed{\gamma_0=(\sqrt{19}-2)/6}
                       \simeq .3931498239234457 .
\tag{2}
\]
Every \(0<\gamma<\gamma_0\) can be realized in dimension four with finite positive radial ratios. No valid realization of this template can attain \(\gamma_0\) or exceed it, even in higher dimension. Its true covering prices are always integral 3 and fractional \(5/2\), gap \(6/5\).

Consequently, for the fully directed angular-margin model allowing dimension four or greater, the universal LP-integrality threshold is at least \(\gamma_0\) (with strict-subthreshold counterexamples) and at most \((\sqrt{97}-5)/12\), by the earlier theorem. The unresolved interval is now approximately \([.393149824,.404071484]\) in those dimensions. We give no corresponding new fixed-three-dimensional lower margin: this construction uses two extra transverse coordinates and a second common axis.

## 2. Four-dimensional realizations up to the supremum

Choose orthonormal axes \(e_0,e_1\) and let \(u_1,u_2,u_3\) be a regular unit triangle in the perpendicular two-dimensional plane, so \(u_i^\top u_j=-1/2\) when \(i\ne j\). For parameters \(p,\lambda\in(0,1)\) set \(s=\sqrt{1-p^2}\), \(h=\sqrt{1-\lambda^2}\), and
\[
 \begin{aligned}
 v_P&=e_0,\\
 v_{B_i}&=p e_0+s\lambda e_1-sh u_i,\\
 v_{S_i}&=-p e_0+s\lambda e_1+sh u_i.
 \end{aligned}
\tag{3}
\]
All have norm one, and the actual dot products are
\[
 \begin{aligned}
 v_P^\top v_{B_i}&=p,\quad v_P^\top v_{S_i}=-p,\\
 v_{B_i}^\top v_{B_j}&=v_{S_i}^\top v_{S_j}
            =p^2+s^2(3\lambda^2/2-1/2) \quad(i\ne j),\\
 v_{B_i}^\top v_{S_j}&=-p^2+s^2(1/2+\lambda^2/2) \quad(i\ne j),\\
 v_{B_i}^\top v_{S_i}&=-p^2+s^2(2\lambda^2-1).
 \end{aligned}
\tag{4}
\]

For \(1/3<\gamma<\gamma_0\), first put \(p=\gamma\) and choose the provisional
\[
            \lambda^2=\frac{1-\gamma-\frac32\gamma^2}
                                  {\frac32(1-\gamma^2)}.
\tag{5}
\]
This lies strictly between zero and one. At (5), within-group off-diagonal dots in (4) are \(1/2-\gamma\); the two positive cross dots per intermediate are
\[
                     5/6-\gamma/3-2\gamma^2>\gamma
\tag{6}
\]
by (2); and the corresponding missing cross dot is
\[
                 1/3-4\gamma/3-2\gamma^2<-\gamma
\tag{7}
\]
because \(\gamma>1/3\). Increase \(p\) slightly above \(\gamma\) and decrease \(\lambda\) slightly below the value needed for the within-group bound at this new \(p\). Strictness of (6)-(7) and continuity allow this while preserving both strict cross inequalities. All desired limiting sign dots now have strict slack; the two axial signs from the top have slack as well.

Choose finite positive radial ratios \(r_B/r_P\) and \(r_S/r_B\) sufficiently small. Every required forward service threshold equals half its small target/source ratio plus \(\gamma\), approaching \(\gamma\); the forward nonservice threshold approaches \(-\gamma\). The reverse thresholds tend upwards without bound, so all requested reverses are negative with margin. Within equal-radius groups the negative threshold is exactly \(1/2-\gamma\), and self service margin is \(1/2\). Thus (4) with the strict slack realizes (1) at margin at least \(\gamma\), with no zero radius or infinite scale actually used. For any \(0<\gamma\le1/3\) one may simply take a realization at any larger margin in \((1/3,\gamma_0)\). Strict slack permits rational unit direction and finite-radii approximations.

## 3. Exact upper bound for the whole template, not only the regular construction

Suppose **any** actual unit directions in any dimension realize (1), with common intermediate radius \(r_B\) and common bottom radius \(r_S\). We need only reject \(\gamma\ge\gamma_0\). Set \(a=r_B/r_P\in(0,1)\), \(b=r_S/r_B\in(0,1)\), and \(w=v_P\). For clarity \(a,b\) here are radial ratios, not the margin itself.

Let
\[
 \bar B=\frac13\sum_i v_{B_i},\qquad
 \bar S=\frac13\sum_i v_{S_i}.
\]
Since both triples are internally neither at equal own radii, their mutual dots are at most \(1/2-\gamma\), giving
\[
             \|\bar B\|^2,\|\bar S\|^2\le R:=(2-2\gamma)/3.
\tag{8}
\]
The top-to-intermediate positive requirements and top-to-bottom negative requirements give
\[
       w^\top\bar B\ge p_0:=\gamma+a/2,\qquad
       w^\top\bar S\le-q_0,\quad q_0:=\gamma-ab/2.
\tag{9}
\]
Both \(p_0,q_0>0\) at \(\gamma\ge\gamma_0\): indeed each top-to-intermediate service is one-way, and each designated positive intermediate-to-bottom service is one-way, so their respective small ratios \(a,b\) are at most \(1/R_1\), where \(R_1=2\gamma+\sqrt{1+4\gamma^2}>1\) and \(R_1^2>2\) in this margin range. In particular \(ab/2<1/4<\gamma_0\). Alternatively the case \(q_0\le0\) is directly incompatible with these two one-way ratio requirements.

The positive cross dot average satisfies
\[
 C:=\frac16\sum_{i\ne j}v_{B_i}^\top v_{S_j}\ge\gamma+b/2>\gamma.
\tag{10}
\]
Using \(\sum_i(v_{B_i}-\bar B)=\sum_i(v_{S_i}-\bar S)=0\), expand its numerator as
\[
 6\bar B^\top\bar S-\sum_i(v_{B_i}-\bar B)^\top(v_{S_i}-\bar S).
\]
Cauchy--Schwarz on the centered triples gives
\[
 C\le \bar B^\top\bar S+
             \frac12\sqrt{(1-\|\bar B\|^2)(1-\|\bar S\|^2)}.
\tag{11}
\]
Decompose the two means into their \(w\)-axis and perpendicular parts. From (9), with \(p_0,q_0>0\),
\[
 \bar B^\top\bar S
 \le -p_0q_0+\sqrt{(\|\bar B\|^2-p_0^2)(\|\bar S\|^2-q_0^2)} .
\]
Combine this with (11) and use Cauchy--Schwarz on the two nonnegative scalar pairs. Then use the arithmetic--geometric mean inequality and (8):
\[
 \begin{aligned}
 C
 &\le-p_0q_0+\sqrt{
    (\tfrac12+\tfrac12\|\bar B\|^2-p_0^2)
    (\tfrac12+\tfrac12\|\bar S\|^2-q_0^2)}\\
 &\le\tfrac12+\tfrac14(\|\bar B\|^2+\|\bar S\|^2)
                  -\tfrac12(p_0+q_0)^2\\
 &\le\tfrac12+\tfrac12 R-2\gamma^2
       =5/6-\gamma/3-2\gamma^2 .
 \end{aligned}
\tag{12}
\]
The last inequality uses \(p_0+q_0=2\gamma+a(1-b)/2>2\gamma\). Nonnegativity of the square-root terms follows from the actual dot and norm constraints; no dimensional assumption or regular orientation enters the argument.

Combining (10)-(12) forces
\[
               12\gamma^2+8\gamma-5<0.
\]
Its positive root is exactly (2), proving the required strict upper bound for the entire specified template. The algebra explains why the symmetric four-dimensional construction is a limiting optimum: centered-vector correlations attain the natural upper mean geometry while the axial terms approach \(p_0=q_0=\gamma\) as both radius ratios decrease. The conclusion is scoped to the full table (1) with equal within-group radii; it does not exclude another directed incidence pattern from exceeding this margin.

## 4. Literal rational four-dimensional bank at \(\gamma=.393\)

For any rational \(t\), write \((C(t),D(t))=((1-t^2)/(1+t^2),2t/(1+t^2))\). Define
\[
 (p,s)=(C(q_0),D(q_0)),\quad
 (\lambda,h)=(C(q_1),D(q_1)),
 \qquad q_0=660105956/10^9,\quad q_1=543815331/10^9
\]
and use the three rational azimuth unit directions
\[
      u_i=(C(t_i),D(t_i)),\qquad
      (t_1,t_2,t_3)=(0,1732050808/10^9,-1732050808/10^9).
\]
Use the standard coordinate axes in (3), with \(u_i\) occupying the third and fourth coordinates. The inverted radii are
\[
                      (10^{12},10^6,10^6,10^6,1,1,1).
\]
All directions and original stations are exact rational, distinct and nonzero. The independent exact replay finds the literal matrix (1), with minimum normalized angular margin over all 49 ordered comparisons
\[
       \frac{70532426122923686332879}{179467484143334242000000}
                       >.393 .
\]
It also directly verifies all 49 original-space squared-distance comparison signs at the actual original stations \(p_i=v_i/r_i\), rather than relying only on the dot reduction.

## 5. Exact LP gap and arithmetic controls

The top label is mandatory because no different candidate serves it. Once selected it covers all three intermediate targets but no bottom target. Every other candidate serves at most two of the three bottom targets, so at least two additional selected candidates are necessary; two distinct intermediates suffice. Thus integer cost is 3.

The primal fractional solution \(x_P=1,\ x_{B_i}=1/2,\ x_{S_i}=0\) has cost \(5/2\) and covers every target. The dual \(y_P=1,\ y_{B_i}=0,\ y_{S_i}=1/2\) is feasible at the same value: the top candidate has dual load 1, an intermediate candidate serves exactly two positive-dual bottom targets, and a bottom candidate serves only itself. Fractional price is \(5/2\), gap \(6/5\).

The companion standalone BigInt replay verifies 49 ordered angular margins, all 49 original-space squared-distance signs, all 127 nonempty integral selection subsets, 14 literal LP primal/dual constraints, and four exact rational mean/centered-array inequality controls for the displayed geometry. It brackets the template root by \(0.3931498239<\gamma_0<0.3931498240\) using the exact quadratic inequality. The proof of template optimality in section 3 is independent of these finite controls.

This result advances the directed angular-margin frontier in dimensions at least four. It does not resolve the angular-margin transition in dimension three or the unrestricted A4 single-source integrality gap.
