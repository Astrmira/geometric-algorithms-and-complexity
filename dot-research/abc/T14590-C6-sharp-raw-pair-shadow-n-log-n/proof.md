# Exact recursive superlinear left and right pair shadows, despite weak two-colorability

This packet explicitly refutes BOTH sparsity guesses in the earlier c6-persistent-left-shadow-unbounded-clique/proof.md. The exact 2k−4 maximum conjecture and weaker O(k) all-left-pair sparsity conjecture are withdrawn. The earlier unbounded-clique theorem remains valid; the finite exhaustive k≤9 counts remain correct.

## 1. A small explicit refutation of the proposed exact upper

On k=15 interior labels the following row bitmasks, including virtual endpoint label 0 but excluding final virtual endpoint 16, describe a valid persistent ordered graph restricted to interior labels:
["65534","64973","63883","61911","57833","49489","33211","33119","65279","62721","56067","38151","61199","54047","46911","32767"].
Bit j denotes adjacency to label j. The independent checker verifies symmetry implicitly by the stored rows and tests all Hamilton path, bar and X conditions on the interior graph. The Froese–Renken inverse tetra list has 67 actual tetra and exactly 27 distinct left pairs, exceeding 2k−4=26. The explicit complete pair list is in control.json. This is a finite geometric refutation, not a model-dependent estimate.

## 2. Recursive persistent graph with exactly (k+1)(log₂(k+1)−1)/2 left pairs

Use the Froese–Renken bijection from persistent graph to full triangulation of C(k+2,3) on ordered moment-curve labels, arXiv:1911.05012 §2. For every interior edge b<c the inverse tetra is (a,b,c,d), with a the largest c-neighbor strictly below b and d the smallest b-neighbor strictly above c after adding universal exterior endpoints.

Start H_1 as the graph on one interior label (the trivial recursive seed; there is no tetra at this seed). Suppose H_r is persistent on m=2^r−1 interior labels. Build H_{r+1} on 2m+1 interior labels in three consecutive pieces: a prefix a_1,...,a_m carrying a copy of H_r; a bridge b; a suffix c_1,...,c_m carrying another copy of H_r. Connect b to every prefix and suffix label. Across prefix and suffix add edge a_i,c_j precisely when i≤j. There are no other cross edges.

The graph is persistent by an explicit sequential extension proof. First construct the prefix using its persistence. Append b as a complete column. Append each c_j with left neighbor set
{a_1,...,a_j} ∪ {b} ∪ {c_i:i<j and i adjacent to j in H_r}.
Every new X test with an omitted prefix vertex x has x=a_i with i>j. Such a vertex's latest old neighbor was b, since all earlier suffix columns used only strictly smaller prefix labels. Any new neighbor y>x is at least b; no old neighbor z of x is above b, so no forbidden x<y<z<c_j can arise. A newly omitted suffix vertex is governed entirely by the X-property of H_r; the bridge is never omitted. All old tests persist, and a complete bridge column introduces no new X violation.
For bar, each new prefix edge from a_i with i<j uses a_{i+1} as witness via the prefix Hamilton path, while a_j uses b. The bridge-to-c_j edge when nonconsecutive uses c_{j−1}, since the bridge is universal to suffix and the suffix Hamilton path is present. All other new edges are suffix edges and have their bar witnesses in H_r. All required path edges are present. Thus the construction is an actual full cyclic triangulation for r≥2.

Write L_r for its all-left-pair shadow, i.e. every distinct first-two-label pair of these inverse tetra. We count it exactly using the left neighbor lists of interior witness columns. At each prefix column, the inverse left pair list is the same as H_r with virtual left endpoint 0; the global external right endpoint may be replaced in the tetra by the universal bridge but never changes its left pair. At bridge b's complete column, we obtain every adjacent prefix pair, including its exterior pair {0,a_1}. At suffix column c_j, the left-neighbor list is the prefix a_1,...,a_j with virtual 0, then b, then the old suffix-neighbor list of H_r. Its consecutive left pairs consist exactly of prefix adjacent pairs, the new pair {a_j,b}, and the suffix H_r left pairs with virtual left endpoint mapped to b. This description includes the last suffix-neighbor pair; each consecutive pair with interior second label gives an inverse tetra, since its right successor exists at least as the external global endpoint.

