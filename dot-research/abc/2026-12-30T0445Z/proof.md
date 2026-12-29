# C7: independently realizable cubic pair comparisons still permit superlinear equal-width marks

This strengthens the earlier abstract two-word offset and two-threshold-automata obstructions. Every pairwise comparison here is a genuine real cubic (possibly lower degree), with the correct common offset differences, not just a category path. The construction does not enforce that these individual cubics are differences of N common score polynomials. It therefore proves a limitation of pairwise-independent necessary tests, NOT a superlinear lower bound for the genuine cubic envelope problem.

## 1. Precise statement

Let W be any sparse order-three Davenport–Schinzel word with L runs on N active labels (every pair's projection has at most four runs). We construct:

- a common old schedule of all runs of W, and another schedule of precisely the same word;
- pairwise distinct real offsets d_i, consistent globally across all comparisons;
- for every unordered pair of labels i,j, an individually chosen polynomial q_ij of degree at most three, with \(q_{ji}=-q_{ij}\), intended formally to represent \(p_j-p_i\);
- at least \((L-6N)/10\) marked finite runs, each paired with its corresponding new run of the same width, shifted by one common positive h with overlapping old/new interiors and pairwise disjoint closed union spans.

At every time in an old open run whose designated winner is i, all its individual comparisons are strict in its favor (q_ij<0 for all j!=i); at every time in a new run of winner i, they are strict after offsets (q_ij+d_j-d_i<0). At each old or new switch, exactly the incident two labels tie in their comparison and all their individual comparisons with third labels favor the incident labels strictly. Thus these data satisfy full pairwise cubic sign feasibility (hence all of the independent two-threshold automata conditions) as well as actual marked equal widths and shifts.

It follows from the established superlinear order-three DS sequence length that the marked count in this relaxed model is not universally O(N). A proof of the actual linear marked-pair conjecture must use cross-comparison consistency, beyond any independent pairwise cubic root/sign test.

## 2. Choose many disjoint marks with no repeated boundary pair

Give each label the offset \(d_i\) equal to its first position in W, so offsets are distinct and later-first labels have larger offset. Call an occurrence ordinary if it is neither the first nor the last occurrence of its label.

If adjacent occurrences a,b are both ordinary, necessarily first(a)>first(b). Otherwise first(a), first(b), the current a,b, and a later a would give a b a b a: first(b) precedes the current a since the current b is not its first occurrence and the current positions are adjacent, and a later a exists because the current a is not its last occurrence. This contradicts DS3. Hence every adjacent ordinary pair moves from higher offset to lower offset.

A candidate mark is an internal run whose own occurrence and its two immediate neighbors are ordinary. The at most 2N first/last occurrences each exclude at most three positions, so there are at least L−6N candidates. The two boundary transitions of each such candidate are both descending in offset. They involve distinct unordered label pairs: if the two neighboring labels were the same b, the ordinary central a has both an earlier and a later a, producing a b a b a again.

First take a nonadjacent subset of candidates of size at least half (one parity of positions). Now forbid two selected marks from sharing any unordered label pair at their boundary transitions. Each pair of labels can occur as adjacent transitions at most three times throughout W, since each direct adjacency is one of the at most three changes in their contracted two-letter projection. The nonadjacent condition ensures each boundary belongs to at most one selected mark. Each mark has two distinct unordered boundary pairs, so its conflict degree with other marks is at most \(2(3-1)=4\). Greedy independent selection retains at least one fifth of these marks. We obtain a set M of size at least (L−6N)/10, with no two neighboring positions and with each unordered label pair used at most once as a marked boundary.

## 3. Independently realize every old pair comparison

Index old positions 1,...,L; switches occur at integer times 1,...,L−1. The kth bounded old run is (k−1,k), with first and last runs extended to infinity.

For a pair of labels i,j name them so d_i>d_j and put \(\Delta=d_i-d_j>0\); we use q_ij representing score of j minus score of i. Project W to these two labels, suppress repeats. It has s+1 runs, 1<=s<=3. Between consecutive projected runs, let a be the index of the last old occurrence in the departing projected run and b the index of the first old occurrence in the next. If b=a+1, they are a direct original switch; place the corresponding root \(\rho=a\) at precisely that old integer switch. Otherwise there is at least one intervening original run of a third label: place the root at \(\rho=(a+b-1)/2\), strictly in the gap of the two labels' old intervals, at distance at least 1/2 from both neighboring boundary times a and b−1.

The roots \(\rho_1<\cdots<\rho_s\) are distinct. Choose
\[
f_{ij}(t)=\sigma\prod_{\ell=1}^s(t-\rho_\ell),\quad \sigma\in\{-1,1\},
\]
the sign being that which makes f negative on all old wins of the higher-offset i and positive on wins of j. This is possible because simple real roots reverse sign and the projected old owners alternate at the chosen roots. Pairwise old comparisons are strict on all open winner intervals and vanish for the two incident labels exactly at their direct switches. Hidden roots are strictly outside the open intervals of either projected label. We will use \(q_{ij}=\lambda_{ij}f_{ij}\) with a positive scale, which preserves all these facts.

## 4. Common exact marked shift and individual new cubic thresholds

Choose a positive rational h, to be taken sufficiently small for all pairs. For a pair used on a marked boundary, the old root \(\rho\) there is a direct higher-offset i to lower-offset j transition by section 2. It is a crossing from negative f to positive f, with \(f'(\rho)>0\). There is only one such marked boundary for this pair. Define the positive scale
\[
\lambda_{ij}=\Delta/f_{ij}(\rho+h).
\]
For all sufficiently small positive h this is well-defined and tends to positive infinity as h tends to zero. Thus the new comparison threshold equation \(q_{ij}(t)=\Delta\) has the exact root \(\rho+h\). For a pair not on a marked boundary define instead \(\lambda_{ij}=\Delta/h\), so the new threshold is \(f_{ij}(t)=h\), also tending to the old zero threshold.

Every old simple root has exactly one nearby new root for sufficiently small positive h, by continuity and opposite signs at endpoints of a small interval around it (equivalently the local inverse function). The degree s of the polynomial ensures these are all the roots, and they are simple when the intervals are sufficiently small. Because there are finitely many pairs, choose one common h<1/4 so that every new root differs from its corresponding old root by less than 1/4. Set q_ji=-q_ij. All q are actual polynomials of degree at most three. For fixed W, all roots used in f have rational coordinates and d_i are integral, so our q coefficients are rational if h is rational.

Define the new switch associated with each direct old switch at integer a to be the nearby root of its incident pair. All these new switches are strictly ordered, since they are in disjoint open neighborhoods (a−1/4,a+1/4). Use the same word W on the resulting new open intervals. For any pair of labels, each hidden new projected-transition root remains strictly in the gap between the two labels' new run intervals: it was at distance at least 1/2 from both relevant old boundaries, and both boundaries and root move by less than 1/4. Each direct transition is exactly its defining new switch. Therefore the new pairwise sign comparisons on winner intervals have exactly the needed orientation. The same reasoning excludes unintended ties involving the winning labels at switches, since any nonincident pair root lies outside the appropriate winner or would be a different direct switch in a disjoint integer neighborhood.

At a marked position k, both its boundary pairs were scaled by their respective marked roots. Hence its new endpoints are exactly k−1+h,k+h, width one, and its old width is one. The old/new intervals overlap since h<1. Its union span is [k−1,k+h], and these spans are disjoint for all marks because selected indices differ by at least two. This proves all asserted pairwise data.

## 5. Scope and why the consistency issue matters

If q_ij really arose from common scores p_i, we would necessarily have identities
\[
q_{ij}+q_{jk}=q_{ik}
\]
as polynomials for every triple, with the analogous sign convention. The individual positive scales chosen above do not enforce these identities. Their exact offset threshold differences nevertheless are globally consistent, because every d_i was chosen once. This is a particularly strong separation: even exact pairwise polynomials with the correct two levels, old/new signs, exact endpoint timings, equal-width shifts and disjoint marking are not enough to limit the abstract marked count to O(N).

Using words of length \(\lambda_3(N)\) with \(\lambda_3(N)/N\) unbounded gives the superlinear relaxed count. No statement that these abstract q can be integrated into a global score bank is made, and no new actual M_pair lower bound follows.

## 6. Independent exact replay

The replay reconstructs candidate/mark sets literally on several DS3 words, constructs rational f and q for each pair with a common rational h chosen by exact sign tests around every root, and isolates all new roots in rational brackets. It verifies their strict correspondence, direct/hidden root ordering relative to the exact new switch brackets, disjoint equal-width marked spans, and counts failed triangle consistency identities on the finite controls. This is a finite exact check of the construction, not a numerical feasibility assertion.

