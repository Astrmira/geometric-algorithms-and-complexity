# Fixed rank-four quadratic evaluation space: nondegenerate bare first moment and a rank-one tangent obstruction

This note handles a class of **fixed** ten-equation systems at the bare first-moment endpoint and isolates a local algebraic mechanism missing from a simple second-moment-distance proof. The moving-equation, uniform endpoint is not claimed. In particular the needed constants may deteriorate when a system changes or its rank-one tangent directions approach degeneracy.

## 1. Rank-one matrices and finite zero set

Write $X=(1,x)\in\mathbb R^5$ for $x\in S^3$, and $V(x)=XX^{\mathsf T}$, viewed in the fourteen-dimensional symmetric-matrix hyperplane orthogonal to the exact sphere relation. Equivalent fixed coefficient norms only modify constants. A fixed ten-equation system determines the fixed four-dimensional linear evaluation complement $W$ in this hyperplane; the residual norm $\varepsilon(x)=\operatorname{dist}(V(x),W)$ is equivalent to the maximum of its ten original normalized quadratic evaluations. Let $Z=\{x\in S^3:V(x)\in W\}$ be its exact zero set.

There are at most four distinct points in $Z$. In fact any five distinct sphere points have linearly independent degree-at-most-two evaluation vectors. Fix a target among five and split the other four into two pairs. Since a line meets a sphere in at most two points, the target lies on neither pair's affine line. There is an affine linear form vanishing on each pair and nonzero at the target. Their product is a quadratic restriction evaluating to zero on the other four and nonzero at the target. Doing this separately for every target shows independence of the evaluation vectors. A subspace of dimension four cannot contain five. If $Z$ is empty, the continuous residual has a strictly positive minimum on the compact sphere; no samples with average residual $O(\gamma)$ exist for sufficiently small $\gamma$ at this fixed system. The remaining larger margins have a uniform finite grid net independent of $R$.

For a zero $x_0$, let $X_0=(1,x_0)$ and $P$ be orthogonal projection in $\mathbb R^5$ onto $X_0^\perp$. For a sphere tangent vector $v\in T_{x_0}S^3$, write $\tilde v=(0,v)$. The derivative evaluation is
\[
D V_{x_0}(v)=X_0\tilde v^{\mathsf T}+\tilde v X_0^{\mathsf T}.
\]
Define the tangent kernel
\[
K=\{v\in T_{x_0}S^3:D V_{x_0}(v)\in W\},\qquad t_0=\dim K,
\]
and the compressed matrix subspace
\[
\mathcal B=\{PMP:M\in W\}\subset\operatorname{Sym}(X_0^\perp).
\]
The base evaluation $V(x_0)$ and all $t_0$ independent first derivative matrices from $K$ belong to $W$ and compress to zero. They are independent because their action on $X_0$ separates the tangent directions from the base. Consequently $\dim\mathcal B\le 3-t_0$.

Call this zero *quadratically nondegenerate* if either $K=\{0\}$, or
\[
\mathcal B\cap\{\tilde v\tilde v^{\mathsf T}:v\in K,\ v\ne0\}=\varnothing. \tag{1}
\]
This condition is automatic when $t_0=3$, since then $\mathcal B=\{0\}$. It also holds in generic rank-two or rank-one tangent-kernel cases where the compressed remaining space contains no corresponding rank-one matrix.

## 2. Local quadratic distance control

At every quadratically nondegenerate zero, there is a neighborhood and constant, depending on the fixed $W,x_0$, in which
\[
\|x-x_0\|^2\le C\varepsilon(x). \tag{2}
\]
Here is the proof, paying attention to possible small tangent directions.

