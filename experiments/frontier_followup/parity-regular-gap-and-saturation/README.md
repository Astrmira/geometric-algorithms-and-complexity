# B2: exact saturation range, and fixed positive residual gaps at every fixed girth

Both results concern \(D(H,W)=\min_{|z|\ge W}|B_Hz|\) over binary vectors, strict simple 3-uniform and 3-regular hypergraphs, so \(m=n\). No probability model, recognition immunity, or girth growing with input size is asserted.

## I. Exact range and endpoint obstruction for the zero-residual gadgets

Use the original note 22 gadgets from \(W(2)\) or \(GH(2,2)\), with \(\Omega_0=38\) or \(166\). For the simple cubic source \(G\) on \(2k\) vertices set \(\alpha=\alpha(G)\), \(W_0=k\Omega_0+2k+2\alpha\), and \(R_{\max}=5k-3\alpha\). Then zero residual is possible at all \(W\le W_0\). For \(1\le j\le R_{\max}\),
\[
 D(H,W_0+j)=
 \begin{cases}
  j,&\alpha<k,\\
  2\lceil j/2\rceil,&\alpha=k .
 \end{cases}
\]
For \(W>W_0+R_{\max}\), every feasible assignment has residual at least \(W-W_0+2\). Thus the largest affine equality region is now determined, including the bipartite obstruction at its first odd threshold. For \(\alpha<k\), the old attainable range gains \(2k\) consecutive increments, in particular covering the previously proposed \(W_{\mathrm{base}}+3k+\alpha\). If \(\alpha=k\), that proposed formula is false already at \(W=W_0+1\).

Proof. In any 3-uniform 3-regular base with \(N=3s\), let \(n_i\) count rows with \(i\) ones. Then
\[
 |y|-|B y|=\frac23(n_2-n_1),
 \qquad 3s-(n_2-n_1)=n_0+2n_1+n_3.
\]
In particular base net \(2s\) forces every row to have weight two, with zero syndrome. No single-row syndrome is attainable: choose one spread containing this line and one not containing it; each has incidence sum \(\mathbf 1\), hence their symmetric difference gives a dual parity equation nonzero on this line. The same property independently follows from the exact dual checks in check.py for both specific bases.

For the punctured core, fixing the boundary \(w=(w_1,w_2,w_3)\), the degree sum is \(3|y_{\rm int}|+2|w|\). Equality of its internal net with \(2s-2\) implies
\[
 n_0+2n_1+n_3=2-|w|.
\]
Consequently \(|w|\le2\). If \(|w|=0\), the core residual is in \(\{0,2\}\), as a single violation would make a forbidden base singleton. If \(|w|=1\), it is exactly \(1\) whenever the core hits equality: residual zero would leave the restored boundary row as the only violated row. If \(|w|=2\), all core rows have weight two, with zero residual.

For a split arm at its saturated net \(2s+p-w_i\) (tail self-weight excluded), if \(p=z'\) it must use a base net-maximal word and has residual precisely \(w_i\) on the bridge. If \(p\ne z'\) and \(w_i=0\), the flipped-base singleton bound and violated bridge exclude saturation, by note 22. If \(p\ne z'\) and \(w_i=1\), the bridge is satisfied and the base has its special row RHS flipped. Write \(R=|B y|\) for the original base and \(e\) for the special row. If \(e\) was even, flipped-equality forces all original row weights to be two and the final arm residual is 1. If \(e\) was odd, equality forces \(n_0+2n_1+n_3=3\); singleton impossibility implies \(2\le R\le3\) and the flipped residual is \(R-1\le2\). When \(p=1\) this upper bound is actually 1: \(z'=0\) is a variable of the special row, so that row cannot have weight three, while \(R=3\) in the displayed defect identity would require that all three odd rows have weight three. Thus each saturated \(w_i=1\) arm has residual at least 1 and at most \(1+(1-p_i)\).

