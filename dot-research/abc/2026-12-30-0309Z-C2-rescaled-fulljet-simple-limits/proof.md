# Rescaled full-first-jet limit: uniform linear nets when the affine matrix equation has simple or second-order zeros

This complements **c2_moving_full_firstjet_constant_block**. It handles many genuinely linear-dominant moving full-first-jet perturbations under a condition on their normalized limiting affine matrix equation, not on whether the constant block dominates. It does not cover degeneracies of that rescaled equation with higher tangent kernels or cubic/quartic-order residual keys.

## 1. Setup and limiting criterion

Recall the exact compressed identity for a four-dimensional evaluation complement $W$ near a full first jet $W_0(x_0)$:
\[
 Y(u)Y(u)^\top=C_0+\sum_{i=1}^3 u_i C_i+O(\varepsilon_W(x)),\qquad
 Y(u)=\left(u,-\frac{\|u\|^2}{2\sqrt2}\right)
\]
in the fixed orthonormal tangent-plus-radial basis of $X_0^\perp$. The base $x_0$, graph coefficients $C_i$, and stereographic key $u$ were defined in that previous note. Its coordinate inverse is uniformly Lipschitz around the pole. Let $L=\|u\mapsto\sum u_i C_i\|$, $s=\sqrt{\|C_0\|}$ and $\sigma=\max(s,L)$, when positive. For all sites in a fixed local sphere patch the identity gives $\|u\|^2=O(\sigma^2+\varepsilon_W)$, by the same quadratic inequality (no dominance assumption). Outside the local patch the residual is uniformly bounded below for $W$ near $W_0$, since the full first jet has unique exact zero $x_0$.

Normalize $v=u/\sigma$, $\widehat C_0=C_0/\sigma^2$, $\widehat C_i=C_i/\sigma$. They have bounded coefficients, and at least one of the normalized block norms equals one. Define a matrix residual polynomial in $v$ by
\[
F_{\sigma,\widehat C}(v)=
\left(v,-\frac{\sigma\|v\|^2}{2\sqrt2}\right)
\left(v,-\frac{\sigma\|v\|^2}{2\sqrt2}\right)^\top
-\widehat C_0-\sum_i v_i\widehat C_i.
\]
On actual sites its norm is $O(\varepsilon_W(x)/\sigma^2)$. Fix a limit block vector $\widehat C^*$ and the limiting residual
\[
F_0(v)= (v,0)(v,0)^\top-\widehat C_0^*-\sum_i v_i\widehat C_i^* .
\]
Its exact real solution set is finite with at most four points: taking the tangent principal block gives the affine rank-one matrix equation $vv^\top=A+\mathcal L(v)$, whose coordinate polynomials all reduce to affine functions on its solution set (closure under products). Affine polynomial interpolation on any finite set of distinct points would otherwise exceed dimension four. The additional radial rows/column only restrict those solutions. This finiteness argument has no slope-conditioning assumption.

Call a given limit **good** if at every exact zero $v_0$ of $F_0$ either:

* $D F_0(v_0)$ is injective (rank three), or
* it has rank two with one-dimensional tangent kernel spanned by $k\ne0$, and
\[
      D^2 F_0(v_0)[k,k]\notin\operatorname{im} D F_0(v_0). \tag{1}
\]
A limit with no exact zeros is good as well. The second condition is an actual nonzero second-order graph residual criterion, not a genericity assertion.

For every fixed good limit $\widehat C^*$, sufficiently close normalized coefficient vectors and sufficiently small $\sigma$ (and original subspace close to its full first jet) have uniform linear-size nets under $M_p(\varepsilon_W)\le K\gamma$ for fixed $p>0$. This is a uniform neighborhood in the **rescaled variables**. Constants can depend on the good limit and budget parameters, but not on the scale $\sigma$, original margin or sample. Rotations of the base point are harmless because the exact normal form is written in orthonormal frames. In particular a moving counterexample accumulating at a full first jet cannot, after this normalization and subsequence selection, have any good block limit. Conditions (1) and its failures are distinct from the earlier unscaled Grassmannian kernel condition.

## 2. Reduction to uniform mean squared distances

Fix the good limit. We can handle every site with residual $\delta=\varepsilon_W(x)$ at least $c_0\sigma^2$ by assigning it to the original base $x_0$, for any fixed $c_0>0$: in the local patch the quadratic bound yields squared chord distance $O(\sigma^2+\delta)=O_{c_0}(\delta)$; the same follows outside the patch from the fixed positive residual lower bound and bounded sphere diameter. Thus only sites with $\delta/\sigma^2<c_0$ matter. Their normalized coordinate $v$ lies in a common fixed compact ball by the quadratic bound. Their actual polynomial residual satisfies
\[
\|F_{\sigma,\widehat C}(v)\|\le C\delta/\sigma^2.
\]
Since the limiting zeros are finite and the complement of small neighborhoods within this fixed ball has a positive minimum residual, by parameter continuity and choice of sufficiently small fixed $c_0$, these low-residual points lie in the neighborhoods of limiting zeros. If there is no limiting zero, all sites are already assigned to the base. One may include all limiting zeros in the finite set; no compactness issue arises outside the ball of interest.

