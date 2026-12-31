# Hausdorff dimension of the exceptional ordered-displacement spectrum

**Theorem.** Consider the irrational-rotation parameter set of the two-slope lift
\[
 T(x)+c,\qquad T(x)=2x\quad(0\le x\le1/3),\qquad
 T(x)=(1+x)/2\quad(1/3\le x\le1),\qquad c\in[0,1],
\]
with degree-one periodic extension. Let \(\mathcal I\) be its irrational rotation parameters. Under the independently developed strict physical C4 ordered angular-displacement law, this is the exceptional nonplateau parameter set (up to countably many rational singleton/endpoints and a smooth change of variable on each strip). Its Hausdorff dimension is the unique root \(s_*\) of an explicit signed-continued-fraction pressure:
\[
                      \boxed{\,0.90<s_*<0.92\,}.       \tag{1}
\]
For matrices \(M_{\epsilon,j}=\begin{pmatrix}0&2\epsilon\\1&3j\end{pmatrix}\), \(j\ge1,\epsilon\in\{-1,+1\}\), and matrix products over words w of length k with lower row \((C_w,D_w)\), the pressure is
\[
  \mathcal P(s)=\lim_{k\to\infty}\frac1k
       \log\sum_{|w|=k}
             \left(\frac{2^k}{(D_w-C_w)^2}\right)^s,\qquad s>1/2 .
 \tag{2}
\]
It exists, is finite and continuous, strictly decreases, and has its unique zero in \((1/2,1)\). The explicit tighter bounds (1) are certified by integer outward-rounded transfer-operator calculations, including the infinite alphabet tail. In particular the exceptional physical spectrum has positive fractal dimension strictly less than one, despite having zero length.

