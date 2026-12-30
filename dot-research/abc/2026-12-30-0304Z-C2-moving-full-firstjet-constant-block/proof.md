# Moving full-first-jet limit: exact affine matrix identity and a uniform constant-dominant endpoint

This treats a structured neighborhood regime of the remaining three-dimensional tangent-kernel limit. It also reduces general moving full-first-jet degenerations exactly to an affine matrix equation after a second scaling. It does not settle regimes in which the linear block dominates.

## 1. Uniform exact equation in tangent stereographic coordinates

Fix any $x_0\in S^3$ and let $W_0$ be its complete first-jet evaluation subspace, the span of $V_0=X_0X_0^\top$ and $D_i=X_0\tilde v_i^\top+\tilde v_i X_0^\top$, $i=1,2,3$, for an orthonormal tangent basis $v_i$ at $x_0$. By the compression-kernel theorem in **c2_rank4_exceptional_strata**, this is exactly the possible evaluation complement at a zero with tangent kernel dimension three. Its only exact sphere zero is $x_0$: compression in $X_0^\perp$ is zero for every element of $W_0$, so $V(x)\in W_0$ implies $X$ proportional to $X_0$, and their first homogeneous coordinates both equal one.

Use the Frobenius inner product on the fixed fourteen-dimensional sphere evaluation space. For $W$ sufficiently close to $W_0$ in the Grassmannian, write it as the unique graph of a linear map $T:W_0\to W_0^\perp$, with $\|T\|$ uniformly small. Let
\[
 C_0=P(V_0+T V_0)P,\qquad C_i=P(D_i+T D_i)P
\]
where $P$ is orthogonal projection onto $X_0^\perp$. These are small actual compressed matrices (the unperturbed blocks vanish). Denote by $L$ the operator norm of the linear map $u\mapsto\sum_{i=1}^3 u_i C_i$ from Euclidean coordinates to compressed Frobenius matrices, and put $s=\sqrt{\|C_0\|_F}$.

For a sphere point $x$, write its radial dot product $x\cdot x_0=2h-1$ and tangent coordinates $t_i=v_i\cdot x$. In a fixed local patch $h\ge3/4$, put $u_i=t_i/h$. Orthogonality of the first-jet basis, with squared norm four of each matrix, shows the exact projection of $V(x)$ onto $W_0$ is
\[
\pi_0 V(x)=h^2 V_0+\sum_i h t_i D_i.
\]
The graph-matched vector $\pi_0 V+T\pi_0 V$ in $W$ differs from $V$ by at most $(1+\|T\|)\varepsilon_W(x)$: compare it to any nearest vector in $W$ and its own $W_0$ projection. Compression and division by $h^2$, bounded below, therefore yield
\[
\boxed{\quad Y(u)Y(u)^\top=C_0+\sum_i u_i C_i+O(\varepsilon_W(x)),\quad} \tag{1}
\]
where
\[
Y(u)=\frac{PX}{h}=\sum_i u_i\tilde v_i-\frac{\|u\|^2}{2\sqrt2}\,r.
\]
Here $r$ is the fixed unit vector in $X_0^\perp$ in the direction of $P(0,x_0)$; it is perpendicular to the three tangent directions. This formula for $Y$ is exact: $\|t\|^2=4h(1-h)$, so $\|u\|^2=4(1-h)/h$, and the radial projected coordinate of $PX$ is $(2h-2)/\sqrt2$. The coordinate $u$ is ordinary stereographic up to a fixed factor. Its inverse sphere parametrization $h=(1+\|u\|^2/4)^{-1}$, tangent $t=hu$, radial dot product $2h-1$, is uniformly Lipschitz on the fixed patch. The constants in (1) are absolute if graph closeness is fixed; rotation to another $x_0$ is an isometry in the Frobenius evaluation model.

## 2. Constant-block dominance gives uniform linear mean endpoint

