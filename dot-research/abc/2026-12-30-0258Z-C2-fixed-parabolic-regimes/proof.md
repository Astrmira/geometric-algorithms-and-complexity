# Fixed rank-four exceptional parabolic branch: exact second-jet classification and two linear score regimes

Companion to **c2_fixed_rank4_tangent_block_endpoint** and **c2_cubic_vector_mean_linear**. This refines the last local case not handled by the fixed-system theorem. It does not close even that last fixed-system case, much less the general moving-equation endpoint.

## 1. True rank-one block versus the actual second jet

At a fixed exact zero $x_0$ with two-dimensional tangent kernel $K$, suppose its compressed remaining matrix space $\mathcal B$ contains a nonzero tangent rank-one matrix. Then $\mathcal B$ has dimension one and equals the span of $\tilde v\tilde v^{\mathsf T}$ for a fixed unit tangent $v\in K$. Let $w$ be a unit direction completing $K$, and $n_0$ the missing tangent direction. Tangent chart coordinates are $(t,q,z)$ in directions $(v,w,n_0)$. Here $\varepsilon$ denotes the distance of the evaluation to the fixed four-dimensional $W$, equivalent to the site residual.

As established in the preceding note, on every sufficiently nearby site,
\[
q^2,\ z^2,\ |tq|,\ |tz|,\ |t|^3=O_W(\varepsilon). \tag{1}
\]
By choosing any one equation combination having nonzero derivative in $n_0$, solve it exactly by the analytic implicit function theorem for a graph $z=g(t,q)$, with $g(0,0)=0,Dg(0,0)=0$. Every nearby approximate site retains its actual $(t,q)$ and moves by only $O_W(\varepsilon)$ to that graph. Its full evaluation residual remains $O_W(\varepsilon)$ by local Lipschitzness. Write $x(t,q)$ for this exact local sphere graph and $V(t,q)$ for its evaluation matrix.

Along the exceptional directional slice $q=0$,
\[
x(t,0)=x_0+t v+t^2 A+O(t^3),\quad
V(t,0)=V_0+tD V(v)+t^2 V_2+O(t^3).
\]
The sphere gives $x_0\cdot A=-1/2$. The difference $V(t,q)-V(t,0)-q D V(w)$ is $O_W(|tq|+q^2)$ by the two-variable Taylor formula and bounded second derivatives. This follows, for example, by integrating the difference of the $q$ partial derivative from its value at the origin. Since $D V(w)\in W$ and (1) holds, the projected residual of $V(t,0)$ is also $O_W(\varepsilon)$.

If $V_2\notin W$, this forces $t^2\le C_W\varepsilon$ by its Taylor leading term. Then $q^2,z^2$ similarly bounded, and the quadratic-distance mean proof of the previous note applies after all. Thus some rank-one compressed blocks are not true local obstructions: the full second jet must also belong to $W$.

In the remaining case $V_2\in W$, the four matrices $V_0,D V(v),D V(w),V_2$ are independent because the compressed block of the last is $\tilde v\tilde v^{\mathsf T}$ while the first three compress to zero. They span all of $W$. Moreover on all nearby approximate sites we have the exact-order approximation
\[
\boxed{x=x_0+t v+q w+t^2 A+e,\qquad \|e\|\le C_W\varepsilon, \qquad
|t|^3,tq\text{ in absolute value},q^2\le C_W\varepsilon.} \tag{2}
\]
Indeed $x(t,q)-x(t,0)-q w=O(|tq|+q^2)$ and the dropped third-order $t$ term is $O(t^3)$, all bounded by (1), plus the implicit graph approximation. The box is a true physical coordinate approximation, not a formal sign transfer.

This also identifies the affine normal. Since $A$ has nonzero radial component and $v,w$ are tangent and independent, $\operatorname{span}\{v,w,A\}$ has dimension three. Any affine restriction $L$ in the exact equation span annihilates $V_0,DV(v),DV(w),V_2$, hence $L(x_0)=0$ and its spatial part annihilates all of $v,w,A$. Thus the local quadratic surface in (2) lies exactly in the unique affine three-flat determined by this fixed rank-four system. At least one such affine row exists by the five-versus-ten dimension count. There is not a second independent affine row from this argument.

## 2. A two-coordinate base with arbitrary fixed-dimensional vector noise

A standard extension of the main paired-projections argument will be useful. For labels $(x_i,e_i)$ with $x_i\in\mathbb R^2$, $e_i\in\mathbb R^D$ for fixed $D$, consider affine scores $a\cdot x+b\cdot e-k$, $\|b\|\le1$, separated by absolute margin $\gamma$. No norm or spacing restriction is needed on $x$ or $a$. If the radius of the errors on a layer is at most $\rho$, round the direction of $b$ (retaining its length) to a fixed sphere net of accuracy $c\min(1,\gamma/\rho)$. For $b=0$ any direction suffices; magnitudes at most one ensure score error at most $\gamma/4$. The fixed number of projections
\[
(x,e)\mapsto (x,u\cdot e)\in\mathbb R^3,
\qquad u\text{ in the direction net},
\]
is $O_D((2+\rho/\gamma)^{D-1})$. (A larger exponent $D$ also suffices.) Thus the main hereditary shallow-pair counting principle and three-dimensional halfspace pair estimate yield $O_D((m/k)\ln(2+\rho/\gamma))$ on an $m$-label restriction at threshold $k$. As before, quantized repeats are inseparable and groups too large cannot occur in fixed-depth traces. Summing noise-radius layers by geometric absolute-threshold shares yields
\[
 O_{D,p}(R\ln(2+M_p(e)/\gamma))
\]
for every fixed $p>0$. In particular arbitrary-dimensional vector noise about a two-coordinate affine base with mean norm $O(\gamma)$ has a linear net. This is a direct version of the main two-thin-coordinate projection; no cubic key hypothesis is required here.

