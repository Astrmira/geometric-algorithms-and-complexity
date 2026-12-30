# Bounded-distortion parallel fibre hierarchies: full-log scale entropy obstruction

This extends the immediately preceding true translate-clone hierarchy entropy theorem. The sites need not be parallel translates of a common sequence, and their macro height order may change from one leaf to another. Bounded common-order distortion on parallel fibres suffices. We also allow a fixed number of colours with different common fibre directions and colour-specific common Möbius transformations. As before, the result concerns designated full-block tests, not all extra actual ball traces.

## 1. Physical setting

There are M macro identities and K ordered clone levels. For one colour, after any allowed common coordinate transformation, the actual sites have the form
\[
p_{ij}=p_i^\perp+H_i(j)e
\]
on parallel lines with unit direction e. Here \(p_i^\perp\perp e\), and clone levels on each line are in increasing order. Suppose there is one strictly increasing reference sequence \(t_1<\cdots<t_K\) and positive numbers a,b with fixed ratio b/a, such that for every macro identity i and every pair j<k,
\[
a(t_k-t_j)\le H_i(k)-H_i(j)\le b(t_k-t_j).\tag{1}
\]
This is a common-order bounded-distortion hypothesis, not uniform spacing nor a bound on coordinate spread. It includes translations, label-dependent positive affine scalings in a bounded ratio, and genuinely nonlinear monotone parameter functions. Parameters a,b, the reference sequence and the total range may vary arbitrarily across instances; only b/a has a fixed upper bound.

Keep nested equal-size partitions of the ordered clone levels into consecutive blocks, each larger block a union of children. A designated test has actual trace exactly S×J on the whole original labeled stock, for some macro subset S and a block J of the scale. Thus every selected macro identity is hit at all levels of J and missed at all outside levels.

## 2. Fixed reference leaf height, which may vary from block to block

Let J=[l,r] be an interior non-singleton block (good interior blocks will be used below). Define the reference-scale block span and exterior-gap size
\[
D=t_r-t_l,\qquad G=\tfrac12[(t_l-t_{l-1})+(t_{r+1}-t_r)].
\]
The old true-ball comparison on each selected fibre is unchanged, with H_i at its individual endpoints: its ball-center axial coordinate z satisfies
\[
(H_i(l-1)+H_i(r))/2<z<(H_i(l)+H_i(r+1))/2.
\tag{2}
\]
For **any reference leaf j∈J**, (1),(2) imply 
\[
|z-H_i(j)|\le b(D+2G).
\]
Indeed both bounds in (2) are within this distance of H_i(j), since both outside neighbours lie in the reference window of length D+2G. Thus the heights \(H_i(j)\) of every selected macro subset have total span at most \(2b(D+2G)\). This is the correct coarse height scale even when the ordering of macro identities changes with the reference leaf.

Use the common dyadic grid at fine exponent \(A_J=\lfloor\log_2(aD)\rfloor\) and coarse exponent
\[
B_J=\max\{A_J,\lceil\log_2(2b(D+2G))\rceil\}.
\]
Let \(\mathcal F_{J,j},\mathcal C_{J,j}\) be the corresponding partitions of macro identities by their reference heights H_i(j). The whole macro subset hit by any designated test intersects at most two coarse bins (at equality in the span bound this remains true with half-open bin convention).

Within a fine bin, the actual fibre endpoint intervals of every identity cover respective intervals
\[
[H_i(j)-a(t_j-t_l),\ H_i(j)+a(t_r-t_j)]
\]
of common length aD. Their reference height span is at most aD, so these intervals have nonempty common intersection. Thus the actual endpoint lifts can be mixed to one common affine height, preserving all prescribed full-block signs. Exactly as in the translate theorem, the macro trace restriction to that fine bin has a three-dimensional affine-halfspace representation, hence linear strong nets. Notice that no mixed representative is claimed to be an actual point; a net selects original macro identities and any actual clone of a selected macro inside the designated block.

Choose the top L populated fine bins of each coarse bin and let \(\theta_{J,j}\) be the total macro fraction outside them, summing over coarse bins. For a macro test of depth k, allocate the threshold among the top fine bins and the tail in each coarse bin exactly as in the preceding proof. Writing \(R_m=M/k\), obtain for every reference leaf j separately
\[
\tau^J_k\le C R_m[L+\theta_{J,j}\ln(2+R_m)],\qquad
H(\mathcal F_{J,j}\mid\mathcal C_{J,j})\ge\theta_{J,j}\ln L.
\tag{3}
\]
The tail uses the general VC net for real ball tests on any fixed actual endpoint layer. Importantly the same block cost has the upper bound for **each j**, even though the partitions and the chosen net may change with j. Hence it also has the bound with averaged θ over its leaves, since the left side is the same number for every j. No single net for all these artificial partitions is required.

This is the step that permits changing height order without losing the entropy comparison: later we fix one random physical leaf and use exactly its actual heights in every scale along its ancestor chain.

## 3. Entropy budget along a leaf, allowing bounded dyadic overlap

Choose successive nested block partitions with a sufficiently large fixed branching factor B, as in the previous theorem. At each nonlast scale call a block good if it is not the first or last child of its parent. Bad clone fraction is at most 2/B. For a good block both outside neighbours lie inside the parent block P, hence
\[
D+2G=t_{r+1}-t_{l-1}\le D_P,
\qquad B_J\le A_P+c_0,
\quad c_0=\lceil\log_2(2b/a)\rceil+1.\tag{4}
\]
Fix one clone leaf j and follow its ancestor chain. The reference heights H_i(j) are now a *single fixed macro sample on the real line*, no matter how their order differs on other leaves. The span D increases up that chain, so A_J is nondecreasing. Thus for any two consecutive good blocks on this chain (possibly skipping bad ones), the earlier coarse exponent is at most the later fine exponent plus c0.

