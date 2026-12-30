# Full precision-free projected-order entropy using mixed heavy paths and point-pair codegree

This closes the **height-entropy stage** of main notes 102/103 under their common projected-mark assumptions plus fixed point-pair codegree. It removes the rational bit bound on the heights and the previously needed special shape/height tree assumptions. It is not yet the unrestricted-precision low-codegree ball incidence theorem: the common-projection localization and group coding in note 103 must still be established without its coordinate bit budget.

All notation, strict separators, robust heights, marker assumptions, and the elementary plane difference lemma are exactly as in §§1–5 of the independent companion packet `c2_projected_entropy_codegree_hybrid`. In particular: real ball traces with N labels, M distinct rows, K distinct marks per row indexed by common colors; row-to-row marked overlap≤ηK; actual point-pair codegree≤fixed λ; projections within \(F^{-60}\) of common q_g in a bounded square; at most ηK colors in any \(F^{-12}\) line neighborhood. The robust common projection disk has radius \(r_0\ge c F^{-12}\), and the height T_I lies in all marked convex hull slices after deletions of up to \(\lfloor K/20\rfloor\) marks. K is fixed sufficiently large and η sufficiently small. No arithmetic precision is imposed on the actual coordinates, separators or heights.

## 1. Claim

For every fixed target \(\zeta>0\), with constants depending only on fixed λ and ζ, one may choose η sufficiently small and K sufficiently large so that
\[
\tag{1}
(1-\zeta)\log_2 M
\le \log_2(NK)+O_{\lambda,\zeta,K}\big(1+\log_2(2+\log M+\log F)\big)
\]
whenever F is sufficiently large and \(F^8\ge C\eta^{-1}\log(2M)\).

For instance if \(M\le n^C, F\le n^C, N\le n\) and F is a positive power of n (as in note 102), this implies \(M\le n^{1+\varepsilon}\) for every prescribed \(\varepsilon>0\) met by the fixed parameter choices. The theorem applies to an arbitrary finite order of real robust heights, no restriction to rational or bounded-spread inputs.

## 2. Modified middle cuts and the extended relative entropy estimate

Here use the wider middle band
\[
w=\Delta F^{-8}
\]
around a cut of a node of height span Δ, instead of \(\Delta F^{-30}\) in the companion hybrid theorem. The same disjoint-band cumulative count argument from §2 there gives a cut in the middle third with ignored-band population at most η times the smaller side, now using \(F^8\gg\eta^{-1}\log M\). Both sides are nonempty and child spans ≤\(2\Delta/3\).

As before, if both sides have at least \(B_0=\lceil C/\eta\rceil\) rows, choose the last two left references B<C, first two right references D'<E outside the band; ignore the band and these references. The unmodified relative entropy estimate from §3 of the companion theorem holds with this wider w (all geometric line-distance errors only decrease).

We need one extension. Retain the original smaller side as minority, and enlarge the other side by additional rows of the same global projected-family stock, whose heights are beyond the original node on its **majority side**. We count each row once. Assume that whenever such an extra majority row shares a selected label-color (P,G) with a minority row, its height lies within \(F^{16}\Delta\) of some height in the node. It is not necessary that the full extra stock have bounded height span.

