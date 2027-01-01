# Inflated three-role graphs: fractional-color volume packing and exact linear obstructions to clique-tight coloring and positive orthogonal dimension

**Status:** The coloring-to-volume bridge is unconditional. Two exact actual tropical examples and their scalable substitutions disprove the tempting hypothesis that the fractional chromatic number or positive-definite orthogonal representation dimension is within o(g) of the inflated clique number g. These are obstructions to proof mechanisms, not to the conjectured sharp cardinality bound N_inner≤binom(g,3).

## 1. Three-role graph and the transversal packing lemma

Use the inflated three-role graph of any finite pair-generic tropical stock: three mutually adjacent copies (x,r), r=0,1,2, of each root x. At distinct roots x,y, let i be the unique maximum difference coordinate z(y)−z(x), and j its unique minimum. A copy (x,r) is adjacent to (y,s) iff r≠i and s≠j. In particular the nonadjacent cross-copy pairs lie in the union of exactly one row and one column of the 3×3 cross table. This union has matching number at most two. As previously proved, the graph's clique number is exactly g=G(∅), and arbitrary such tropical stocks have actual rational general-position realizations with three true hull anchors and all inner roots having three copoints. Conversely all such actual stocks have this graph representation by log barycentric coordinates.

Let χ be the ordinary chromatic number of this graph. A proper χ-coloring assigns three distinct colors to each root. Two distinct roots cannot have the same unordered triple of colors: matching their copies by the colors would give a matching of size three comprised of nonadjacent cross-pairs, impossible by the one-row-plus-one-column structure. Therefore the exact discrete bound is
    N_inner≤binom(χ,3).
This extends to the fractional chromatic number χ_f by a true measure packing, with leading volume
    N_inner≤χ_f³/6.
Indeed a fractional coloring is a finite nonnegative weighting of independent sets, with the sum of weights containing each vertex at least one. Represent each independent set by a disjoint interval of its weight, in [0,χ_f]. For each role copy take the union of intervals containing it, then restrict to any measurable subset A_{x,r} of exact measure one. For adjacent copies their sets are disjoint. At one root the three sets are therefore pairwise disjoint. The union of the six coordinate permutations of A_{x,0}×A_{x,1}×A_{x,2} has three-dimensional measure six (the products are disjoint). For different roots these symmetric product regions are disjoint as well: a shared ordered triple would match their copies by common color values and all three matched pairs would be nonadjacent, impossible. The total volume of the cube is χ_f³. Equivalently each root occupies unordered-triple volume one when quotient measure is defined as ordered measure divided by 3!. This is exact including arbitrary real fractional weights. The same argument with t-color subsets of a finite palette of M colors gives N_inner t³≤binom(M,3), and taking rational fractional approximants recovers the volume inequality.

If a universal χ_f≤g+o(g) held, this bridge would give the sharp leading cubic upper coefficient 1/6. We show that hypothesis is false, even within the already physically realizable binary/ternary hierarchy.

## 2. Two exact finite fractional chromatic gaps

Role-copy indices are 3x+r with zero-based roots and roles. The first true prime stock has integer tropical coordinates (a,b,0):
    (227,806,0), (618,929,0), (260,115,0), (825,846,0),
    (446,152,0), (73,398,0), (283,468,0).
Its exact clique number is seven. Let
    S7={1,2,3,4,6,8,9,10,12,14,16,17,18,19,20}.
Every three-element subset of S7 contains an adjacent pair (the checker tests all 455 triples). Thus weight 1/2 on each supported role, zero elsewhere, is a feasible dual fractional-coloring solution of value 15/2. In the checker the corresponding primal fractional independent-set cover is listed explicitly with twice each weight an integer, total twice-weight 15. Every listed independent set is exact; every role is covered to total twice-weight at least two. This certifies χ_f=15/2 exactly, not a numerical LP result.

The stronger relative gap is a six-root stock:
    (0,0,0), (10,5,0), (12,10,0), (13,9,0), (30,60,0), (60,30,0).
The coordinates are pair-generic. Its exact clique number is five. Let
    S6={1,2,3,4,8,9,11,12,13,15,16}.
Every three-element subset of S6 contains an adjacent pair (165 exact tests). Again half-weight on this support yields dual value 11/2; the explicit primal cover matches it exactly. So χ_f=11/2. This second example was originally discovered in a three-child prime template with one binary descendant. The displayed small integer coordinates reproduce precisely its directed class matrix; no numerical realization issue is present. Ordinary clique numbers of both examples are checked independently by all root subsets and the exact inflated-copy capacity formula. Their ordinary chromatic numbers are necessarily larger than their clique numbers, but we make no claim of their exact integer chromatic numbers here.

## 3. Actual scalable substitution preserves the gap

For integer k≥1, construct a child tropical stock of k³ roots with three homogeneous lex digit levels, each of branching k, pair types omitting roles 0,1,2 in that order. Choose their orientations as (1,2), (0,2), (0,1), respectively. For k>1, writing D=4k+1, one explicit unnormalized vector is
    D² a(e_1−e_2) + D b(e_0−e_2) + c(e_0−e_1),
    a,b,c∈{0,...,k−1}.
