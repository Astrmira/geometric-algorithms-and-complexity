# Exact multicore cycle decomposition of any compatible-pair body

Let S be a finite pair-consistent strict order stock (no unanimous pair). Write E_r for its critical arc bank. For missing role0 denote the arcs of E1 by G_i=(C_i,D_i), sorted by increasing d output D_i, and E2 by H_j=(E_j,A_j), sorted by decreasing d input E_j. All indices are one-based, and endpoints in each role globally distinct. The supplying compatible-pair Ferrers body consists of all cells (i,j) with D_i<=E_j. Let P01,P20 be the raw adjacent compatible-pair counts, and g0=|E0|.

For each interior compatible cell (i,j), i,j>=2, introduce a **true geometric core rectangle**
    c_i^*=min(C_i, max_{k<i} C_k),
    a_j^*=max(A_j, min_{l<j} A_l),
    B_ij={roots x: a_x>=a_j^*, c_x<=c_i^*}.
Write H0(B_ij) for the ordinary0 height of that stock. Then the exact identity is
    K(S)=P01(S)+P20(S)-g0(S)
           + sum_{i,j>=2, D_i<=E_j} H0(B_ij).               (1)

This extends the earlier one-interior shell/core identity to arbitrary shape, with a separate actual rectangle per interior cell. It is valid for pure pair-consistent ranks and therefore every actual zero-sum realization as an ordinal K identity. K=J=V requires the separate established no-coherent transfer conditions.

## Proof

Fix any actual critical E0 arc f=(A,C). Its active G arcs are those C_i>=C and active H arcs those A_j<=A. Between them put an edge iff D_i<=E_j. Both active sets are nonempty: the corresponding role1 suffix rank or role2 prefix rank has at least the relevant actual endpoint of f. Further every active G has a compatible active H, and conversely. This is the raw pair extension lemma, which can be seen directly for G as follows. Take x the input root of f, so a_x=A,c_x<=C. Take y the output root of G_i, so d_y=D_i,c_y>=C_i>=C. If no root lies in d>=D_i,a<=A, then d_x<D_i=d_y and a_y>A=a_x. Either x,y coincide (impossible by these strict inequalities) or c_x<c_y (strict stages). This is a unanimous pair contradiction. Thus that role2 rectangle has positive rank and an actual critical H arc satisfying its thresholds. The dual argument interchanges G/H. This is a rank-existence argument, not the claim that the original pair extends by a specifically named root.

The induced bipartite graph is a threshold Ferrers graph: order the active G by increasing D and active H by decreasing E. Its earliest active G is adjacent to every active H because no H is isolated and D earliest is least. Its earliest active H is adjacent to every active G for the dual reason. Thus the two active first row/column stars together form a spanning tree (possibly an edge or a single star), with exactly |active G|+|active H|-1 edges. Every further edge is one whose G is not the first active G and whose H is not the first active H. These are precisely the remaining cycle count, whether or not there are gaps in active indices. We do NOT count merely all globally non-first row/column edges indiscriminately.

An interior compatible edge (i,j) is such an extra edge for f iff its own G and H are active AND there exist at least one earlier active G k<i and at least one earlier active H l<j. These earlier arcs need not be identified as unique: from the d threshold order they are automatically compatible with the opposite endpoint. The four eligibility conditions are equivalent to
    C<=min(C_i,max_{k<i} C_k)=c_i^*,
    A>=max(A_j,min_{l<j} A_l)=a_j^*.
This is exactly f in the ordinary0 mixed-rank rectangle associated with B_ij. The number of such actual f is H0(B_ij) by the critical rank cumulative identity. Sum the spanning-tree size over f to get P01+P20-g0; sum the extra edges by their actual (i,j) labels to get (1). K itself is counted by these actual compatible triples. Each sum is disjoint in the arc triple labels; no overlap of different core rectangles is assumed away.

Moreover **every one of these core rectangles contains an actual root**. Choose a G input root x with c_x=c_i^*: this threshold is one of C_i and the maximum earlier input, so d_x<=D_i (its arc's output is no later than D_i). Choose an H output root y with a_y=a_j^*: this threshold is one of A_j and the minimum earlier output, so d_y>=E_j. These inequalities use only the true ordinary orientation of critical nonloop arcs (loop equality is allowed). If neither x nor y were in B_ij, then a_x<a_j^*=a_y and c_y>c_i^*=c_x. Also d_x<=D_i<=E_j<=d_y; equality of d for distinct roots is impossible, and if x=y then both boundary equalities put it inside the rectangle. Thus the two distinct roots would form a unanimous pair, contradiction. At least one actual boundary witness exists, and H0(B_ij)>=1 for every interior compatible edge. In particular (1) recovers the previous three raw projection shell lower bound, but identifies the exact additional integer contributions instead of only their number.

The formula also applies to the weighted ordinary0 microchain expansion used for fractional Q reductions: the supplying macro banks and ordered compatibility cells are unchanged, the core thresholds become their corresponding macro rectangles with constant chain-weight semantics from the previous clone theorem, and H0(B_ij) becomes the weighted ordinary0 rank of its original core. Equivalently replay (1) on the expanded stock directly. This observation does not establish the full weighted cover.

## Small-shape application

In [3,2,1] or [4,2,1] (up to transpose), there is just one rectangle B_22. In the two-interior shape [3,3,1], both interiors share i=2 and j=2,3, so the two core rectangles have identical c threshold and are nested by their a thresholds (the order need not agree with j). The transpose has the dual nesting. In the three-interior shape [4,3,2], the cells are (2,2),(2,3),(3,2), giving two separate one-coordinate variations from B_22; each paired family is nested and both variants may overlap. General small-Q count reductions can therefore be interpreted exactly as raw pressure plus these few weighted ordinary0 ranks, rather than an unproved sum over all nonanchor arcs. No proof that these terms always pay the required deficit is made here.
