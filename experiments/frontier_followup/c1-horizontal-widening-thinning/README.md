# Horizontal widening: an all-scales cost bound even after arbitrary thinning

Take M=2^d. At level j=0,…,d we may keep **any subset** of labels (x,y) of bit lengths d−j and j, at most one per cell. Distinct levels are separate. This includes all parity restrictions of the even table. At scale a=0,…,d, a test specifies d-bit words s,t and takes the labels for which y is the j-bit prefix of t and x agrees with s for the first max(0,d−j−a) bits. It can also restrict j to any contiguous interval. Thus a horizontal block may grow by 2^a, but there is no regularity assumption on the surviving labels. A net uses labels, not extra query points.

For any fixed c>0 and integer thresholds k_a≥c d·2^a, the corresponding transversal numbers satisfy

    Σ_{a=0}^d 2^a τ_{k_a}(scale a) = O_c(M d²/log(2+d)).

Consequently, when the total N is Θ(M d), even arbitrary thinning cannot retain order (N/k_a)log(N/k_a) on a positive fraction of scales with k_a=Θ(d·2^a) and a≤(1−η)d, η>0. This is a table theorem, independent of whether unrestricted disk prefixes or balls can realize the tests. It does not cover very sparse samples with N=o(M d) at their own recalibrated thresholds.

## One scale

Take a large d and split j=0,…,d−a into consecutive groups of length at most ℓ=floor((log₂ d)/2), using full groups except possibly the last. A single level contributes ≤2^a hits. All the tail levels j>d−a together contribute <2^a by the geometric sum. The two cut groups affected by an interval restriction supply ≤2ℓ·2^a. For large d there must be a hit in a fully included group.

For a group ending at e, work separately at each prefix z of s of length b=d−e−a. At each level j in the group and vertical word y, there are 2^{e−j} possible horizontal prefixes extending z to length l=d−j−a. Call (j,y,z) full if each of these extensions has at least one retained label there. Among full y's for this z take the prefix-minimal ones, and at each such y select one label per extension. If a query through z,t uses any full node in this group then the selected label matching s at the shortest full node is hit. The cost per z is ≤2^e since the minimal y's are prefix-free and each costs 2^{e−j}. Thus each group costs ≤M/2^a.

At a nonfull node simply take a representative of every occupied extension. This covers every remaining hit in a fully included group. The cost of this part is controlled across scales, not separately.

## A hole can only pay for nearby scales

Fix level j, a vertical y and write h=d−j. Look at the binary trie of all retained h-bit x's there. If none remain there is no expense. Every empty l-bit extension of z in a nonfull group with at least one occupied extension has a unique shortest empty ancestor E, of length p satisfying

    b<p≤l=h−a,     l−p<ℓ,

because z is occupied. At a fixed a the nonfull z's at this (j,y) can be charged injectively to such E's: choose one missing extension per z; E extends z and all z's have equal length. The weighted charge per z is at most 2^a 2^{l−b}≤2^ℓ 2^{h−l}. For one E, summing over *all* l≥p costs ≤2^{ℓ+1}2^{h−p}. Distinct shortest empty prefixes have disjoint subtrees, so all charges for (j,y) cost ≤2^{ℓ+1}2^h. Summing over y,j costs O(2^ℓ M d). The full nodes cost O(M d²/ℓ) over all scales, proving the bound. Finitely many small d are absorbed by enlarging the constant.

In particular, even if the underlying geometry is completely changed, a lower bound targeting the whole polynomial band cannot rely only on this kind of cell expansion on the dense-size roster. This differs from a one-scale failure of a particular disk-coordinate chart.