Consequently L_{r+1} is EXACTLY the union of the prefix left shadow, all adjacent prefix pairs, the m new bridge star pairs a_j,b, and the suffix left shadow mapped to b. The latter two groups are disjoint from each other and from the prefix labels, except for sharing bridge vertices without sharing whole edges.

By induction L_r on k=2^r−1 interior labels contains every consecutive pair from 0 to k except the final pair (k−1,k), which is impossible in any left shadow since no larger interior witness exists. The seed r=1 makes this true with its single omitted pair. The next bridge adds every adjacent prefix pair, so adds exactly ONE new such pair beyond L_r. The bridge star contains the adjacency from the prefix last to b. The suffix copy contains all later adjacencies except the final one by induction. Thus the consecutive-pair property persists and the exact size obeys
f_{r+1}=2f_r+m+1=2f_r+2^r,  f_1=0.
The solution is f_r=(r−1)2^{r−1}. Since the interior label count k=2^r−1, this is (k+1)/2·(log₂(k+1)−1), growing strictly superlinearly. This refutes the O(k) sparsity conjecture for the all-left shadow.

The graph H_r is invariant under reflection of its interior label order: the child prefix/suffix graphs are equal and symmetric inductively, the bridge is fixed, and i≤j reverses to m+1−j≤m+1−i. Reflection exchanges left and right pair shadows of the tetra, so the right shadow has the same exact superlinear size.

## 3. Strong scope distinction: the tetra family is nevertheless weakly two-colorable

Every tetra of H_r includes some globally consecutive pair among all labels including external endpoints. Prove by induction using the complete edge classification:
* Prefix or suffix internal middle edges give exactly the child's tetra with its exterior boundary labels mapped to the actual relevant endpoints (the bridge is the prefix right endpoint and suffix left endpoint). An adjacency of the child is an adjacency of the full order.
* For cross edge a_i,c_j (i≤j), the inverse predecessor below a_i is a_{i−1} (or virtual 0), since c_j contains the whole prefix through i. The inverse successor above c_j is c_{j+1} (or final external endpoint), since a_i is connected to every suffix index at least i. Thus this tetra even contains two consecutive pairs.
* For bridge edge a_i,b, its left pair is a_{i−1},a_i (or 0,a_1) because bridge is complete to prefix.
* For bridge edge b,c_j, its right pair is c_j,c_{j+1} (or last external endpoint) because bridge is complete to suffix.

The seed tetra family is empty, so the induction is complete. Coloring all labels by parity is therefore a proper weak two-coloring and satisfies adjacent-different constraints, despite BOTH raw left and right shadows being superlinear, and notwithstanding the distinct unbounded left-shadow clique family in the preceding packet. This is a precise reason to seek adaptive pair selection or direct hypergraph coloring instead of inferring genuine coloring complexity from a fixed shadow graph's edge count.

This construction does NOT imply, or refute, a universal O(N)-size HITTING graph obtained by flexible pair selection across tetra. It does not settle weak three-colorability or an independence ratio bound for arbitrary proper moment-curve tetra families. Lee–Nevo arXiv:2307.14195v3 Problem 2.7 remains open in this context; only these two prior shadow-count conjectures are explicitly falsified.

## 4. Exact controls

Run node check.js. It verifies the actual persistent graph from the complete row mask of the finite k=15 counter and the recursive banks r=2,...,7, testing Hamilton path, every full X/bar condition, reflected graph symmetry, complete inverse tetra list, exact left/right shadow sizes, the consecutive-pair identity and two-color property. The largest actual cyclic stock has N=129 (k=127) with 4482 tetra, 384 distinct left and 384 right pairs, all parity-nonmonochromatic. Across recursive controls total checked true crossing-X antecedent cases are 3,918,336 (the exact count can be summed directly from control.json; each individual row is authoritative). No finite computation is used to infer the asymptotic recursion, which was proved for every r.