## 3. Linear cost in two additional direction regimes of the true parabolic branch

On a local group of (2) consider a separated affine score of spatial norm at most one. Put
\[
a=s\cdot v,\quad b=s\cdot w,\quad c=s\cdot A
\]
for its spatial normal $s$, absorbing the constant term using $x_0$. The score is exactly
\[
a t+b q+c t^2-k+s\cdot e. \tag{3}
\]
The approximation constants and coefficient vector $A$ here depend on the fixed system and zero, whereas $s,a,b,c,k$ vary with the query. Suppose the local group has bare mean $\mathbb E\varepsilon=O(\gamma)$ (or first restrict to labels whose aggregate residual contribution is $O(N\gamma)$ and use the finite-group weighted accounting below).

**Small second tangent coefficient.** For every score with $|b|\le C_*\sqrt\gamma$ for a fixed constant, the entire corresponding family has a linear net. Split the stock at the fixed, query-independent key cutoff $|t|\le\sqrt\gamma$. In this inner group, (1) bounds squared chord distance to $x_0$ by $O(\gamma+\varepsilon)$, so the main diameter/mean bound gives linear cost. In the outer group, $|q|\le C_W\varepsilon/|t|$, hence $|\sqrt\gamma q|\le C_W\varepsilon$. Regard the fixed vector $(\sqrt\gamma q,e)$ as error and $a t+c t^2-k$ as the polynomial key score, with combined error coefficients $(b/\sqrt\gamma,s)$ bounded by a constant. Rescale the errors by that constant to have unit bound. By **c2_cubic_vector_mean_linear**, the quadratic-key arbitrary-vector-noise score family has linear mean cost. Allocating half threshold to each group proves the claim.

**Small parabolic coefficient.** For every score with $|c|\le C_*\gamma^{1/3}$, the whole specified family also has a linear net, with no smallness requirement on $a,b$. Use the two-dimensional base $(t,q)$, and the fixed error vector $(\gamma^{1/3} t^2,e)$ (again rescale by a fixed constant for coefficient norm). Its first moment is $O(\gamma)$ because (1) and H\"older imply
\[
\gamma^{1/3}\mathbb E |t|^2\le
\gamma^{1/3}(\mathbb E |t|^3)^{2/3}=O(\gamma).
\]
The general two-coordinate base lemma of §2 applies directly to (3). No approximation of the quadratic score itself by a common affine score is needed. 

Both arguments work for any fixed positive $p$-moment version: for the second use $(\mathbb E |t|^{2p})^{1/p}\le(\mathbb E |t|^{3p})^{2/(3p)}$. If partitioning the original stock into finitely many neighborhoods/inner and outer groups, conditional residual means can increase by inverse mass fraction. The logarithmic bounds from the relevant diameter, cubic-key or two-base lemmas then cost $O(p_j R[1+\ln(1/p_j)])$ on a group of mass fraction $p_j$ after equal fixed threshold shares. Their finite sum is $O(R)$. For the small-$c$ group the conditional noise ratio increases by at most a fixed power of $1/p_j$, so the same estimate holds. Large-margin cases and groups away from exact zeros use the finite mesh and residual-tail bound in the preceding fixed-system proof.

Finally, if either $|b|$ or $|c|$ is bounded below by a fixed positive constant, the corresponding spatial score is transversal by a fixed angle to the unique global affine normal: its normal annihilates both $w$ and $A$, which are fixed bounded vectors. The transverse first-mean shear theorem then supplies linear cost. Thus for a fixed system the remaining local obstructive subfamily, if any, has intermediate coefficients in both directions:
\[
 \sqrt{\gamma}\ll |b|\ll1,\qquad
 \gamma^{1/3}\ll |c|\ll1,
\]
in the sense that neither of the constant-factor small regimes nor a fixed-degree transversal exclusion is available uniformly. These necessary conditions for a remaining proof difficulty are not a geometric lower bound. They concern the genuine parabolic branch (2), not the nondegenerate t0=2 case already eliminated.

## 4. Independent exact physical and algebraic controls

The companion fixed-rank4 artifact already verifies a genuine fixed $W$ with two-dimensional tangent kernel and cubic-order residual along the rational path $(t,t^2,0)$ in stereographic variables. The product constraints (1) are literal compressed matrix entries. The present replay additionally checks the exact order-three parabolic approximation on rational spherical points at several t/q scalings, and the two coefficient-specific error bounds on actual affine scores. The small-$c$ branch uses the unrounded base $(t,q)$, not a polynomial-key approximation of $q$; the two-base projection and the error rounding are checked directly.
