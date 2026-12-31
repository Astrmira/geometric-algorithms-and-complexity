# C2: two-sided radial margin debt and a real plane-slab alternative on arbitrary-precision combs

## 1. Countable affine-witness rows

Let an actual ordinary open-ball bank on N distinct real physical labels have at most K actual hits per row and real label-pair codegree λ. Fix target \(\epsilon>0\). Use any finite library of stock subsets S with apex \(a\in P\) (in particular the stock-apex library of c2_projective_angular_stock_apex_library) whose total stock membership per label is \(O(N^{\theta_0})\) for sufficiently small fixed \(\theta_0>0\). A finite fixed orthonormal frame palette and six dominant-coordinate charts are allowed. Translate its actual apex to zero; write its chart as
\[
                x>0,\quad |y|,|z|\le x,\quad
                Q=\|u\|^2=x^2D,\quad 1\le D\le3.
\]
The actual apex label itself is excluded from these charts. For a ball with translated center c, radius R, put \(C=\|c\|^2-R^2\). The genuine positive squared-distance score is
\[
                         g(u)=2c\cdot u-Q(u)-C.
\tag{1}
\]
No absolute curvature/radius, numeric bit, radial span or angular conditioning restriction is imposed.

For a positive prefix cutoff b on actual x coordinates, the affine score
\[
                         A_b(u)=2c\cdot u-C-3b x
\tag{2}
\]
satisfies \(A_b\le g\) on every stock label with \(0<x\le b\), because \(Q\le3x^2\le3bx\). Further, any genuine mark there with \(g(u)/x\ge3b\) is an actual strict hit of the affine witness: \(A_b=g+Q-3bx\ge Q>0\). It is not necessary to use the much stronger deep-margin condition \(g\gtrsim b^2\); the loss here decreases linearly with the mark's own radial x even when its containing prefix extends to b.

For a sufficiently large constant L depending on \(\epsilon\), the number of rows admitting **any** such prefix with ≥L actual marks satisfying \(g/x\ge3b\) is at most
\[
                        O_\epsilon(\lambda(1+K)^2 N^{1+\epsilon}).
\tag{3}
\]
To see this, in each fixed library group and chart use the one-coordinate high-arity rank canonical stock library of c2_precision_free_rank_box_affine_witness on x. Any prefix decomposes into at most a constant \(D_\theta\) pieces, and total mass of the library is ≤\(C_\theta N^\theta |S|\) for an arbitrarily small desired fixed \(\theta>0\). Choose a piece retaining two or more qualifying physical marks. The actual affine trace (2) on that fixed piece has ≤K genuine stock hits, and no false hits. The 3D shallow halfspace trace bound \(O(s(1+K)^2)\) on an s-label stock, as used in main 44 and the rank-box packet, counts its possible traces. Each such trace with two physical labels can represent at most λ indexed rows. Sum over the fixed groups, charts, and rank pieces using \(\theta+\theta_0<\epsilon\). This proof applies to arbitrary candidates b even if their absolute range is doubly exponentially large or small.

We can separately count all rows with ≥L chart hits and \(C\le0\). If C<0 it hits the actual stock apex, so any such row shares it and each of its ≥L other actual chart labels, giving ≤\(\lambda |S|/L\) rows per group by pair counting. If C=0, invert around zero via \(v=u/Q\) (\(u\ne0\)); the actual chart trace is exactly the strict affine halfspace \(2c\cdot v-1>0\). Its shallow count and λ charge give (3). Apex is an actual stock label by hypothesis; if not, the C<0 charging step is not justified.