Use the original references B,C,D',E. For a repeated pair involving an extra, the ordered configuration \(L<B<C<D'<E<R\) still holds. The span of those six heights is at most \(2F^{16}\Delta\) by the hypothesis on that actual repeat. Therefore the relevant adjacent-separator gradient error across same-color projections is at most \(C\Delta F^{-32}\), by the actual bound \(O(\Delta_{\rm extended}/r_0)\) times \(F^{-60}\). The fixed difference \(U=A_{D'E}-A_{BC}\) uses only the internal references. At o it exceeds \(2w\); if the shared pair has none of the overlap exceptions, the same calculation as §3 of the companion theorem gives
\[
-C\Delta F^{-48}\le U(q_g)\le C\Delta F^{-32}.
\]
The distance to its fixed zero line is then at most \(C F^{-24}<F^{-12}\), since a small value at bounded q_g contrasted with \(U(o)>2w\) forces \(\|\nabla U\|\gtrsim w\). The fixed lower-value exceptions are still only the four reference-reference overlap sets. This proves the same geometric crossing-repeat test, now for every allowed actual shared pair, despite arbitrarily distant unused extras.

All row-specific overlap exceptions retain their bounds. For any good minority (label,color), every surviving majority row sharing it must contain the distinct relevant reference mark (B_g for a minority on the right, E_g for one on the left); the point-pair codegree bounds its majority multiplicity by λ. The originally ignored rows count \(O(\eta)\) times the minority population and no extra rows need be ignored. Hence for a uniform row on this augmented stock, and uniform choice of one of its \(K_0=\lceil K/40\rceil\) arbitrarily preselected marked colors, the proof of (6)--(8) in the companion theorem gives
\[
\tag{2}
H_2(V\mid P,G)\le \zeta h_2(p),
\]
where p is the minority proportion in the *augmented* stock. For clarity, it uses both \(H\le h_2(C\eta)\) and \(H\le h_2(C\eta p)+(\lambda+1+C\eta)p\); their minimum is at most \(\zeta h_2(p)\) by first treating sufficiently small p and then reducing η. The constants in the extended plane transfer are absolute, and the minority overlap-codegree conditions did not change.

## 3. Complete heavy-path decomposition and selection of novel markers

Build the binary height-order tree by the middle cuts of §2 down to singleton leaves. At each node call a child of larger population heavy (tie broken arbitrarily), and the other light. A light child has at most half the parent population.

Walk each maximal heavy path. If a light child has fewer than B_0 rows, do not recurse into it for the purpose of path identifiers; put all its rows into the current path's **terminal group**. Put the final heavy singleton into this group too. Every light child with at least B_0 rows starts a recursive new heavy path. In this way each row belongs to exactly one terminal group. The terminal group may include rows peeled at arbitrarily many places interspersed with later large light children, which is the case not covered by the companion hybrid theorem.

For a fixed path write \(T_*\) for its final heavy singleton height. Each terminal row I not at \(T_*\) has \(D=|T_I-T_*|>0\). Consider as old rows **all rows in the path's root stock** with distance at most \(D/F^{16}\) from \(T_*\), both sides and regardless of which child or terminal they eventually belong to. Their span is at most \(2D/F^{16}\); their height gap to I is at least \(D(1-F^{-16})\). Since \(r_0\ge cF^{-12}\), for large F the gap exceeds the compact-prefix novelty condition of §4 of the companion theorem. If there are only one to three old rows, its overlap argument applies directly. Thus I has at least K_0 marks occurring as marked labels in **none of these old rows**. Select any exactly K_0 of them. Select any K_0 marks for the center row itself.

These selections are global and final, one subset for each original row. In every subsequent entropy comparison a uniform row and uniform selection among these K_0 marks gives equal-weight label-color incidences. The original T, D and separator properties use the full K marks, unchanged by selection.

Two elementary consequences will be used repeatedly.

**(a) Height-ratio obstruction to an extra overlap.** If a terminal row I whose distance from the path center is D shares a selected label-color with any row R of that path root stock, then \(|T_R-T_*|>D/F^{16}\), unless I is the center row. In particular if R belongs to a later actual node of span Δ (the center lies in every node along this path), \(D<F^{16}\Delta\). This is exactly the extension hypothesis of §2.

**(b) Bounded terminal shell population.** On each side of the path center, every dyadic distance shell \([d,2d)\) contains at most \(C B_0\) terminal rows. The proof of the pure-spine annular lemma in the companion packet applies without change: only small light peels enter the terminal group, and interval shrink along the *entire* heavy path remains at most 2/3 at every step, including large light offshoots. More explicitly, after the first right peel whose rows meet this shell, the remaining maximum height is ≤\(T_*+2d\). At any later right peel meeting the shell its cut is no lower than \(T_*\), and centrality gives span≤6d. After an absolute number of further shrink steps the span is <d, so no such rows remain. Left is symmetric. Each counted small peel contributes fewer than B_0 rows.

Choose an integer \(L\ge16\log_2 F+3\), \(L=O(1+\log F)\). Two shells on the same side and same index modulo L, separated in distance, cannot share a selected mark: a mark selected for a row of the farther shell was forbidden in all rows of the closer one by §3. Each fixed selected label in this terminal group therefore occurs in at most \(2L C B_0+1\) rows, including the center. Consequently
\[
\tag{3}
H_2(I\mid P,G,\text{terminal group ID})=O(\log(2+\log F)).
\]

## 4. The category entropy along one heavy path

Fix one path root stock, with a list of its large light children in their order along the path. The category of a row is either its particular large light child, or the terminal group. Identifying the category can be done by sequential binary tests of membership in these light children, conditional on not belonging to an earlier one.

At such a test v, the unresolved full row stock consists of the actual node v plus every terminal row peeled in an earlier small light child along this path. Call those extra terminal rows. They lie beyond the current node interval, to its left or right. The light child \(L_v\) is the minority. Include in the majority stock all extras lying on the side **opposite** \(L_v\), and temporarily omit the others (the same-side extras). By consequence (a), any selected label-color shared with \(L_v\) by an opposite extra satisfies precisely the height-ratio assumption of §2. Both actual children of v have at least B_0 rows. Thus (2) bounds the normalized binary entropy for this augmented category test by ζ times its unconditional binary split entropy.

Here and below let
\[
f(a,b)=(a+b)h_2(b/(a+b))
\]
for nonnegative counts, zero if a or b is zero. The weighted-by-stock entropy contribution of a split for uniform row counts is f divided by its parent mass; for equal-weight selected label-color incidences the unnormalized entropy is the sum of f at each label-color. Since f is increasing in each variable, the augmented unconditional count contribution is no larger than the full unresolved category contribution. Summing along this path and over all recursive paths with the appropriate root populations, all augmented entropy contributions normalized by \(MK_0\) are at most \(\zeta\log_2 M\). Indeed the full unconditional categories are a rooted categorical decomposition of the final terminal group identifier, whose entropy is at most \(\log_2 M\). This argument never assumes the small branches do not exist; their opposite-side extras are actually in each augmented stock.

It remains to pay the omission of same-side extras. For a fixed label-color x on this path let:
* \(c_x\) be its number of selected incidences in the entire path terminal group;
* \(b_v\) be its selected count in the large light child at test v;
* \(a_v\) its selected count in the augmented majority;
* \(s_v\le c_x\) its selected count among the omitted same-side extra terminal rows.

The increase from augmented to full unnormalized conditional entropy is
\[
\tag{4}
D_v(x)=f(a_v+s_v,b_v)-f(a_v,b_v)\ge0.
\]
It vanishes if either s_v or b_v is zero. Also
\[
a_v\ge\sum_{u>v} b_u,
\]
since the actual heavy child includes every later large light offshoot on this path. This fact is crucial for not charging the same terminal mass at every subsequent cut.

The two following counting properties use real heights, not row rank heuristics.

### 4.1 A terminal incidence has only logarithmically many later same-side interaction tests

Fix one terminal row I earlier peeled on the right, at distance \(D=T_I-T_*\). At any later right light test, the current maximum height is at most \(T_I\), since the path discarded I earlier; its cut t is ≥\(T_*\). Centrality therefore gives \(\Delta_v\le3(\max T-t)\le3D\). If I shares a selected label-color with a row of this child, consequence (a) requires \(\Delta_v>D/F^{16}\). Thus from the first such right interaction onward there are at most \(O(1+\log F)\) possible subsequent interactions, because each heavy step shrinks its interval by a factor at most 2/3. There can be arbitrarily many previous opposite-side tests, but they are paid by the augmented entropy, not here. The left case is symmetric.

### 4.2 Each large light child meets only logarithmically many possible same-side terminal extras

Suppose the light child at v is right, and let \(d=\max_{J\in v}T_J-T_*>0\). Its cut is ≥\(T_*\), so \(\Delta_v\le3d\). Each earlier right peeled terminal row has distance \(D\ge d\). If any of its selected label-colors interacts with this child, then \(D<F^{16}\Delta_v\le3F^{16}d\) by consequence (a). There are only \(O(1+\log F)\) dyadic shells in this distance interval. By consequence (b), at most \(C B_0(1+\log F)\) such terminal rows can have an interaction with v. Symmetric for the left.

## 5. Amortize all same-side entropy omissions

Let \(T=\lceil(2+\log M+\log F)^4\rceil\), a population cutoff, unrelated to physical height. Treat tests with light child size at most T as small here and the rest as large (all are still at least B_0 in the heavy-path recursion).

### 5.1 Small tests: exact telescoping entropy

For fixed x, let J consist of small tests where \(s_v b_v>0\), ordered chronologically. For f on nonnegative reals, the difference \(f(a+s,b)-f(a,b)\) decreases in a and increases in s; for a>0 this follows from \(\partial_a f=\log_2(1+b/a)\), with continuity at zero. Therefore using (4) and its tail lower bound,
\[
\begin{aligned}
\sum_{v\in J}D_v(x)
&\le \sum_{v\in J}\left[
 f\left(c_x+\sum_{u\in J,u>v}b_u,b_v\right)
 -f\left(\sum_{u\in J,u>v}b_u,b_v\right)
 \right]\\
&=f(c_x,\sum_{v\in J}b_v).
\end{aligned}
\]
The equality is direct cancellation from \(f(a,b)=(a+b)\log_2(a+b)-a\log_2 a-b\log_2 b\). For c_x=0 the sum is zero.

By §4.1 each of the c_x terminal occurrences can interact with at most \(C(1+\log F)\) such same-side children, and \(b_v\le T\) for each small child. Thus
\[
\sum_{v\in J} b_v\le C c_x(1+\log F)T,\qquad
f(c_x,\sum_J b_v)\le C c_x\log_2(2+T(1+\log F)).
\]
The last bound uses \(f(c,B)\le c[\log_2(1+B/c)+\log_2 e]\) for c>0. Summing this over every x and every path, \(\sum c_x=MK_0\) because each original row belongs to exactly one terminal group. The normalized entropy cost of all these tests is
\[
\tag{5}
O(\log(2+T(1+\log F))).
\]
This does not multiply by the number of heavy paths visited or original height levels.

### 5.2 Large tests: light mass pays the extra rows

For a test with \(m_v=|L_v|>T\), the bound \(D_v(x)\le f(s_v,b_v)\le C s_v\log_2(2+M)\) holds whenever s_v b_v>0. By §4.2 the number of eligible same-side extra rows with any such interaction is at most \(C B_0(1+\log F)\). Each has exactly K_0 selected marks. Hence the whole test's unnormalized extra entropy is at most \(C B_0 K_0(1+\log F)\log(2+M)\).

Over all paths and tests \(\sum m_v\le M\log_2 M\), since each row crosses at most \(\log_2 M\) original light edges. The number of large tests is therefore at most \(M\log_2 M/T\). Their normalized entropy cost is at most
\[
\tag{6}
O\left(\frac{B_0(1+\log F)(\log(2+M))^2}{T}\right)=O_{\eta}(1).
\]
In fact it tends to zero with the logs for fixed B_0. This uses only the row-count heavy/light rule, not coordinate magnitude.

## 6. Finish

Combining the augmented contribution from §4 with (5)–(6), the entropy of the terminal group identifier conditional on (P,G) is at most \(\zeta\log_2 M+O_{\eta}(1+\log(2+\log M+\log F))\). Within a terminal group the remaining row entropy is bounded by (3). Since \(H_2(P,G)\le\log_2(NK)\), the entropy of the uniform original row yields precisely (1).

The proof handles arbitrary selected marker multiplicity, arbitrary height precision, and arbitrary mixed comb/large-subtree behavior. The actual point-pair codegree was essential in the asymmetric relative entropy step: without it the remaining majority-side reference exception could recur on unboundedly many majority rows. The compact-prefix novelty used the robust true height and actual separating planes, never hypothetical metric levels.

**Scope remaining:** this is an unconditional height-order result for the common-dispersed-projection/marker model, not an unconditional theorem that every precision-free ball family with low codegree has that common projection with few group codes. In note 103, the prior local scale descent, transverse thin-band reductions, and inverse precision group accounting are separate. A common projection's existence, and the entropy of its group code given a marked point, cannot be inferred from the above theorem.

## 7. Independent controls

The companion packet gives exact physical tests on 38,399 distinct actual labels of 8 real open-ball rows (one true marked overlap and actual point-pair codegree 1), 307,192 signed ball powers, 268,798 true exclusive separator comparisons, robust height and dispersed projection controls, and 48,000 actual compact-block marked slab comparisons. This packet adds the complete recursive heavy-path selection accounting, exact structural bounds for same-side interactions on arbitrary integer height stocks with very high spread, exact entropy-difference/telescoping algebra and nontrivial minority-relative middle-band selection controls. The additional frozen replay covers 860 integer height banks, 18,944 mixed paths, 354,941 terminal rows, 150,371 small peels, 18,084 recursive large light children, 193,444 shell counts, 205,624 candidate same-side interactions, 51,459 per-incidence and 18,084 per-child counts, 168,455 exact metric shrinks, 4,936 exact entropy increments, 800 telescoping products, 3,189 exact monotonicity comparisons, 800 small and 4,936 large entropy bounds, and 100 explicit middle-band banks with 1,800 rejected candidate bands. The theorem is analytical; finite controls do not establish arbitrary-ball localization.
