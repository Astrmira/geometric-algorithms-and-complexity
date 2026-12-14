# Exact 44 of 49 at p=7 on a new free layout, via a pair-cover dual

All 21 sites are present. The 44 successes are affine triples, not
unmarked endpoint pairs. No more than 44 simultaneously realizable
triples can be picked on **this** layout even allowing any family
with one site per column and no repeated cross-column pair. Thus a
different Latin square or arbitrary within-column relabellings cannot
fix it. No global ceiling for other layouts follows.

The first 21 rows of cert.txt are XYZ for the columns 0,2,1, with
labels 0,…,6 in each. For each remaining c j d X Y Z r the query is
y=c+jx modulo seven; use center (X,Y,Z)/d and squared radius r/d².
The 44 rows have d=10⁷ and all 924 cleared squared margins are at
least 1245669916783230000000. Missing (c,j) are (0,1), (2,4),
(2,5), (3,5), (4,3).

**Upper bound.** For proof44.txt only, order the middle column by
*doubled label*, so site index 14+i means original label 4i mod 7.
All indices are zero-based. The first 44 rows give pairs of sites.
Of the 343 candidate rainbow triples, just 71 contain none of these
pairs. Each remaining row begins with such a triple T and then at
most four groups a,b,h, with a in T, b outside T, h positive. The
necessary center inequalities for exactly selecting T are

    2 w·(P_b−P_a) < ||P_b||²−||P_a||².

For each of these triples weight the listed inequalities by h and
sum. The left side vanishes and the right side is negative. Thus every
selectable triple must consume at least one of the 44 pairs. Pairwise
linearity makes these charges distinct, proving the upper bound.

For discovery, unconstrained site search followed symmetry-based
initialization. A fractional pair-cover program over the feasible
rainbow triples returned an integral cover; the direct dual checks
on its complement remove dependence on feasibility classification
or optimizer output. Run python3 check.py with no dependencies.
