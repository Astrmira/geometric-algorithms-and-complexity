# Native cubic high-girth exact-one promise: deterministic subexponential baseline

This is a reconstruction of the established baseline, not a new quasipolynomial result.

Let $B$ be the real $N\times N$ incidence matrix of a cubic bipartite incidence graph with $N$ materials and $N$ rows, each incidence simple, each row and material degree three. If the hypergraph is linear with Berge girth $g$, the incidence graph has girth $2g$. For any integer $r<g$, the distance spheres up to radius $r$ have the counts of the infinite 3-regular tree: distinct nonbacktracking paths of length at most $r$ from their common start cannot collide at an endpoint or yield a shorter path, since that would produce a cycle of length at most $2r<2g$.

Write $A=\begin{pmatrix}0&B\\B^T&0\end{pmatrix}$. Define nonbacktracking polynomials
$q_0(t)=1, q_1(t)=t, q_2(t)=t^2-3$, and
$q_k(t)=tq_{k-1}(t)-2q_{k-2}(t)$ for $k\ge3$.
By the adjacency recurrence for nonbacktracking walks, $q_k(A)e_v$ is the indicator of the actual distance-$k$ sphere for $0\le k\le r$. These vectors are mutually orthogonal and their squared norms are
$s_0=1,\ s_k=3\cdot2^{k-1}$ for $k\ge1$.
At zero, $q_{2j}(0)=(-1)^j3\cdot2^{j-1}$ for $j\ge1$, and $q_{2j+1}(0)=0$.

Set

$$
K_r=\sum_{k=0}^r\frac{q_k(0)^2}{s_k}
=1+\frac32\lfloor r/2\rfloor,
\quad p(t)=K_r^{-1}\sum_{k=0}^r\frac{q_k(0)q_k(t)}{s_k}.
$$

Then $p(0)=1$ and $\|p(A)e_v\|_2^2=1/K_r$. If $P$ is the orthogonal projector onto the real kernel of $A$, the identity $Pp(A)=P$ gives $P_{vv}=\|Pe_v\|_2^2\le1/K_r$. Taking the trace and using equality of the left and right nullities of square $B$, we obtain

$$
2\dim_{\mathbb R}\ker B=\dim_{\mathbb R}\ker A\le\frac{2N}{K_r}.
$$

For $g\ge c\log N$ and fixed $c>0$, the real nullity is $O(N/\log N)$.

For an exact-one cover, solve $Bx=\mathbf 1$ over the rationals. If inconsistent, reject; otherwise choose a free-coordinate set of size $d=\dim\ker B$ by exact Gaussian elimination. Enumerate its $2^d$ binary assignments. Each determines at most one rational vector in the affine solution space; verify every coordinate belongs to $\{0,1\}$ and every original row sums to one. Bit complexity of exact elimination and rational reconstruction is polynomial in $N$ for this integer matrix. This gives deterministic exact decision time $2^{O(N/\log N)}\operatorname{poly}(N)$.

For the specified B2 zero-residual formulation, let $z=\mathbf1-x$. Zero odd-intersection rows for $z$ implies every row has odd $x$-count, while $|z|\ge 2N/3$ implies $|x|\le N/3$. Hence every $x$-row count is at least one, and summing the row counts gives $3|x|\le N$. They must all equal one. The converse follows immediately from an exact-one cover. Thus exact-one decision distinguishes the native promised zero versus fixed positive-gap instances, without needing to estimate the gap.

The time bound is **subexponential, not quasipolynomial**. Because the independent reduction can incur polynomial blowup, this baseline alone gives neither the requested NP inclusion nor a subexponential algorithm for unrestricted SAT in its original input length.
