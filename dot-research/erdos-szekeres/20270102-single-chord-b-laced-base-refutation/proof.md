# Robust B-laced pair refutation even with a single lower chord and two initial wide labels

This strengthens sector-b-laced-base-refutation.md. It shows that restricting the disproved laced-existence hypothesis to the actual difficult global-hull geometry is not sufficient. As before this is a counterexample to the proposed **stronger witness assertion without a convex-size bound K**, not to the original sharp convex theorem.

For all b>=4 and K>=b+2 there is an actual rational GP stock with the original sector budgets, ordinary cap maximum K, single-edge global lower hull, globally lowest first x label wide of Bheight >=2, exactly two wide labels, no non-wide fullheight b label anywhere, and

    n=F_b(K)+b-3 > F_b(K),

but exactly one B-laced K-cap.

## 1. Explicit physical stock

Set A=4b, c=7/2, m=A-13/3, epsilon=1/(10^6 (b+1)^3 (K+1)). Introduce two initial labels

    L1=(0,c), L2=(epsilon,c+epsilon m).

Following these put b blocks with respective sizes

    m_1=K-2, m_2=K-2, m_3=K-3,
    m_i=K-i+1 for i>=4.

For each block i and integer t=0,...,m_i-1 use the actual rational point

    (i+epsilon t, A i-i^2-epsilon t-epsilon^2 t^2).

The blocks are separated strictly in both coordinates, and both initial labels are below every block. Within each block is a strict Ccap, all cross-block and bank-to-block edges are B, and every triple from three distinct blocks is cap.

The additional exact sign geometry of the bank is as follows. The radial slopes from L1 to the block centers are

    r_i=A-i-c/i.

They satisfy r1<r2 and r1<r3, whereas r2>r3>r4>...>r_b and r1>r_i for i>=4. The bank slope m satisfies
    
    r1<m<min(r2,r3),  r_i<m for i>=4.

The same strict order comparisons hold for L2 to all the small perturbations of these centers. For single bank label, three-point determinants of the unperturbed centers with L1 are (j-i)(c-ij), nonzero half-integers; replacing L1 by L2 and perturbing the centers by the indicated epsilon changes these by <1/4, by the determinant perturbation bound from the earlier layered example. The comparisons r_i versus m for the two-bank triples have margins at least 1/6 at all centers; the determinant with L1,L2 and a perturbed center is epsilon times its first-to-center slope difference from m times the positive center x, so the small perturbation preserves the sign too.

Thus the actual triples L_j,block1,block2/3 are cups for j=1,2; L_j,block1,block_i for i>=4 are caps; L_j,block_i,block_k for 2<=i<k are caps. The two-bank triple L1,L2,block_i is a cup precisely for i=2,3 and is otherwise cap. All strict signs are preserved by the explicit epsilon; GP for within-block and repeated-block triples is as before. No equality of either coordinate occurs.

Finally the radial slope from L1 to the last label Z of block b is strictly the smallest slope from L1 to every other point. For centers this follows from c<b: r_i-r_b=(b-i)(1-c/(ib))>0 for i<b. The radial slopes strictly decrease within the final block, and epsilon is small relative to the center inequalities. The bank slope m is also above r_b. Consequently the global lower hull is the single supporting chord L1 Z; every other point strictly above it. L1 is the unique global minimum y point.

## 2. Exact cap/cup budgets

The only Bcup2 witnesses start at L1 or L2. Each is wide via blocks 1 and 2. Any B triple starting in a block and reaching two later blocks is cap; C-B cups within repeated blocks are allowed but do not create a new wide source. An ordinary four-point cup cannot occur:

* Starting in a block, every B-B triple across three blocks is cap, and C-C and B-C turns are cap.
* Using one bank label and three blocks, the last triple (three blocks) is cap.
* Using both bank labels, a cup L1,L2,block_i requires i=2 or3; the next triple starting L2 and moving from that block to a later one is cap. If the next edge stays inside the same block it is C, also cap after B.
* Repeated block vertices obey the strict C-B/B-C signs as above.

Thus ordinary cup length<=2 and C-only cup length<=1.

Pure Bcaps use at most one vertex per block. Without bank there are at most b vertices. With one bank label, blocks 1 and 2/3 cannot both be used in order, so at most b vertices. With both bank labels, a starting block 2 or3 is impossible (two-bank cup), and from block1 one must skip both blocks2 and3; starting in block>=4 uses still fewer. Thus at most b vertices in every Bcap, i.e. pure Bcap maximum b-1. Consequently the rotated cup length is <=b, and no actual height-b point exists. Each initial bank label has Bcap length at least b-1 via blocks 2,...,b (for L1 or L2 individually), so the initial L1's Bheight is indeed b-1>=3.

For an ordinary cap ending in block i, any earlier block contributes at most one vertex (otherwise C-B gives a cup on exiting it). The final block contributes at most m_i.

* With no bank labels, size<=i-1+m_i.
* With one bank label, if two earlier block representatives would be 1 and 2/3, the first two cross edges make a cup. Thus for i>=3 at least one previous block is skipped; the size bound is again <=i-1+m_i. For i=1,2 the direct size is at most 1+m_i or 1+1+m_i only if the L_j,1,2 triple were cap, which it is not.
* With both bank labels, one cannot start in block2 or3. If starting in block1 and continuing to another block, must skip both 2 and3. If starting in block>=4, there are even fewer earlier choices. For i>=4 this gives at most i-1+m_i vertices including the two bank labels. Final block1 has at most 2+m1=K; ending in block2/3 with both bank labels is impossible.

These bounds give exact ordinary cap size maximum K: it is attained using both bank labels and all block1, or using one point per prior block then full block i>=4 without bank labels.

No K-cap ends in blocks 2 or3, by the same bounds. Any K-cap ending in block i>=4 must begin at one of L1,L2 or a point of block1; a cap starting later loses at least one earlier block and falls below K.

## 3. Exactly one B-laced K-cap

The actual incoming Bcap lengths of the possible K-cap sources are zero at L1, one at L2, and two at any block1 point (both bank labels followed by that point form a Bcap; no B edge lies within block1). A K-cap ending in block i has its endpoint at the last label of that full final block, whose actual Bheight is b-i.

If i>=4, the lace sum is at most 2+b-i<=b-2, below b-1. If i=1, the only K-cap takes both bank labels followed by every point of the first block. Its source is L1 and its endpoint Bheight is b-1, so the lace holds. Thus exactly one B-laced K-cap exists.

The exact size is

    2 + sum_i m_i
    = [b K-b(b-1)/2]-2
    = F_b(K)+b-3 > F_b(K).

The original convex maximum is exactly K+1. For an explicit K+1-gon, take a K-cap that starts with the first label of block1, then one point from each block2,...,i-1, and the full final block i for any i>=4 (these are actual caps as above). The second label of block1 is a lower vertex, since its edge from the source is C and its edge to the final endpoint is B. Adding it yields K+1. No larger convex subset is possible from ordinary cup<=2 and capmax K.

## Scope

This refutes the stronger B-laced existence assertion even if restricted to actual single-chord lower hull, a globally minimum initial wide label of large Bheight, and another wide label. The original convex sharp bound is not refuted; this stock has a genuine forbidden K+1-gon. The additional weak convex witness condition explored in weak-convex-witness-lifting.md is a separate possible route that explicitly includes direct convex witnesses, not only laced pairs.
