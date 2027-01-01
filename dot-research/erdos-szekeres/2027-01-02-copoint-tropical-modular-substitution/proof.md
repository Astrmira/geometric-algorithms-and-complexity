# Three-order modular decomposition of tropical three-class stocks, genuine ternary primitive, and limits of binary profile dominance

**Status: proved structural correspondence, exact arbitrary-template substitution law, and actual minimal counterexample to full binary profile dominance.** These statements extend the three-copoint tropical geometry and tree framework without asserting the unrestricted m3 upper or general ES. The proposed ability to dominate all ordinary capacities by a binary hierarchy is false.

## 1. Pair relations are exactly three order comparisons

Normalize a pair-generic tropical projective point to z=(a,b,0). Pair-genericity means that for any two labels the three differences Δa, Δb,0 are distinct. Put c=a−b. Thus each of the three coordinate lists a,b,c has distinct values throughout the stock. The signs of Δa, Δb, Δc are exactly the comparisons of Δa with zero, Δb with zero, and Δa with Δb. They determine the full strict order of the difference triple.

By the previously proved tropical bridge, the class of y at x is the maximum difference coordinate; the class of x at y is the minimum difference coordinate. These two distinct indices determine the full order of the triple (there is only one remaining index), thus conversely determine the three order signs. This is an exact equivalence for each ordered pair. In particular the directed three-class relation is equivalent to the three total orders by a,b,a−b, not merely to arbitrary ternary labels. No assertion that all abstract triples of total orders can be realized by additive coordinates is implicit.

Call a nonempty set M of labels a module if for every outside z, both directed classes between z and all members of M are uniform: class_z(x) is independent of x∈M and class_x(z) also is independent of x∈M. Then
    M is a module iff M is a common interval in the three orders a,b,c.
Indeed uniform pair relations are equivalent to uniform sign comparisons to all labels of M in each of the three orders. In any total order, a subset is consecutive precisely when no outside element is between two of its members, equivalently every outside element is entirely before or entirely after it. Apply this to all three orders.

Thus the classical common-interval decomposition of permutations applies exactly to genuine three-class tropical modules. If two common intervals overlap with neither containing the other, their nonempty intersection, union, and differences are common intervals, since this holds for ordinary intervals in each of the three orders separately. The strong ones (those not overlapping any other) form a laminar family, and maximal proper strong intervals of each nonsingleton partition it (singletons are strong). Quotient relations of module children are uniform. We need not assume every quotient has bounded arity or a particular classification; repeated contraction of any nontrivial proper module is a valid recursive substitution decomposition, and genuine prime stocks below show no universal bound on the primitive size.

## 2. Arbitrarily large prime tropical stocks (bounded template decomposition impossible)

For any m≥2 consider the permutation of 2m labels
    π=(2,4,6,...,2m, 1,3,5,...,2m−1)
and tropical points a_i=i, b_i=Mπ_i, c_i=i−Mπ_i with M>2m. This is an actual pair-generic tropical stock: any a,b difference is nonzero, and |Δb|≥M>|Δa|, so Δc≠0. There is no nontrivial proper interval common even to the first two orders. Indeed a block of consecutive indices entirely inside one half has values of one parity spaced by two, hence cannot occupy consecutive b-order ranks unless it is a singleton. A block spanning the half boundary contains both values 2m and 1; if its b ranks are consecutive, it contains every value and therefore the whole stock. Thus by §1 no nontrivial proper module exists.

This yields genuine prime three-class tropical stocks of arbitrary even size, and via positive barycentric exponentiation/strict generic perturbation, actual rational planar stocks with every inner root m=3 and triangle anchors. This is not a lower bound on maximal convex subset K of these primes; it is a decomposition obstruction. In particular not every such geometry can be expressed by a bounded-arity template substitution tree preserving its exact directed class relations. The full arbitrary m3 problem necessarily allows arbitrarily large irreducible templates, though an extremal cardinality argument might still compare them with small-primitive constructions.

## 3. Exact arbitrary-template substitution and convex-capacity calculus

Let a finite pair-generic tropical macro template consist of centers z_1,...,z_s. For each macro label i choose any finite pair-generic tropical child stock P_i. Translate a small positive multiple of P_i to z_i (or equivalently make all macro center differences very large compared with child coordinate spreads). By the finite minimum gap between macro difference coordinates, for sufficiently small common scale all cross pairs from different child groups retain the macro maximum and minimum order. Within a group positive scaling preserves every pair class. Thus arbitrary substitution at these finite templates is physically possible in the tropical plane, and the prior physical realization theorem gives actual GP planar three-copoint roots. This does not require child capacities to coincide, nor root ordering or identical suffixes.

Let c(i,j) be the class at macro i of macro j. For a child group define F_i(B) as the maximum number of child labels selectably extreme when the external set of classes B is present uniformly at every chosen root, as in the earlier binary-tree calculus. Then the exact substituted capacity is
    F(B)=max_(nonempty S⊆[s]) Σ_(i∈S) F_i(B ∪ {c(i,j): j∈S minus {i}}).
