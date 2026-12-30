# Optimal recentering removes translated full-first-jet limits after blow-up

This is another uniform necessary reduction for moving ten-equation complements approaching a complete first jet. It uses the exact compressed matrix identity of **c2_moving_full_firstjet_constant_block** and the rescaled-limit polynomial of **c2_rescaled_firstjet_simple_matrix_limits**. It shows that one pathological normalized limit (a translated complete first jet) cannot recur if the base center is chosen optimally. It also supplies a quantitative derivative lower bound at every exact normalized zero. The residual cubic/quartic and two-dimensional-kernel cases are not solved.

## 1. Choosing the moving full-first-jet base

Let $W_j\to W_*(x_*)$ in the Grassmannian, where $W_*(x_*)$ is the full first-jet four-space at $x_*\in S^3$. If infinitely many $W_j$ are themselves exact full first jets there is already a uniform quadratic-distance mean proof for those terms; discard them when considering any possible counterexample sequence. Use fixed Frobenius norms. On a small closed sphere neighborhood $U$ of $x_*$, containing $x_*$ in its interior, the graph representation of $W_j$ over $W_*(x)$ exists for every $x\in U$, for all large $j$: the full-jet map is continuous and these projections remain invertible near the common limit.

For each candidate base $x$, define $C_0(W_j,x)$, the compressed base block; the linear block map $C(W_j,x):u\mapsto\sum_i u_i C_i$; and
\[
\sigma(W_j,x)=\max\left\{\sqrt{\|C_0(W_j,x)\|_F},\ \|C(W_j,x)\|_{\rm op}\right\}.
\]
These do not depend on the tangent orthonormal frame choice, and are continuous in $x,W_j$ on this local graph domain. Select a minimum over the compact $U$, at a base $x_j$. Write $\sigma_j=\sigma(W_j,x_j)$. The value at $x_*$ tends to zero, so $\sigma_j\to0$. The four compressed graph blocks can all vanish only if $W_j$ equals the complete first jet at the candidate base. Indeed all its four graph generators then lie in the compression kernel, which is exactly that full first jet by the preceding compression theorem; both spaces have dimension four. Thus for the non-full-jet sequence $\sigma_j>0$.

The minimizing bases tend to $x_*$: on any subsequential limit $x'$ in $U$, continuity gives all blocks zero at $W_*(x_*)$ relative to $x'$, hence $W_*(x_*)=W_*(x')$. A full first-jet space has a unique exact sphere zero (compressing $V(y)$ gives the square of the projected homogeneous vector, zero only for the base). Hence $x'=x_*$. In particular any $O(\sigma_j)$ physical displacement of the selected base stays in $U$ for all large $j$.

Normalize compressed blocks at $x_j$ by $\widehat C_{0j}=C_{0j}/\sigma_j^2$, $\widehat C_{ij}=C_{ij}/\sigma_j$. Along a subsequence use aligned orthonormal tangent frames and take a limit $\widehat C^*$. At least one of the constant or linear block norms is one. Let
\[
 F_0(v)=(v,0)(v,0)^\top-\widehat C_0^*-\sum_i v_i\widehat C_i^*
\]
be the normalized limiting affine rank-one matrix residual from the preceding theorem.

## 2. Changing base at an exact normalized zero

Let $v_0$ be any finite exact zero of $F_0$. At base $x_j$, use its local stereographic coordinates $u$, and let $x_j'$ be the actual sphere point with $u_j=\sigma_j v_0$. This lies in $U$ eventually. We claim the scale at the new base satisfies
\[
 \frac{\sqrt{\|C_0(W_j,x_j')\|}}{\sigma_j}\longrightarrow0,
 \qquad
 \frac{\|C(W_j,x_j')\|_{\rm op}}{\sigma_j}
       \longrightarrow \|D F_0(v_0)\|_{\rm op}, \tag{1}
\]
in coherently aligned orthonormal coordinates. This statement tracks the actual derivative, not just the limiting zero set.

Write $P_j$ for compression onto $X_j^\perp$, and $E_j:\mathcal H\to W_*(x_j)^\perp$ for the graph-mismatch operator
\[
E_j(M)=M-(\pi_j M+T_j\pi_j M).
\]
It annihilates $W_j$, and on the first-jet orthogonal complement it is the identity. Recall the exact compressed graph identity, now without a residual error because the mismatch itself is retained:
\[
 P_j E_j(V(x_j(u)))P_j
   =h(u)^2\left(Y(u)Y(u)^\top-C_{0j}-\sum u_i C_{ij}\right).
\]
Put $u=\sigma_j v$; the right hand side is $h(\sigma_j v)^2\sigma_j^2 F_j(v)$, where the normalized polynomials $F_j$ converge to $F_0$ with their first derivatives on every compact normalized coordinate set. The matrix compression restricted to the full-jet orthogonal complement is a linear isomorphism to $\operatorname{Sym}(X_j^\perp)$ by the exact kernel theorem. Its inverse operator norm is uniform under rotation of $x_j$.

At $v_0$, $F_j(v_0)\to0$. The displayed identity therefore implies $E_j(V(x_j'))=o(\sigma_j^2)$. At the new base, $V(x_j')$ is its own base first-jet vector and compresses to zero in its new compression frame. Its graph match in $W_j$ differs from it by $E'_j(V(x_j'))$, where the mismatch operator at the new base has uniformly bounded norm and also annihilates $W_j$. Consequently
\[
 E'_j(V(x_j'))=E'_j(E_j(V(x_j')))=o(\sigma_j^2)
\]
and the new constant block is $o(\sigma_j^2)$, proving the first limit in (1).

