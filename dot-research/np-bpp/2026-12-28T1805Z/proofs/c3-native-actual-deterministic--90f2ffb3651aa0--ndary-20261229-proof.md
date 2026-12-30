# Deterministically acquiring a logarithmic-overlap ordinary cycle gain bank, and an unconditional affine parity retraction

**Date:** 2026-12-29. **Scope:** ordinary finite graph / hypergraph mathematics. This is a composition of a recent primary sparse-cycle-basis theorem with our prior actual three-cover matching recourse. It gives a universal bank acquisition on the **supplied three-exact-dual-cover subclass**, not universal low filter degree, small residual, or a general NP solver. The independent finite replay deliberately uses elementary fundamental cycles, not an implementation or empirical test of the cited modern algorithm.

## 1. Primary graph theorem and exact projection to original material IDs

Let \(N=3W\) be a proper square cubic incidence inventory. Assume that three verified disjoint dual exact covers of the row IDs, denoted \(L,R,U\), are supplied. Thus each physical material belongs to one row in each class, and each class has \(W\) rows. The \(L/R\) multigraph \(G\) has the original material IDs as edges and row IDs in \(L,R\) as endpoint vertices. It is cubic, bipartite, and loopless. Multiple edges, if present, retain distinct material IDs; this proof does not silently collapse them.

Write \(A_{LR}\) for the binary \(L/R\) incidence matrix and \(A_U\) for the incidence matrix of the remaining row class. Define the ordinary cycle space and its gain image

\[
C=\ker_{\mathbb F_2} A_{LR},\qquad H=A_U(C).
\]

We use the following **external theorem**, not a new proof of it:

