# Precision-free projected-order entropy at populous cuts, and compact-annulus terminal blocks

This is a step toward the C2 unrestricted-precision low-codegree incidence problem in main `notes/102_projected_ball_order.md` and `103_sparse_ball_incidence.md`. There are three new ingredients: a depth-independent entropy bound for a cut with sufficiently many rows on both sides, a metric middle-band selection lemma requiring no rational precision, and a novelty theorem closing terminal combs with bounded annular occupancy. They give a precision-free near-linear projected-family count for the hybrid separation class stated below. They do **not** establish that an arbitrary free ball family admits this class of decomposition or the required common projection/marker localization.

## 1. Setup; actual separating planes

There are M distinct physical ball traces (or a family whose pairwise exclusive parts are strictly linearly separable in three dimensions) on N labels. Each row I has K distinct marked labels, one per common color. Assume every row has at most \(\eta K\) marked labels belonging to any other row. In addition, every pair of distinct actual labels belongs together to at most \(\lambda\) rows; \(\lambda\) is fixed. Let \(0<\eta\) be a sufficiently small fixed number, and take K sufficiently large.

In common affine coordinates \((X,Z)\in\mathbb R^2\times\mathbb R\), the g-marked point of every row has projection within \(F^{-60}\) of a fixed \(q_g\in[-2,2]^2\), where F is large. Every \(F^{-12}\)-neighborhood of a line contains at most \(\eta K\) of the q's. As in main note 102, a centerpoint of the q's, rounded if desired, yields an o and disk \(D=D(o,r_0)\), \(r_0\ge c F^{-12}\), contained in the convex hull of the projections of each row even after deleting \(K/10\) marks. Indeed every direction has at least K/3 projected centers in each closed halfplane through the centerpoint, at most \(\eta K\) among those in the line neighborhood, and the actual error \(F^{-60}\) is negligible. All q's, X's and o are in a fixed bounded region.

For every row I and any deletion of at most \(e=\lfloor K/20\rfloor\) marked labels, slice the convex hull of the remaining actual marked points at projection o to obtain a closed height interval. These intervals pairwise intersect because the union of two deletions has size at most \(K/10\), and the projection hull still contains D. Define \(T_I\) as any point of their common intersection, e.g. the maximum left endpoint. We use this slightly larger fixed deletion budget instead of the original \(\eta K\), valid when \(\eta K\le e\).

For two distinct rows their strict exclusive separator cannot be vertical (both exclusive projection hulls contain D) and hence has the form \(Z=A_{IJ}(X)\), with A affine. The two robust heights lie on opposite strict sides of \(A_{IJ}(o)\); they are distinct and order the rows. For I<J choose the separator with I below, J above. For I<J<H,
\[
A_{JH}-A_{IJ}>0 \text{ on } D,
\]
since all J marks outside I,H satisfy both strict inequalities. If these three heights are in a common interval of span \(\Delta\), then
\[
\tag{5}
0<A_{JH}(o)-A_{IJ}(o)\le\Delta,\qquad
\|\nabla(A_{JH}-A_{IJ})\|\le \Delta/r_0 .
\]
The gradient bound follows from positivity on the disk; hence on the entire fixed bounded projection region each such difference has absolute value at most \(C\Delta/r_0\). For marks of the same color the variation of this difference is at most \(C\Delta F^{-48}\), using \(r_0\ge cF^{-12}\). All comparisons here are on actual physical marks, not rounded heights or fictitious separator coordinates.

## 2. A cut with small ignored band relative to its smaller side

For any node consisting of a finite height-ordered stock of m≥2 rows, let its height interval be [a,b] of span \(\Delta>0\). Put \(w=\Delta F^{-30}\). For sufficiently large F with \(F^{30}\ge C\eta^{-1}\ln(2M)\), there is a cut t in the middle third of [a,b] such that the number of rows within distance w of t is at most \(\eta\) times the smaller side population.

Here is a direct finite-count proof. Pack \(\Omega(F^{30})\) disjoint closed width-2w candidate bands in the middle third, with their endpoints and centers avoiding the finite height stock (a slight uniform translation or a constant spacing slack suffices). At least half, less one, are entirely on either the left or right of a median row height. In the left case let L_i count rows strictly before a band, R_i strictly after, B_i inside. In the chosen sequence L_i≤R_i, L_i≥1, and \(L_{i+1}\ge L_i+B_i\). If every \(B_i>\eta\min(L_i,R_i)\), these left counts grow by a factor \(1+\eta\) at every step, exceeding M. The right case uses the reverse order. Hence some band satisfies the claimed inequality (also relative to the full two sides of its center). Both sides are nonempty, and both child height spans are at most \(2\Delta/3\). No exponent range, rational coordinates, metric depth or lower bound on adjacent gaps is used.

