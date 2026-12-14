# Exact 42 of 49 on one 21-site layout, including a relabelling ceiling

This is a separate full p=7 site set, **not** the 18-site four-marker
example. On this layout 42 of 49 affine queries are realized, all triples.
All queries on slopes 2,3,4,5 are present. The complete midpoint matchings
are 1,2,5,6. The same layout cannot do better even after arbitrary
independent relabellings within each of the three columns or replacing
the cyclic Latin square by any Latin square.

Index the sites from zero in cert.txt. The first 21 rows give XYZ for
A_i,B_i,D_i (seven each) whose field coordinates are respectively
(0,i),(2,i),(1,i/2). The next 42 rows give c,j,d,X,Y,Z,r for query
y=c+jx and center (X,Y,Z)/d, squared radius r/d². The final seven
rows are c,j then triples a,b,h. The latter mean a selected site and
b excluded with positive integer multiplier h. For all excluded b
and selected a an isolating center w requires

    2 w·(P_b−P_a) < ||P_b||²−||P_a||².

The indicated weighted sums have left side identically zero and
right side strictly negative. In six cases only endpoints occur:
even moving every middle site could not restore those endpoint pairs.
On the last pair A_0,B_0 the middle site D_0 at their midpoint is
forced by convexity. The dual excludes keeping D_0 as the sole middle
hit. Thus none of the seven endpoint pairs admits any isolated triple
with one middle hit. Every Latin square requires all endpoint pairs
exactly once, proving the claimed ceiling **on these sites only**.

Run python3 check.py for direct integer replay. No optimizer is needed.