* Long, Pettie and Saranurak, *Deterministic Edge-Fault-Tolerant Connectivity Labeling Schemes with Nearly Optimal Label Size*, arXiv:2609.09031, [Theorem 3.2, full text](https://arxiv.org/html/2609.09031v1), gives deterministic polynomial-time construction of an undirected graph cycle basis with edge congestion \(O(\log n)\), where \(n\) is the graph vertex count.
* Knauer, *Logarithmic basis number of graphs and regular matroids*, arXiv:2609.02080v2, [Theorem 1.1 and the v2 attribution](https://arxiv.org/html/2609.02080v2), states the logarithmic graph basis-number theorem and explicitly credits the deterministic construction of Long–Pettie–Saranurak. We use the graph case only; no algorithmic regular-matroid extrapolation is required.

Here “congestion” is the maximum number of basis masks containing one edge. To avoid any assumption of simplicity in the external statement, subdivide each material edge \(e\) at a fresh vertex \(v_e\). The resulting simple graph \(\widehat G\) has \(2W+N=O(N)\) vertices and \(2N\) edges. At the new degree-two vertex an even edge mask contains both halves of \(e\) or neither. Projection onto the original material IDs is therefore an exact linear isomorphism \(\ker A_{\widehat G}\to C\): lift a material bit to its two half-edge bits, and conversely project equal half-edge bits to that material bit. Both halves have exactly the same basis incidence count, so this isomorphism preserves edge congestion.

Apply the cited polynomial algorithm to \(\widehat G\), then project its basis. If a projected mask is not already one simple cycle, split it into its edge-disjoint cycle components. This is immediate in a cubic graph: an even subgraph has degree 0 or 2 at every vertex, hence its nonempty components are cycles, including possible two-edge parallel digons. Each original mask is the XOR of its pieces. The complete piece bank both lies in and spans \(C\). Splitting does not increase per-edge congestion, because every edge belongs to exactly one piece of each mask containing it. The number of pieces is polynomial (total edge incidences at most \(O(N\log N)\)).

Finally, compute each cycle's actual gain \(d=A_U1_C\), and use Gaussian elimination to retain cycles \(C_1,\ldots,C_r\) whose gains \(d_1,\ldots,d_r\) form a basis of \(H\). In particular, a zero-gain cycle need not be retained. Every retained cycle is a verified original even cycle with distinct material IDs; every retained gain is recomputed from the physical \(U\) rows. Their maximum material overlap is

\[
k=\max_e |\{i:e\in C_i\}|=O(\log N).
\]

This is a deterministic polynomial **acquisition theorem** for a full gain-spanning, low-overlap bank. It needs neither a favorable periodic outgoing word nor a favorable disjoint-cycle structure, and it does not enumerate all graph cycles. It does need the supplied verified dual cover partition and the primary ordinary graph theorem.

For every \(L/R\) perfect matching \(M\), let \(x=1_M\) and

\[
s=1+A_Ux\in\mathbb F_2^W.
\]

A physical exact-one solution is exactly such an \(M\) with \(s=0\): the \(U\) row counts are odd, hence 1 or 3, and the total \(W\) selected incidences on \(W\) \(U\) rows forces all counts to equal 1. Moreover \(x+\boldsymbol1\in C\), since \(A_{LR}x=A_{LR}\boldsymbol1=\boldsymbol1\), and \(A_U\boldsymbol1=\boldsymbol1\), so

\[
s=A_U(x+\boldsymbol1)\in H.
\]

This observation removes the complement-syndrome feature of the earlier partial gain-bank theorem. Let \(\alpha:H\to\mathbb F_2^r\) be the coordinate isomorphism in the retained gain basis, extended linearly to the whole ambient syndrome space by any Gaussian-completed basis. Its component linear forms \(\alpha_i(s)\) are mechanically acquired.

## 2. Activation-gated simultaneous XOR recourse

This section applies our prior overlapping-cycle recourse theorem with the now universally acquired low-overlap bank. For every retained even cycle let \(A_i,B_i\) be its two alternate edge sets. For a reference matching **input** \(M\) (not a single fixed reference for the whole bank), define

\[
a_i(M)=\prod_{e\in A_i}x_e+\prod_{e\in B_i}x_e\in\{0,1\}.
\]

The summands cannot both be one on a matching, because at each cycle vertex their selected edges compete. They describe precisely the two alternating matching patterns at which toggling this cycle alone would preserve the matching. Digons obey the same formula.

Set \(z_i=a_i(M)\alpha_i(s)\) and perform the **simultaneous** binary recourse

\[
x'=x+\sum_i z_i1_{C_i}\pmod2 .
\]

This is not asserted to preserve the matching if cycles overlap. It is always a binary physical material vector, and satisfies \(A_{LR}x'=\boldsymbol1\), since every cycle is even. Likewise,

\[
s'=1+A_Ux'=\sum_i t_id_i,\qquad
t_i=(1-a_i(M))\alpha_i(s).
\]

The retained \(d_i\) are independent, so \(s'=0\) iff all \(t_i=0\).

For each \(L\) row, use the exact count-three flag \(\gamma_v=\prod_{e\in v}x'_e\). Because every \(L/R\) row has odd count, its count is 1 or 3. If \(a=\sum_{v\in L}\gamma_v\), then the number of selected material IDs is \(|x'|=W+2a\). The number of count-three \(R\) rows is also \(a\) by the same identity on that shore.

Define the actual augmented feature vector \(\mathcal F=(t,\gamma_L)\). Then

\[
\mathcal F(M)=0
\quad\Longleftrightarrow\quad x'\text{ is an exact physical onehot word}.
\]

Indeed \(\gamma_L=0\) gives \(|x'|=W\) and all \(L/R\) row counts one, by equality of the two shores' overloads. Also \(t=0\) gives all \(U\) rows odd; weight \(W\) makes them all count one. Conversely an exact physical \(x'\) has \(s'=0\) and no overloaded \(L\) row, hence feature zero. Every original exact \(M\) survives unchanged because \(s=0\).

### 2.1 Legal near-word and genuine packing guarantees

Define \(D(x)\) as the number of **all actual original rows** with even selected count and call a binary word legal if its weight is at most \(W=N/3\). For the gated recourse put

\[
T(M)=\sum_i \operatorname{wt}(d_i)t_i+4a
\quad\ge\quad \operatorname{wt}(s')+4a .
\]

For every count-three \(L\) row, delete any two of its three selected edges. Different \(L\) rows have disjoint material IDs, so exactly \(2a\) selected IDs are deleted. The resulting word has weight exactly \(W\) and all \(L\) rows exact. Each deletion changes at most one \(R\) row's and one \(U\) row's parity; no \(L\) row is left defective. Since the initial \(R\) rows were odd, the final legal word has

\[
D\le \operatorname{wt}(s')+4a\le T.
\]

There is a stronger structural output if a genuine packing (at most one selected material in **every** original row) is required. Initially the sum of overloads \(\sum_v(\operatorname{count}_v(x')-1)_+\) is \(2a\) on each of \(L\) and \(R\). Write the \(U\)-row count histogram as \(n_j\) for \(j=0,1,2,3\). Its overload is \(n_2+2n_3=2a+n_0\), by total weight \(W+2a\). Here \(n_0\le\operatorname{wt}(s')\). Thus the total overload is at most \(6a+\operatorname{wt}(s')\). Repeatedly deleting a selected material from an overloaded actual row decreases that nonnegative integer potential by at least one, and cannot increase it elsewhere. At most that many deletions give a packing of size at least \(W-4a-\operatorname{wt}(s')\), so its actual legal defect is

\[
D_{\rm pack}=N-3|x_{\rm pack}|
 \ \le\ 3(\operatorname{wt}(s')+4a)\ \le\ 3T.
\]

This uses ordinary physical weights and parity, not an abstract syndrome norm asserted to be a packing count.

## 3. Low-overlap parity/forced-edge determinant features

For a linear functional \(\ell\) on syndromes, write \(\chi_\ell(s)=(-1)^{\ell(s)}\). Let \(m_F(x)=\prod_{e\in F}x_e\) for a specified set of actual material IDs. The sign of a recourse material is

\[
1-2x'_e=(1-2x_e)\!\!\prod_{i:e\in C_i}
\left[1-(m_{A_i}+m_{B_i})(1-\chi_{\alpha_i})\right].
\]

Each bracket has at most five signed character/forced-edge terms, exactly on the matching domain. This follows from \((-1)^{a_i\alpha_i}=1-a_i(1-\chi_{\alpha_i})\). The number of brackets at one material is \(k=O(\log N)\). The feature \(t_i=(1-a_i)(1-\chi_{\alpha_i})/2\) has at most six terms. Each \(\gamma_v\), a product of three \((1-(1-2x'_e))/2\) factors, has \(\exp(O(k))\) terms.

Products of terms simplify through \(\chi_\ell\chi_j=\chi_{\ell+j}\) and \(m_Fm_{F'}=m_{F\cup F'}\). If the union of forced materials is not a matching, the term vanishes. For any other forced set \(F\), any character \(\ell\), and any rational, complex-rational or finite-field material weights \(X_e\) (with odd characteristic when using the displayed halves), the signed moment

\[
\sum_{M\text{ LR PM}}\operatorname{sgn}(M)
          \prod_{e\in M}X_e\ \chi_\ell(1+A_U1_M)m_F(1_M)
\]

is one ordinary \(W\times W\) determinant, up to the constant sign \((-1)^{\ell(1)}\). To obtain it, multiply each material's matrix-entry weight by \((-1)^{\ell(A_U1_e)}\) and delete competing edges at every endpoint of every forced edge. Handle actual parallel IDs separately when modifying weights before summing into each matrix position. The determinant expansion then uses exactly the retained matching monomials containing all of \(F\), with the required parity sign. Its sign convention is relative to any fixed ordering of the two shores.

In particular, given a specified polynomial filter \(P(\mathcal F)\) of feature degree \(h\), expand \(P(\mathcal F)^2\) into these moments. There are at most \(N^{O(h)}\exp(O(kh))\) terms (plus polynomial arithmetic in the supplied coefficients and weights). The deterministic bank acquisition makes this \(N^{O(h)}\) for the logarithmic overlap bound. For \(h=O(\log N)\) this is quasipolynomial, and for fixed \(h\) polynomial, in addition to the bit complexity of the supplied data and the exact determinant operations.

This provides the exact evaluation oracle for the earlier complex-Mahler high-coefficient / residual tests with the actual augmented feature vector and its legal backfill score. **It does not prove that a favorable filter exists, that its coefficients can be acquired, or that its \(L^1\) or \(L^2\) residual is small.** The previous low-degree flip-cube barriers remain relevant. The bank itself is unconditional on this supplied dual subclass; the filter condition is not. No universal small rank \(r\) is asserted.

## 4. A simpler unconditional affine parity retraction

There is a related but importantly distinct response: drop all activity gates and set \(z_i=\alpha_i(s)\) for every retained cycle. Then

\[
\widehat x=x+J(1+A_Ux),\qquad
J(s)=\sum_i\alpha_i(s)1_{C_i}.
\]

Here \(J:H\to C\) is a right inverse of the restricted gain map \(A_U:C\to H\). This is an affine retraction from the **full \(L/R\)-odd affine chart** onto the **full physical odd affine chart**:

* every \(L/R\)-odd \(x\) has \(s=1+A_Ux\in H\), by the same all-one argument in Section 1;
* \(A_{LR}\widehat x=\boldsymbol1\) and \(A_U\widehat x=\boldsymbol1\) identically;
* an already physically odd \(x\) has \(s=0\) and is unchanged.

Restricting this retraction to actual \(L/R\) perfect matchings is not a claim of matching preservation. In general \(\widehat x\) may have weight \(W+2a\) and many count-three rows, even though every physical row has odd count. Thus U-only parity zero is completely vacuous after unconditional recourse. The true remaining feature vector consists of exactly the \(\gamma_L\) count-three flags; its zero set is precisely the set of matching inputs that retract to an actual exact physical word. All original exact targets again survive. The legal exact-weight trim and packing arguments of Section 2 give

\[
D\le4a,\qquad D_{\rm pack}\le12a.
\]

There is no pointwise dominance over activation-gated recourse. Activating only cycles may avoid serious collisions but leave nonzero U syndrome; applying all cycle corrections removes that syndrome while potentially creating many overloads.

This unconditional version has a strictly simpler formal moment representation. Put \(\ell_e=\sum_{i:e\in C_i}\alpha_i\), an actual linear functional on syndrome coordinates. Then, identically,

\[
1-2\widehat x_e=(1-2x_e)\chi_{\ell_e}(s),
\qquad
\widehat x_e=\tfrac12(1-\chi_{\ell_e}(s)+2x_e\chi_{\ell_e}(s)).
\]

Exactly three terms suffice for each material regardless of cycle overlap, and therefore at most 27 for each \(\gamma_v\). A given degree-\(h\) squared feature filter needs only \(N^{O(h)}27^{2h}\) parity/forced-edge determinant terms. In this unconditional variant even an arbitrary Gaussian-acquired cycle basis would suffice: the logarithmic-congestion primary theorem is essential to the stated **gated** expansion bound, not to this simpler affine retraction. Also, the unconditional response is not claimed to secure a small near-defect or favorable Mahler residual.

## 5. Why the logarithmic ordinary cycle theorem is not a logarithmic active-cycle theorem

There is an elementary strict boundary if one tries to require every acquired cycle to be alternating relative to a **single fixed matching**.

For \(n\ge5\), take a simple cubic bipartite graph with left and right vertices indexed by \(\mathbb Z/n\), material edges \(l_i r_i,\ l_i r_{i+1},\ l_i r_{i+2}\), and reference \(M_0=\{l_ir_i\}\). This is a pure \(L/R\) graph control; we make no \(U\)-partition, physical promise, or high-girth hardness assertion here. Contract the reference edges. The directed alternating graph has exactly \(2n\) arcs \(i\to i+1,\ i\to i+2\), and is strongly connected. Any simple alternating cycle of the bipartite graph relative to \(M_0\) is equivalent to a directed simple cycle of this contracted graph (choose the direction that traverses non-reference edges left-to-right). Its arc length is at least \(\lceil n/2\rceil\): every step adds 1 or 2 before reducing modulo \(n\), and a closed positive-step walk has total advance a positive multiple of \(n\).

The binary directed-cycle spans have rank \(n+1\). A proof valid over \(\mathbb F_2\): any functional on the arc masks that vanishes on all directed simple cycles vanishes on all directed closed walks, by decomposing them at repeated vertices. Fix a root, directed paths \(P_v\) from root to every vertex, and directed return paths \(Q_v\). The difference (XOR) of the two closed walks \(P_u+(u\to v)+Q_v\) and \(P_v+Q_v\) shows that the functional's arc value is its path-potential difference. Thus its annihilator is exactly the cut/potential space, of dimension \(n-1\). The full span rank is \(2n-(n-1)=n+1\). Equivalently the contraction projects the bipartite cycle space onto this directed graph's ordinary binary cycle space: parity of the non-reference arcs outgoing and incoming at each contracted vertex must agree, determining the reference-edge bit uniquely.

Any collection of \(M_0\)-alternating cycles that spans the complete binary cycle space therefore contains at least \(n+1\) cycles, each containing at least \(\lceil n/2\rceil\) of the \(2n\) non-reference material edges. Consequently its maximum non-reference edge congestion is at least

\[
\frac{(n+1)\lceil n/2\rceil}{2n}\ge\frac{n+1}{4}.
\]

This linear lower bound does not contradict the cited ordinary cycle-basis theorem. It explains why the universal acquisition uses **ordinary** cycles with conditional activation rather than a universal small-congestion all-active bank at one reference. It is not a lower bound on arbitrary target-directed recourse or on gain-only banks spanning some smaller quotient.

## 6. Fixed exact replay

The companion JavaScript replay is predeclared and deterministic. It uses only explicit analytic finite L/R and U inventories, not raw or stored experimental stock. Its elementary spanning-forest construction on the subdivision provides a literal fundamental basis; it is **not** an implementation of Long–Pettie–Saranurak, and finite measured overlap is not the proof of their logarithmic theorem.

1. All 56 proper partitions of the 12 edges of the cube \(K_{4,4}\) minus one factor into four U triples, with every U triple having three distinct endpoints on both shores. These are actual proper square cubic inventories. For all 32 even masks per cube, split into projected cycle components and verify parity, unique cycle membership and XOR equality. 
2. The three established connected hard-pair chain controls \(p=1,2,3\), with \(N=24p\). Verify subdivided ordinary basis rank, exact projection, gain basis completeness, and every L/R matching.
3. A separate abstract cubic bipartite parallel-edge graph with two parallel digons: projection gives independent basis masks \(3,1d,2d\) in hexadecimal and overlap 3, and the explicit disconnected even mask splits into digons \(3,30\). This validates the edge-ID handling, with no invented proper U partition.
4. Pure fixed-reference ring graphs for \(n=5,\ldots,12\), all directed simple cycles by literal DFS. Verify forward span rank \(n+1\) and minimum length \(\lceil n/2\rceil\). These are the finite controls for Section 5, not physical U carriers.

Across the **59 actual banks**, **26,388** L/R perfect matchings gave **52,776** checked recourse responses (one gated and one unconditional per matching). All gain syndromes lay in the acquired image; all gated recourses had the claimed actual residual and LR parity; all unconditional recourses had zero U parity and odd LR counts. Every response passed both legal exact-weight trim and row-disjoint packing checks, and augmented zero iff literal raw exactness. There were 51 original exact matchings, 124 successful gated recourse profiles and 347 successful unconditional recourse profiles; all original targets were retained. The two score directions both occurred: 13,143 profiles had a strictly better gated score and 11,877 a strictly better unconditional score. In these particular controls gated-only exact successes were zero (no universal claim), and unconditional-only successes 223. There were 26,041 unconditional profiles with some LR overload.

The first witnessed unconditional false U-only zero uses matching hexadecimal mask \(249\), recourse \(5c9\), gain rank 3, cycle masks \(1e,1ab,780\), gains \(f,c,6\), and one overloaded L row. Its legal exact-weight trim has actual defect 4. This is a literal warning against treating the unconditional U parity identity as a valid target test.

All 56 cube banks also verified the simpler three-term unconditional material formula on every actual matching material. For the fixed rational filter \(P=1-4\sum_v\gamma_v\), material weights \(X_e=1+e\bmod3\), the separately expanded squared parity/forced-edge determinant result equals the explicitly signed matching monomial sum exactly (scaled by 64). There were 56 exact moment checks, 5,904 nonzero expanded moment terms and 1,676 combined gamma terms. The 1,792 projected cube even masks all passed splitting.

The fundamental-basis overlap and selected gain overlap on the three hard-pair controls were respectively \((5,5),(8,6),(8,6)\), with gain ranks \(6,11,16\); these are only the elementary replay banks, not calibrated sparse-theorem performance numbers. Full tables and actual strict witness masks are in the JSON replay result.

## 7. Precise research consequence and open issue

The prior overlapping recourse step had a measured edge-overlap parameter and a measured possibly incomplete gain span. In the verified three-dual-cover setting we may now deterministically remove **both** those acquisition obstacles by a primary ordinary graph theorem: the retained cycles always span the required gain quotient and have logarithmic edge overlap. The augmented recourse feature determinant evaluator is thus universally quasipolynomial for specified logarithmic-degree filters on that subclass. The unconditional retraction gives an even simpler evaluator, at the cost of a possibly very poor overload landscape.

Neither ordinary sparse cycle bases nor the affine retraction establish a favorable target-directed filter, positive basin, sparse near-defect, or efficient exact decision on every supplied dual instance. The fixed-reference forward-cycle boundary rules out one tempting invalid strengthening. The hard remaining question is to acquire a genuinely effective nonlinear matching-domain filter or representative law that controls the actual count-three and residual features, not merely to represent those features cheaply.

**Related prior work in this research line:** conditional-active independent-cycle recourse, dependent gain cocircuit activation, overlap-augmented LR count-three features, and rational/complex Mahler matching filters. The graph sparsity theorem is credited to the named external primary authors; the present statement is its exact composition with the physical gain-recourse and legal-trim identities. No new raw instance experiment was performed.