Use coordinates $s\in T_{x_0}S^3$ near zero with $x=\sqrt{1-\|s\|^2}\,x_0+s$. The derivative of $V$ projected to $W^\perp$ is injective on the orthogonal complement of $K$ in the tangent space. If $K=0$, its fixed smallest singular value gives directly $\|s\|\le C\varepsilon(x)$ for sufficiently small $s$ by the quadratic Taylor remainder. More generally the same expansion yields
\[
\|s_{K^\perp}\|\le C(\varepsilon(x)+\|s\|^2). \tag{3}
\]
Suppose (2) fails arbitrarily near $x_0$; then choose a sequence with $s\to0$ and $\varepsilon(x)/\|s\|^2\to0$. Equation (3) shows that the normalized tangent directions approach $K$. After passing to a subsequence they approach a unit $v\in K$. On the other hand the exact identity
\[
P V(x) P=(PX)(PX)^{\mathsf T}
\]
has $PX/\|s\|\to\tilde v$ by the sphere chart expansion. The orthogonal compression is a bounded linear map, so the distance of this compressed rank-one matrix to $\mathcal B$ is at most $\varepsilon(x)$. Dividing by $\|s\|^2$ and taking the limit gives $\tilde v\tilde v^{\mathsf T}\in\mathcal B$, contrary to (1). Since the sphere chart's $\|s\|$ and chord distance are comparable near zero, this proves (2) with a fixed local constant.

## 3. Linear fixed-system net bound when all zeros are nondegenerate

Suppose every exact zero of this fixed $W$ satisfies (1), including the $K=0$ alternative. Then the naked mean residual condition $\mathbb E\varepsilon(x_i)\le C_0\gamma$ implies $\tau=O_{W,C_0}(R)$ for all $\gamma$-separated affine traces on the full sample. More generally a fixed positive $q$-moment of $\varepsilon$ gives the analogous statement when $M_q=O(\gamma)$, by replacing squares with the $2q$ moment as below.

If $Z$ is nonempty, its size is at most four. Near each zero use (2); on the compact complement of their neighborhoods, $\varepsilon(x)$ has a positive minimum. The sphere diameter is bounded. Consequently throughout the sphere
\[
\operatorname{dist}(x,Z)^2\le C_W\varepsilon(x).
\]
Assign every site to a nearest zero. With $p_j$ its cluster's relative population and $D_{2,j}$ its root mean square chord distance to that zero, we have $\sum p_j D_{2,j}^2\le C_W C_0\gamma$.

Use the main diameter/paired-projections estimate from paper/geometric-transversals/chapters/11-paired.tex: at arbitrary absolute threshold $k$ on an $m$-label group with root mean square distance to a fixed reference $D_2$, the sphere affine-separated net cost is
\[
O\left(\frac{m}{k}\ln(2+D_2^2/\gamma)\right).
\]
This follows directly from that section's diameter bound $O((m/k)\ln(2+D^2/\gamma))$ and moment-layer averaging at exponent two about the reference point (inner ball subsets have diameter at most twice the reference radius). Allocate equal threshold shares among the at most four nearest-zero clusters, ignoring groups below the share. Their actual nets unite to a net of the full sample. Concavity, or a direct weighted logarithm estimate, gives
\[
\sum_j p_j\ln(2+D_{2,j}^2/\gamma)
\le\ln\bigl(2+\sum_j p_jD_{2,j}^2/\gamma\bigr)=O_{W,C_0}(1).
\]
This proves the stated linear estimate. For a fixed $q>0$, (2) similarly bounds the global $2q$-moment of nearest-zero distances by $C_W M_q^q$; the same diameter/mean averaging at exponent $2q$, followed by the fixed finite number of clusters and the logarithmic growth, yields $O_{W,q,C_0}(R)$ when $M_q/\gamma$ is bounded. For example each cluster has moment radius squared $O_W M_q p_j^{-1/q}$; the sum $p_j\ln(2+C_W p_j^{-1/q})$ is bounded for at most four clusters.

The theorem includes any fixed ten-equation system all of whose zeros have injective tangent derivative, and also the opposite maximal tangent-kernel case. It is not a uniform moving result: distances of the compact rank-one direction set from $\mathcal B$, local derivative singular values, and distances between zeros can all approach zero as $W$ changes. 

## 4. The exceptional two-dimensional tangent-kernel mechanism

