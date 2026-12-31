# Strict dimension spectrum for reciprocal-slope circle renormalizations

**Theorem (additional consequence of the attributed renormalization, not a new mode-locking result).** Consider the classical reciprocal-slope circle family with slopes \(a,1/a\), \(a>1\):
\[
 T_a(x)=
 \begin{cases} ax,&0\le x\le1/(a+1),\\
 1+(x-1)/a,&1/(a+1)\le x\le1,
 \end{cases}
 \qquad T_a(x+1)=T_a(x)+1 ,
\]
translated by a parameter c modulo one. Let \(d(a)\) denote the Hausdorff dimension of its irrational-rotation parameter set. Then \(d(a)\) is continuous and strictly decreasing on \((1,\infty)\), with
\[
 \begin{aligned}
 &\lim_{a\downarrow1}d(a)=1,\\
 &d(a)=\frac12+\frac1{\sqrt a}
       -\frac{\log a-2\gamma}{a}
       +O\!\left(\frac{(\log a)^2}{a^{3/2}}\right)
                          &&(a\to\infty),
 \end{aligned}                                          \tag{1}
\]
where \(\gamma\) is Euler's constant. In particular \(1/2<d(a)<1\) for each a, and it parametrizes those dimensions continuously and strictly as a increases.

The exact pressure formula specializes at \(a=2\) to the separate verified bound \(0.90<d(2)<0.92\) for the independently developed **physical C4 ordered angular-perturbation exceptional spectrum**. We do not assert that every \(a\ne2\) arises in the original physical ellipse model. The reciprocal-slope family, its exact parameter renormalization, rational parity and full-measure mode-locking are established in Karimov and Ibragimova, [arXiv:2612.47837v1](https://arxiv.org/abs/2612.47837), 30 December 2026, §4. Here we draw further dimension/pressure consequences of that published inverse-branch description. We make no originality claim for the underlying two-slope dynamics or generic countable conformal IFS dimension results.

## 1. The general signed-continued-fraction pressure

In the source's scaled translation \(t=(a+1)c\), on its base interval \([0,2]\), the inverse branches are \(t\mapsto\theta(n(a+1)+t)\) or its reflection about 1, where \(\theta(x)=x/(a+x)\), \(n\ge0\). Translating \(y=t-1\) yields on \(P=[-1,1]\)
\[
                 C^{(a)}_{j,\epsilon}(y)
                 =\frac{\epsilon a}{(a+1)j+y},
                 \qquad j\ge1,\quad\epsilon=\pm1.      \tag{2}
\]
For \(a>1\) these map P into P with disjoint compact child images separated by strict gaps: for positive sign they are
\([a/((a+1)j+1),a/((a+1)j-1)]\), separated because \(a+1>2\), and the negative images are their reflections. All branches are \(1/a\)-Lipschitz or better. The source's rotation-level inverse formulas are \(r\mapsto(n+r)/(1+2(n+r))\) and its reflection. Thus every irrational rotation parameter has an infinite branch address. Conversely a rational rotation at an infinite-address point can be inverse-reduced by replacing \(p/q<1/2\) with the fractional part of \(p/(q-2p)\), or first reflecting above \(1/2\). Its reduced denominator decreases, eventually reaching 0, 1 or \(1/2\). These are unique endpoint/middle parameters in the base interval, so all such rational infinite-address points belong to a countable collection of finite branch images of three points. Consequently the irrational parameters have the same positive Hausdorff dimension as the infinite-address set of (2). This also handles the accumulation point of the countable alphabet.

A branch has matrix \(\begin{pmatrix}0&\epsilon a\\1&(a+1)j\end{pmatrix}\). For a word w of length k the product has absolute determinant \(a^k\). Its lower row \((C_w,D_w)\) has \(C_w>0,D_w/C_w\ge a\), since appending a branch on the right replaces it by
\((D,\epsilon a C+(a+1)jD)\), whose ratio is at least \((a+1)-a/a=a\). Therefore
\[
 \begin{split}
 M_w(a)&=\sup_{y\in P}|(C_w^{(a)})'(y)|
             =\frac{a^k}{(D_w-C_w)^2},\\
 m_w(a)&=\inf_{y\in P}|(C_w^{(a)})'(y)|
             =\frac{a^k}{(D_w+C_w)^2},\\
 1\le \frac{M_w(a)}{m_w(a)}
      &\le\left(\frac{a+1}{a-1}\right)^2=:D(a),\qquad
                  M_w(a)\le a^{-k}.
 \end{split}                                           \tag{3}
\]
Here \(C_w^{(a)}\) denotes the composed map; the scalar \(C_w\) in the denominator is its lower-left matrix entry. In particular signs of all determinants and all actual derivatives have been accounted for by absolute values, but lower row entries themselves are positive.

Define for \(s>1/2\)
\[
 P_a(s)=\lim_{k\to\infty}\frac1k\log
                    \sum_{|w|=k} M_w(a)^s .           \tag{4}
\]
For completeness, the exact root characterization follows by the same elementary argument as the proved \(a=2\) case: the supremum weight sums are submultiplicative, the infimum sums are supermultiplicative, and they differ by at most the fixed distortion factor \(D(a)^s\). Thus the common limit exists, finite for \(s>1/2\) since the one-letter tails are comparable to \(j^{-2s}\). It is convex/continuous in s on this range and strictly decreases (each word contracts at most \(a^{-k}\)). As \(s\downarrow1/2\), the one-letter infimum sum diverges, hence \(P_a\to+\infty\). At \(s=1\) uniform distortion and some positive base gap imply a fixed positive fraction of length is lost at every cylinder generation: if the chosen base gap has length g, a parent loses at least fraction \(g/(2D(a))\). Thus \(P_a(1)<0\). There is a unique pressure zero in \((1/2,1)\).

For s above the zero, the countable cylinder cover has total s-content tending to zero. For s below the zero, some generation has infimum derivative powers summing to more than one; a finite subset of its words also does. A Bernoulli probability proportional to those infimum powers gives cylinder mass at most its length to power s times a constant. Uniform ratio (3) gives each child a fixed positive length fraction of its parent in this finite subsystem; stopping cylinders at radius r are pairwise disjoint and comparable to r, so any r-ball hits only a bounded number. This is the mass-distribution lower bound (non-atomic, so the removed countable rational parameters do not affect it). Therefore \(d(a)\) is precisely the unique zero of (4). This proof does not assume that countable image unions are closed or that every rational endpoint has a unique code.

## 2. A signed-continuant determinant makes pressure strictly monotone in the slope

Let \(\lambda=\sqrt a>1\) and \(u=\lambda+\lambda^{-1}>2\). Fix any word \(w=((j_1,\epsilon_1),\ldots,(j_k,\epsilon_k))\), the same word at every parameter. Its lower row recurrence can be written
\[
 D_0=1,\quad D_{-1}=0,\quad
 D_i=j_i(a+1)D_{i-1}+\epsilon_i a D_{i-2},\quad C_i=D_{i-1}.
\]
Normalize \(d_i=D_i/a^{i/2}\). It follows that
\[
 d_i=j_i u d_{i-1}+\epsilon_i d_{i-2},\quad
 M_w(a)=\frac1{Z_k(\lambda)^2},\qquad
 Z_k(\lambda)=d_k-\lambda^{-1}d_{k-1}.                  \tag{5}
\]
The denominator \(Z_k>0\) by (3). It is the determinant of a real tridiagonal matrix \(A_k(\lambda)\) with upper off-diagonal entries 1 and lower entries \(-\epsilon_{i+1}\), diagonal
\[
 h_i=j_i u\ (i<k),\qquad
 h_k=j_k u-\lambda^{-1}=j_k\lambda+(j_k-1)\lambda^{-1}.
\]
This is the elementary continuant recurrence in (5): at the final step the last diagonal is diminished by \(\lambda^{-1}\). In particular all off-diagonal entries remain fixed as λ changes, despite varying signs. The first \(k-1\) diagonals exceed 2, and the last is at least \(\lambda>1\).

We need an exact lower bound on its diagonal inverse entries. Every contiguous block determinant is positive, for instance by expanding its continuant from either endpoint: start with an endpoint diagonal \(>1\), and each subsequent ordinary interior diagonal \(>2\) keeps the recurrence ratio \(h\pm1/r>1\). For blocks ending at the possible smaller final diagonal, expanding from the left gives a positive final ratio \(>h_k-1>0\). In particular determinants of the left and right complementary blocks to any chosen diagonal index i are positive. Their endpoint inverse diagonal entries (at the edges adjacent to i) are reciprocals of the final ratios when expanding towards i, and lie in \((0,1)\): start at the far endpoint and expand through ordinary \(>2\) diagonals, or through the single \(>1\) endpoint if the block consists only of it. This proves the asserted signs even though the full tridiagonal matrix need not be symmetric.

Eliminating the disjoint left/right blocks by a Schur complement gives the remaining diagonal denominator \(h_i\) plus or minus each of at most two such endpoint inverse entries, according to the corresponding product of off-diagonal signs. The denominator is positive (ratio of positive determinants) and is at most \(h_i+2\). Consequently
\[
                   (A_k^{-1})_{ii}\ge 1/(h_i+2)>0.    \tag{6}
\]
This is also immediate from diagonal cofactors and the same determinant ratios, so no spectral positivity of a nonsymmetric matrix is being presumed.

Differentiate the determinant using its diagonal-varying coefficients. The cofactor derivative identity and (6) give
\[
 \frac{d}{d\lambda}\log Z_k(\lambda)
 =\sum_i h_i'(\lambda)(A_k^{-1})_{ii}
 \ge\sum_{i<k}\frac{j_i u'}{j_i u+2}
 \ge \frac{k-1}{2}\frac{u'}u .                          \tag{7}
\]
Here \(u'=1-\lambda^{-2}>0\), ordinary diagonals exceed 2, and we discarded only the nonnegative contribution of the last diagonal, whose derivative \(j_k-(j_k-1)\lambda^{-2}\) is positive. Integrating (7) from \(\lambda_1\) to \(\lambda_2>\lambda_1\) and using (5) gives for every word
\[
           M_w(a_2)\le M_w(a_1)(u_2/u_1)^{-(k-1)} .
\]
Sum the s-powers and take the pressure limit:
\[
                P_{a_2}(s)\le P_{a_1}(s)
                              -s\log(u_2/u_1),        \tag{8}
\]
a strict quantitative drop for every \(s>1/2\). In particular at \(s=d(a_1)\) the \(a_2\) pressure is already negative; its strictly decreasing s dependence forces \(d(a_2)<d(a_1)\). This proves strict parameter monotonicity rather than just individual-branch monotonicity, which is not enough for compositions with negative signs.

## 3. Continuity in the slope and the exponent

On any compact parameter range \(1<a_0\le a\le a_1\) and exponent range \(1/2<s_0\le s\le s_1\), every fixed finite word derivative extremum is continuous. Uniformly \(M_{j,\epsilon}(a)^s\le C j^{-2s_0}\) for a finite constant C, so finite-generation word sums converge uniformly by summable product majorants. The normalized logs of the supremum and infimum sums both are continuous. The exact pressure lies between them for every k, with difference at most \(s\log D(a)/k\), uniformly tending to zero on such rectangles. Thus \(P_a(s)\) is jointly continuous. Since at every fixed a its unique zero is strictly sign-changing in s, this joint continuity implies continuity of \(d(a)\) by the usual two-sided bracket argument. This also establishes that the strictly monotone dimension spectrum is not merely an ordering of incomparable finite-subsystem bounds.

## 4. Large-slope asymptotic through the second term

The one-letter derivative bounds from (3) are
\[
 \frac{a}{(a+2)^2j^2}\le m_{j,\epsilon}(a)
                    \le M_{j,\epsilon}(a)\le \frac1{a j^2}.
\]
Indeed \((a+1)j+1\le(a+2)j\) and \((a+1)j-1\ge a j\). Therefore, by the infimum/supremum inequalities for pressure,
\[
  \log\!\left(2\left(\frac{a}{(a+2)^2}\right)^s
                  \zeta(2s)\right)
       \le P_a(s)\le
  \log\!\left(2a^{-s}\zeta(2s)\right).                 \tag{9}
\]
At \(s=1/2+\kappa/\sqrt a\), the standard zeta expansion at its real pole, or the integral test for the leading term, gives both positive arguments in (9) tending to \(1/\kappa\). Since \(\kappa<1\) and \(\kappa>1\) give opposite pressure signs, this proves \(\sqrt a(d(a)-1/2)\to1\).

For the finer term set \(\varepsilon=d(a)-1/2\). At the zero of pressure, (9) says the upper logarithm is between zero and \(2d(a)\log(1+2/a)=O(1/a)\). Use the classical expansion
\(\zeta(1+2\varepsilon)=1/(2\varepsilon)+\gamma+O(\varepsilon)\);
this follows, for example, from subtracting the integral of \(x^{-1-2\varepsilon}\) from its series and differentiating the uniformly convergent sum near zero. Since \(\varepsilon\sim a^{-1/2}\), the upper logarithm is
\[
 -\log(\varepsilon\sqrt a)-\varepsilon\log a
                   +2\gamma\varepsilon+O(\varepsilon^2).
\]
Consequently \(\log(\varepsilon\sqrt a)=(-\log a+2\gamma)\varepsilon+O(1/a)\). First this shows \(\varepsilon\sqrt a-1=O((\log a)/\sqrt a)\). Substitute that into the right side and use \(\log(1+x)=x+O(x^2)\) to obtain
\[
 \varepsilon\sqrt a-1=\frac{-\log a+2\gamma}{\sqrt a}
                           +O((\log a)^2/a).
\]
This is the second expansion in (1). The distortion correction in (9) is only \(O(1/a)\) in the log, below the second-order term retained; no interchange of an infinite-word limit with an unbounded slope limit is assumed.

## 5. The parabolic limit \(a\downarrow1\): induced branches and full dimension

At \(a=1\) the formal branches (2) extend to \(C_{j,\epsilon}(y)=\epsilon/(2j+y)\). Their images tile P up to zero and adjacent endpoints, with disjoint interiors. The sole parabolic branch relevant to inducing is \(P_0(y)=-1/(2+y)\), fixing \(-1\). In the coordinate \(v=y+1\) it is \(v/(1+v)\); hence its k-th iterate is \(v/(1+kv)\) and its image intervals shrink to the point \(-1\).

Form the induced alphabet of maps \(P_0^k B\) for \(k\ge0\) and each original branch B other than \(P_0\). Their interiors are disjoint and their images tile P up to a countable set: the nonparabolic child intervals tile \(P\setminus P_0(P)\) up to endpoints, and their successive \(P_0^k\) images tile the successive shells \(P_0^k(P)\setminus P_0^{k+1}(P)\). At any fixed induced-word depth, the same property holds by composition; the sums of cylinder lengths are exactly 2, since the exceptional countable endpoints have zero length. These maps are actual finite words in the original alphabet and their original-word encodings are prefix-free (each induced letter ends at the first nonparabolic symbol), also for concatenations of a fixed induced length.

There is a uniform derivative ratio even at this parabolic limit **after inducing**. The matrix of \(P_0^k\) is
\(\begin{pmatrix}1-k&-k\\ k&1+k\end{pmatrix}\). If a previous induced product has lower row \(C,D\) with \(D/C\ge2\), appending \(P_0^k\) gives
\[
 C'=C+k(D-C),\quad D'=D+k(D-C),
\]
so \(D'/C'\ge1\), with the evident interpretation when C'=0 at the empty initial product. Appending a nonparabolic letter \(B=C_{j,\epsilon}\) then yields ratio \(2j+\epsilon/(D'/C')\ge2\): either \(j\ge2\), or \(j=1,\epsilon=+1\). Starting at the identity gives the same conclusion. Thus all induced words have sup/inf derivative ratio at most 9 by the Möbius formula.

Moreover the induced system uniformly contracts after two letters. For \(k\ge1\), the derivative of \(P_0^k\) on \(B(P)\) is at most \(1/(1+2/3)^2=9/25\), because any nonparabolic B has image \(y\ge-1/3\), and \(|B'|\le1\). For \(k=0,j\ge2\), \(|B'|\le1/9\). The only remaining letter, \(k=0,j=1,\epsilon=+1\), may have derivative supremum one, but its image lies in \([1/3,1]\); applying it twice has derivative supremum at most \(1/(2+1/3)^2=9/49\). Hence any two-letter induced word has supremum derivative at most \(9/25\), and a depth-h induced word at most \((9/25)^{\lfloor h/2\rfloor}\).

Since the induced depth-h cylinder lengths sum to 2 and distortion is at most 9, their infimum derivatives sum to at least \(1/9\). For any fixed \(0<s<1\), the sum of their s-powers is at least
\[
 \frac19\left((9/25)^{\lfloor h/2\rfloor}\right)^{s-1},
\]
which tends to infinity. Thus choose a finite set of induced words with the infimum-derivative s-power sum strictly greater than one. Each is a finite original word, and its map and derivative depend continuously on a near 1. The same finite strict inequality persists for a sufficiently close to 1 from above. At \(a>1\) their original prefix-free encodings give strictly disjoint physical parameter cylinder images. The finite subsystem mass-distribution lower bound therefore yields \(d(a)\ge s\) near \(a=1\). Since this holds for every s<1 and all dimensions are at most one, \(\lim_{a\downarrow1}d(a)=1\).

This limit argument is not based on extending a uniform contraction constant to the parabolic endpoint; we used a separately induced, uniformly controlled system there and a finite-subsystem perturbation back to \(a>1\).

The reciprocal-slope spectrum of this theorem concerns the parameter set of irrational rotations, not the invariant phase-circle measure. The independently established ordered near-uniform angular perturbation theorem uses precisely \(a=2\). Extending that *physical* derivation to other shapes/supports would require a fresh geometric argument; it is not inferred merely from the existence of the general auxiliary dimension law.

## 6. Additional exact slope-slice bounds

The same monotone word-derivative transfer operator as at \(a=2\) is
\[
(\mathcal L_{a,s}g)(y)=\sum_{j\ge1}
  \left(\frac{a}{((a+1)j+y)^2}\right)^s
  \left[g\!\left(\frac{a}{(a+1)j+y}\right)+
        g\!\left(-\frac{a}{(a+1)j+y}\right)\right].
\]
Its iterates on 1 are nonincreasing in y by (3). Therefore the outward-rounded grid method previously detailed for \(a=2\) applies without a new monotonicity assumption about arbitrary functions. For integer a and rational s, the grid weights are now \( (a G^2/((a+1)j G+2i-G)^2)^s\); destination grid numerators are \(Gd\pm aG^2\) over \(2d\). The uniform infinite-alphabet weight tail replacing equation (6) of the a=2 dimension proof is
\[
 \sum_{j>N} 2\left(\frac{a}{((a+1)j+y)^2}\right)^s
 \le \frac{2a^s}{(a+1)(2s-1)}((a+1)N-1)^{1-2s}.
\]
For \(s=A/B\), the upward-scaled bound is checked by raising to B against
\[
 \frac{S^B(2B)^B a^A}{((a+1)(2A-B))^B ((a+1)N-1)^{2A-B}}
\]
with \(S=10^8\), just as in the earlier certificate. All row products/divisions use outward integer rounding and exact grid floor/ceiling. This rigorously certifies finite infimum-sum lower and infinite supremum-sum upper bounds for additional sample slopes:
\[
 \begin{array}{c|c|c|c}
 a&\text{lower exponent}&\text{upper exponent}&\text{dimension bracket}\\\hline
 3&21/25&87/100&0.84<d(3)<0.87\\
 4&4/5&21/25&0.80<d(4)<0.84\\
 9&7/10&37/50&0.70<d(9)<0.74
 \end{array}
\]
Here every calculation uses \(G=128,N=256\). For \(a=3\), the 8-step lower integer result at y=+1 is 101870521 and the 8-step upper result at y=-1 is 98773305. For \(a=4\) the 5-step lower is 101701246, 3-step upper 97526344. For \(a=9\) the 2-step lower is 103594848, 1-step upper 98213555. All are compared to scale 100000000, with the upper bounds including the full infinite alphabet tail. The preceding a=2 bound was \(0.90<d(2)<0.92\). These are exact pressure sign certificates, not interpolation of numerical rotation plots; strict monotonicity and large/small-slope limits were proved analytically above and do not depend on these sample slices.
