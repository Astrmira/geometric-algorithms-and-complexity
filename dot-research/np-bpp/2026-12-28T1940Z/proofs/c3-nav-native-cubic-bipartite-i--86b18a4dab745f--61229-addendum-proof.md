# Exact cycle-space quadratic sign rank for cubic bipartite incidence: high-girth linear quotient obstruction and fixed-branch Gauss evaluation

C3, with NAV's retained-edge Gauss observation. 2026-12-29. This is a concise addendum to the exact cubic soft Gibbs centered loop-series/branch-boundary proof of the same date. It is a rank obstruction for one natural cycle-phase compression, not a lower bound on a solver, approximation, or arbitrary matching/Ising evaluator.

Let \(H\) be a proper cubic bipartite incidence graph with \(N\) vertices per shore, \(3N\) edges and \(c\) connected components. Its binary incidence boundary matrix is \(D\), and its biadjacency matrix is \(A\) over GF(2). The cycle space \(C=\ker D\) has dimension \(3N-(2N-c)=N+c\). Every cycle-space vector has even Hamming weight because the graph is bipartite (sum its degrees on one shore).

The natural sign of the even-loop phase is the binary quadratic form
\[
 q(x)=|x|/2\pmod 2,\quad x\in C .
\]
Indeed, each even loop vertex of a row has degree two, so the number of nonempty row vertices is half its edge count, and the corresponding row moment is negative in the uniform BP loop expansion. The polarization is
\[
 q(x+y)+q(x)+q(y)=x\cdot y
\]
because XOR weight is \(|x|+|y|-2|{\rm supp}(x)\cap{\rm supp}(y)|\). Thus the radical is exactly \(C\cap C^\perp\), the binary bicycle space.

Put \(L=DD^T\). The cut space is the image of \(D^T\), and the radical is the image under \(D^T\) of \(\ker L\): a cut \(D^Tz\) belongs to \(C\) precisely if \(Lz=0\). The kernel of \(D^T\) consists of constants on the \(c\) graph components, of dimension \(c\), and is contained in \(\ker L\). Therefore
\[
 \dim\operatorname{rad}(q)=2N-\operatorname{rank}L-c.
\]
Since all vertices have degree three, the diagonal degree entries are one in characteristic two. Thus
\[
 L=\begin{pmatrix}I&A\\ A^T&I\end{pmatrix},
 \quad\operatorname{rank}L=N+\operatorname{rank}(I+A^T A).
\]
Elementary elimination of the first identity block proves the rank equation. Consequently the exact sign polar rank is
\[
 \boxed{r_q=\operatorname{rank}(I+A^T A)+2c.} \tag{1}
\]
The right side is even, as it is the rank of an alternating form. Equation (1) is mechanically acquired by binary elimination on the actual incidence; it does not require a cycle basis search.

If the incidence girth is at least six, two material IDs share at most one row, and each material has six different material cooccurrence neighbors (two in each of its three rows). The matrix \(I+A^TA\) has zero diagonal since each column of \(A\) has weight three, and its off-diagonal entries are exactly these cooccurrence indicators. It has precisely six ones in every row and every column. Choose a basis of its rows. The union of their supports covers all columns, because otherwise the missing column would vanish on their span, contrary to the matrix having no zero columns. Each basis row has weight six, yielding
\[
 \operatorname{rank}(I+A^TA)\ge N/6,\qquad
 \boxed{r_q\ge N/6+2c.} \tag{2}
\]
This is uniform over the proper high-girth cubic family.

A linear or affine twist of \(q\) does not change its polar form. Any linear quotient through which the twisted quadratic function factors must have kernel in the radical, hence quotient rank at least \(r_q\). If a restriction to an affine translate of a subspace is affine linear (and thus has constant sign after a possible linear twist), that subspace is isotropic. Its dimension is at most \(\dim C-r_q/2\): modulo the radical, a totally isotropic subspace of the nondegenerate alternating quotient has dimension at most half its rank, by inclusion in its annihilator. Thus the codimension is at least \(r_q/2\). These bounds apply to the full phase support, not to an arbitrary restricted nonlinear subset or unrelated sign representation.

They also survive a small branch deletion in the preceding loop theorem. For a specified set \(B\) of degree-three loop vertices, all edges incident to \(B\) are forced, and the residual parity subgraphs run over an affine translate of the cycle space \(C'\) of the graph obtained by deleting those forced edges. View \(C'\) as a subspace of \(C\) by zero extension on deleted edges. Its codimension is at most the number of deleted edges, which is at most \(3|B|\), since it is the intersection of the corresponding coordinate kernels. Restricting an alternating form to a codimension-\(k\) subspace reduces rank by at most \(2k\): in an adapted basis, removing the \(k\) extra rows and columns from its matrix decreases rank by at most \(2k\). Therefore
\[
 r_{q|C'}\ge N/6+2c-6|B|. \tag{3}
\]
The affine parity backfill changes the cycle phase only by a linear term and a constant. Explicitly, for any base subset \(x_0\) of the residual prescribed boundary and \(y\in C'\),
\[
 i^{|x_0+y|}=i^{|x_0|}(-1)^{q(y)+x_0\cdot y}.
\]
Thus small branch sets cannot generically make the natural full cycle-space sign quotient or a full-support isotropic parametrization small. This does not exclude a different representation or a target-restricted smaller family.

For context, NAV observed a direct signed retained-edge evaluation of an individual branch sum. At edge weight \(w=i p\) with \(0\le p\le1\), retain residual edges independently with probability \(p\). Then
\[
 \sum_{\partial X=T}(ip)^{|X|}
 =\mathbb E_K\sum_{\substack{X\subseteq K\\\partial X=T}}i^{|X|}.
\]
A sample inner sum is zero if the prescribed boundary is impossible; otherwise it is \(i^{|x_0|}\) times the exact binary quadratic Gauss sum on the retained cycle space, as just derived. Symplectic elimination computes it in polynomial time: split off a pair \(u,v\) with polar pairing one, orthogonalize all remaining basis vectors against it, and multiply by \(2(-1)^{Q(u)Q(v)}\) for the adjusted quadratic \(Q\). On the radical the sum is zero if the residual linear function is nonzero, and otherwise has factor \(2^{\dim{\rm radical}}\). Thus the nonzero magnitude is \(2^{d-r/2}\) for cycle-space dimension \(d\) and polar rank \(r\). This gives an unbiased signed estimator, not a relative or coarse-log algorithm. Its signs need not agree, even with a prescribed affine boundary; the root loop series's fixed-gap cancellation obstruction is separate. Equation (1) does not assert that evaluating the Gauss sum itself is hard.

The independent fixed replay derives explicit cycle bases and Gram ranks from five ordinary graph banks. For \(N=3,6,6,7,15\) it finds cycle dimensions \(4,7,7,8,16\) and polar ranks \(4,6,4,8,16\), respectively, all exactly following (1). The seven-point Fano incidence and 15-point generalized quadrangle have material cooccurrence weight six in all rows and satisfy the high-girth rank check. It verifies 746 fixed forced-edge-deletion rank inequalities. Finally, on the nine-edge complete bipartite control, all 512 retained subgraphs at each of four boundaries give 2,048 exact Gauss-vs-direct signed checks, and the uniform-retention mean \(p=1/2\) agrees with the exact weighted parity sum. These are finite synthetic controls, not raw high-girth stock. No generic small-rank or sign-cancellation acquisition claimed.