We will obtain a fixed finite number of moving normalized anchors $v_*$ (depending on the rescaled system, independent of $\delta$) with
\[
             \|v-v_*\|^2\le C\delta/\sigma^2. \tag{2}
\]
Map them to actual reference sphere points via $u_*=\sigma v_*$ and the exact inverse stereographic chart of the previous proof. Its uniformly bounded derivative gives squared chord distance at most $C\sigma^2\|v-v_*\|^2\le C\delta$ from the original site. Including $x_0$ for the high residuals gives a fixed bounded number of physical anchors with pointwise distance squared $O(\delta)$. The main diameter/moment spherical estimate and fixed-threshold group splitting then imply the desired uniform linear mean endpoint, exactly as before: the group mass weighted conditional square-distance moments inherit the residual $p$-moment, and the logarithmic costs sum via a finite entropy bound. The task is therefore (2), not a cap-score transfer under the blow-up.

## 3. Simple zeros give actual moving nearby anchors

At a limiting zero where $D F_0$ has rank three, choose three independent scalar component rows of the residual. Their Jacobian in the three variables is invertible, with a fixed positive singular value. The parameter-dependent implicit inverse on a fixed small neighborhood gives one moving normalized point solving these three equations for each sufficiently close $\sigma,\widehat C$. Actual low-residual points in that neighborhood are within $C\delta/\sigma^2$ of this anchor by the common bounded inverse derivative. If their residual values exceed the small inverse-domain bounds, the same estimate follows by increasing the constant using the fixed local diameter; in the low branch $c_0$ can instead be chosen small enough. Since $\delta/\sigma^2<c_0$, their squared distance is also $O(\delta/\sigma^2)$, proving (2). The moving anchor need not solve every component of the original system.

## 4. Rank-two zeros with noncanceling second jet

Now suppose the limiting zero has one-dimensional kernel $k$ and satisfies (1). Choose fixed key/normal coordinates $(t,y)$ at the zero, with $y$ two-dimensional, and choose two residual rows of $F_0$ with invertible normal Jacobian. Their moving two-row system defines a uniform analytic local graph $y=g_{\sigma,\widehat C}(t)$ by the parameter-dependent implicit function theorem. Every nearby approximate normalized point moves by $O(\delta/\sigma^2)$ onto the graph, retaining its key. The other residual components on that graph remain $O(\delta/\sigma^2)$ by the fixed bounded-neighborhood Lipschitz estimate.

Condition (1) gives a fixed linear functional on the matrix residual annihilating the whole derivative image but not its second derivative along $k$. On the limiting exact local graph, the second derivative of the functional's scalar residual at the central key is nonzero: the extra term from the graph's normal acceleration lies in the whole derivative image and is annihilated. For the moving graphs this second derivative stays bounded away from zero over a smaller common key interval by joint continuity. Let $f(t)$ be that scalar residual along the moving graph. For actual keys, $|f(t)|\le C\delta/\sigma^2$. 

Apply the finite-anchor lemma from **c2_moving_rank4_simple_jet_neighborhood** for order $m=2$: use the moving function's roots, critical points and interval endpoints as a common set of at most five anchor keys; every approximate key lies within squared distance $O(|f(t)|)$ of one of these anchors. This follows by monotonicity of $|f|$ between consecutive anchors and the second divided difference. The graph has uniform bounded first derivative, so its normalized positions have squared distances $O(\delta/\sigma^2)$ to the nearby graph anchor. Add the actual-to-graph error $O(\delta/\sigma^2)$, whose square is no larger at these low residuals. This proves (2) here as well. In particular the anchor set is common across every residual layer and can include a critical minimizer even if the perturbed scalar equation has no exact zero.

Conditions (1) and full rank are imposed only at the finitely many *limiting* normalized zeros. The proof does not require every nearby moving zero to have the same rank, or any positive lower bound on distances among its own exact zeros. A compact collection of good normalized block limits is covered by finitely many such neighborhoods and inherits a uniform endpoint. Thus if linear nets fail along a full-first-jet degeneration not already handled by the constant-dominance theorem, any rescaled normalized limit along a subsequence must have some zero with derivative kernel dimension at least two or a rank-two zero for which the second jet is in the derivative image. The latter is precisely a possible cubic or quartic local residual-key degeneration; it has not been solved for these rescaled physical coordinates, because normalized graph approximation errors magnify in tangent score units.

## 5. Nonvacuous explicit good limits and controls

For example, tangent principal equation $vv^\top=\operatorname{diag}(v_1,v_2,v_3)$ has the four exact solutions zero and the three standard basis vectors. At zero its derivative is negative diagonal injection. At a basis vector it is still injective (the off-diagonal entries together with diagonals force all components of the derivative kernel to vanish). The remaining radial rows can be set to zero. This is a normalized linear-dominant good limit, not covered by constant-block dominance.

Also $vv^\top=\operatorname{diag}(0,v_2,v_3)$ has solutions zero, the second and third basis vectors. At the nonzero solutions the derivative is injective. At zero its kernel is the first coordinate direction and the second derivative $2e_1e_1^\top$ lies outside the derivative's image of diagonal matrices supported on the second and third coordinates. Hence this is a good rank-two limit with nonzero second-order residual. Perturbing the first diagonal constant to small values can split or erase the corresponding pair of nearby zeroes without invalidating the finite-anchor proof. Both examples arise from actual moving evaluation complements by taking first-jet graph perturbations whose compressed linear blocks are $\sigma e_j e_j^\top$ and whose constant block is zero (or a smaller moving diagonal perturbation), using the exact compression isomorphism on the first-jet orthogonal complement.

The independent replay verifies these exact matrix solution/derivative conditions and the physical moving graph realizations, including split first-coordinate clusters and positive-minimum versions. It evaluates the original definition of residual through its exact compressed graph-matched relation and checks that squared chord distances to the chosen moving anchors are bounded by a constant times the relevant residual norm. This tests the regime and scaling mechanism; no general degeneracy resolution is claimed.
