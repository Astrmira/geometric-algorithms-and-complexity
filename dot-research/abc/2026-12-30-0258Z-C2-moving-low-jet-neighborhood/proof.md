# Uniform moving ten-equation endpoint near low tangent-kernel systems

This upgrades the fixed-system cubic-jet result of **c2_cubic_vector_mean_linear** to a genuinely moving neighborhood theorem, using a finite set of Taylor anchors independent of residual levels. Higher-dimensional tangent kernels remain unhandled by this uniform argument; the unrestricted ten-equation endpoint is still open.

## 1. Statement

Identify ten orthonormal quadratic restrictions on $S^3$ with their four-dimensional linear evaluation complements $W$ in the fourteen-dimensional symmetric-matrix hyperplane. Write $V(x)=X X^{\mathsf T}$, $X=(1,x)$, and $\varepsilon_W(x)=\operatorname{dist}(V(x),W)$, uniformly equivalent to the max of the ten normalized residuals. At each exact zero $x_0$ of a complement $W_0$ define its first-jet tangent kernel
\[
K(W_0,x_0)=\{v\in T_{x_0}S^3:D V_{x_0}(v)\in W_0\}.
\]

Suppose every exact zero of a fixed limit system $W_0$ has tangent kernel dimension at most one (including no zeros). Then there is a Grassmannian neighborhood $\mathcal U$ of $W_0$ and constant $C_{\mathcal U,p,K}$ such that for **every $W\in\mathcal U$, every finite sample, every margin $\gamma$**, under $M_p(\varepsilon_W)\le K\gamma$ for fixed $p>0$, all $\gamma$-separated affine caps have a strong net of size $C_{\mathcal U,p,K}R$ at inverse fraction $R$. Constants are common to the moving systems in this neighborhood, not the fixed-system constants specialized at each $W$.

Consequently on any compact collection whose every system is of this type, a finite neighborhood cover gives a uniform endpoint. A sequence of moving systems for which the uniform linear endpoint fails must accumulate at a limit with some exact zero having tangent kernel dimension at least two. This is a necessary condition for failure, not a demonstration of any actual superlinear geometry.

## 2. Uniform finite-anchor sublevel lemma

Let $F\in C^m(I)$ on a closed real interval, with $|F^{(m)}|\ge c>0$ everywhere, $m\ge1$ fixed. The derivative has constant sign. Let $\mathcal A$ consist of both endpoints, all real zeros of $F$ in $I$, and all real zeros of $F'$ if $m\ge2$. Repeated Rolle gives at most $m$ zeros of $F$ and $m-1$ zeros of $F'$ (none of the latter if $m=1$). Thus $|\mathcal A|\le2m+1$.

For any $t\in I$, choose a neighboring anchor $t_0$ such that $|F|$ does not exceed $|F(t)|$ between $t,t_0$. Between consecutive anchors both $F,F'$ have fixed nonzero signs, so $|F|$ is monotone; if $t$ is an anchor choose it itself. On a nonzero segment of length $L$, the $m$-th forward difference at $m+1$ equally spaced points divided by $(L/m)^m$ equals $F^{(m)}(\xi)$ for some intermediate $\xi$, and its absolute value is at most $2^m|F(t)|/(L/m)^m$. Hence
\[
 |t-t_0|^m\le C_{m,c}|F(t)|. \tag{1}
\]
This finite anchor set is independent of residual size. Critical/end points handle absence of a real zero or a positive minimum; no root separation or first derivative lower bound at individual roots is needed.

## 3. Moving local graph, common finite cubic pieces

Fix an exact zero $x_0$ of $W_0$ with one-dimensional tangent kernel. Use a fixed analytic sphere chart near it, with coordinates $(t,y)$, $t$ tangent to the kernel and $y\in\mathbb R^2$ the other tangent coordinates. Choose two coefficient vectors in $W_0^\perp$ whose evaluations have invertible $y$ Jacobian at $(0,0)$. For each nearby $W$, project those coefficient vectors orthogonally to $W^\perp$, obtaining actual equation rows. Their values and derivative jets depend smoothly on $W$ in a local Grassmannian chart. The parameter-dependent analytic implicit function theorem gives a unique local solution graph $y=g_W(t)$ on a common smaller key interval $I$ about zero and common chart neighborhood. On a relatively compact smaller parameter/key neighborhood the physical graph $x_W(t)$ has uniformly bounded derivatives through order four by joint analyticity.

Every approximate site in a suitable smaller fixed chart patch retains its own actual key $t\in I$ and satisfies
\[
\|y-g_W(t)\|\le C\varepsilon_W(x).
\]
Indeed the local inverse in the normal coordinates with parameters $(W,t)$ has uniformly bounded derivative: compare its two actual equation values to zero. When those values are outside the small inverse range, increase the constant using the fixed patch diameter. The corresponding physical point is within $O(\varepsilon_W(x))$ of $x_W(t)$, so all normalized W-equation evaluations on that graph point are $O(\varepsilon_W(x))$ by Lipschitz continuity of the physical evaluation. Constants here are uniform.

