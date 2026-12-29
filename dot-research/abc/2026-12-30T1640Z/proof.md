# A5 — True relative Euclidean margin: exact two-radius reduction and four-count characterization

This continues the shared-station geometry model, but replaces the normalized angular margin by a multiplicative margin on the true physical distance. It gives an exact finite characterization for arbitrary \(n\), plus closed scalar inequalities in all aligned regimes and in all even-cardinality mixed regimes. The proof is independent of the preceding angular-margin theorem except for a short rank-one comparison rederived here. A four-site rational obstruction shows that direct reuse of an aligned angular hard example would be wrong.

## 1. Relative physical requirements

Let \(n\ge3\), \(0<\varepsilon<1\), \(R\ge1\). Prescribe positive radii \(r_i\) with spread \(\max r_i/\min r_i\le R\). A shared station is \(p_i=r_i v_i\), \(\|v_i\|=1\); the origin is common. A directed positive relationship now requires
\[
 \|p_i-p_j\|\le (1-\varepsilon)r_i,
\]
and a directed negative relationship requires
\[
 \|p_i-p_j\|\ge (1+\varepsilon)r_i.
\]
Thus this is a true Euclidean relative margin referred to the source radius, not the angular margin of the earlier result. Both constraints imply strict signs of the original closer-than-origin comparison. Joint Euclidean dimension is unrestricted but we insist on distinct stations.

Put
\[
 \alpha=2\varepsilon-\varepsilon^2,\qquad
 \beta=2\varepsilon+\varepsilon^2.
\]
For a pair, if the ratio of the larger to smaller radius is \(q\ge1\), the extreme both and neither thresholds for its unit-direction dot product are
\[
 U(q)=\frac{q+\alpha/q}{2},\qquad L(q)=\frac{1/q-\beta q}{2}.
 \tag{1}
\]
Indeed, squaring the two positive-distance requirements individually gives \(g_{ij}\ge[r_j/r_i+\alpha(r_i/r_j)]/2\) for a positive direction and \(g_{ij}\le[r_j/r_i-\beta(r_i/r_j)]/2\) for a negative direction. Since \(0<\alpha<1\), the larger positive threshold is the one with \(r_j/r_i=q\); the smaller negative threshold is the one with \(r_j/r_i=1/q\). A one-way relationship can only point toward the smaller radius. Its interval is
\[
 [ (1/q+\alpha q)/2,\ (q-\beta/q)/2],
\]
which is nonempty exactly when \(q\ge (1+\varepsilon)/(1-\varepsilon)\); interval intersection with \([-1,1]\) is understood. The reversed one-way relationship is impossible.

A table is pairwise admissible if each unordered pair's requirements can be met by distinct points at those two prescribed radii, considered alone. We ask for joint feasibility of **every** pairwise-admissible table on **every** bank with the spread bound. For \(1\le R\le2-\varepsilon\), the complete interval \([L(q),U(q)]\) lies in \([-1,1]\) for \(q\in[1,R]\). In fact \(U(q)\le1\) iff \(q\le2-\varepsilon\), while \(L(q)\ge-1\) iff \(q\le1/\varepsilon\), and \(2-\varepsilon\le1/\varepsilon\). At equal radii \(U(1)<1\), since \(\varepsilon<1\), so equal-radius pairs remain distinct.

