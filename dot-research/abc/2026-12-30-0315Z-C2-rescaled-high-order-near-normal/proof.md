# Rescaled first-jet high-order limits: uniform near-normal endpoint

This extends the previous simple rescaled matrix limit theorem to cubic and quartic cancellation of a one-dimensional limit kernel, but only for a specified near-normal physical query family. It does not close arbitrary moving ten-equation complements.

## 1. Setting

Let four-dimensional evaluation complements $W_j$ approach a full sphere first jet, with moving base $x_j$ and compressed block scale $\sigma_j=\max(\sqrt{\|C_{0j}\|},\|C_j\|_{\rm op})>0$ tending to zero, as in c2_moving_full_firstjet_constant_block. Pass to a subsequence with normalized blocks convergent. In normalized tangent coordinates $v=u/\sigma_j$, the matrix polynomials $F_j$ converge smoothly on compact sets to
\[
 F_0(v)=(v,0)(v,0)^\top-\widehat C_0-\sum_i v_i\widehat C_i .
\]
Assume every exact zero has derivative kernel dimension at most one; the affine rank-one interpolation argument gives at most four zeros. Let $\delta_i$ be the original residual norm (equivalent uniformly to distance of $V(x_i)$ from $W_j$ under orthonormal ten-equation normalization).

For fixed $K,B$, consider actual affine cap scores $n\cdot x-d$ with $\|n\|\le1$, tangent component at the moving base satisfying $\|n_T\|\le K\sigma_j$, and absolute sign margin at least $\gamma$ on every tested point. If $N^{-1}\sum_i\delta_i\le B\gamma$, their strong threshold net has size $O(R)$ uniformly along this sequence, with $R=N/k$ for actual threshold $k$. Constants may depend on the limit blocks and $K,B$, but not on vanishing $\sigma_j$ or $\gamma$.

## 2. Normalized one-kernel limiting graph order is at most four

At a zero $v_0$ of $F_0$, its exact Taylor form is $F_0(v_0+h)=D h+Q(h)$ with $D=D F_0(v_0)$ and $Q(h)=(h,0)(h,0)^\top$. For rank-three $D$ use the local invertible three-row subsystem already described in c2_rescaled_firstjet_simple_matrix_limits.

If $D$ has rank two, let $l$ span its unit kernel and write $h=t l+y$, $y\perp l$. Choose two fixed matrix-output linear functionals with invertible normal derivative in the two $y$ coordinates. The implicit function theorem, uniformly for the converging polynomial systems $F_j$, gives a local graph $y=g_j(t)$ solving those two rows, defined on a common fixed closed interval and with derivatives through order four bounded uniformly and converging to those of $g_0$. For actual labels in a smaller neighborhood with $\|F_j(v)\|\le\epsilon$, their $y$ differs from $g_j(t)$ by $O(\epsilon)$ by a uniformly invertible local normal map. The full residual on the graph is also $O(\epsilon)$ by fixed compact Lipschitz bounds.

The limiting graph has $g_0(0)=g'_0(0)=0$. Expand $g_0(t)=t^2a+t^3b+t^4c+O(t^5)$ with $a,b,c\perp l$. Use four-vectors with last coordinate zero in the outer products below. The first three possible nonzero graph coefficients are
\[
 D a+ll^\top,\quad D b+la^\top+al^\top,\quad
 D c+lb^\top+bl^\top+aa^\top.
\]
If the first is nonzero, the graph residual has a nonzero second derivative at zero. If it vanishes, $a\ne0$. If the second also vanishes, the two matrices $ll^\top$ and $la^\top+al^\top$ are independent because $a\ne0$, $a\perp l$, and span the two-dimensional image of $D$. Compress the third coefficient onto $l^\perp$. Both generators of the image and the term $lb^\top+bl^\top$ vanish, while $aa^\top\ne0$. It cannot vanish. This argument uses the full symmetric output space; its extra affine normal rows do not invalidate the two-dimensional image argument.

Consequently every normalized one-kernel zero has some scalar graph residual row with nonzero derivative of order $m\in\{2,3,4\}$. Fix this row and shrink the interval uniformly. The corresponding moving scalar residual $f_j$ then has $|f_j^{(m)}|$ bounded below by a fixed positive constant on the whole interval, by derivative convergence.

## 3. Uniform finite key anchors

By Rolle, $f_j$ has at most $m$ distinct zeros and its derivative at most $m-1$ distinct zeros. Include these and both fixed interval endpoints as a bounded list of anchors, splitting the interval at them. On each subinterval $f_j$ has fixed weak sign and is monotone; choose an endpoint $t_a$ with smaller absolute value. Every intermediate absolute value between $t_a$ and a key $t$ in that subinterval is at most $|f_j(t)|$. The mean-value theorem for divided differences at $m+1$ equally spaced points between $t_a,t$, together with the $m$-th derivative lower bound, gives $|t-t_a|^m\le C|f_j(t)|$. Zero-length intervals are trivial; boundary-key labels may be assigned to either adjacent qualifying interval. This holds for coalescing roots, nonzero minima and absent roots alike. Anchor counts and constants are uniform in $j$.

