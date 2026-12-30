# Triple-contact splitting and exact 23-label literal ancestors of the 26/27 targets

## General construction lemma

Use the upper-envelope convention (negate every polynomial for lower
envelopes). Suppose a finite bank of real polynomials of degree at most three
has prescribed strict winner samples. At an additional time x, precisely
two distinct labels A and B strictly beat all other labels, tie each other,
and satisfy

    p_B(t)-p_A(t) = a (t-x)^3,   a > 0.

The samples and other designated contact times are separated from x. For
sufficiently small e>0 replace p_A by

    p_A'(t)=p_B(t)-a[(t-x)^3-e^2(t-x)].

This is an O(e^2) perturbation in coefficient norm. The difference now has
exactly three simple roots x-e, x, x+e. At x-2e, x-e/2, x+e/2, x+2e, the
unique winners are respectively A,B,A,B: the signs follow by factorization,
and the old strict gap to every third label persists uniformly in a fixed
neighborhood of x. Every original strict sample away from x persists,
because the bank and time list are finite. This inserts four actual winner
samples, not a putative Boolean trace. If the desired expanded word is
maximal among order-three Davenport-Schinzel subsequences, it is literal;
otherwise additional runs elsewhere must be ruled out independently.

Multiple distinct contacts can be split simultaneously whenever their
unordered label-pair graph is a forest. Orient each edge from its lower
leading coefficient to the higher, and prescribe the edge difference
perturbation -a_e e_e²(t-x_e). Fix one polynomial perturbation at each
component root and obtain every vertex perturbation by integrating these
linear differences along the unique tree path. No cycle compatibility
arises in a forest, and all coefficient perturbations tend uniformly to
zero as the maximum radius tends to zero (fixed finite bank and contact
list). Each designated difference is exactly the intended three-root
factorization; the preceding local-exclusivity and finite strict-gap
arguments apply at all contact times. A cyclic contact graph is not
covered absent a separate consistency condition on edge perturbations.

## Two actual banks

For the five longer abstract targets in main v5.5 docs/advances/finite.md
(the four 26-label/133 words and the 27-label/139 word in earlier
`2026-12-29T1705Z/c7-abstract-exact-26-27/words.json`), data.json gives
two new 23-label/115-word rational banks and six explicit abstract deletion
chains. Every 26 target is reached by one of the two banks, and the 27 target
by both. Reversing a deletion chain has not been proved geometrically
possible. The 26/27 one-run gaps remain open.

The construction was found by removing the four consecutive DQDQ (bank 0)
or FTFT (bank 1) events, replacing them by one shared dominant time x,
and fitting all remaining strict constraints jointly while imposing the
exact cubic triple difference. The collapsed banks contain 112 displayed
samples (one shared dominant pair) and 2463 strict outsider comparisons.
After rationalizing the coefficients, impose the cubic relation exactly,
then split it as in the lemma with the explicit rational radii recorded in
data.json. In each bank the four replacement sample times are precisely
x-2e, x-e/2, x+e/2, x+2e. No floating-point margin is used as evidence.

Every final row lists ascending coefficients divided by the common exact
positive denominator D; sample time numerators are divided by the same D.
All long integers are decimal strings, so a JSON parser never rounds them.
The collapsed source bank is reconstructed from the exact final bank,
rather than supplied as a second duplicate coordinate table.

Independent `check.py` verifies both collapsed triple relations and all
2463 strict comparisons, both final full rational sign inventories (2530
comparisons each), and every one of the six deletion chains. It isolates
the 645 simple distinct real roots of all pairwise differences with exact
rational intervals of width <=10^-32, compares the scores at one exact
rational point in each of 646 cells including the unbounded end cells, and
confirms both literal 115-letter words and all 114 switching pair roots.
Pair run histogram in both banks: 57 pairs with two runs, 16 with three,
180 with four. All pair-root intervals are disjoint. A second independent
integer-only JS verifier checked the full final sample inventory.

Run `python check.py` with SymPy. No numerical optimizer is needed to
reproduce the certified result.