If \(C>0\), the same inversion is an ordinary actual ball with center \(c/C\) and squared radius \(R^2/C^2>0\), with actual power
\[
              g'(v)=g(u)/(C Q),\qquad
              x'=x/Q=1/(xD),\qquad g'(v)/x'=g(u)/(C x).
\tag{4}
\]
Indeed \(C\|v\|^2=\ C/Q\), and dividing (1) by \(C Q\) verifies the completed-square expression. This uses a single shared inverted stock per chart, not a row-dependent coordinate map, and \(x'>0,\ |v_y|,|v_z|\le x'\). Inversion is injective off zero and preserves the actual strict membership signs and all physical label-pair co-occurrences on this stock. Thus the same prefix affine-witness count (3) holds for inverted rows with any ≥L marks satisfying \(g'/x'\ge3b'\) at \(x'\le b'\), using the rank library on actual inverted x'. Summing original, inverted and C≤0 contributions only gives the same order (3).

The previous radial-block window transfer required a finite-library direction dependence parameter. No such parameter appears here. These are certificates of true *subtraces*; no assertion is made that a full radial ball trace has constantly many angular halfspace windows.

## 2. A rank-debt inequality for every remaining true ball

Remove the rows counted by §1 over the chosen library. Take any other row and any chosen apex chart with m≥L actual distinct marked hits. Then \(C>0\). Suppose their ordered positive x coordinates have consecutive strict ratios
\[
                       x_{j+1}/x_j\ge\Gamma>3,\qquad
                       1\le j<m.
\tag{5}
\]
These are actual physical radial coordinates, not an approximation. All mark-specific angular factors \(D_j=Q_j/x_j^2\) are in [1,3]. Hence the inverted x coordinates \(x_j'=1/(x_jD_j)\) are strictly **decreasing** in the same original j order.

Define the forward and backward spans of the actual power slack at mark j by
\[
 F_j=\#\{\ell\ge j:3x_\ell\le g_j/x_j\},\qquad
 B_j=\#\{\ell\le j:3/(x_\ell D_\ell)\le g_j/(C x_j)\}.
\tag{6}
\]
Both may be zero. By exchanging the order of counting pairs,
\[
 \sum_j F_j=\sum_\ell\#\{j\le\ell:g_j/x_j\ge3x_\ell\}
                             \le (L-1)m ,
\]
since otherwise an original prefix \(b=x_\ell\) has ≥L genuine affine-witness marks. Similarly
\[
 \sum_j B_j=\sum_\ell\#\{j\ge\ell:g_j/(Cx_j)\ge3/(x_\ell D_\ell)\}
                             \le (L-1)m                         \tag{7}
\]
by the inverted prefix with \(b'=1/(x_\ell D_\ell)\), because the inverted order reverses. These inequalities hold for any actual selected mark subset (having many qualifying subset marks would suffice to count the row); no equality between original and inverted power units was assumed beyond (4).

For any \(0<\eta<1\) let \(J=\lceil4L/\eta\rceil\). By (7), at most \(\eta m\) marks have \(F_j\ge J\) or \(B_j\ge J\). For every remaining mark,
\[
  j+J\le m\ \Longrightarrow\ g_j/x_j<3x_{j+J},\qquad
  j-J\ge1\ \Longrightarrow\ g_j/(C x_j)<3/(x_{j-J}D_{j-J}).
\tag{8}
\]
These are strict because (6) counts weak inequalities; sorted monotonicity means reaching either endpoint would already give ≥J qualifying indices.

## 3. Actual near-affine plane alternative on both sides of the sphere's radial balance

Fix any \(\Lambda>1\), independent of input precision. Call j low if \(j+J\le m\) and \(x_{j+J}\le\sqrt C/\Lambda\); high if \(j-J\ge1\) and \(x_{j-J}\ge\Lambda\sqrt C\). Apart from at most
\[
               2J+1+\lceil 2\ln\Lambda/\ln\Gamma\rceil
\tag{9}
\]
indices, every mark is low or high. Indeed the central band \((\sqrt C/\Lambda,\Lambda\sqrt C)\) contains at most \(1+\lceil2\ln\Lambda/\ln\Gamma\rceil\) labels by (5). The first J indices beyond either low/high subpath endpoint add at most 2J, including if one of the sides is empty or spans the whole list.

For a low mark satisfying (8), its actual score identity gives
\[
 0<2c\cdot u_j/C-1 = (g_j+Q_j)/C
       <3x_j x_{j+J}/C+3x_j^2/C\le6/\Lambda^2.
\tag{10}
\]
Thus it lies on the positive side of the genuine affine plane \(2c\cdot u=C\), within relative slab thickness \(6/\Lambda^2\) (relative to that plane's distance from the physical origin). This statement remains an exact signed estimate on true powers, not a sign-equivalence assertion for all stock labels.

For a high good mark \(v_j=u_j/Q_j\), the same true identity and (8) yield
\[
\begin{aligned}
 0<2c\cdot v_j-1&=(g_j+C)/Q_j\\
 &<\frac{3C}{x_j D_j x_{j-J}D_{j-J}}
       +\frac C{x_j^2D_j}\le4/\Lambda^2 .
\end{aligned}
\tag{11}
\]
So after the shared actual inversion it lies within relative thickness \(4/\Lambda^2\) of the genuine positive side of affine plane \(2c\cdot v=1\). The two planes' normals are the same translated physical center c, and their offsets reflect the true C of that row. Since C>0 implies c≠0, both relative geometric statements are meaningful.

Combining (7)–(11) gives a **two-sided radial slack debt** and a plane-slab necessary condition for all but \(\eta m+O(L/\eta+1+\ln\Lambda/\ln\Gamma)\) of the selected comb hits of every non-counted row. In particular when m grows, the exceptional count can be a small fixed fraction for any prescribed fixed \(\Lambda\) and \(\eta\). It is insensitive to how many orders of magnitude separate adjacent scales and to the condition number of any finite direction library. It also charges weights by actual radial ranks, not coordinate bit length.

This does not imply that the true marks in the remaining slabs possess suitable dispersed angular projection, nor that the actual plane halfspaces preserve all row hit/miss signs. In particular the planes in (10), (11) are only near-contact descriptions for these genuine hits. Establishing an additional joint geometric structure of their residual slabs is needed for the unrestricted spatial/angular comb case of C2/103. The earlier projective-angular and normalized-score-and-two-projections theorems cover different sufficiently dispersed subcases.

## 4. Independent actual control

The replay uses real rational very lacunary radial stock points with actual x values \(\Gamma^j\) spanning both sides of balance radius one. An actual far-center ordinary sphere has positive C=1 or 9/4. For x and positive target t, choose the rational ordinate y=(C+x²+3t/2)/(2c_y); the actual power is 3t/2−y². True exact checks show y²<t/2 and hence the requested small or large positive slack, with no symbolic square-root approximation. It includes actual negative y same-x stock misses and the excluded apex. The selected bank has **zero forward and backward debt** in (6), even with arbitrarily many scales in principle, and exhibits both (10) and (11). This is a genuine adverse control to any argument assuming the rank-debt condition alone impossible. The large-slack companion on the same radial rank stock gives many true original and inverted prefix witnesses (2), directly verifies no false hits on actual chart stock and checks (4) via physical inverted sphere centers and radii. The C=0 affine inversion identity is separately controlled. Every point is rational except harmless actual radius square roots, and all tested inequalities use exact rational squared powers.

The result is a precision-free geometric reduction for real comb traces, not a completed C2 or C1 proof.
