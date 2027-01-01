# All optimal old path collections require joint reassignment: a nine-point certificate

Ordinary Erdős–Szekeres path dual. This addendum strengthens the eight-point negative example from the preceding "optimal cover independent split" packet. It falsifies independent splitting even after optimizing the choice of **any** old optimal optional path collection. The unrestricted dyadic increment remains valid on the example.

Let ordered GP points have x=0,...,8 and y

    [-405573,306991,413716,445039,910427,
     470907,491592,508867,883664].

All 84 triple determinants are nonzero. Define u,v,H,path score L and optional F(q), full-cover C(q) as usual, always using full-stock endpoint ranks. Exact optional and all-cover maxima q=1,...,9 are

    F(q)=C(q)=[8,16,20,23,25,26,27,28,29].

For q=2, exhaust all unordered pairs of disjoint nonempty subsets of the nine labels, **allowing arbitrary omitted labels**. There are 9,330 such pairs. The optimal score is16; exactly four collections attain it, all covering the entire stock (none omit labels). Each has both individual scores eight. They are precisely:

| First old path | Second old path | Best independent optional split scores |
|---|---|---:|
|0,3,5,7|1,2,4,6,8|11 + 11|
|1,3,5,7|0,2,4,6,8|11 + 11|
|0,2,4,5,7|1,3,6,8|12 + 10|
|1,2,4,5,7|0,3,6,8|12 + 10|

For each row, the independent split of either old path may choose any at most two increasing paths from that old path's own selected labels, allowing any labels to be omitted. The displayed values are exact maxima (all 3^k assignments for a k-label old path). These optional maxima here also equal the maxima requiring all old labels covered. Thus *every* optimal old q=2 collection, even in the optional model and even allowing the optimal independent two-way split of each old path, yields total at most22, gain6. The desired dyadic increment is n−q=7, so no selection of a globally optimal old collection can prove it through independent per-path splits.

The unrestricted optimum F(4)=23 gives gain7, exactly the conjectured increment. A concrete full-cover optimum uses

    [0,3,6], [1,5], [2,8], [4,7].

Its scores are emitted in native output. It necessarily uses joint reassignment of selected labels across at least some old groups, since independent splitting of any old optimum can only attain22.

## Exact independent certificate

The replay calculates all endpoint ranks via direct triple-orientation dynamic programming and via exact BigInt slope-order scan, checking equality. It enumerates all set partitions of the whole stock for exact full-cover values and separately performs exact subset-partition DP for optional values. It enumerates all 9,330 unordered disjoint nonempty old pairs (the global q=2 optional space), selects all optima including potentially omitted-label solutions, and computes their best optional split scores both by 3^k enumeration and by a separate submask enumeration of disjoint pairs within each old path. The preceding matching alternating-chain formula for fixed full splits supplies an additional structural interpretation; this addendum uses direct exhaustive optional verification. Native output gives full ranks, all four old optima and their actual best split witnesses, omitted-optimum count zero, and a globally optimal four-path witness.

This example does not rule out *joint* alternating-path reallocation, which is now a necessary ingredient for any general proof via reusing an old optimal collection. It is stronger than the previous eight-point example, where some other old optimum could split adequately.