Consider a fixed zero with $t_0=2$ and condition (1) failing. Then $\dim\mathcal B\le1$, and it must equal the span of $\tilde v\tilde v^{\mathsf T}$ for a fixed unit $v\in K$ (unique tangent line). Choose a second unit tangent direction $w\in K$ orthogonal to $v$ and $n\in T_{x_0}S^3$ normal to $K$. Write tangent chart coordinates
\[
s=t v+q w+z n.
\]
Here $q$ is just a tangent coordinate, not the moment exponent. The compressed vector is exactly
\[
PX=t\tilde v+q\tilde w+z\tilde n+
    (\sqrt{1-\|s\|^2}-1)P(0,x_0).
\]
The four displayed directions are mutually orthogonal, and $\|P(0,x_0)\|=1/\sqrt2$. In particular the last compressed coordinate has absolute value comparable to $\|s\|^2$ for small $s$. Because the rank-one product lies within $O(\varepsilon)$ of the one-dimensional subspace $\mathcal B$, all its entries other than the $vv$ entry are $O(\varepsilon)$ in this fixed orthonormal basis. Thus the actual local coordinates satisfy
\[
q^2,\ z^2,\ |tq|,\ |tz|,\ |t|\,\|s\|^2=O(\varepsilon),
\qquad\text{in particular } |t|^3=O(\varepsilon). \tag{4}
\]
These are uniform in the local points of this fixed system. They are stronger than a radius-only quartic estimate, though weaker in the long key than (2).

Furthermore, as the derivative in direction $n$ is not in $W$, choose a fixed quadratic restriction in the equation space whose derivative on $n$ is nonzero. It vanishes at the exact zero, and its derivatives on $K$ vanish. Taylor expand in the tangent chart. Its evaluation has leading terms
\[
c z+\alpha t^2+\beta t q+\chi q^2
+O(|z|\,\|s\|+\|s\|^3),\qquad c\ne0.
\]
The mixed $tq$, $q^2$ terms are $O(\varepsilon)$ by (4). The cubic terms obey the same bound: $|t|^3=O(\varepsilon)$ and $|q|,|z|\le C\sqrt\varepsilon$ for small residual, with the usual $(|t|+|q|+|z|)^3$ bound. To absorb the explicit $|z|\|s\|$ term first use sufficiently small neighborhood, obtaining $|z|=O(t^2+\varepsilon)$. Substitute it back: $t^2\|s\|$ is $O(\varepsilon)$ because each of $|t|^3$, $|t|^2|q|$, $|t|^2|z|$ is so by (4). Therefore
\[
 z=c_2 t^2+O(\varepsilon)
\]
for a fixed $c_2$. Also $x_0\cdot x-1=-t^2/2+O(\varepsilon)$ by (4) and the exact sphere chart. This is a precise local parabolic-normal control. It need not give a **second independent affine constraint**: its combination can agree with the already guaranteed one global affine row, while the transverse $q$ coordinate may retain size $\sqrt\varepsilon$ or $\varepsilon/|t|$. The first-moment clustering proof of §3 cannot replace $\|s\|^2$ by $\varepsilon$ here. We give no linear endpoint claim for this exceptional local family, nor for all $t_0=1$ rank-one-block possibilities.

## 5. Exact example: the degeneracy is real, not a proof artifact

Fix $x_0=(0,0,0,1)$, with tangent basis the first three coordinate directions. Let $W$ be spanned by the base evaluation, the first derivative matrices in directions $e_1,e_2$, and the second Taylor coefficient of the sphere path along $e_1$. Its compressed nonzero block is a multiple of $\tilde e_1\tilde e_1^{\mathsf T}$, so $t_0=2$ and (1) fails. The subspace lies in the correct fourteen-dimensional sphere-restriction hyperplane, and a real orthonormal ten-equation complement exists.

Take the exact rational S3 path obtained from Cartesian stereographic coordinates $(u,u^2,0)$ for rational small $u$. Its first tangent coordinate has order $u$, the second order $u^2$, and the first two Taylor orders of its evaluation all lie in $W$. Therefore residual is $O(|u|^3)$, and the compressed radial/tangent or cross-coordinate entry gives a matching lower $c|u|^3$. The chord distance squared to $x_0$ is of order $u^2$, genuinely larger than its residual by an unbounded factor. This only refutes the proposed quadratic-distance-to-zeros estimate for such $W$; the physical curve itself can have very small transversal cost, so it is **not** a counterexample to the desired ten-equation net endpoint.

The replay checks the rank and block identities of this fixed W, the cubic residual upper and lower certificates using explicit rational linear combinations in W, the exact small-coordinate parabolic estimates, and a nondegenerate comparison using the complete first jet (compressed block zero, residual order distance squared). A bounded-size independent exact evaluation check also validates the five-point isolating product argument on rational sphere samples.
