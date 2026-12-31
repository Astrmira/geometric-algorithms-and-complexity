# Least circular positroid completion is not minor-functorial

**Status.** Exact structural counterexample, not a new algorithmic claim about unrestricted B5. The canonical least-completion theorem proved previously uses the rank of every cyclic interval I:

  r_H(I) = |A intersect I| + bc(H[A minus I, B intersect I]),

where bc is the minimum number of all-one rectangles covering that cut. The same theorem guarantees a positroid for every admissible H. We show it does not generally commute with contracting a reference-base element or, by duality, deleting a nonbase element. This already occurs among two-block separated B5 supports.

## Explicit physical counterexample

Circular labels are 0,1,2,3,4,5; reference base A={0,1,5}, complement B={2,3,4}. H is the seven edges
(0,2),(0,3),(0,4),(1,2),(1,3),(5,3),(5,4).
In the compatible row/column orders (5,0,1) and (4,3,2), the support is

    110
    111
    011

It is a monotone interval staircase. Its two nonsingleton maximal rectangles are {5,0} × {4,3} and {0,1} × {3,2}, sharing exactly the middle edge (0,3). Their concept grid is the two-bank actual split-pole plane witness established in the earlier staircase theorem, which has two paid pairs. Equivalently, put the two banks in their monotone order with no internal comparison between them, connect source 5 only to the first, source 0 to both, source 1 only to the second, sink 4 only to the first, sink 3 to both, sink 2 only to the second. This is planar in the given disk order (the middle four-cycle is the bounded face). No additional source–sink or same-color reachability appears.

The least completion has Grassmann necklace, listed by cyclic starting label,

    013 123 235 345 145 015

and exactly the following bases (concatenation denotes a set):
    013 023 123 014 024 124 034 134
    015 025 125 035 135 235 145 245 345.

These follow directly from the displayed interval-rank theorem; the attached independent tiny rank replay computes every interval and then all bases by necklace dominance. In particular {1,3,4} is a basis: physically, reference base element 1 stands still, source 5 reaches sink 4 through the first bank, and source 0 reaches sink 3 through the second bank, disjointly.

Now contract reference-base element 1. The ground cyclic order becomes 0,2,3,4,5 and the reference base becomes {0,5}. The fundamental graph of the contract is H' obtained simply by deleting vertex 1; this follows from the defining one-exchange bases, not from an arbitrary minor convention. In that contract {3,4} is a basis, so r({3,4})=2. But the canonical least completion of H' has r({3,4})=bc(K_{2,2})=1. Its necklace is

    03 23 35 45 05

and its bases are exactly
    03 23 04 24 05 25 35 45.

The contracted old least contains these eight and the extra basis 34. Thus

    Least(H') < Least(H) / 1

in the strict basis-inclusion order. Both are valid positroids; the former has parallel 3 and 4 while the latter does not. This is a genuine failure of compatibility with minors even for two-block ordinary geometry. The dual statement swaps base/nonbase and contraction/deletion.

## Exact finite minimality control

The accompanying replay independently enumerates all decorated permutations of sizes 2 through 6, constructs their Grassmann necklaces, enumerates bases by cyclic dominance, and groups positroids by all possible reference bases A and their exact labeled fundamental graph H. It selects the unique inclusion-minimal completion per group, and tests every deletion outside A and contraction inside A by comparing all cyclic interval ranks against a separate exhaustive maximum-rectangle-cover recursion on the induced H'. No use of the fast interval rank DP is made in that census. The latter is used only for the short explicit counterexample replay.

At n=2,3,4,5 the numbers of nontrivial (deletion/contraction, interval rank) checks are 0, 144, 3552, 63600, with zero failures. At n=6 the census has 1957 decorated permutations (including rank 0 and full rank), 1955 nontrivial positroids, 8674 (A,H) groups, 1,040,880 minor interval-rank checks, and 24 failing rows (not necessarily distinct examples up to relabeling). This certifies minimal size among all labeled positroid fundamental graphs subject to the rank theorem, not an unrestricted analytic classification of higher failures.

What does NOT follow: it does not refute the separate conjecture that an optimum paid B5 witness may realize the least completion for a fixed H. In fact both graphs are two-block staircases, where that conjecture is already a theorem. The failure is exactly that selecting a least completion and then removing an old element need not be the same as selecting a least completion afterward. It rules out a naive induction treating the canonical least as a functor on elementary minors, and is relevant when bounding its dimension by matroid minors.