For the derivative, differentiate the exact compressed mismatch in the original (unscaled) coordinate $u$ at $u_j=\sigma_j v_0$. Since the normalized residual derivative is taken in $v$, the differentiated expression divided by $\sigma_j$ converges to $D F_0(v_0)$; the derivative of the factor $h(u)^2$ multiplying the $o(\sigma_j^2)$ value is negligible. Equivalently its three columns are the compressed derivative mismatches for the three physical sphere-chart tangent directions, divided by $\sigma_j$. They converge to the normalized derivative columns. The chart derivative at $u_j\to0$ tends to the original orthonormal sphere tangent frame, so these tangent directions and the chosen aligned orthonormal frame at $x_j'$ differ by a coordinate matrix tending to identity. The mismatch derivatives themselves are $O(\sigma_j)$ by the uniform compression inverse; hence this change does not alter their normalized limits.

For each new orthonormal first derivative matrix $D_i'$, $E'_j(D_i')=E'_j(E_j(D_i'))$ again, since the graph-matched part lies in $W_j$. Along the sequence, both mismatch operators approach the same orthogonal projection onto the complement of the limiting full first jet. In particular on the old first-jet complement $E'_j$ differs from identity by $o(1)$. The new compression frame also approaches the old one. Dividing the derivative mismatch by $\sigma_j$ and compressing at the new base thus gives the same limit as the old compression, up to a coordinate transformation tending to identity. The new linear block is the **negative** of this compression, since each $D_i'$ itself compresses to zero and its graph match is $D_i'-E'_j(D_i')$. Taking operator norms removes that sign, giving the second limit in (1). All norm comparisons are on fixed-dimensional spaces and use aligned orthonormal frames; no untracked conditioning factor enters the displayed limits.

Because $x_j$ is a minimizer and $x_j'\in U$, $\sigma(W_j,x_j')/\sigma_j\ge1$. From (1) we obtain the necessary **normalized derivative bound at every exact zero**
\[
                         \|D F_0(v_0)\|_{\rm op}\ge1. \tag{2}
\]
The numerical constant one is with the scale defined by the maximum of the square root of the Frobenius constant-block norm and the Euclidean-to-Frobenius operator norm of the linear block. Other equivalent norms give corresponding fixed positive lower constants or the weaker nonzero-derivative implication.

## 3. Exclusion and remaining frontier

In particular the normalized limit cannot have an exact zero with a three-dimensional derivative kernel. Such a zero would have $D F_0(v_0)=0$, contradicting (2). Algebraically that forbidden possibility is precisely a translated full-jet normal form: writing $Z_0=(v_0,0)$, zero value and zero derivative force $\widehat C_0^*=-Z_0Z_0^\top$ and $\widehat C_i^*=(e_i,0)Z_0^\top+Z_0(e_i,0)^\top$, so $F_0(v)=((v-v_0),0)((v-v_0),0)^\top$. Recentering at its actual physical point would lower both block scales to little-oh of the old scale; the minimizing choice disallows this. The argument is not an iteration assumption and uses a genuine minimum on a fixed compact neighborhood.

The simple-rescaled-limit theorem already closes cases in which all zeros have injective derivative or one-dimensional kernel with noncanceling second jet. Combined with (2), a possible failure after optimally recentering near a complete first jet must now have some normalized zero with **kernel dimension two**, or a one-dimensional kernel with vanishing second-order graph residual. It cannot keep reappearing as another complete first-jet normal form at the next scale. That is a meaningful elimination of one local degeneration but does not prove linear cost for the remaining rank-one or higher-order cases. It also does not eliminate moving systems whose original Grassmannian limit has a two-dimensional kernel rather than a complete first jet.

The replay explicitly translates a complete first jet to nearby rational sphere positions, constructs its graph blocks relative to the old base, verifies the exact normalized residual tends to the translated square normal form, and checks that recentering at the actual new base collapses both scales exactly. A nontrivial small perturbation around the translated jet gives the corresponding tiny nonzero new scale control. This checks the geometric mechanism; the general minimization and derivative argument above proves the necessary inequality.