All pair sign comparisons are determined by the first differing digit. A same-role chain has length at most k: two roots in such a chain must have their first differing digit at the unique level omitting that role. Thus all previous digits are equal and that differing digit is distinct across the chain; the bound is attained. There is also a clique of exactly k copies of each role in this child. For k>1:
- take all k role-2 copies at a=b=0, varying c;
- all k role-1 copies at a=k−1,c=0, varying b;
- take one role-0 copy in each a-block. In the first block use b=0,c=k−1, in the last b=k−1,c=0, other blocks arbitrary.
The first/last class orientations make the role-0 copy compatible with its block's corresponding role chain, and between different a-blocks roles 0 are always allowed. The first block's role2 and last block's role1 are compatible with one another and all across-block role0 copies. This proves the claimed 3k clique, including the shared endpoint copies. For k=1 a single root's three roles suffice.

Substitute this same child into every root of either fixed macro stock. Scale the macro tropical vectors by an integer larger than the maximum absolute difference of any two local coordinate differences (normalize both macro and child to last coordinate zero); then adding local vectors preserves all inter-child class comparisons exactly. Within a child its own comparisons persist. This is actual pair-generic tropical geometry and hence gives a physical rational GP stock by the preceding exponential-barycentric bridge.

Any clique of the new role graph projects to a clique of macro roles: all used roles at the same macro root are mutually compatible there; across roots the relations are the same uniform macro class rules. Each used macro role contributes at most k copies by the child same-role width bound. Conversely for every selected macro role in an optimal clique take its k representatives from the common child 3k clique. Therefore the new inflated clique number is exactly k times the old g.

For each selected macro role use those k representatives. The induced subgraph on these copies is exactly the corresponding macro graph with every vertex replaced by a k-clique: inside one macro root all the chosen representatives are in the same 3k clique, and across roots adjacency depends only on the macro roles. In particular the blow-up of the half-weight support S6 has 11k vertices and independence number at most two. Half-weight per supported copy yields
    new g=5k,    new χ_f≥11k/2.
So the fractional coloring gap is at least k/2, and in particular not o(g). (The analogous S7 gives g=7k and χ_f≥15k/2.) This is a sharp certificate of a fixed relative separation 11/10 or 15/14, not a claim of the exact new fractional chromatic number or a universal ratio upper. The physical inner cardinality is only 6k³ or 7k³ here; these examples do not violate N_inner≤binom(g,3).

## 4. Positive-definite orthogonal representations fail by the same linear gap

A real or complex positive-definite orthogonal representation of this graph assigns each vertex a nonzero vector, with adjacent graph vertices represented by orthogonal vectors. Normalize all vectors to length one. For any subset S whose graph independence number is at most two, the nonadjacent vertices relative to any fixed vertex, restricted to S, are pairwise adjacent: otherwise the three form an independent set. Consequently the corresponding unit vectors form an orthonormal set. Bessel's inequality gives, for each v∈S,
    Σ_(u∈S,u≠v) |<v,u>|²≤1,
because all adjacent terms vanish and the nonadjacent terms are projections onto an orthonormal set. For the Gram matrix M of these |S| vectors,
    tr(M)=|S|,    tr(M²)≤2|S|.
By Cauchy–Schwarz on the nonnegative eigenvalues, rank(M)≥(tr M)²/tr(M²)≥|S|/2. Thus any ambient orthogonal dimension for the true blown-up six-root stock is at least ceil(11k/2), strictly above g=5k by a linear gap. Both the finite and growing obstruction are exact, and use positive-definiteness essentially. A nonsymmetric bilinear / general minimum-rank fitting matrix is not excluded by this argument.

There is a corresponding conditional exterior-power packing: an adjacency-zero positive-definite representation in dimension d makes each root's wedge of its three unit orthogonal copies a unit vector in the third exterior power. Across different roots the cross-inner-product matrix is supported on one row and one column, hence has rank at most two; therefore the wedges are mutually orthogonal and N_inner≤binom(d,3). The proven linear lower bound on d−g explains why positive-definite orthogonal geometry alone cannot establish the desired sharp leading coefficient through d=g+o(g). This is not a claim against other exterior-algebra methods, especially nonsymmetric pairings.

## 5. Exact standalone controls

Run node check.js, compare control.json. The finite certificates consist only of the displayed integer coordinates, finite role-support sets, explicit independent-set covers with integer twice-weights, and exact pair comparisons. The checker verifies 620 support triples, 127 cover-set pair inequalities, all 39 role coverage constraints, independent exact clique values, and true substitution controls k=1,2,3 for both stocks. It verifies all 108 within-child selected clique pairs, 35,855 macro-substitution class comparisons and induced blow-up adjacency checks, and six global substituted inflated clique numbers by the exact threshold algorithm. The largest controlled stock has 189 inner roots. The scaling and gap conclusions for every k follow from the analytic proof, not from extrapolation.