## 4. Actual physical score rescaling

The stereographic inverse at the moving base, for $u=\sigma_jv$, has tangent vector $x_T=\sigma_jv/(1+\sigma_j^2\|v\|^2/4)$ and radial component $x_{\rm rad}=2/(1+\sigma_j^2\|v\|^2/4)-1$. Define the four-dimensional physical feature
\[
 \Phi_j(v)=\left(\frac{x_T}{\sigma_j},\frac{x_{\rm rad}-1}{\sigma_j^2}\right).
\]
It and its derivatives through order four are uniformly bounded on bounded normalized domains: its last component exactly equals $-\|v\|^2/[2(1+\sigma_j^2\|v\|^2/4)]$. Thus dividing the physical score by $\sigma_j^2$ gives
\[
 \frac{n\cdot x-d}{\sigma_j^2}=\ell\cdot\Phi_j(v)+\frac{n_{\rm rad}-d}{\sigma_j^2},
 \quad \ell=(n_T/\sigma_j,n_{\rm rad}),\quad \|\ell\|\le\sqrt{K^2+1}.
\]
The actual margin is $\Gamma=\gamma/\sigma_j^2$; the constant term is unrestricted. Hence both positive and negative physical labels are retained.

On small-residual labels in a one-kernel graph neighborhood, the normalized error is $\epsilon=O(\delta_i/\sigma_j^2)$, and the anchor estimate gives $|t-t_a|^m=O(\delta_i/\sigma_j^2)$. Taylor-expand the feature curve $\Phi_j(v_0+t l+g_j(t))$ to degree $m-1$ at the selected anchor. The derivatives are uniform and the actual feature differs from this key polynomial by vector norm
\[
 O(|t-t_a|^m+\|y-g_j(t)\|)=O(\delta_i/\sigma_j^2).
\]
For rank-three limiting zeros use the constant feature of the unique exact zero of the selected three-row subsystem, with the same normalized pointwise error estimate. Every normalized score is now a degree-at-most-three polynomial of its actual key plus a fixed-dimensional vector error with uniformly bounded coefficient. In the fourth-order case only a cubic key polynomial is required.

## 5. Uniform aggregation and residual tail

The exact compressed matrix bound gives $\|u\|^2\le C(\sigma_j^2+\delta_i)$ locally. Outside the fixed original stereographic patch residuals have a uniform positive lower bound. Thus all labels with $\delta_i$ at least a fixed small $\eta\sigma_j^2$ satisfy squared physical distance to the moving base $\le C_\eta\delta_i$. The original one-anchor mean-squared distance spherical net theorem (also used in c2_moving_full_firstjet_constant_block) handles this tail uniformly, even without any restriction on the physical query direction. For a group of density $p$, its conditional mean squared distance is at most $CB\gamma/p$, while its local inverse threshold under a fixed global threshold share is $O(pR)$; its cost is $O(pR\ln(2+B/p))$.

For the low-residual labels, choose $\eta$ sufficiently small and $j$ sufficiently large that their bounded normalized coordinates lie in the fixed neighborhoods of the finitely many limiting zeros. This follows from compactness and uniform polynomial convergence (if there are no zeros the group is empty). Partition by neighborhood and one of its bounded number of key anchors. In each group of density $p$, the conditional mean feature error divided by normalized margin is at most $CB/p$. Divide scores, margin and coefficient norm by one common fixed norm bound if necessary and apply the cubic vector-noise mean net lemma in c2_cubic_vector_mean_linear. Assign each group an equal fixed share of the original absolute threshold $k$; groups below their share need no selected point. Cost per qualifying group is $O(pR\ln(2+B/p))$. There are boundedly many groups independent of $\sigma_j$, so their sum plus the tail is $O(R)$.

## 6. Scope

Optimal recentering rules out normalized kernel dimension three. The simple rescaled matrix theorem covers full-rank derivatives and noncanceling second jets for all cap directions. This result covers all normalized one-dimensional kernels, including higher-order cancellation, only in the stated near-normal physical angular window. The two-dimensional normalized kernel and directions with $\|n_T\|\gg\sigma_j$ in the high-order one-kernel case remain open. An unscaled physical tangent error can be as large as $\delta_i/\sigma_j$ and cannot be silently counted as $O(\delta_i)$. The replay controls canonical cubic/quartic cancellations, true rational moving graph systems, and the physical feature/score rescaling at extreme precision; no unrestricted endpoint is asserted.