## 3. Weighted entropy at every sufficiently populous cut

Use such a cut on any current ordered node, or any cut with the same ignored-band inequality and band width w. Let the smaller side have m_- rows, the other m_+, and put \(p=m_-/(m_-+m_+)\le1/2\). Assume both sides contain at least \(B_0=\lceil C/\eta\rceil\) rows.

Ignore the central width-2w band, and choose the last two surviving rows B<C on the left, first two D'<E on the right. Ignore these four references too. Thus ignored rows number at most \(2\eta m_-\) with a suitable B_0.

The following reasoning permits, for every row, an arbitrary **selected subset of exactly \(K_0=\lceil K/40\rceil\) of its marked colors**. Choose the row uniformly and then a selected color uniformly. This keeps the row uniform, and the probability on any at most \(c_1\eta K\) forbidden colors for a fixed row is at most \(40c_1\eta\), even when selected subsets differ by row. Write P for the selected actual label and G for its color, and V∈{left,right} for the side.

### 3.1 The genuine crossing-repeat test

Take two nonignored rows \(L<B<C<D'<E<R\) sharing the same actual marked label p_0 in color g. If
* p_0 belongs to none of B,C,D',E,
* the B g-mark belongs to neither L nor C,
* the E g-mark belongs to neither D' nor R,

then at the shared projection \(X(p_0)\) one has \(A_{LB}(X(p_0))>Z(p_0)>A_{ER}(X(p_0))\), from exclusivity. On the B g-mark the difference \(A_{BC}-A_{LB}\) is positive; on the E g-mark the difference \(A_{ER}-A_{D'E}\) is positive. Equation (5) transfers these inequalities between same-color projections with error \(C\Delta F^{-48}\). Hence the fixed affine difference
\[
U=A_{D'E}-A_{BC}
\]
satisfies \(U(q_g)\le C\Delta F^{-48}\). Using its decomposition through \(A_{CD'}\), its value is also at least \(-C\Delta F^{-48}\) at q_g unless the C g-mark belongs to B or D', or the D' g-mark belongs to C or E. These four forbidden tests are fixed color sets of total size at most \(4\eta K\).

At the common center, \(U(o)>T_{D'}-T_C>2w\). If U is constant, the preceding small-value condition is impossible for large F. Otherwise, if q_g has small value, the bounded projection region forces \(\|\nabla U\|\gtrsim w\), and its distance to the fixed line U=0 is at most
\[
C\Delta F^{-48}/w=C F^{-18}<F^{-12}
\]
for sufficiently large F. This is another fixed exceptional set of at most \(\eta K\) colors. This recovers the geometric test of note 102 with the weaker gap scale w. It is valid even when the cut is extremely unbalanced, provided enough references exist.

### 3.2 Two entropy estimates

First, exactly as in the original test, draw a second row incidence independently conditional on (P,G). Its marginal is again the uniform row and its selected colors. If the two sides differ, either one row is ignored, one of the row-specific overlap exceptions above occurs, or one of the fixed exceptional colors occurs. Each such event has probability \(O(\eta)\) with the constant accounting for \(K/K_0\). A Bayes side predictor is at least as good as this random prediction, so
\[
\tag{6}
H_2(V\mid P,G)\le h_2(C\eta).
\]

For a second, asymmetric estimate charge the exceptions differently. Suppose the smaller side is the right (case left is symmetric). Call a minority incidence bad if its row is ignored; its p_0 belongs to a reference; its color violates one of the fixed reference-reference overlap or line exceptions; or the E g-mark belongs to that minority row. For any fixed nonignored minority row these forbidden colors number \(O(\eta K)\): p_0 references use its own overlap bound; E g-mark in the row uses the E row's overlap bound; the other sets are fixed. Also treat all ignored majority incidences as bad. Thus the bad-incidence event has probability at most \(C\eta p\), using the minority-relative cut band and reference-row count.

Now fix a label-color pair (p_0,g) occurring on any remaining good minority row R. For every nonignored majority row L with the same label-color, the genuine crossing-repeat test of §3.1 would be contradictory **unless** L contains the B g-mark. All the other exceptions were already paid on the minority or in the fixed colors. The B g-mark is distinct from p_0 because p_0 does not belong to B. The actual point-pair codegree assumption therefore bounds the number of such majority rows by \(\lambda\). For a minority on the left the remaining bad condition is the E g-mark in the majority row R, and the same argument applies. No bound on multiplicity of the single point p_0 is assumed.

Condition on the bad flag. Its entropy is at most \(h_2(C\eta p)\) and its own contribution to branch entropy is at most \(C\eta p\). On good incidences at each fixed (p_0,g), if its minority count b is positive, the majority count a is at most \(\lambda\). Therefore \((a+b)h_2(b/(a+b))\le (\lambda+1)b\). The uniform row and constant selected size make all individual incidences equally weighted. Averaging yields the key bound
\[
\tag{7}
H_2(V\mid P,G)\le h_2(C\eta p)+(\lambda+1+C\eta)p .
\]

For any fixed target \(\zeta>0\), choose first \(p_0>0\) so small that \((\lambda+2)/\log_2(1/p_0)\le\zeta/4\). For \(0<p\le p_0\), use \(h_2(p)\ge p\log_2(1/p)\) and \(h_2(C\eta p)\lesssim C\eta p[\log_2(1/p)+\log_2(1/(C\eta))+1]\). For sufficiently small \(\eta\) the ratio of (7) to \(h_2(p)\) is at most \(\zeta\). For \(p_0\le p\le1/2\), use (6) and \(h_2(p)\ge h_2(p_0)\), reducing η as necessary. We obtain
\[
\tag{8}
H_2(V\mid P,G)\le \zeta h_2(p)
\]
at **every** cut with both sides at least B_0. This relative entropy estimate has no depth dependence. Choosing η may depend on fixed \(\lambda,\zeta\); F sufficiently large may depend on η. It would not follow without the actual point-pair codegree, even if pairwise row overlaps alone were small.

## 4. Novelty across a very compact prefix/suffix, independent of precision

Let an arbitrary old set of rows have height span \(\Delta_0\), and let I be a new row outside the old height interval by a gap greater than \(C_0\Delta_0/r_0\) for a sufficiently large absolute constant. Then I has at least \(K_0\) marked labels occurring as marks in **none** of the old rows.

If the old set has at most three rows this follows from the overlap bound (indeed the same conclusion holds treating even unmarked occurrences there as old). Otherwise choose as references B,C its first two rows and E its last row, and use the fixed old plane \(A_{BC}\). For every interior old row \(C<J<E\) its marked label p_0 outside C,E satisfies
\[
A_{CJ}(X(p_0))<Z(p_0)<A_{JE}(X(p_0)).
\]
The chain of actual separator differences for \(B<C<J<E\), each controlled by (5), bounds both sides within \(C\Delta_0/r_0\) of \(A_{BC}(X(p_0))\) on the fixed projection region. Thus every old marked label reused by I, except those belonging to one of B,C,E, lies within this same affine slab. The exceptions cost at most \(3\eta K\) of I's marks.

If fewer than \(K_0\) of I's marks are new, remove them and all exceptional marks. For K large and \(\eta\) small the number removed is at most \(e=\lfloor K/20\rfloor\). The remaining projections span o, and their convex hull slice at o lies within \(C\Delta_0/r_0\) of \(A_{BC}(o)\). It must contain \(T_I\) by its robust definition. But \(A_{BC}(o)\) lies between two old heights, contradicting the distant new height. This works in either order direction and uses no spread or codegree bound beyond the marker overlap. A compact prefix's slope and center need not be bounded; only differences of actual separators were used.

## 5. Annular terminal compression

Consider any terminal subset of rows, and any fixed center height \(T_*\) (which need not be a row). Its two-sided dyadic distance shells are indexed by sign and integer j, with \(2^j\le|T_I-T_*|<2^{j+1}\). A row at the exact center is a separate singleton. Let the maximum shell population be W_0≥1. Choose an integer \(L=O(1+\log(1/r_0))=O(1+\log F)\) with \(2^L r_0\) sufficiently large.

For each row I in shell j, let its old set be the entire collection of rows in strictly earlier (closer) shells of the same side and j modulo L. These rows, if any, have span at most \(2^{j-L+1}\) and their gap to I is at least \(2^j-2^{j-L+1}\). Apply §4 to select exactly \(K_0\) of I's marks new relative to that old set. For the optional center row take any such subset. For each side/residue, a fixed label can now occur among selected marks in at most one shell, since selecting it later would contradict novelty relative to the earlier rows. Thus each label has selected occurrences in at most \(2LW_0+1\) different rows of this terminal, giving
\[
\tag{9}
H_2(I\mid P,G,\text{terminal})\le \log_2(2LW_0+1).
\]
Selection of marks at a terminal retains exactly K_0 marks per row for all earlier entropy comparisons; it does not change the earlier robust heights, references or full marked projections.

A concrete sufficient terminal shape is any pure heavy spine of a metric middle-third splitting tree, terminating at the row of height \(T_*\), where each peeled light child contains at most B_1 rows and the terminal consists of all these peeled rows and the center row. Then \(W_0=O(B_1)\), regardless of how many levels or what the height spread is. To see this, fix the shell [D,2D) on the right of the terminal center. The first right peel meeting this shell has cut no higher than \(T_*+2D\). From that point onward the maximum height of the remaining spine is at most \(T_*+2D\). At any later right peel meeting the shell, its cut is no lower than \(T_*\) and in the middle third, so its current height span is at most 6D. Every successive middle-third cut shrinks the spine interval by at least 2/3. After a fixed number of additional levels its span is less than D and the shell can no longer occur. There are thus at most an absolute constant number of right peels meeting any fixed shell, and similarly on the left. This includes extreme lacunary combs and near-boundary successive plateaus, not solely increasing-gap heights.

## 6. Hybrid precision-free incidence theorem

Suppose the common projected-family stock above has a rooted binary decomposition with the following properties.
* Each internal node cuts its current height interval at a middle-third cut of §2, or any cut satisfying the same reference gap and minority-relative ignored-band conditions. Both children have at least \(B_0(\eta)\) rows.
* Every terminal either has size at most W, or has two-sided annular occupancy at most W about some chosen center. For example, a terminal pure small-peel spine satisfies the latter with W=O(B_1).

The binary tree may have arbitrary depth and extremely unbalanced splits. At each terminal select exactly K_0 marks per row as in §5 (small terminals may choose any). Choose original row I uniformly, then one selected mark uniformly. By chain rule and (8), the entropy of the terminal identifier conditional on \((P,G)\) is at most \(\zeta\) times its unconditional entropy, hence at most \(\zeta\log_2 M\). More explicitly each internal node contributes its visit probability times the conditional binary entropy at that node; uniformity of I within the node and equal selected count justify (8) there. No depth multiplier is paid. Then (9) gives
\[
\log_2 M
\le H_2(P,G)+H_2(I\mid P,G)
\le \log_2(NK)+\zeta\log_2 M+\log_2(2LW+1).
\]
Consequently
\[
\tag{10}
M\le [NK(2LW+1)]^{1/(1-\zeta)}.
\]

When K is fixed and \(F\le n^C,\ W=n^{o(1)}, N\le n\) along a sequence, this gives \(M\le n^{1+\varepsilon}\) for any desired fixed \(\varepsilon>0\) for which the assumptions can be met (choose \(\zeta\) small and then η). Thus metric-height bit precision is unnecessary in this hybrid class. The proof includes arbitrary-depth large-child chains; it also includes terminal small-child combs that would be missed by a purely relative-entropy argument.

The genuine remaining gap is mixtures of small light branches *along a spine with later large offshoots*, not forming terminal subsets of an allowed tree. Selecting novelty marks to encode those mixed spine exits must not silently assume the deeper offshoots unavailable. Also the original note 103 requires common-projection localization with controlled group coding; this theorem does not independently remove precision from that stage. In particular it neither proves that unrestricted low-codegree ball families cannot have polynomial average degree, nor produces such a family.

## 7. Exact replay and physical test

The replay uses actual rational open balls and distinct points with common dispersed projection centers, both disjoint and positive-overlap physical rows. It verifies strict real powers, actual separators, pair overlap and genuine point-pair codegree, robust height values (via robust three-cluster projection hull and disjoint common slice after removal of the one exceptional shared mark), and the affine-slab/novelty tests across huge-lacunary height blocks. Independent exact integer banks exercise cut-band selection at arbitrary bit spread and the bounded-shell occupancy of pure small-peel spines; separate occurrence-count controls verify the asymmetric entropy counting inequality's combinatorial premise. The frozen replay has 192 projection corner checks, 4,802 dispersion checks, 38,399 actual labels across 8 physical rows, 307,192 strict ball powers, 268,798 exclusive separator comparisons, one actual overlapping row pair (one shared label, hence pair codegree one), 56 actual gradient triples, 48,000 actual marked-slab checks, 220 cut controls and 700 spines with 57,663 shell counts. Analytical proofs, rather than these finite controls, give all asymptotic bounds.