If \(R>2-\varepsilon\), the universal guarantee already fails on the three-station sub-bank with two radii equal to 1 and one equal to \(R'=2-\varepsilon>1\): require both across groups and neither within the two small-radius stations. All pairs are individually feasible; across groups the dot product is forced to 1, so all directions coincide, contradicting the within-group bound \(L(1)<1\). Additional labels can be attached with arbitrary locally feasible pair requirements (e.g. neither), without fixing the contradictory subset. In fact the same obstruction applies already at \(R=2-\varepsilon\). We keep the inclusive endpoint \(R\le2-\varepsilon\) in the algebraic test below for convenient notation.

## 2. General exact matrix endpoint reduction

Consider any symmetric unit-diagonal matrix whose independent off-diagonal entries are in (1), with the corresponding pairwise ratio. For fixed radii, every matrix in the interval box is a convex combination of its vertices (each pair independently chooses \(L\) or \(U\)); hence all matrices are PSD if and only if all literal corners are PSD.

**Two-radius reduction.** All such interval matrices on all banks \(r_i\in[1,R]\) are PSD if and only if this holds when every \(r_i\) belongs to the two-element set \(\{1,R\}\).

Necessity is immediate. For sufficiency, fix a literal corner choice, labeling each pair by a fixed choice of \(L\) or \(U\). Suppose a bad bank has an interior radius value \(r\in(1,R)\) shared by a nonempty group \(I\). Move this whole group together while keeping every other radius fixed. Restrict its new radius \(t\) to the closed interval \([l,h]\) between the nearest fixed **distinct** radius values below and above \(r\), including 1 and \(R\) as artificial boundaries. On the full closed interval neither order relative to a fixed outside radius changes (ties at the endpoints cause no discontinuity). Within-group ratios remain 1, so the internal and external Gram blocks remain fixed. By the homogeneous form of (1), the moved matrix is
\[
 G(t)=\begin{pmatrix}A&V(t)\\V(t)^\top&B\end{pmatrix},
 \qquad V(t)=tP+t^{-1}Q,
 \tag{2}
\]
with fixed real rectangular matrices \(P,Q\), of either sign. Here \(A\) is the block of the moving group and \(B\) is the fixed-outside block. If the outside group is empty the entire matrix is constant with all radii equal; moving all to 1 finishes this case.

If both endpoint matrices \(G(l),G(h)\) were PSD, then \(B\succeq0\); the Moore–Penrose Schur criterion says
\[
 V(l)\ker B=V(h)\ker B=0,\qquad
 A\succeq V(l)B^\dagger V(l)^\top,\quad
 A\succeq V(h)B^\dagger V(h)^\top.
\tag{3}
\]
For completeness, the range condition follows by testing a vector in \(\ker B\) against arbitrary moving-group vectors and scaling it; under this condition the block diagonalization follows by subtracting \(V B^\dagger\) times the second block. If \(l<h\), the two functions \(t,t^{-1}\) have linearly independent evaluations at \(l,h\), so (3) forces \(P\ker B=Q\ker B=0\), which preserves the range condition throughout the interval.

Set \(s=t^2\). The matrix
\[
 V(t)B^\dagger V(t)^\top
  =sPB^\dagger P^\top+s^{-1}QB^\dagger Q^\top
      +PB^\dagger Q^\top+QB^\dagger P^\top
\tag{4}
\]
is Loewner convex as a function of the positive scalar \(s\): the first term is linear, the second has a PSD coefficient and convex function \(1/s\), the last terms are constant. Thus throughout the interval it is bounded above by the linear interpolation of its two endpoint values, which are each bounded by \(A\). Equations (3)-(4) would give \(G(t)\succeq0\) throughout, contrary to the bad interior matrix. Therefore at least one endpoint is bad. Move the **whole** group to such a bad endpoint. This either merges it into another group or makes it an endpoint group at 1 or \(R\), reducing the number of distinct interior radius values by one. Iterate finitely many times until every radius equals an endpoint. This produces a bad two-radius matrix with the same fixed corner choices, proving the reduction.

The proof works generally for ratio-dependent lower/upper endpoints that, in each fixed order region, have the form \(a t+b/t\) while moving a whole equal-radius group. It respects singular outside blocks and endpoint collisions. Arbitrary additive constants in the ratio laws would require a separate argument; this reduction does not merely assume that the previous angular-margin interval has the same form.

## 3. Exact four-count test for the physical model

Write
\[
 L_1=L(1),\quad U_1=U(1),\quad L_R=L(R),\quad U_R=U(R),
 \qquad a=1-L_1>0,
\]
and define
\[
 \begin{aligned}
 h_0&=(L_1-U_1+L_R-U_R)/4,\\
 h_1&=(L_1+U_1+L_R+U_R)/4,\\
 h_2&=(L_1-U_1-L_R+U_R)/4,\\
 h_3&=(L_1+U_1-L_R-U_R)/4.
 \end{aligned}
\tag{5}
\]

For \(1\le R\le2-\varepsilon\), \(h_0<0,h_1>0,h_2\ge0\). The first sign follows from \(U(q)-L(q)>0\). The difference \(U(q)-L(q)=[(1+\beta)q-(1-\alpha)/q]/2\) increases for \(q\ge1\), proving the \(h_2\) sign. For \(h_1\), \(L_1+U_1=1-\varepsilon^2>0\); \(L_R+U_R=[(1-\beta)R+(1+\alpha)/R]/2>0\). This last assertion is obvious for \(\beta\le1\); for \(\beta>1\) the numerator after multiplication by \(2R\) decreases with \(R\), so evaluate at \(R=2-\varepsilon\), where \(U_R=1\) and \(L_R>-1\) because \(2-\varepsilon<1/\varepsilon\).

For a fixed two-radius bank and any test vector \(x\), the worst choice of interval entry is \(L\) when \(x_ix_j\ge0\), \(U\) when \(x_ix_j<0\). Use \(\sigma_i=\operatorname{sign}(x_i)\in\{-1,1\}\), arbitrarily when zero, and \(\tau_i=1\) at radius 1, \(-1\) at radius \(R\); if \(R=1\), assign either formal radius label. Let \(J\) be the ones vector and \(\sigma\tau\) denote coordinatewise product. The sign-conjugated worst matrix (conjugation by diagonal signs) is exactly
\[
 H=aI+h_0 JJ^\top+h_1\sigma\sigma^\top+h_2\tau\tau^\top
       +h_3(\sigma\tau)(\sigma\tau)^\top.
\tag{6}
\]
Indeed the four off-diagonal entries, according as signs and radius labels agree or differ, are respectively \(L_1,-U_1,L_R,-U_R\); (5) is their four-character expansion. The diagonal is 1 by the choice of \(a\).

It is enough to verify matrices (6) for all sign and radius assignments: any negative quadratic of any corner would have a weakly lower one for the sign-corner corresponding to its actual test-vector signs. Necessity for the robust PSD property is immediate, since sign-conjugating a literal corner does not change PSD. This reasoning is about PSD of all corner matrices, not an assumption that their negative eigenvectors necessarily have prescribed signs.

Group the labels by the four pairs \((\sigma,\tau)=(+,+),(+,-),(-,+),(-,-)\). Let their sizes be \(n_1,\ldots,n_4\ge0\), summing to \(n\). Each group contributes an orthogonal zero-sum subspace with eigenvalue \(a>0\). On the remaining group-constant space, use coordinates \(s_g\) equal to the sum of entries on each nonempty group. If \(\sigma_g,\tau_g\) are its corresponding signs, its quadratic matrix has size at most 4:
\[
 C_{gh}=\mathbf1_{g=h}\frac{a}{n_g}
      +h_0+h_1\sigma_g\sigma_h+h_2\tau_g\tau_h
      +h_3\sigma_g\tau_g\sigma_h\tau_h.
\tag{7}
\]
Empty groups are omitted.

**Exact theorem.** For \(n\ge3,0<\varepsilon<1\) the universal shared-site joint realization property is equivalent to the following test:
- \(1\le R\le2-\varepsilon\);
- every (7), for all nonnegative integer quadruples summing to \(n\), is PSD.

There are \(\binom{n+3}{3}\) quadruples and no PSD matrix of order greater than 4. This is a finite exact criterion for the model parameters, including odd \(n\) and all real \(R,\varepsilon\) in scope.

To prove the realization equivalence, if all interval matrices are PSD then choose for each pair its both endpoint \(U\), neither endpoint \(L\), or a feasible intermediate dot product for the single direction. The latter lies between \(L\) and \(U\): its lower threshold is at least \(L\), its upper threshold at most \(U\). A PSD unit-diagonal matrix gives unit directions in dimension at most \(n\). The pair inequalities are exactly the squared true-distance inequalities, and distinctness follows from \(U_1<1\) and differing radii.

Conversely if an interval matrix is not PSD (already at an endpoint bank by the reduction), take an actual negative test vector \(x\). Replace the pair requirements by neither for equal signs of \(x_i,x_j\), both for opposite signs, with any choice when a coordinate is zero. Every pair is individually feasible for \(R\le2-\varepsilon\). Every realizing Gram matrix would have its quadratic on \(x\) bounded above by the corresponding sign-corner quadratic, which is at most the original negative value. This is impossible. Beyond the cap use the three-station contradiction in section 1. This proves the exact universality statement, not only robust PSD of abstract matrices.

## 4. Closed formulas in the aligned regime: all parities

When \(h_3\le0\), let
\[
 b=h_1+h_2,\quad d=-(h_0+h_3),\quad \delta=n\bmod2.
\]
The exact criterion (within the radius cap) simplifies to
\[
 \boxed{\ d\left[\frac n a-\frac{b\delta^2}{a(a+bn)}\right]\le1.\ }
\tag{8}
\]
Indeed for the actual worst sign-corner quadratic we use \(w=|x|\ge0\), \(W=J^\top w\). Since \(|(\sigma\tau)^\top w|\le W\),
\[
 w^\top Hw\ge
 a\|w\|^2+h_1(\sigma^\top w)^2+h_2(\tau^\top w)^2-dW^2.
\tag{9}
\]
Reverse either sign vector as needed so its sum is at least \(\delta\); this does not change the outer products in (9). Set \(z=(h_1\sigma+h_2\tau)/b\). The identity
\[
 h_1\sigma\sigma^\top+h_2\tau\tau^\top-bzz^\top
    =h_1 h_2(\sigma-\tau)(\sigma-\tau)^\top/b\succeq0
\]
and the rank-one inverse formula give, for \(M=aI+h_1\sigma\sigma^\top+h_2\tau\tau^\top\),
\[
 J^\top M^{-1}J
 \le \frac n a-\frac{b(J^\top z)^2}{a(a+b\|z\|^2)}
 \le \frac n a-\frac{b\delta^2}{a(a+bn)}.
\]
Here \(J^\top z\ge\delta\), \(\|z\|^2\le n\), and inverse Loewner order reverses positive-definite order. The matrix \(M-dJJ^\top\) is PSD exactly when \(dJ^\top M^{-1}J\le1\), by congruence with \(M^{-1/2}\). Thus (8) is sufficient for (9) for every nonnegative \(w\), hence for every original Gram quadratic.

It is necessary by taking \(\sigma=\tau\) balanced (sizes \(\lfloor n/2\rfloor,\lceil n/2\rceil\)). Then \(\sigma\tau=J\) and both inverse bounds are equalities. This is an actual instance of (6); failure makes it non-PSD, which implies a pairwise-valid hard table by section 3. For even \(n\), (8) becomes the scalar \(a+n(h_0+h_3)\ge0\). For odd \(n\) it retains the exact finite parity correction.

## 5. Closed mixed formulas for even cardinality

Suppose \(h_3\ge0\). Then \(M=aI+h_1\sigma\sigma^\top+h_2\tau\tau^\top+h_3(\sigma\tau)(\sigma\tau)^\top\) is positive definite, and \(H=M+h_0 JJ^\top\) is PSD precisely if \((-h_0)J^\top M^{-1}J\le1\).

If \(n\equiv0\pmod4\), \(J^\top M^{-1}J\le n/a\). Equality is attained by all four group sizes \(n/4\); all three character vectors are orthogonal to \(J\). Hence the exact criterion is
\[
 \boxed{a+n h_0\ge0\quad(n\equiv0\!\!\!\pmod4).}
\tag{10}
\]

If \(n\equiv2\pmod4\), at least one of the three sums \(J^\top\sigma,J^\top\tau,J^\top(\sigma\tau)\) is a nonzero even integer, of magnitude at least 2. Otherwise the inverse Hadamard transform of the four counts would make all counts \(n/4\), impossible. Let \(h_*=\min(h_1,h_2,h_3)\). By retaining just the nonzero-sum character and its nonnegative coefficient,
\[
 J^\top M^{-1}J
 \le\frac n a-\frac{4h_*}{a(a+nh_*)},
\]
using monotonicity of \(h/(a+nh)\) for \(h\ge0\). This holds even when \(h_*=0\).

It is attained exactly by choosing four group sizes \(k+1,k+1,k,k\) for \(n=4k+2\), assigning the two large groups the same sign of a character attaining \(h_*\), and the two small groups the opposite sign of that character. Then that character has sum \(\pm2\), the other two have sum zero. The other two character columns are also orthogonal to the first character: the inner product of distinct character columns is the sum of the remaining character. Thus they do not affect the inverse on the span of \(J\) and the first character. The exact criterion is
\[
 \boxed{\ (-h_0)\left[\frac n a-\frac{4h_*}{a(a+nh_*)}\right]\le1
 \quad(n\equiv2\!\!\!\pmod4).}
\tag{11}
\]
For \(h_3=0\), (8), (10), (11) agree in their common even cases. Odd \(n\) with \(h_3>0\) is fully decided by the four-count test (7); we do not claim a closed scalar formula in that remaining regime.

## 6. Exact distinction from the angular model: four mixed sites

Take \(n=4,R=23/20,\varepsilon=1/8\). Formula (5) gives
\[
 a+4h_0=-709/58880<0,\qquad
 a+4(h_0+h_3)=197/14720>0.
\tag{12}
\]
In particular \(h_3>0\). Every aligned two-group sign/radius split, of any size (including a missing group), has PSD Gram matrix: in the signed form \(\sigma=\pm\tau\), the \(h_3\) term joins \(h_0\), and \(H\succeq[a+4(h_0+h_3)]I\). But with all four group sizes equal to 1, \(J\) is a negative-eigenvalue direction of (6). The literal radii are \((1,R,1,R)\), the sign groups are \((+,+,-,-)\), and the interval corner Gram is
\[
 \begin{pmatrix}
1&16607/58880&79/128&2491/3680\\
16607/58880&1&2491/3680&79/128\\
79/128&2491/3680&1&16607/58880\\
2491/3680&79/128&16607/58880&1
\end{pmatrix}.
\]
With \(x=(1,1,-1,-1)\), its exact quadratic is \(-709/14720\). Require neither within sign groups and both across signs; every pair meets its own relative physical distance inequalities by the displayed endpoint values, but a joint Gram would make this negative quadratic even smaller or equal. Thus balanced sign groups need not align with radius groups. The example is a concrete obstruction to transplanting the angular endpoint alignment directly into true relative Euclidean margin.

## 7. Independent exact replay and limitations

The attached BigInt rational replay checks:
- 141 parameter banks with \(n=3,\ldots,14\); all 36,480 corresponding four-count matrices; 106 independent closed-form comparisons (70 aligned, 36 even mixed); 35 odd mixed finite-test banks.
- 3,721 literal interval-cube corners across 94 binary-radius banks, independent of the four-count compression; bad-bank search stops once it has a witness. All 5,400 literal interval corners across 108 three-radius banks in two safe parameter controls.
- 175 exact Schur convex-chord checks with moving equal-radius groups and direct rational block inversions (including PSD of the chord minus the value).
- The exact four-station negative quadratic (12), every aligned split's positive definiteness, 12 literal true squared-distance margin comparisons, and nine beyond-cap three-site hard witnesses.

All matrix validity decisions use exact Schur elimination; no floating eigenvalue choices are used. The general proof also handles singular external blocks via (3), which these direct invertible replay controls are not meant to replace.

This theorem concerns the true multiplicative distance margin with a single shared origin and freely chosen unit directions. It does not claim an analogous endpoint law for a physical additive length clearance, an unequal source/target bank, or the full minimum-incidence-dimension problem of A5.