**Literature and contribution scope.** The parameter renormalization used here is explicitly attributed to Karimov and Ibragimova, [arXiv:2612.47837v1](https://arxiv.org/abs/2612.47837), submitted 30 December 2026, §4, Lemma 4.1 and equations (4.7)–(4.8). That work already proves full-measure completeness of the staircase for reciprocal slopes. We use its verified inverse-branch description, not claim it as new. Here we give the additional matrix pressure characterization, an elementary separation/infinite-alphabet proof of its dimension interpretation, a sharper exact uniform derivative ratio for this specialization, validated numerical bounds, and their transfer to the actual independently established ordered C4 coefficient. No claim of bibliographic priority for general countable-IFS dimension theory is made.

## 1. From the published renormalization to a signed continued-fraction system

Use the source's parameter rescaling \(t=3c\), with \(R(t)\) its rotation number, defined also on the real lift and satisfying \(R(t+3)=R(t)+1\). On \(t\in[0,2]\) the strictly monotone parameter law covers rotations in \([0,1]\); the remaining part of a parameter period is an integer plateau. The source proves for \(\theta(x)=x/(2+x)\) the inverse-branch relation
\[
 R(\theta(x))=\frac{R(x)}{1+2R(x)}\quad(x\ge0),\qquad
                   R(2-t)=1-R(t).
\]
Consequently the preimage pieces of its interval \([0,2]\) are given by
\[
 B_{n,+}(t)=\frac{3n+t}{2+3n+t},\qquad
 B_{n,-}(t)=2-B_{n,+}(t),\qquad n\ge0 .
\]
Between these pieces lie rational plateaus (and the middle singleton of rotation \(1/2\)); this is exactly the source's §4 description. For a point entering branch \(B_{n,+}\), its rotation is
\[
             \frac{n+r}{1+2(n+r)},\qquad r=R(t),
\]
and for the reflected branch it is one minus this value.

Translate coordinates \(y=t-1\) so the interval is \(P=[-1,1]\). After writing \(j=n+1\), the same set of branches becomes
\[
             C_{j,\epsilon}(y)=\frac{2\epsilon}{3j+y},
             \qquad j\ge1,\ \epsilon=\pm1 .             \tag{3}
\]
Their compact images are disjoint with strict gaps. For positive sign the image is
\([2/(3j+1),2/(3j-1)]\); successive positive intervals are strictly separated because \(2/(3(j+1)-1)<2/(3j+1)\). The negative intervals are their reflections, with no shared point across the two signs. Each maps P into P and is Lipschitz at most \(1/2\), since \(3j+y\ge2\). This is a countable system with the open set condition on the interior of P and, more strongly, disjoint closed child intervals. The accumulation point zero is not inside any first-level child; allowing its countable finite-image accumulation set would not change dimension.

Let \(K_\infty\) be the points with an infinite branch address; the intervals along an address are nested with diameters tending to zero, so every infinite address determines a unique point. Every irrational parameter has such an address: otherwise some finite inverse iteration leaves the child union and enters a rational gap or the middle rational point. Also its inverse parameter remains irrational, since each rational-rotation input to a branch gives a rational-rotation output by the preceding formula.

Conversely an infinite-address point of rational rotation has an inverse itinerary of rational rotations. For a reduced \(0<p/q<1/2\) on a positive branch, inversion sends the rotation to the fractional part of \(p/(q-2p)\), with denominator at most \(q-2p<q\). For \(p/q>1/2\), first reflect to \((q-p)/q\) and use the same denominator descent. Thus every rational itinerary reaches 0, 1 or \(1/2\) after finitely many inverse steps. Within the source's base interval \([0,2]\) these three rotations occur only at its left endpoint, right endpoint, and middle point, respectively (the integer plateaus outside it and the even-denominator singleton theorem). These are three individual points, and their possible finite branch images form a countable set. The middle point cannot itself have an infinite branch address. Hence irrational parameters and \(K_\infty\) differ by at most a countable set after the affine coordinate change, so their positive Hausdorff dimensions coincide. This argument handles endpoint and rational-code exclusions explicitly; measure-zero completeness alone would not prove the dimension identification.

## 2. Möbius matrices and exact word extrema

The fractional-linear transformation in (3) is represented by
\[
              M_{\epsilon,j}=\begin{pmatrix}0&2\epsilon\\1&3j\end{pmatrix},
              \qquad |\det M_{\epsilon,j}|=2 .
\]
For any word w of length k, compose the transformations in word order, with product matrix lower row \((C_w,D_w)\). If its current lower row is \((C,D)\), appending a branch on the right yields the lower row \((D,2\epsilon C+3jD)\). Starting at \((1,3j)\), induction gives \(C>0\) and \(D/C\ge2\): the new ratio is \(3j+2\epsilon/(D/C)\ge3-2/2=2\). This argument retains the negative sign possibilities in the numerator, rather than treating them as absolute matrices.

In particular \(D+Cy>0\) on P. The absolute derivative of a word is
\[
 |C_w'(y)|=\frac{2^k}{(D_w+C_w y)^2}.
\]
(The symbol \(C_w'\) refers to the composed map; \(C_w\) in its denominator denotes the scalar lower-left matrix entry.) It decreases monotonically in y, regardless of the orientation sign of the word. Define \(M_w=\sup_P|C_w'|\), \(m_w=\inf_P|C_w'|\). Their exact values and uniform ratio are
\[
 M_w=\frac{2^k}{(D_w-C_w)^2},\qquad
 m_w=\frac{2^k}{(D_w+C_w)^2},\qquad
                     1\le M_w/m_w\le9 .                \tag{4}
\]
Strict positivity follows from the preceding ratio bound. The image length satisfies \(2m_w\le |C_w(P)|\le2M_w\), and \(M_w\le2^{-k}\).

## 3. Existence and uniqueness of the pressure root

For \(s>1/2\) let \(S_k(s)=\sum_{|w|=k} M_w^s\), \(I_k(s)=\sum_{|w|=k}m_w^s\). For base branches \(M_{j,\epsilon}=2/(3j-1)^2\), so these sums are finite, and composition gives
\[
 S_{k+\ell}(s)\le S_k(s)S_\ell(s),\qquad
 I_{k+\ell}(s)\ge I_k(s)I_\ell(s).
\]
By the uniform ratio (4), \(9^{-s}S_k(s)\le I_k(s)\le S_k(s)\). The logarithmic subadditive/superadditive limits therefore agree, giving the limit (2), finite above by \(\log S_1(s)\) and below by \(\log I_1(s)\). Each finite-level log-sum-exp is convex in s (Hölder's inequality applies also to these convergent positive sums); the pointwise finite pressure limit is likewise convex and hence continuous on \(s>1/2\). From \(M_w\le2^{-k}\), for \(t>0\),
\[
              \mathcal P(s+t)\le\mathcal P(s)-t\log2 ,
\]
so it strictly decreases. The one-step infimum sum \(I_1(s)=2\sum_{j\ge1}(2/(3j+1)^2)^s\) diverges as \(s\downarrow1/2\), giving \(\mathcal P(s)\to+\infty\).

In the first-level positive branch images there is a gap \((2/5,1/2)\), and a reflected negative gap, of total length \(1/5\). For any word W, their images inside \(W(P)\) remove at least fraction \((m_W/M_W)(1/5)/2\ge1/90\). Because children are disjoint, the total level-k cylinder length is at most \(2(89/90)^k\). By (4), \(S_k(1)\le(9/2)\sum|C_w(P)|\le9(89/90)^k\). Thus \(\mathcal P(1)\le\log(89/90)<0\). These statements prove a unique pressure zero in \((1/2,1)\), without assuming differentiability of pressure or finite-alphabet compactness.

## 4. Dimension equals the pressure zero, including a finite subsystem lower

For s above the root, \(S_k(s)\) decays exponentially. The level-k countable cylinder cover of \(K_\infty\) has diameters bounded by \(2\cdot2^{-k}\), and their total s-content is at most \(2^s S_k(s)\to0\). This proves the Hausdorff upper.

For s below the root but above \(1/2\), \(\mathcal P(s)>0\), so some level k has \(I_k(s)>1\). Its sum is over a countable alphabet; by positivity and convergence a **finite** collection of length-k words has \(\sum m_w^s>1\). Regard those finitely many word maps as an iterated function system with strictly separated image intervals. Give each letter w probability \(m_w^s/Z\), \(Z=\sum m_w^s>1\), independently across letters. The resulting probability measure on its limit set assigns a cylinder of successive letters weight at most the product of their \(m_w^s\), which is at most \((|{\rm cylinder}|/2)^s\) because the length is at least 2 times the product of derivative infima.

For an arbitrary interval of length comparable to r, stop each sequence at its first cylinder of diameter at most r. Its parent has diameter greater than r. Uniform ratio (4) ensures every child has length at least the fixed fraction \(\min_w |C_w(P)|/18>0\) of its parent's length, even in arbitrary composed parents. Hence the stopping intervals are pairwise disjoint and each has length between a fixed positive multiple of r and r. Only a bounded number can intersect any radius-r interval. The total probability of such an interval is consequently at most a constant times \(r^s\). The elementary mass distribution bound proves dimension at least s for this finite subsystem and hence for \(K_\infty\). The probability is non-atomic (there are at least two letters, each weight strictly below one), so removing its countable rational endpoints cannot invalidate that lower bound. Let s increase to the pressure root. Combined with the upper this identifies the dimension exactly.

For the physical perturbation law of ordered \(\xi_i\), the rotation parameter is \(\lambda=1/(2\delta-1)=m+c\), \(m\) a positive integer, \(c\in[0,1)\), with \(\delta=(1+1/(m+c))/2\). On each fixed integer strip this change and the preceding affine changes are bi-Lipschitz, with derivative magnitude bounded above and below by positive constants on the strip. The ordered physical coefficient is a strictly monotone transform of that rotation \(m+\rho(c)\), so its nonplateau parameter set differs from the irrational set only by countably many even-rational singletons, plateau endpoints, and strip boundaries. Taking this countable union of bi-Lipschitz images preserves the dimension \(s_*\); it is not a claim that one projection between arbitrary shape spaces preserves dimension.

## 5. Exact transfer-operator interval certificate for the bracket

For \(s>1/2\) the transfer operator on positive functions is
\[
 (\mathcal L_s g)(y)=
 \sum_{j\ge1}\left(\frac{2}{(3j+y)^2}\right)^s
 \left[g\left(\frac{2}{3j+y}\right)+
       g\left(-\frac{2}{3j+y}\right)\right].
 \tag{5}
\]
Then \((\mathcal L_s^k1)(-1)=S_k(s)\), and its value at \(+1\) is \(I_k(s)\). For the finite alphabet \(1\le j\le N\) the same identities hold with restricted word sums. Because the absolute derivative of every word decreases in y by section 2, these functions (including truncated ones) are nonincreasing. This monotonicity is used only for these word-sum iterates, not assumed for arbitrary positive g.

Use grid \(y_i=-1+2i/G,\ i=0,\ldots,G\), and a fixed integer scale \(S=10^8\). The lower/upper array entries bound \(S(\mathcal L^k_s1)(y_i)\), starting with exactly S. For column j the positive denominator is \(d=3jG+2i-G\). A destination \(y'=\pm2G/d\) has grid coordinate
\[
                  \frac{Gd\pm2G^2}{2d}.
\]
In a **lower** bound array evaluate the previous iterate at the ceiling grid index; in an **upper** bound use its floor. The monotonicity above gives valid inequalities at the actual destination y'. The positive factor \((2G^2/d^2)^s\) is rounded downward for the lower and upward for the upper. For rational \(s=a/b\) the rounded integer floor w is verified exactly by
\[
  w^b\,d^{2a}\ \le S^b(2G^2)^a
                    < (w+1)^b\,d^{2a}.
\]
A floating estimate in the checker seeds the integer search only; integer comparisons adjust it and certify both inequalities. All products in (5) are then divided by S with a further outward integer round, and summed. No precision estimate of the floating seed is required.

The lower calculation drops \(j>N\) entirely, producing a bound on the finite alphabet. For the upper, the sum of the two-branch weights for \(j>N\), uniformly in y, is at most the decreasing-integral tail
\[
  \sum_{j>N}2\left(\frac2{(3j-1)^2}\right)^s
  \ \le\ \frac{2\,2^s}{3(2s-1)}(3N-1)^{1-2s}.
  \tag{6}
\]
Its upward-scaled integer bound is verified by raising to power b: the corresponding comparison is against
\[
 \frac{S^b (2b)^b 2^a}
       {(3(2a-b))^b(3N-1)^{2a-b}}.
\]
Multiply the resulting weight bound by the previous upper array's value at grid index zero (\(y=-1\)), which bounds the word-sum function at all tail destinations, round upward, and add. Thus all row updates include rigorous infinite-tail bounds in addition to the rational inner weights.

Take \(G=256,N=512\) for both checks. The exact standard-library control gives:
- with \(s=9/10\), after 17 lower iterations, the value at y=+1 of the scaled array is \(100698714>100000000\). Hence the **finite** length-17 alphabet has \(I_{17}(9/10)>1\), proving \(\mathcal P(9/10)>0\);
- with \(s=23/25\), after 34 upper iterations, the scaled bound at y=-1 is \(99910711<100000000\); the scaled one-iteration tail bound used was 316407. Hence \(S_{34}(23/25)<1\) for the full infinite alphabet, proving \(\mathcal P(23/25)<0\).

Strict signs and continuity give exactly (1). This is an interval proof, not an apparent slope obtained from numerical regression. It is also a general certification method: for any s with nonzero pressure a sufficiently long finite-depth infimum or supremum test has strict sign; refining the grid/rounding and truncation makes its finite-depth lower or upper approximation converge. Dovetailing such tests at rational s gives arbitrary-precision brackets for the pressure root if desired.

## 6. Scope

The dimension proof needs the explicit published renormalization relation and the independently proved physical coefficient law. It does not reassert novelty of the measure-zero theorem, does not estimate the dimension of invariant measure on the *phase* circle, and does not infer anything about irrational point stocks not satisfying the ordered displacement model. Pressure (2) concerns the *parameter* fractal and not the ordinary random-stock palette exponent.