To prove, any actual selected leaves use some nonempty set S of occupied groups. Each such group sees the same macro external classes from those other occupied groups; selections within it are independent once S is fixed, so the sum is an upper bound. Conversely if every summand is positive, choose a maximizing subset in each group to attain that sum with these external classes. If some summand is zero, remove its group(s) from S. This only relaxes external constraints on all other groups, so their capacities cannot decrease; then either all positive, or continue removing until so (unless all capacities were zero, in which case the empty selection attains zero). Thus the global maximum is attained using actual selected groups, and the formula is exact even with zero capacity states. The physical K on adding true triangle anchors remains max_B(F(B)+|B|). This generalizes the exact binary and homogeneous lex recurrences.

The formula suggests research on a broader class of template compositions, prime templates, and the relation of their capacity profiles to common-interval geometry. The following smallest true ternary template already expands the reachable state region.

## 4. A genuine three-leaf primitive and failure of binary profile domination

Take normalized integer tropical macro vectors
    A=(0,0,0), B=(2,4,0), C=(5,3,0),
with directed classes
    c(A,B)=1, c(A,C)=0,
    c(B,A)=2, c(B,C)=0,
    c(C,A)=2, c(C,B)=1.
Every unordered pair has a different omitted class (its third direction outside mutual maximum/minimum). The template is pair-generic and has no nontrivial module. Its exact eight-state table with three inner leaves is
    F=[3,2,2,2,2,2,2,0].
Indeed the three inner labels alone are all extreme, since each sees only two classes. Adding any one anchor class blocks the uniquely corresponding missing class at one of the three, making it nonextreme; two inner labels always can remain extreme (choose any pair and one external class, so each sees at most two). With two external anchor classes, the unblocked class determines the unique pair whose two mutual classes avoid it, giving capacity two. Thus K(F)=4.

A concrete actual physical realization (before any perturbation) consists of homogeneous barycentric vectors
    (1,0,0),(0,1,0),(0,0,1),
    (1,1,1),(256,65536,1),(1048576,4096,1).
These are the exponential base16 construction. All 20 determinants of triples are strictly nonzero and all 30 rooted actual triangle tests agree with the class rule, checked by the replay.

No binary hierarchy of at least three inner leaves has a componentwise capacity profile bounded by this F. Indeed select any three leaves; after suppressing empty/one-child branches, their induced binary hierarchy has two leaves on one side of its top split and one on the other. Add the external anchor class which the pair of two leaves receives from the singleton. The two-leaf side then each sees at most that common class plus its same-side pair class, and the singleton sees at most the reciprocal common class plus this anchor. Thus all three chosen leaves are extreme together with the external class. Some singleton-mask F({i})≥3, whereas the actual ternary template has every F({i})=2. By monotonicity the same impossibility holds for any binary tree with more leaves as well. At most two inner leaves are achievable within this table (trivial binary pair). Thus a proposed profile-preserving binary domination theorem for arbitrary tropical stocks fails already at three labels. With one or two leaves every pair-generic stock is itself a binary hierarchy, so this is the smallest such obstruction.

A weaker total-cardinality/physical-K comparison, allowing the other seven capacities to grow, is not disproved. It remains a distinct possible route.

## 5. Explicit ternary node recurrence and topological width ranking

Using this template with arbitrary children A,B,C, if all three children are occupied their extra external classes are respectively {0,1}, {0,2}, {1,2}; the all-three term in F(B0) is therefore
    F_A(B0∪{0,1}) + F_B(B0∪{0,2}) + F_C(B0∪{1,2}).
The remaining six nonempty group choices are the three single groups and the three binary pair terms with the specified c(i,j). The arbitrary-template theorem proves exactness.

For widths w_k=F(all except k), only groups whose directed interactions avoid class k can both be occupied. In this template the unique such pair is A,B for k=0, A,C for k=1, and B,C for k=2. Thus
    w_0 = max(w_0(A)+w_0(B), w_0(C)),
    w_1 = max(w_1(A)+w_1(C), w_1(B)),
    w_2 = max(w_2(B)+w_2(C), w_2(A)).
For each nonempty child, two of its widths occur in a displayed sum with a positive width of a sibling. Hence Σw_k strictly increases from any child to parent, as in the binary calculus. This provides the same finite topological state-rank method for a hierarchy using both node types, without an unbounded depth search. Three-child products of state catalogues can be expensive; no expanded extremal census is claimed in this packet. Whether the exact sharp general graded upper can be proved for such widened hierarchies is a natural new problem.

## 6. Exact controls

Run node check.js. It verifies 715 actual pair-generic tropical stocks with 324,949 exact module/common-interval comparisons; all agree. It checks the explicit simple-permutation primes for 29 even sizes 4..60, testing 18,415 candidate index intervals. It substitutes arbitrary actual integer macro stocks and child stocks in 560 banks (4,020 roots, 21,426 cross-class comparisons and 4,480 capacity-state checks), including 240 ternary template substitutions and exact width/topological-rank formulas. All capacities are independently brute-forced from the actual tropical class matrix. The explicit six-point physical profile witness checks GP and every rooted triangle determinant. These are supporting controls of the general structural proofs; they are not evidence of a universal binary or bounded-arity exact profile reduction.
