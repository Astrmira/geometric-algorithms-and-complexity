# Convexification forces local collapse of the mixed score matrix

Consider the full depth-m q-ary product table ($q=2^{20}$): column $(s,t)$ is an open ball in three dimensions, horizontal and vertical leaves index the two coordinates. A row at height $v$ consists of a horizontal node of height $v$ and a vertical prefix of length $v$; exactly their product hits. Write $F_{st}(x)=|x-c_{st}|^2-R_{st}^2$. Assume centers, squared radii, data have at most $Cm$ rational bits for any fixed constant $C$. We may allow zero miss margins throughout.

**Result.** There exist $d,c>0$ depending on $C$ with the following property. For any integer $1\le f\le dm$, fix *any* length-$f$ vertical prefix $J$. Take uniform horizontal node $I$ of height $f$ and uniform vertical leaf $t$ over $J$. With probability at least $1-\exp(-cm)$ the following holds simultaneously. Form the matrix
$$
 M_{Ks}=F_{st}(x_{K,t|\mathrm{height}(K)}),\quad K\subsetneq I,\quad s\in I.
$$
Use **every** proper descendant, including the singletons and nested rows. For any two disjoint rows $P,Q$ let $D_{PQ}$ be the vector $M_P-M_Q$ divided by its range over columns. Every such range is positive. Fix **any** one $D_0$ in this list. Then for each $D_{PQ}$ there are a sign and a scalar $a$ such that
$$
 \|D_{PQ}-a\mathbf1\mp D_0\|_\infty\le\exp(-cm).
$$
Thus even directions whose own oscillation is tiny must collapse after **independent** normalization. No initial ordering, curvature, local rank, or metric conditioning is assumed. The claim concerns actual powers, not their signs in isolation.

In particular for $U=\max_{K,s}|M_{Ks}|$ we have a simultaneous fit
$$
 M_{Ks}=A_K+B_s+C_K (D_0)_s+O(U\exp(-cm)).
$$
Indeed a nested pair difference is the sum of two disjoint-pair differences using a node in another child of $I$; each range is at most $4U$. Subtract an arbitrary fixed row. Equivalently the mixed second differences (double centering or subtracting a fixed row and column) are within $O(U\exp(-cm))$ entrywise of rank one, even if the actual local power span is four or five. This also applies on transposition. A union bound works at all eligible heights on a random path, taking each height with its own prefix. The error need not be small relative to **all** individual margins, so this alone does not rule out the unrestricted table.

## Line piercing after contraction

For any $f\le m/2$ and fixed $J$, attach independently to each $I$ any line $L_I$ in center space. There is $a>0$ depending only on $C$ such that
$$
 \Pr_{I,t}\{ L_I\cap \operatorname{conv}\{c_{st}:s\in I\}\ne\varnothing \}\le e^{-am}.
$$
Indeed retain only rows of height $\ge f$ whose vertical prefix extends $J$. Leaves of the new depth-$(m-f)$ table are the blocks $I$ and the vertical suffixes of $t$. In each retained cell all powers with $s\in I$ have identical hit/miss decisions on those rows. A convex combination takes the same decisions, its quadratic coefficient is one, and its center is the corresponding convex combination. Its squared radius is positive because the bottom row of $I$ is hit. Hence each pierced cell admits an actual open-ball replacement centered on $L_I$. The lines may vary without any joint description or bit bound.

Apply the one-sided collinear case of the [signed line argument](../c2-signed/README.md) with the [subexponential mask estimates](../c2-cross/SIGN.md). To spell out the specialization: transpose the contracted table, so $I$ indexes the fibres. At a fixed fibre write $c=V+zu$ along its line. Membership is an affine line test $|x|^2-2V\cdot x<2z(u\cdot x)+R^2-|c|^2$ in two coordinates with **denominator one at every row**. Strictify misses by shrinking. The short-data version permits real choices, by eliminating each line's two coefficients and choosing the common chart in fixed dimension. In the mask proof there is no need for a second mask, pivot leaf, inversion or re-anchoring: use every available label as a bottom anchor with every matching height coloured. Equivalently begin at $b_0=0$ with the retained fibre masks as $A_t$, discarding fibres below half mean density, and use the same entropy, representative, volume and local exclusion estimates. If the pierced density is $\alpha=\exp(-o(m))$, $\rho=\log m+\log(1/\alpha)=o(m)$ and $(Cm)\rho=o((m-f)^2)$, exactly the contradiction regime of those estimates. Since this precludes every such sequence it gives a fixed positive exponent $a$, uniformly in the chosen heights and prefixes.

## Why two projected difference axes suffice

Choose independently for each $I$ any two disjoint-pair tests $P,Q$ and $R,S$ (the pairs may overlap one another). These data positions are fixed for all $t$ over $J$. Each difference is an affine function of the center alone:
$$
 F(P)-F(Q)=|P|^2-|Q|^2-2c\cdot(P-Q).
$$
Here a row letter also denotes its data position. Project the whole center hull by these two functions. Each axis strictly straddles zero: a label from one row and one from the other witness opposite signs. Let $W_1,W_2$ be the two positive widths. If the projection is rank deficient the area is zero. Otherwise the inverse of any specified projected point is a line.

Choose a dyadic upper bound $H_i$ for each $W_i$ uniformly from the $O_C(m)$ possible bins, independently for each block and axis. The range bound follows by fixed-size rational arithmetic; no estimates on the angle between axes are necessary. Choose a uniform projected point in $[-H_1,H_1]\times[-H_2,H_2]$. With probability $\Omega_C(m^{-2})$ both bins satisfy $W_i\le H_i<2W_i$, in which case the projected hull lies in that box. Thus the expected area divided by $W_1 W_2$ is $O_C(m^2 e^{-am})$ by line piercing.

There are at most $2q^f$ proper descendants and fewer than $(2q^f)^4$ ordered pair comparisons per block. Index them by their relative words, making each selection independently of the suffix of $t$. Take $4d\log q<a/4$, $d<1/2$. By Markov and a union bound, except on an exponentially small fraction **all** normalized areas are at most $e^{-am/4}$. For a cloud with coordinates $D_0,D_{PQ}$ both of width one, join the two points extreme in the first coordinate. Every other point has vertical residual at most twice that area from the joining line (triangle area). Its slope has absolute value between one minus four times that area and one. Rounding to the nearer sign proves the assertion after reducing $c$.

For short queries alone one may transfer data first as in C2, preserving centers and subtracting a common tiny number from squared radii. All mixed differences above are unchanged in the radius coordinate. The numerical fit then concerns the **replacement data**, not any uncharged original positions.