There is a sufficiently small absolute $\kappa>0$ with the following property. For every such $W$ near any $W_0$ and satisfying
\[
                    L\le\kappa s, \tag{2}
\]
every separated cap family has net cost $O_{p,K}(R)$ under $M_p(\varepsilon_W)\le K\gamma$ for any fixed $p>0$. Constants are uniform in $W$, $x_0$, $s$ (which may tend to zero), margin and stock, within a fixed sufficiently small graph neighborhood. The case $s=L=0$ is included. This assertion is for ten moving equation complements near complete first jets with the stated actual block dominance.

Let $\delta=\varepsilon_W(x)$. By (1) and $\|Y(u)\|^2=\|u\|^2+\|u\|^4/8$,
\[
 \|u\|^2\le s^2+L\|u\|+C\delta.
\]
Absorb the linear term to obtain $\|u\|\le C_1\sqrt{s^2+\delta}$ in the fixed patch. If $s=0$, (2) gives $L=0$; (1) then directly implies $\|u\|^2=O(\delta)$. Otherwise fix a sufficiently small absolute $\eta_0>0$ and call sites low-residual if $\delta\le\eta_0 s^2$. Taking $\kappa,\eta_0$ small enough in terms of the absolute error constant gives the upper bound $\|u\|\le C_2 s$ there, and also
\[
 \|Y(u)\|^2\ge s^2-L\|u\|-C\delta\ge c_2 s^2 .
\]
Thus all their $Y$ lengths are comparable to $s$. Moreover each $Y Y^\top$ is within arbitrarily small fixed multiple of $s^2$ of the same matrix $C_0$, by taking these two constants sufficiently small.

If the low-residual group is nonempty, choose one of its vectors $Y_*$ as reference. Each other's rank-one matrix is close to $Y_*Y_*^\top$, hence its unoriented direction is close to that of $Y_*$: this follows from
\[
 \|Y Y^\top-Z Z^\top\|_F^2
 =(\|Y\|^2-\|Z\|^2)^2+
  2\|Y\|^2\|Z\|^2(1-\cos^2\theta),
\]
where $\theta$ is their angle and both lengths are comparable to $s$. Split low-residual sites by the sign of their dot product with $Y_*$. With the constants small enough any two vectors in the same sign part have nonnegative dot product. For such vectors with lengths comparable to $s$, the displayed identity and $\|Y-Z\|^2=(\|Y\|-\|Z\|)^2+2\|Y\|\|Z\|(1-\cos\theta)$ imply the quantitative lower bound
\[
                    \|Y Y^\top-Z Z^\top\|_F\ge c_3 s\,\|Y-Z\|.
\]
Because $u$ is the tangent component of $Y$, $\|u-u'\|\le\|Y-Y'\|$.

