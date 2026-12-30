# Connected logical easy-YES family with linear minimum non-X basis dimension, even one normal-matroid component

**Purpose.** Addendum to the NAV–C4–Graph joint small-non-X phase-basis acquisition theorem (28 Dec 2026). Its previous disjoint-plane packing control can be split into independent phase factors; this finite symbolic family shows the measured non-X axis bound remains linear even when the entire actual normal matroid is connected, although the source remains easy YES. This is a pure logical exact-one/odd-phase-chart theorem. No raw physical compiler/lift is run or claimed here, and this is not a computational hardness lower bound.

For integer t>=2 use distinct Boolean labels a_i,b_i,c_i (i=1,...,t) and fresh d_i (i=1,...,t-1). Take the positive logical exact-one rows

    (a_i,b_i,c_i)           every i=1,...,t;
    (a_i,a_{i+1},d_i)       every i=1,...,t-1.

The row/label incidence is connected because successive modules share a_i via the cross row. All rows are ordinary distinct-label positive exact-one clauses. An exact assignment is a_i=b_i=0, c_i=d_i=1 for all their indicated ranges. In fact the row system is easy on its odd chart: it is simply a bank of binary NAND constraints in the following independent phase bits.

The entire GF(2) odd affine chart is given by arbitrary independent bits a_i,b_i and the uniquely determined

    c_i=1+a_i+b_i,
    d_i=1+a_i+a_{i+1}.

There are t+(t-1) distinct equations with a separate output label in each, hence no further affine restriction on the 2t inputs. In the dual normal space V, take the standard 2t basis lines denoted A_i,B_i corresponding to those phase bits. The original module planes and cross planes are

    W_i = span(A_i,B_i),
    J_i = span(A_i,A_{i+1}).

Each actual row has rank two and its three material normals are exactly the three distinct nonzero lines in its plane. When a_i,b_i are both one the first row has count3; otherwise count1. Similarly a_i=a_{i+1}=1 is the single forbidden local rank2 syndrome on the cross row, with every other syndrome allowed.

The actual **normal matroid is connected**, not merely the logical row graph. Each triple {A_i,B_i,A_i+B_i} is a minimal dependency circuit because its sum is zero and no pair is dependent. Every cross triple {A_i,A_{i+1},A_i+A_{i+1}} is likewise a circuit. The cross circuits share A_i with the two successive module circuits, so all nonzero material-normal lines belong to one circuit-equivalence component. All actual normal lines present are in one of these circuits, and they span V. Thus this is a genuinely single-component matroid despite its easy structure.

Now consider any arbitrary virtual invertible basis of V supporting a global mixed P4 tuple preserving every exact row on its odd chart. Let k be its number of non-X axes (AND/OR/majority). By the exact local rank2 single forbidden event classification used in the joint basis acquisition theorem, every admissible plane contains at least one non-X **basis line** inside that plane: support-two clauses must have a non-X axis (two X tags do not preserve them), and larger support planes require a coloop strong guard axis in the plane. The original module planes W_i have pairwise disjoint sets of nonzero lines (their spans are direct summands of the standard basis decomposition). A single basis line can therefore witness at most one W_i. It follows that

    k >= t = dim(V)/2.

This holds for every invertible basis, including arbitrary virtual axes, and does not depend on how the cross planes are represented. It is stronger than the preceding disconnected normal packing control because ordinary matroid direct-sum splitting cannot avoid it.

The bound is tight. Use the standard phase basis A_i,B_i and tag A_i by AND and B_i by X. In each row W_i, the forbidden coordinate bit pair is (1,1); the first tag is the strong AND guard (capacity zero) and the second is parity (capacity two), so their binary clause is preserved. In each cross row J_i the two basis tags are both strong AND, hence its forbidden (1,1) clause is preserved. There are exactly t non-X axes. Thus the minimum k is exactly t on this connected, elementary YES family.

This theorem does not say these inputs are hard: the phase predicates are literal binary clauses and polynomial-time solvable. It shows the measured small-non-X parameter of the joint acquisition solver is not a universal route even after normal-matroid decomposition. Alternative low-weight/low-treewidth/chart mechanisms remain necessary. The earlier proper positive occurrence compiler may be relevant to transferring complete semantic macro banks, but we deliberately do **not** assert any separately unverified physical odd chart or highgirth transfer of this family in this addendum.