For the chosen L of a scale, if its fine-to-coarse exponent window has length fewer than \(\log_2 L\), every coarse bin has at most L fine children and \(\theta_{J,j}=0\). Thus only long windows matter in the tail entropy charge. At the expensive scales of the polynomial window, L is of order \(\ln N\); for sufficiently large N their positive-tail windows have lengths strictly greater than \(2c_0\). Along one fixed leaf, any three consecutive positive-tail good windows cannot overlap at any dyadic entropy increment: for successive windows \([A_i,B_i]\), \([A_{i+1},B_{i+1}]\), we have \(B_i\le A_{i+1}+c_0\) and
\[
A_{i+2}\ge B_{i+1}-c_0>A_{i+1}+c_0\ge B_i.
\]
The same holds if intervening scales are omitted. Hence each dyadic partition entropy increment is counted at most twice. It follows that for each leaf, summing over any collection of such good positive-tail scales,
\[
\sum H(\mathcal F_{J,j}\mid\mathcal C_{J,j})\le2\ln M .
\tag{5}
\]
No assumption that all coarse spans or gaps are comparable across different branches is needed. The reference-leaf choice is essential; using block midpoints instead would not give a common height ordering for entropy.

Average over the uniform clone leaf. At a globally expensive scale with \(R=N/r\ge N^\kappa\), sum the good block bounds (3) and use the ordinary VC bound on endpoint layers for bad blocks, just as in the preceding translate theorem. With \(L\asymp c\ln R\) sufficiently small and B sufficiently large in terms of the claimed full-log fraction c, one obtains
\[
\mathbb E_j[\theta_{J,j}\mathbf1_{\rm good}]\ge c'>0.
\]
The entropy charging of the selected positive-tail good blocks is at least \(c'\ln L=\Omega_{c,\kappa}(\ln\ln N)\) per expensive scale. Combining this with (5) gives the same asymptotic bound
\[
\#\{\text{expensive designated scales}\}\le 1+O_{c,\kappa,b/a}(\ln M/\ln\ln N).
\tag{6}
\]
For a usual dyadic hierarchy choose the fixed spacing needed for the branching factor, or split scales into that many residue classes. Singleton and last scales cost at most a constant number of exceptions. If the entire designated full-block range family has macro depth O(log N), the union-level reduction of the preceding theorem applies unchanged: coarse levels can be hit by one macro representative per block, fine levels are below threshold, and only a bounded number of nearby intermediate levels matter. Thus the union cannot realize the full logarithmic unrestricted benchmark throughout a fixed polynomial threshold window.

## 4. Finitely many colours and common Möbius transformations

Partition macro identities into at most a fixed g colours, each with its own fibre direction e, reference clone sequence t, and common bounded distortion ratio. Allow for each colour a common Möbius transformation finite at all its designated sites, giving parallel line fibres with the specified increasing order in the transformed coordinates. Different colours need not use the same physical height axis or reference offsets. All tests and labels remain original.

A proper original sphere-ball range becomes under each such transformation a ball interior, a ball exterior, or a halfspace, with the appropriate open/closed boundary convention. At any good interior clone block, if the test hits a macro fibre of that colour, it cannot transform to an exterior or halfspace: the complement on a line is convex, so missing the two outside neighbours would force missing every point between them, contrary to the full-block hit. By slightly regularizing the original finite strict signs if necessary we work with strict affine lifted tests; the line-complement argument itself also holds with closed misses. Thus on active good-block colours the transformed range is a finite ball interior and the height comparison and lift argument above apply. On bad blocks use the ordinary VC bound on one actual endpoint layer, either before or after transformation.

For heavy macro threshold k give each colour threshold k/g; some colour must qualify. Apply (3) in that colour and sum costs. Weight each partition entropy by its fraction of macro labels M_c/M. The combined bound has the same form up to constants depending on g and the maximum distortion ratio. For each fixed leaf sum conditional entropies within each colour independently; multiplying (5) by \(M_c/M\) gives a total budget at most \(2\sum_c(M_c/M)\ln M_c\le2\ln M\). The expensive-scale charge remains \(\Omega(\ln\ln N)\) for fixed g. Thus (6) and the bounded-log-depth union obstruction extend to this finite-colour transformed setting.

This stronger statement still requires bounded common-order distortion *within each colour*. It does not exclude arbitrary parallel fibres with wildly different metric scales, arbitrary nonparallel deformations not covered by these transformations, partial-block ball queries, or the unrestricted C1/C3 problem itself.

## 5. Independent genuine nonlinear-fibre controls

Run `node replay.js`. Three hierarchy banks use both irregular and lacunary reference spacing and rational non-affine height functions
\[
H_i(j)=h_i+\lambda_i t_j+\alpha_i\frac{t_j}{1+t_j},
\]
with bounded distortion. The exact physical ball controls use nonlinear parallel fibres of this type, producing 552 actual rational-ball full-block witnesses and 860,160 individual strict sign verifications. For three different reference leaves of each tested block the 1,656 height-span inequalities, 13,248 real common-height endpoint mixtures, and their 13,248 preserved strict affine halfspace signs all pass.

Independently, arbitrary macro height offsets and different bounded coefficients are used for the entropy accounting, with 28,480 exact adjacent distortion checks, 146 good block exponent bounds, 448 long-window integer conditional-entropy checks, 4,928 overlap-multiplicity checks and 448 complete leaf entropy budgets. Entropy comparisons use integer products, not rounded logarithms. The theorem supplies the general bounded-colour Möbius and asymptotic conclusions; no finite replay substitutes for those proofs.
