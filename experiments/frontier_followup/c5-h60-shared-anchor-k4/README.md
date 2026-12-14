# C5 H60: all one-anchor double-label rosters eliminated

Work at equality |E(H)|=60 under the inherited sixteen-site exact
two-site ball-trace complement and strong-net assumptions. The
preceding equality theorem says every H four-clique C has exactly
six singly and six doubly attached exterior vertices. Label the
doubles by their pair of anchors. Write S for the six singles, D
for the six doubles, e_S/e_D for their internal H-edge counts,
and h for their mixed H edges. Then e_S+e_D+h=36.

**All shared-anchor label rosters are impossible.** Up to the
inherited S4 ordering of labels (01,02,03,12,13,23), these are
000033, 001023 and 002022. The separate complementary-triples
roster 003300 is also impossible.

## A six-site bound and what equality forces

For each vertex pair the induced H common neighborhood has maximum
degree one, and at size five has at most one edge. Under even the
maximum-degree rule, a six-site graph has at most 11 H edges.
The standalone checker tests all 32,768 labeled graphs. At 11, its
135 survivors have complement either C4 plus two isolates
(45 charts) or two disjoint three-vertex paths (90 charts).
These are labeled graph possibilities, not claims of realization.

## When all six doubles share anchor a

Any single x anchored at a can meet at most one vertex of each
double label ab: if it met two, the common neighborhood of x and b
would contain a adjacent to both. Thus it meets at most three
doubles. A single anchored elsewhere meets at most four doubles
because its common neighborhood with a also contains its own anchor
and has size at most five. So h≤24. With all labels sharing a,
double-double edges can occur only inside a label of size two
(the inherited label rule).

If e_D=0 then 11+0+24<36. If e_D=1, equality requires e_S=11
and every single must meet four doubles. If G[S] is C4 plus two
isolates, the H-universal pair has four common singles and at least
two common doubles, impossible. If G[S] is two wedges, take the
two leaves of one wedge. Their H common neighborhood contains all
three opposite-wedge singles and at least two doubles; hence it is
exactly those five. The opposite wedge contributes its one H edge
there. Therefore neither shared double can touch any of those
three singles. Each of the three, having four double neighbors,
must then use the same remaining four doubles. The other pair of
leaves now has at least seven common neighbors, contradiction.

It remains only three size-two labels ab_i with e_D≥2. Call the
corresponding three double pairs U_i. If e_D=3, no single can have
four double neighbors: if it is not anchored at a, its five-site H
common neighborhood with a consists of its anchor b_j and these
four doubles. With no selected double of its own label, it takes
the other two internal H pairs; with one of its own label it takes
another full internal H pair and also has the new edge from b_j
to the chosen vertex. Both give two H edges, forbidden. At most
one own-label vertex and no h=4 single anchored a were proved above.

If e_D=2, let U_1,U_2 be the H-edge pairs and U_3 the nonedge pair.
Since h≥36−11−2=23, at least five singles meet exactly four
doubles. Each such single is anchored b_1 or b_2 and takes both
U_3 members. To see this, a single anchored b_3 either takes
no U_3 and both internal pairs or takes one U_3 and one full internal
pair, again giving two H edges in the common five-set. If its
anchor is b_1 and it does not take both U_3, the only way to take
four is one from U_1, both U_2, one U_3, also forbidden; similarly
at b_2.

For a four-double single anchored b_1, its counts in U_1,U_2
are therefore (0,2) or (1,1). It doubly attaches to exactly one
of the two secondary four-cliques {a,b_i}∪U_i, i=1,2, since
for its own anchor it needs one pair member and for the other
anchor both; the symmetric argument holds at b_2. But each
secondary clique already has exactly two doubles among the old
anchors and none among the other four original doubles (they
share a and are in different labels). It therefore requires
**four** doubles from S. Together they require eight; at least
five four-double singles contribute one each, and at most one
remaining single can contribute two, total ≤7. Contradiction.

## Complementary triples

Suppose the only labels are A and its complement, three doubles
each. Each triple is the three forced completions of the opposite
anchor edge. A single anchored in A cannot touch an opposite-label
double: that would give an extra forced completion, witnessed by
its own anchor and that double. It touches at most one of its
own label by the common-neighbor argument above. Thus h≤6;
e_D≤9 because triples are independent within own labels;
e_S≤11, and the exterior has at most 26 rather than 36 edges.

The four roster exclusions are consequences of necessary trace-graph
conditions only. This is not a strict universal 61-edge result,
a full equality classification, or a geographic realization.

Replay: python -B verify.py | diff - CHECK.txt.
