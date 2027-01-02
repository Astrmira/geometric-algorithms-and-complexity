# Critical arcs are a permutation of the two extremal rank lists

## 1. Unit mixed difference and actual endpoint condition

This is an elementary structural theorem for any finite strict
two-stage ordinary increasing stock, independent of the other
two co-point roles. Write input scores a in increasing order
a_1<...<a_n and output thresholds c_1<...<c_n. Let L(i,j)
be the maximum length of an ordinary chain in the rectangle
a>=a_i,c<=c_j, with empty boundaries L(n+1,j)=L(i,0)=0.
Define its unit critical mixed difference

        M(i,j)=L(i,j)-L(i+1,j)-L(i,j-1)+L(i+1,j-1).

Then M(i,j) is either 0 or 1. Here is a self-contained proof.
Deleting one input-boundary root, or one output-boundary root,
can reduce a chain height by at most one, so each of the one-way
finite differences is 0 or 1. It suffices to prove M>=0.
Represent ordinary chains as northeast lattice paths in the
distinct-score order grid, with weight one at each actual
root and zero elsewhere. Because occupied rows and columns
are distinct, path weight is ordinary chain length. Take
optimal paths from (a_{i+1},bottom) to (right,c_j) and from
(a_i,bottom) to (right,c_{j-1}). The latter at position a_{i+1}
is at or above bottom, but at the right boundary ends below
the former. They intersect. Interchange their tails at a
common grid vertex. Paths from (a_i,bottom) to (right,c_j)
and from (a_{i+1},bottom) to (right,c_{j-1}) result, preserving
total weight including any common weighted vertex (counted
once in each path on either side). This proves the required
Monge inequality M>=0. Empty rectangle boundaries have the
same inequality immediately by zero heights, or by adjoining
one empty row/column. Subtracting the two unit one-way
differences proves M in {0,1}.

If M(i,j)=1, let A=L(i,j), B=L(i+1,j), C=L(i,j-1),
D=L(i+1,j-1). The two ways to group the differences give
A-B=A-C=1 and B=C=D=A-1. Consequently EVERY maximum chain
of the original rectangle includes its input boundary root
u (uniquely a_i) and its output boundary root v (uniquely c_j).
If these are different, u is the first chain root and v the
last, so u ordinary-precedes v. A positive mixed entry is
therefore a real loop u=v or a real ordinary comparable
nonloop endpoint pair, not two independent invented labels.

Telescoping yields the exact critical rectangle sum for every
threshold rectangle, and if g is the full chain height,
the total number of positive critical entries is g.

## 2. Extremal start/end layers determine the arc endpoint sets

Let s(z)=ordinary starting rank of an actual root z,
e(z)=ordinary ending rank. For k=1,...,g define

  u_k = unique root of largest input a among s(z)=k;
  v_k = unique root of smallest output c among e(z)=k.

All ranks are realized by subchains of a maximum ordinary
chain. Moreover u_k has larger input than u_(k+1): the latter
has a chain of length k+1, whose next root has starting rank
EXACTLY k (a longer continuation would contradict maximality
of the starting rank k+1) and larger input. Dually v_k has
smaller output than v_(k+1). Hence each list is strictly ordered
and has distinct root labels. The largest input among roots
with s>=k is exactly that of u_k, and the smallest output
among roots with e>=k is that of v_k.

At a full output cutoff the rectangle height is simply
  L(i,n)=max{s(z):a_z>=a_i}.
As the input cutoff is moved down from above all inputs,
this increases by one precisely at the input of u_k for
each k. Telescoping M over its output index thus shows that
each such row has EXACTLY one positive entry, and all
other input rows have none.

Similarly L(1,j)=max{e(z):c_z<=c_j}, and the height
increments occur precisely at the outputs of v_l.
Telescoping M over its input index gives exactly one positive
entry in each of those g output columns and none elsewhere.

Consequently there is a permutation pi of {1,...,g} such that
the actual complete critical arc multiset, here unit and
without duplicate rows/columns, is precisely

                        (u_k,v_(pi(k)))  for k=1,...,g.     (1)

This is the critical rank permutation. It need not be the
identity. A loop is allowed only when its two actual extremal
root labels agree; in particular a loop u_k=v_l satisfies
s=k,e=l and k+l-1<=g by concatenating its starting and
ending chains. Every nonloop satisfies the actual ordinary
comparison from §1. No assertion is made that every abstract
permutation is geometrically obtainable.

At any cut let K=max s among roots with a>=a0, and
H=max e among roots with c<=c0 (zero for an empty set).
By (1), the chain height is exactly

        |{k: 1<=k<=K, pi(k)<=H}|.

Thus the ordinary rectangle-height kernel factors through
two extremal rank staircases and the permutation matrix.
This is an actual cut theorem, not merely a count of all
critical arcs.

## 3. Height three, one loop: all three layer patterns