Subtract (1) for any two sites in the same sign group. Its right side is bounded by $L\|u-u'\|+C(\delta+\delta')$, while the left side is bounded below by $c_3 s\|Y-Y'\|$. Choose $\kappa<c_3/2$ and absorb the linear difference. Thus
\[
 \|u-u'\|\le \|Y-Y'\|\le C_4(\delta+\delta')/s .
\]
Choose a minimum-residual actual representative in each nonempty sign group. For every site in its group, the squared physical chord distance to that representative is at most
\[
 C_5\delta^2/s^2\le C_5\eta_0\delta .
\]
This includes residual zero. In the high-residual branch $\delta\ge\eta_0 s^2$ inside the patch, the earlier upper bound implies squared chord distance to $x_0$ is $O(\delta)$. For sites outside the fixed patch of $x_0$, the residual of $W_0$ has a strictly positive lower bound by its unique zero and compactness, uniform under rotation. For sufficiently close $W$ this bound persists. Their squared distance to $x_0$ is bounded by an absolute multiple of $\delta$ as well.

We have therefore assigned every site to at most three reference points (two sign-group actual representatives and the base $x_0$), independently of its residual layer, with squared chord distance $O(\delta)$ pointwise. The choice of references may depend on the moving system and stock, but the bound is uniform. Partition by these reference assignments and apply the main diameter/moment spherical net estimate to each at a fixed equal fraction of the threshold. In each group the $2p$-moment of chord distances is controlled by the conditional $p$-moment of $\delta$; after taking squares, conditional moment ratios are at most $O(K p_j^{-1/p})$ for relative population $p_j$. The total cost is
\[
O_{p,K}\!\left(R\sum_{j=1}^3 p_j(1+\ln(1/p_j))\right)=O_{p,K}(R).
\]
This proves the uniform endpoint under (2). It handles a changing normalizing first-jet center $x_0$ too, since the proof's constants arise from its rotation-invariant geometry.

## 3. Exact reduction of the remaining full-jet regime

For arbitrary small graph perturbations, put $\sigma=\max(s,L)$ when positive. From (1) the same quadratic inequality gives $\|u\|\le C\sqrt{\sigma^2+\delta}$. Thus sites with $\delta\gtrsim\sigma^2$ can be handled by mean-squared distance to the base point. On sites with $\delta\ll\sigma^2$, set $v=u/\sigma$ and divide (1) by $\sigma^2$:
\[
\left(v,-\frac{\sigma\|v\|^2}{2\sqrt2}\right)
\left(v,-\frac{\sigma\|v\|^2}{2\sqrt2}\right)^\top
=\widehat C_0+\sum_i v_i\widehat C_i+O(\delta/\sigma^2),
\]
where $\widehat C_0=C_0/\sigma^2$ and $\widehat C_i=C_i/\sigma$ are bounded, and some constant or linear block has normalized norm one. In a limit $\sigma\to0$ the tangent principal block gives an actual affine matrix equation
\[
v v^\top=A+\mathcal L(v),\qquad v\in\mathbb R^3,
\]
and the remaining radial row/column impose further affine equations if their limiting coefficients are nonzero. This reduction is exact up to the stated controlled residual, not a claim that the normalized equation already solves the separated net problem.

Any exact solution set of the tangent affine matrix equation contains at most four distinct points. Indeed on that set every product of two coordinate functions is affine in the coordinates. Hence by multiplication induction every polynomial restricts to an affine function. On any $m$ distinct actual solutions, one can interpolate the indicator of each point by a product of affine linear factors, one excluding each of the other points and normalized nonzero at the target. Thus all $m$ independent indicator functions lie in the at-most-four-dimensional span of affine restrictions, forcing $m\le4$. This argument does not rely on the solutions lying on a sphere or in general position.

The differential at a solution $v_0$ is the linear map $w\mapsto v_0w^\top+wv_0^\top-\mathcal L(w)$. If its tangent kernel is three-dimensional, then $\mathcal L(w)=v_0w^\top+wv_0^\top$ for all $w$, and the constant is $A=-v_0v_0^\top$ by the exact solution equation. The entire residual map becomes $(v-v_0)(v-v_0)^\top$, with unique zero and quadratic control. This special form suggests recentering the original full first jet around the shifted solution at the new scale, but the needed higher-order and margin bounds have not been proved. Smaller tangent kernels of the normalized affine matrix equation can likewise admit nontrivial osculating degenerations. The unit rescaling magnifies some physical score coefficients and approximation errors, so the earlier moving low-jet theorem cannot simply be reused without tracking the score margin.

Thus the true remaining full-first-jet limit regime is the changing matrix algebra with $L$ not small relative to $s$, not arbitrary collapse around a complete jet. The constant-dominant regime (2) is closed by the direct uniform geometric cluster proof. No claim is made that every moving system satisfies (2) by choosing a nearby jet center or that all the normalized equations yield linear nets.

## 4. Controls

The independent replay checks the exact first-jet projection identity and compressed matrix equation for several rational sphere charts and graph perturbation matrices. It constructs moving complements with constant-dominant blocks, includes arbitrarily small $s$ and clouds near opposite tangent displacements, and verifies the pointwise residual-to-anchor squared-distance bound in exact arithmetic (including high-residual sites). It separately checks an example of the linear-dominant regime and finite solution interpolation of the affine rank-one equation; these are normal-form controls rather than a solution of that remaining branch.