For the original graph at $W_0$, the jet classification of **c2_cubic_vector_mean_linear**, §4, provides an $m\in\{2,3,4\}$ and a row $Q_0\in W_0^\perp$ whose evaluation on $x_{W_0}(t)$ has nonzero $m$-th Taylor derivative at zero. Recall why the fourth order suffices: if second and third evaluation jets are in the four-space, together with base and first tangent jets they exhaust it; the fourth jet compressed perpendicular to the base and tangent contains the nonzero square of the radial acceleration vector, impossible in their span. This uses no further jet genericity.

Project $Q_0$ to $W^\perp$ to obtain $Q_W$, and define $F_W(t)=Q_W(V(x_W(t)))$. By joint smoothness and the original nonzero derivative, shrink the common interval and parameter neighborhood so
\[
 |F_W^{(m)}(t)|\ge c>0\quad(t\in I,\ W\in\mathcal U).
\]
For the approximate sites we have $|F_W(t)|\le C\varepsilon_W(x)$. Apply (1) to the one scalar $F_W$. For each moving $W$ this yields at most $2m+1\le9$ anchor keys, its zeros, critical points and endpoints, common to all label residual levels and all queries. Assign each site to an anchor with $|t-t_0|^m\le C\varepsilon_W(x)$. Taylor expansion of the physical graph $x_W(t)$ around that anchor, of degree $m-1\le3$, has error at most $C|t-t_0|^m$ by the uniform derivative bound. Including the actual graph error proves
\[
 x=C_{W,t_0}(t)+e,\qquad \deg C_{W,t_0}\le3,\quad
 \|e\|\le C\varepsilon_W(x), \tag{2}
\]
with the same finite polynomial pieces covering every residual layer simultaneously. This is stronger than a separate bounded piece cover for each layer.

If the tangent kernel at the zero of $W_0$ has dimension zero, choose three equation rows with invertible full tangent Jacobian. The same parameter-dependent inverse yields a moving point $x_W$ solving those three equations near the original zero, and every approximate site within the smaller patch is at distance $O(\varepsilon_W(x))$ from that point. This supplies a constant polynomial piece in (2). It need not be an exact zero of all ten equations.

## 4. Uniform mean aggregation

There are at most four exact zeros of $W_0$, by the preceding product-isolation independence proof for any five distinct sphere evaluations. Choose the fixed small physical patch neighborhoods above, and intersect their finitely many Grassmannian neighborhoods. The compact physical complement has strictly positive minimum residual for $W_0$ (if there are no zeros take the whole sphere); by continuous dependence this lower bound persists uniformly for nearby $W$. Under the mean budget its population fraction is $O_{W_0,p,K}(\gamma^p)$. Use the main bounded-diameter sphere net upper bound $O(p_{\rm out}R\ln(2+1/\gamma))$ there after allocating a fixed share of threshold; this is $O(R)$ because $\gamma^p\ln(2+1/\gamma)$ is bounded.

Assign points in the patches to the at most $4\cdot9$ polynomial pieces of (2). Each original affine score of spatial norm at most one is on that piece genuinely a degree-at-most-three polynomial in its key plus vector noise with norm at most $C\varepsilon_W(x)$. Apply the uniform cubic-vector mean lemma, using fixed equal shares of the absolute heavy threshold among the finitely many pieces and the outside group. On a piece of relative mass $p_i$, conditional noise moment is at most $C K\gamma p_i^{-1/p}$, so the net costs
\[
O_{p,K,W_0}\bigl(Rp_i(1+\ln(1/p_i))\bigr).
\]
The finite sum is $O(R)$. Every heavy trace qualifies in one piece or the complement. This proves the moving neighborhood theorem. Its force is exactly that the common polynomial pieces were chosen before moment-layer splitting. Compactness of a good collection then gives a finite neighborhood cover; conversely any failing sequence has a convergent subsequence whose limit cannot be among the systems just handled.

The theorem does not cover all rank-one compressed blocks of two-dimensional kernels or neighborhoods of maximal three-dimensional tangent kernels. In these cases a multivariate graph residual replaces our univariate one and the finite-anchor argument does not immediately apply. No uniform conclusion is inferred from the earlier fixed nondegenerate proof.

## 5. Controls

The companion replay tests order-one to order-four rational polynomial sublevel-to-anchor bounds with coalescing roots, positive minima, and endpoint minima, together with an explicit moving rational sphere graph whose limiting evaluation has a nonzero fourth-order residual. Anchor locations change with the moving parameter, but for all residual scales a single finite Taylor anchor set suffices. This is a finite independent control of the uniform graph-residual/derivative mechanism, not the proof of the general parameter-dependent implicit-function assertion.