At gadget saturation all its core and arm inequalities must saturate, since note 22 adds their nonnegative individual deficits. This proves each gadget has residual at most \(2+\#\{p_i=0\}\), and when all \(p_i=1\) its possible residuals are contained in \(\{0,2\}\). Independently, both 0 and 2 are **attainable at every port vector**: for 0 take the old zero-residual word; for 2 choose a base zero-syndrome word with weight \(2s\) and exactly two ones on the removed row, so the core attains with \(|w|=2\). Use the \(p=z'\) branches in all arms, with a base weight-\(2s\) word for either terminal bit. The two bridges at \(w_i=1\) give exactly two violations without changing the maximizing net. Exact native-base codeword checks are included.

At global net \(W_0\), every source and gadget summand must attain note 22's upper bound. Write \(I=V_G\setminus S\). Then \(|I|-|E_G(I)|=\alpha\), so the cut size is \(|I|+2\alpha\ge3\alpha\). A cut edge forces \(p=1\); at uncut edges each \(p=1\) costs one external violation and those with \(p=0\) are the only source of extra gadget capacity above 2 per gadget. Thus \(R_{\rm total}\le 2k+\#\text{uncut}\le R_{\max}\). If \(\alpha=k\), the source is bipartite and every net-maximizing cut is full (the preceding bound forces all \(3k\) edges), so all ports are 1 and the total residual is even. Conversely choose the complement of a maximum independent set. Its \(3k-3\alpha\) uncut edges allow independent unit increments by port flips at fixed net. Each gadget also permits the two-unit increment just proved, regardless of these ports. For \(\alpha<k\), the unit range has length at least three, so translating it by \(0,2,\ldots,2k\) covers all integers through \(R_{\max}\). For \(\alpha=k\) this realizes exactly all even increments through \(2k\); an odd weight threshold is met by overshooting one. Finally \(|z|-|B_Hz|\) is always even by odd column degree, and \(W_0\) is even. Beyond maximum weight at net \(W_0\), every feasible solution has net at most \(W_0-2\). This gives all claimed lower bounds.

## II. Fixed positive normalized gap at every predetermined fixed girth

For each fixed \(g\ge4\) there are fixed rational \(0<a_g<b_g\) and a fixed rational weight fraction \(\lambda_g\) such that distinguishing \(D(H,W)/m\le a_g\) from \(D(H,W)/m\ge b_g\) is NP-hard even with \(W=\lambda_g m\), strict simplicity/double regularity, and Berge girth at least \(g\). The values of \(a_g,b_g,\lambda_g\) may depend on \(g\); no uniform-in-\(g\) quantitative gap is claimed. In fact these constructed YES and NO instances both have a positive normalized residual floor.

**Starting gap and fixing the weight fraction.** Use Chlebík and Chlebíková's [ECCC TR03-026](https://eccc.weizmann.ac.il/report/2003/026/) / [FCT proceedings paper, p. 38](https://www.nzdr.ru/data/media/biblio/kolxoz/Cs/CsLn/Fundamentals%20of%20Computation%20Theory%2C%2014%20conf.%2C%20FCT%202003%28LNCS2751%2C%20Springer%2C%202003%29%28ISBN%203540405437%29%28443s%29.pdf#page=49). Their 3-Max-IS reduction has a factor greater than \(95/94\) and explicitly uses exactly 3-regular triangle-free graphs. Use the \(95/94\) promise with input threshold \(K_0\): \(\alpha\ge K_0\) vs. \(\alpha\le94K_0/95\). Restrict to nontrivial \(n/4\le K_0\le n/2\), since all cubic graphs have \(\alpha\in[n/4,n/2]\); exclude arbitrarily small sizes by exact treatment or duplicating input components. The NO deficit is at least \(n/380\).

If only normalized residual thresholds are wanted, do not pad. To also fix \(W/m\), add disjoint \(K_4\) and \(K_{3,3}\) components, translating \(K_0\) by their exact independence numbers 1 and 3. Put \(r_0=8K_0-3n\), an even integer with \(|r_0|\le n\). A \(K_4\) subtracts 4 from \(r_0\), a \(K_{3,3}\) adds 6. If \(r_0\ge0\), choose zero or one \(K_{3,3}\) to make the result divisible by 4 and then add enough \(K_4\). If \(r_0<0\), choose zero, one or two \(K_4\) to get a multiple of 6 and then fill with \(K_{3,3}\). At most \(n+16\) vertices are added, the final translated threshold satisfies \(K_0=3n/8\) with the new \(n\), and the absolute gap is unchanged. For original \(n\ge16\) the new \(n\) is at most three times the old \(n\), so the NO deficit is at least \(n/1140\). Triangle-freeness of the padded graph is not needed.

**High-girth cubic source with exact additive offset.** Replace every edge by an odd path of length \(2d+1\ge g\). Conditional on the original endpoint bits, its internal optimal independent size is \(d\), except when both endpoints are selected it is \(d-1\). The transformed independence number is \(d|E|+\max_I(|I|-|E(I)|)=d|E|+\alpha\), by deleting endpoints of internal edges. Each new path vertex currently has degree two.

Choose a fixed simple cubic bipartite graph \(J_g\) of girth at least \(g\) on \(b\) vertices. For instance use the incidence graph of a sufficiently high-girth finite cover of the \(W(2)\) incidence graph, which exists by the residual-finiteness argument in note 22. Subdivide one filler edge \(uv\) by a root \(h\), then attach \(h\) by a single bridge to one degree-two path vertex; repeat with independent copies. The local independence maximum of this \(b+1\)-vertex filler is \(b/2\) **both** when \(h\) is forbidden and when \(h\) is forced. To see this, a cubic bipartite graph decomposes into three perfect matchings (Hall's theorem iterated). One perfect matching avoids \(uv\), so \(J_g-uv\) has independence maximum \(b/2\) (matching upper and whole bipartition lower). Another uses \(uv\), so deleting \(u,v\) leaves a perfect matching and independence \(b/2-1\); add the forced \(h\). Thus the filler imposes no charge or benefit depending on the state of the external path vertex. All its incidences are now cubic. New bridges create no cycle; subdividing filler edges does not shorten cycles, and every original cycle was stretched by \(2d+1\).

Writing \(F_g=1+3d(b+2)\), \(C_g=(3d/2)(b+1)\), the resulting high-girth cubic graph \(G'\) has \(n'=F_g n\), \(\alpha(G')=C_g n+\alpha(G)\), and translated threshold \(K_0'=C_g n+K_0\). With padding \(K_0'/n'=(C_g+3/8)/F_g\) identically. The NO deficit is at least \(n/1140\) with padding (or \(n/380\) without). The translated threshold stays in \([n'/4,n'/2]\), since \(C_g+1/4\ge F_g/4\) and \(C_g+1/2\le F_g/2\).

**Transfer through the existing parity gadgets.** Use note 22's \(r\)-sheet \(W(2)\) cover for the prescribed girth, with \(r=r(g)\) fixed. It supplies a three-port gadget of \(60r+3\) vertices with saturated net \(40r-2+\sum p_i\) attained at residual 2. Put \(k=n'/2\); the output has \(M=(60r+5)k\), and use \(W=40rk+n'+2K_0'\). In a YES source choose an independent subset of exactly \(K_0'\) and use the existing note 22 weight witness, of weight \(W\) and residual \(2k\). In NO, the same general net bound of note 22 gives
\[
 D(H,W)\ \ge\ 2k+2(K_0'-\alpha(G'))\ \ge\ 2k+n/570 .
\]
Thus valid fixed constants with padding are
\[
 a_g=\frac{2}{60r+5},\qquad b_g=a_g+\frac1{285(60r+5) F_g},\qquad
 \lambda_g=\frac{40r+2+4(C_g+3/8)/F_g}{60r+5}.
\]
Unpadded gap increment is three times larger, but its weight threshold can vary with the source. On either side the net bound and \(\alpha(G')\le k\) give \(D(H,W)\ge 2K_0'\ge k\), so the YES budget is not silently replacing a zero-target problem. All output weight thresholds are integral by construction. This uses the earlier Berge-girth assembly proof, does not need the zero-residual plateau in Part I, and supplies no bound independent of the fixed requested girth.

## Exact controls

Run python3 -B check.py with the geometry checkout path. The verifier reads only the two prior finite base builders and uses independent exact GF(2), row count, graph-girth, and explicit assignment checks; no SciPy or MILP output is trusted. The local two-state filler and path identities, padding arithmetic, and both named zero-residual gear profiles are checked separately from the generic proofs.