For g=3 with exactly one loop, the global maximum-input root
and the global minimum-output root must coincide at z=u_1=v_1:
each of these two extremal roots necessarily gives a self-loop
(the single-root boundary, or §2 with the forced lone active
arc at that boundary). Thus pi(1)=1 and the other two arcs
are nonloops.

The root u_3 has starting rank3 and hence ending rank1.
The root u_2 has starting rank2 and hence ending rank1 or2.

There are exactly two permutations of the remaining ranks.

- Identity on {2,3}: the arcs are u_3→v_3 and u_2→v_2.
  As the latter is ordinary comparable to a root of ending rank2,
  its source u_2 must have ending rank1. Since a_(u3)<a_(u2)
  and c_(v3)>c_(v2), the u_3,v_3 cut wedge is nested inside
  that of u_2,v_2. In increasing source order the ordinary
  ending-layer patterns are (1,3)|(1,2).

- Swap on {2,3}: the arcs are u_3→v_2 and u_2→v_3.
  Their cut wedges cross because the source inputs and target
  outputs now both increase in this ordering. The ending-layer
  patterns are (1,2)|(1,3) or (1,2)|(2,3), according to the
  ending rank of u_2. These exhaust the possible patterns.

These are provable complete patterns, not only observed
frequencies. This does not claim that the two arcs universally
cover all adjacent-layer edges by different assignments (the
nested case can use the larger wedge for both).

## 4. Height-three payment problem and precise finite negative control

For a strict zero-sum 3-score stock having one loop and two
nonloops, the actual co-point V is the unrestricted role1/2
pair body plus the sizes of the two actual partner pair bodies
K_f, each restricted to its nonloop wedge. The established
critical rectangle sum, or the canonical pair-cell height
formula, gives this exact multiplicity; overlap between
nonloop partner bodies is counted separately by the two
distinct critical role0 arcs.

The full true F0 start codes (p_i,q_i) still lie in the
unrestricted role1/2 pair body. Each equal-code group is an
ordinary0 chain, now of size at most three. It creates exactly
m-1 duplicate debts for size m. A natural preliminary matching
problem splits each such chain into its adjacent ordinary edges.
For every adjacent edge i→j and every nonloop f=(x,y)
dominating its ordinary cut (a_i<=a_x,c_j>=c_y), use the
actual adaptive cut from the height-two theorem:
    a*=min(a_x,-c_y-d_j), c*=max(c_y,-a_x-d_i),
    d*=-a*-c*, d_j<=d*<=d_i.
The true decreasing start chain at j truncated to c>=c*
and true increasing start chain at i truncated to a<=a*
give a positive actual pair cell (P,Q) of K_f. Thus every
cell in the rectangle [1,P]×[1,Q] is a legitimate possible
payment, tagged by arc f, for this particular debt.

Two distinct candidate graphs are relevant:
(a) edge-to-arc-EXACT endpoint slot labels (f,P,Q);
(b) full downset rectangle slot labels (f,p,q) with p<=P,q<=Q.
They must not be conflated.

The deterministic native test over 62,538 actual strict stocks
of ordinary role0 height three selected 9,511 with one loop
and two nonloops. It found 10,394 adjacent debts including
373 triple-code groups. It checked the complete exact rank
extremum formula (1) on each selected stock. The three layer
patterns occurred 7,300 / 1,172 / 1,039 times (cross with
source ending2, cross with source ending1, nested respectively).

The exact endpoint graph had NINE actual Hall failures. All
nine full physical coordinate stocks, both debt lists,
all their candidate adaptive cuts, the deficient debt subsets
and exact distinct-slot neighborhoods, and a successful full
rectangle matching for each are preserved in native-results.txt.
Every failure has two debts with the same sole exact slot;
the examples have 6 to 11 roots. Hence assigning only the
default adaptive coordinates is FALSE in this height-three
setting, even allowing the choice of nonloop arc. The full
rectangle matching nevertheless passed on every one of the
9,511 stocks (zero failures). This is a finite positive
control and a candidate Hall question, NOT a theorem for
arbitrary stocks. It is also not a general ES counterexample.
The actual adaptive cuts are proved valid; there is no
unproved independence or virtual geometry assumption in
these finite tests.

The full rectangle matching Hall inequality in height three
remains an actual open obligation of this research direction.
Nothing here claims height-three count or all g, apart from
the exact structural formula (1) for ordinary chain heights.
Use the full coordinate fixtures as regressions. Do not
replace downset tests by default endpoint-slot matching.

## 5. Connections and prior proofs

The height-at-most-two actual unit volume theorem with
adaptive payment membership is proved in the preceding
packet manifest
523e274d54df992ce2f8e6aec981b68772f07f5722acae3e693f177d7cb727cb.
The unit critical rectangle sum and canonical pair-cell
interpretation were C67's earlier co-point toolkit; §1 gives
an independent elementary path-exchange proof of the required
unit extremal rank permutation semantics. This packet does
not assume the unrestricted direct count or any height-three
Hall conclusion.
