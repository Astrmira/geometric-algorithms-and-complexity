# A4 angular-margin residual hyperedges — exact ordered singleton/pair block structure

This generalizes the preceding independent-residual pair graph lemma to an arbitrary residual target set served by one removed candidate. It supplies a local hyperedge structure and the exact limitation of replacing that candidate by its highest-radius residual targets. The true three-dimensional external-descendant counterexample below is also the obstruction which closes the separate global angular-margin LP-integrality threshold.

## 1. Model and result

Use the same true shared single-source inventory with \(x_i=r_i v_i\), \(\|v_i\|=1\), original point \(p_i=v_i/r_i\), and all directed normalized angular margin comparisons
\[
 v_i^\top v_j\ge r_j/(2r_i)+\gamma
 \quad\text{or}\quad
 v_i^\top v_j\le r_j/(2r_i)-\gamma .
\]
Service/nonservice is the corresponding sign. Apply the exact angular dominance reduction deleting a smaller-radius label when its direction is strictly within \(2\gamma\) of one of at least as large radius. For the margins in this note every surviving nonself service is one-way from strictly larger to smaller radius.

Fix \(P\to B\) with \(P\ne B\), and define **the entire (not necessarily independent) residual hyperedge**
\[
              R_B=\{S:B\to S,\quad P\not\to S\}.
\]
For \(\gamma\ge\gamma_0=(\sqrt{19}-2)/6\simeq.3931498239\), the following holds:

* Sort \(R_B\) by nonincreasing inverted radius, with arbitrary tie choices.
* The unordered pairs of labels serving neither direction form a matching. Each such pair consists of adjacent labels in this sorted order.
* Consequently \(R_B\) has a canonical partition into consecutive blocks of size one (unmatched singleton) or two (a neither-serving pair). Within a two-label block there is neither service direction. Every label of an earlier block serves every label of every later block one-way, with strictly greater radius.
* Equal-radius ties require no extra assumptions: any two tied labels must be one of the paired blocks, and no radius occurs three times in \(R_B\). There is no third residual station whose radius lies weakly between those of a pair, including equality at either endpoint.
* When \(R_B\ne\varnothing\), its first block contains at most two actual candidates and covers all of \(R_B\). A singleton first block can replace \(B\) at the same unit cost on targets not already served by \(P\). A paired first block gives a two-candidate cover, but cannot in general be treated as a cost-one column serving the union of its two columns outside \(R_B\).

The last limitation applies even to their common outside targets, not only their union.

## 2. Proof including arbitrary order and equal-radius boundaries

The exact common-parent residual-pair lemma established the following two facts, valid uniformly already for \(\gamma\ge.393\):

1. No \(B\) served by \(P\) can serve three pairwise neither stations not served by \(P\). In fact all such targets served by the fixed \(B\) lie in an open cap with axis \((v_B-v_P)/\|v_B-v_P\|\) and projection strictly greater than \(h=\gamma\sqrt{2/(1-\gamma)}\). Three independent targets would have squared sum at most \(3+6(1/2-\gamma)\) but squared axial sum strictly greater than \(9h^2\), a contradiction at \(\gamma\ge.393\).
2. If two stations \(S,T\) in this residual hyperedge are neither, their radius ratio is strictly less than 1.22. Indeed the cap gives dot strictly greater than \(D=4\gamma^2/(1-\gamma)-1\), while neither requires dot at most \(1/(2q)-\gamma\); hence \(q<1/[2(\gamma+D)]<1.22\). This compares their actual radii; equality of radii is permitted.

Every one-way service requires the larger to smaller radius ratio at least \(R_1=2\gamma+\sqrt{1+4\gamma^2}>2\) here, since the two margin thresholds must have nonempty intersection. There are no mutual nonself pairs in the reduced bank.

If the graph of neither pairs had two edges \(S--T\), \(S--U\) sharing a vertex, then the ratio of \(r_T,r_U\) would be less than \(1.22^2<2<R_1\). They could not serve one-way, and no mutual service exists, hence \(T,U\) would also be neither. This is a triple forbidden by fact 1. Therefore that graph is a matching.

Now suppose \(S,T\) are a neither pair and \(r_S\ge r_T\). Any third label \(U\) with \(r_S\ge r_U\ge r_T\), even equality at either endpoint, has radius ratios to both \(S,T\) at most their ratio, strictly less than 1.22. Again neither one-way nor mutual service is possible to either endpoint. This contradicts fact 1. Thus no intermediate or endpoint-tied third label exists. Consequently the pair is consecutive in every nonincreasing radius ordering. In particular a same-radius group has at most two labels, and any two tied labels are neither and form their own block.

