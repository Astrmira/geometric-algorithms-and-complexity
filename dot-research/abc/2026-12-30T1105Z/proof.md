# C7: complete double-label insertion search from the certified 26-label 132-run word

This extends the earlier single-label unique-insertion result for one certified 27-label 138-run predecessor. The fixed base is the genuine whole-axis 26-label word of length 132 in c7-max26-cut/witness132.json, with its original 26 labels retained. We consider any sparse order-three Davenport–Schinzel final word on those labels and two additional labels, whose deletion of the two additional labels followed by contracting equal neighbors gives exactly the base word.

**Result:** the maximum attainable abstract length in this entire double-insertion family is 144, and modulo exchanging the two new labels there is exactly one final word of that length. It is the previously recorded abstract144.json word, not a new alternative. There is no length 145 or longer final word in this family. The existing geometric lower bound on 28 labels remains 143; the unique 144 word is not yet geometrically certified. No global assertion about all 26-label predecessors or all 28-label words follows.

## 1. Why looking only at large first insertions is complete

For a sparse DS3 word W define d_x as the run-length loss from deleting x and suppressing repeated equal neighbors, and d_xy as the analogous joint loss. The earlier exact deletion identity (c7-max27-cut/proof.md) is
\[
d_{xy}=d_x+d_y-c_{x,y}-c_{y,x}+g_{xy},
\]
where c_{x,y} counts literal singleton x gaps between y's, c_{y,x} the reverse, and g_{xy} counts gaps between consecutive copies of a retained third label whose full alphabet is exactly {x,y}. In particular g_{xy}>=0. Since the contracted two-letter projection of x,y has at most four runs, at most two of its interior runs can supply these singleton gaps: \(c_{x,y}+c_{y,x}\le2\). (Each singleton gap is one of the middle pair-runs.) Hence
\[
d_x+d_y\le d_{xy}+2.
\]

For any target final word length L>=144 in the specified family, joint deletion loss is d_xy=L−132. At least one new label has single deletion loss at most floor((L−130)/2). Delete that label first. The remaining one-new-label word has length
\[
L-d_{\rm smaller}\ge\left\lceil \frac{L+130}{2}\right\rceil\ge137.
\]
It therefore arises from the base by a first insertion of gain at least five. After that intermediate word, reinserting the deleted label reaches the final L. This proves completeness of the two-stage search retaining only first insertions with gain>=5, even without assuming a global 28-label upper bound. The label deletion contractions commute because they are just projection followed by contraction, so the intermediate word indeed reduces to the designated original base on deleting its remaining new label.

## 2. Complete exact insertion oracle

Use the already proved slot criterion from c7-unique-28-insertion/proof.md. For a base word w of length L, insertion slots 0,...,2L are either even 2i (add the new label before the old occurrence i, gain one) or odd 2i+1 (split old occurrence i into old/new/old, gain two). No extra duplicate of the new label in one slot is legal, and no old occurrence permits more than one split by DS3. For a sequence of ordered occupied slots, let P and S be the old prefix and suffix alphabets adjoining the first and last slots. Let G_j be the old alphabet in each gap between consecutive slots, including the split labels at odd slots. The insertion is legal precisely when
* the G_j are pairwise disjoint;
* their union is disjoint from P intersect S.

Indeed the contracted new-vs-a projected length is \(1+1_{a\in P}+1_{a\in S}+2\sum_j1_{a\in G_j}\), so this is equivalent to all the length-four bounds. Every old pair projection remains unchanged. The DFS stores the gap union bit mask, traverses every possible later slot with disjoint gap alphabet, and emits any prefix satisfying the suffix condition and the desired gain threshold. It does not cap the insertion depth or assume a maximum possible gain. The prior independent literal projection oracle and exhaustive small-word checks already verify this exact criterion.

## 3. Exhaustive two-stage results

Run the above DFS on the fixed 26/132 word with target gain five. There are 489,357 visited partial sequences and 468 eligible complete choices: 466 of gain five, two of gain six, none of gain seven or higher.

For each of these 468 intermediate words, run the same exact unconditional extension DFS with minimum second gain equal to 144 minus that intermediate length. This visits 269,850,470 partial sequences across the 468 second stages. Exactly **two** ordered insertion paths reach length at least 144, both attaining exactly 144. Neither obtains 145 or more.

The two paths are
\[
\begin{array}{c|c}
\text{first slots on 132 word}&\text{second slots on its 138-word}\\
\hline
[79,80,190,203]&[83,84,238,251]\\
[79,80,226,239]&[79,86,196,209].
\end{array}
\]
These final words are identical after swapping the two new labels. The second intermediate is exactly the certified 27/138 word in witness138.json; its second insertion is exactly the earlier independently verified unique insertion. The first intermediate is a distinct abstract 138-word and supplies no new final word. The final 144 equals the previously recorded abstract144.json after the optional swap.

The replay directly checks all two-letter projections of each emitted intermediate/final word, both deletion reductions back to the original base, and equality of the two final words under swapping new labels. The Node.js bitmask DFS uses exact integers of width below 32 (at most 27 old labels in each insertion stage), with all index and visit counts within exact integer range. The deletion-loss argument above guarantees that no omitted first choice of gain below five could produce a final length >=144.

This is the complete insertion family from **one** fixed 26-label precursor, not a global uniqueness result. In particular attempts to obtain a new 144-word or 145-word by changing only the positions of two new labels relative to this old word cannot succeed; future geometric search for alternative extremal words must change the old 26-label combinatorial predecessor. A geometric realization of the one known 144-word remains open.