All pairs not in the matching must have service in at least one direction by definition. It is not mutual and can only be from strictly larger radius to smaller. Since the sorted paired endpoints are adjacent, the singleton and two-label blocks are consecutive, and every cross-block comparison is strictly downward service. No equal-radius tie occurs across different blocks. This proves all ordered-block assertions.

If the first block is a singleton \(S\), it serves itself and every later block, hence its candidate column on the unresolved targets contains the original residual column of \(B\). Once \(P\) has been selected, all other originally served targets of \(B\) are already covered by \(P\); replacing \(B\)'s remaining column by \(S\) is valid at unit cost, also as a fractional mass replacement for this one column. If the first block consists of a pair \(S,T\), either serves every lower block and neither serves the other; selecting both covers the entire residual hyperedge. This does not justify a cost-one replacement column with their expanded union coverage.

## 3. Literal two-block control with both equal-radius ties

Use four perpendicular unit axes \(m,n,e,f\), \(\gamma=.394\), and rational circle formula \((C(t),D(t))=((1-t^2)/(1+t^2),2t/(1+t^2))\). Set \((b,a)=(C(2999/10000),D(2999/10000))\), \((z,h)=(C(3909/10000),D(3909/10000))\). Take directions
\[
 \begin{aligned}
 P&=-am+bn,& B&=am+bn,\\
 S&=zm+he,&T&=zm-he,\\
 Y&=zm+hf,&Z&=zm-hf.
 \end{aligned}
\]
Use inverted radii \((10^{12},10^6,10^3,10^3,1,1)\). All actual angles and original squared-distance signs are rationally verified. The service table is
\[
 \begin{pmatrix}
1&1&0&0&0&0\\
0&1&1&1&1&1\\
0&0&1&0&1&1\\
0&0&0&1&1&1\\
0&0&0&0&1&0\\
0&0&0&0&0&1
\end{pmatrix}
\]
in order \(P,B,S,T,Y,Z\). No pair is removed by angular dominance at this margin. The full residual hyperedge has two two-label blocks \((S,T),(Y,Z)\), with two exact equal-radius ties, neither within each block and complete downward service across them. The independent replay checks every nonempty substock of the four residual labels (keeping \(P,B\)) and its literal block decomposition. This is an actual four-dimensional illustration of the general ordered-block structure.

## 4. Limitation: external common descendants are not automatically served by the intermediary

There is even a literal rational three-dimensional obstruction, which also gives the general angular-margin LP lower-bound example. Set
\[
 (b,a)=(C(2970426/10^7),D(2970426/10^7)),\qquad
 (z,h)=(C(3863074/10^7),D(3863074/10^7)).
\]
Use the five unit directions in independent axes \(m,n,e\)
\[
 P=-am+bn,\quad B=am+bn,\quad S=zm+he,\quad
 T=zm-he,\quad U=-P
\]
with respective inverted radii \(10^{12},10^6,1,1,10^{-6}\). At angular margin .4039 the exact service table is
\[
 \begin{pmatrix}
1&1&0&0&0\\
0&1&1&1&0\\
0&0&1&0&1\\
0&0&0&1&1\\
0&0&0&0&1
\end{pmatrix}.
\]
All labels survive dominance reduction. After \(P\) is selected the unresolved targets are \(S,T,U\), whereas \(R_B=\{S,T\}\) is one paired first block. Both \(S,T\) serve the common additional residual target \(U\), which \(B\) does **not** serve. Therefore even the **intersection** of their candidate columns on outside residual labels is not necessarily contained in \(B\)'s column. Nor does either singleton member of the pair cover the other's target. Treating \(B\) as a cost-one copy of the union or of their common descendant rows would introduce a false service. The actual four-column residual subproblem has the pair supports \(\{S,T\},\{S,U\},\{T,U\},\{U\}\), with the integral/fractional gap proved in the independent exact-threshold note.

This pinpoints the difference between a residual column covered *by* its top block and the generally false reverse inclusion of their extended columns. The block structure is exact; a globally optimal substitution or matching algorithm cannot assume the reverse inclusion.

## 5. Replay

The companion BigInt replay computes all literal angular and corresponding original-source squared-distance comparisons for the two actual geometries, verifies the dominance separation, and tests the ordered matching/block property over all 15 nonempty subsets of the first bank's four residual labels. There are 293 angular/original comparison checks, including the exact external common-descendant inequality. The examples are controls for the general proof in section 2, not a finite approximation to it.
