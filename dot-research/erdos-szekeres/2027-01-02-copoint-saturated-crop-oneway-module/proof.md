# Saturated mixed-subdivision crops are exactly one-way tropical modules

**Status: proved exact tropical geometry and deletion-capacity relations, with finite independent controls.** The new result identifies tight triangular crops of a fine mixed subdivision with a geometric, one-direction homogeneous subset, and gives exact capacity composition through such subsets. This is not a proof that arbitrary stocks admit a nontrivial decomposition or the desired unrestricted cardinality bound.

## 1. Mixed-subdivision representation of inflated boundary capacity

Take a genuine pair-generic tropical stock P of N roots in the tropical projective plane. Write c_x(y)=the unique maximum coordinate of z(y)−z(x), and n_i^P(x)=#{y≠x in P:c_x(y)=i}. Each of the three directed class relations is a strict transitive partial order: along an edge of class i, both differences z_i−z_j for j≠i strictly increase. Opposite directed edges have different classes.

For a substock S, an unblocked role i at x∈S is precisely n_i^S(x)=0, and the corresponding role copies over all selected roots form one clique. Let
    B(S)=Σ_{x∈S} #{i:n_i^S(x)=0}.
The exact inflated full capacity is g=G(∅)=max_{S⊆P} B(S). Every actual GP triangular-hull all-three-copoint stock has these classes by its log barycentric coordinates, and every such finite tropical stock has an exact-class physical rational GP realization by the earlier bridge.

The geometric interpretation is classical mixed subdivision, specialized to this capacity. The convex piecewise-linear function
    Φ(t)=Σ_{y∈P} max_i(z_i(y)+t_i)
on the normalized tropical affine plane has a regular mixed subdivision of the Newton simplex NΔ2 as its subgradient cells (equivalently the dual regular mixed subdivision induced by the linear heights). At t=−z(x), all three terms of x are active, whereas each other root y has its unique active term c_x(y). The subgradient is precisely the translated unit upright triangle n^P(x)+Δ2, with n^P(x)=(n_0,n_1,n_2). Its edge opposite coordinate i lies in the outer facet i of NΔ2 exactly when n_i^P(x)=0. One may choose an arbitrarily small generic perturbation preserving every strict pair class order to ensure the mixed subdivision is fine. The triangle tiles are distinct; for example the spread property below with crop threshold n^P(x), whose side length is one, precludes duplicates. The standard mixed-subdivision facts and their matroid interpretation are in Ardila and Billey, *Flag arrangements and triangulations of products of simplices*, Adv. Math. 214 (2007), arXiv:math/0605598, Propositions 8.1 and 8.2, https://fardila.com/Articles/flags.pdf . We use them as established background; our capacity is the maximum number of triangle-side incidences with the outer boundary over all subarrangements, not the count of all cells in one subdivision.

Deleting roots removes their summands in Φ and shifts every remaining triangle by the negative of the sum of their class-direction unit vectors as viewed from that root. Thus one must preserve the labels of triangles through deletion; an uncolored tiling image alone does not specify all subarrangements.

## 2. Pointwise crop-shrink law and exposed boundary inequality

For integers a_i≥0 with Σ a_i≤N−1 define the upward translated crop
    R(a)={x∈P: n_i^P(x)≥a_i for every i}.
If R is nonempty, then at every x∈R,
    n_i^R(x) ≤ n_i^P(x)−a_i
for each role i. To see this, if x has no class-i successor in R, all its at least a_i such successors are outside R. Otherwise choose a sink u among its class-i successors in R, for this same class poset. By transitivity any class-i successor of u in R would also be in that successor set, contrary to its sink property. Since u∈R it has at least a_i class-i successors in P, all outside R; transitivity makes them successors of x too. Thus at least a_i of the original successors of x were deleted. Summing the pointwise inequalities over i gives |R|≤N−Σ a_i. This is exactly the colored-poset argument underlying the classical Ardila–Billey spread lemma. We retain the pointwise shift rather than only the total spread.

In particular every root on side i of the cropped upward triangle, meaning n_i^P(x)=a_i, has role i unblocked in the actual subarrangement R. Hence the capacity imposes the exact necessary inequality
    Σ_i #{x∈R(a):n_i^P(x)=a_i} ≤ B(R(a)) ≤ g.
So the maximum boundary incidence also bounds every translated triangular crop's boundary triangle incidence, with a direct physical deletion proof. A crop need not be saturated for this inequality. On its own this statement does not bound the unrestricted cardinality by the conjectured simplex.

## 3. Saturation iff one-way homogeneous subset

Call a nonempty R⊆P a one-way module if, for every fixed outside y∈P not in R, the class c_x(y) is independent of x∈R. This condition is only the classes viewed *from* R towards outsiders; the reciprocal classes are allowed to vary.

**Theorem.** The nonempty one-way modules are exactly the saturated crops:
    R=R(a) and |R|=N−Σ a_i.
Moreover their threshold tuple is unique and equals the coordinatewise minimum of the original outdegrees over R.

Forward from saturated crop: the pointwise crop-shrink inequalities of §2 sum to equality for every x∈R because |R|−1=N−1−Σa_i. Consequently every x∈R sees exactly a_i outside labels in class i. Fix any two roots x,z∈R and put d=z(z)−z(x), i.e. the difference of their tropical coordinate vectors. (Write z(x) for the stock vector, not for the root name.) For an outside y, if its class as viewed from x is i and from z is a different j, let v=z(y)−z(x). The unique maxima satisfy v_i>v_j and v_j−d_j>v_i−d_i. Hence d_i>d_j: every changed winning class strictly decreases its chosen d-coordinate. Since the histogram of outside classes is the same a at x and z, the sum over all outside y of d evaluated at their winner is identical for x and z. Every change would strictly decrease this sum and no change can increase it. Therefore no winner changes. This proves the one-way module property, including arbitrary real coordinates with strict pair-genericity; it is a direct argument from the actual geometric winner comparison, stronger than a mere arbitrary transitive coloring statement.

Conversely if R is a one-way module, let a_i count the outside labels of each common class. Then Σa_i=N−|R| and every root in R has n_i^P≥a_i. Thus R⊆R(a). Spread bounds |R(a)|≤N−Σa_i=|R|, giving equality and saturation. Within each role-i partial order on R there is a sink with n_i^R=0. Since original n_i^P(x)=a_i+n_i^R(x), a_i is attained as a minimum and the threshold is unique.

As a geometric characterization, a one-way module is precisely a nonempty subset whose apex positions −z(x), x∈R, all lie in the same open cell of the tropical line arrangement of the outside labels. Each maximal-coordinate sector is an open ordinary convex cone (intersection of two strict affine halfspaces). Equivalently the ordinary convex hull of these apex positions avoids every outside tropical line: convexity gives the forward direction; conversely a connected convex hull avoiding a line must lie in one of the three distinct open sectors for that line. This identifies the tight-crop module notion with a geometric region of the actual arrangement.

The condition is genuinely weaker than two-way homogeneity or a common interval of all three coordinate orders. Example in normalized tropical coordinates:
    x=(0,0,0), z=(20,2,0), y=(200,1,0).
For R={x,z}, both see y in class0, but y sees x in class2 and z in class1. The crop threshold is (1,0,0), and it is saturated. Thus this theorem does not silently reimpose the earlier full two-way module hypothesis.

## 4. Lattice rules and pair interactions

Intersections of one-way modules, when nonempty, are modules: an outsider to the intersection is outside at least one of the two original modules, supplying the needed constant class. Unions of overlapping modules are modules as well: for an outsider to both, the two constant classes agree at their shared root. Let a,b be thresholds of overlapping saturated crops. The union's threshold is min(a,b) coordinatewise by the unique minimum characterization. Its size is N−Σmin(a,b). Inclusion-exclusion gives the intersection size N−Σmax(a,b); the intersection is exactly the crop max(a,b), hence saturated. This supplies an exact modular law for tight-crop cardinalities, and the entire one-way module family can be recovered solely from the labeled unit-triangle positions (without deciding which of several compatible subdivisions is chosen). No difference-closure or laminarity is asserted.

For two disjoint one-way modules L,R, the class from a root x∈L towards y∈R depends only on y, while the reciprocal depends only on x. The ranges of these two functions are disjoint subsets of {0,1,2}, because reciprocal directed classes never coincide for any pair. Therefore at least one direction is constant, and the other takes at most two classes. If the constant direction has class i, the remaining two possible reciprocal values are decided by comparing the difference of the corresponding two coordinates against a single threshold; choosing any representative in the constant-side module is sufficient for this comparison. Thus interactions of disjoint one-way modules have a particularly rigid two-class threshold form, even when they are not two-way modules.

## 5. Exact inflated capacity composition

For a partition P=L⊔R into two nonempty one-way modules, swap the names if needed so that class from L towards all of R is the fixed i. Divide L into L_j,L_k by the common class of each such x as viewed from all roots of R, with {i,j,k}={0,1,2}. An empty part is permitted. Write G_X(E) for the inflated capacity on substock X with external role set E. For every E,
    G_P(E)=max{
      G_L(E), G_R(E),
      G_(L_j)(E∪{i})+G_R(E∪{j}),
      G_(L_k)(E∪{i})+G_R(E∪{k}),
      G_L(E∪{i})+G_R(E∪{j,k})
    }.
Indeed if both sides are occupied, every selected L root is forbidden i, while every selected R root is forbidden exactly the classes of the occupied group(s) in L. This gives the three cross upper branches. Conversely each branch's independently optimal cliques are mutually compatible by these uniform classes. In the last branch if the L optimum occupies only one group the extra forbidden class on R only relaxes feasibility of the union, since it was already excluded; a zero-side branch is likewise harmless. The first two terms handle single-child choices. Hence equality, not just a relaxational bound.

More generally let R be one one-way module with arbitrary outside T=P\R. Fix a clique U of role copies in T with allowed role set disjoint from E. Each occupied outside root y has the constant color i_y=c_x(y) for every x∈R, so all internal roles i_y must be forbidden. Put B={i_y: y occupied}. Its own role copy (y,s) is compatible with an internal root x exactly when c_y(x)≠s. If s=i_y this condition is automatic; otherwise among the two remaining indices s and k, s must not be the minimum of z(y)−z(x), equivalently
    z_s(x)−z_k(x) < z_s(y)−z_k(y).
Intersect these open constraints for all outside copies U. The resulting region H(U) is described by at most one lower and one upper cut on each of the three coordinate differences a,b,c, possibly empty or unbounded. All internal chosen roots must belong to H(U), while their roles must avoid E∪B; and these conditions are sufficient for every cross-copy compatibility. Thus the exact composition is
    G_P(E) = max_(U clique in T allowed under E)
                  ( |U| + G_(R∩H(U))(E∪B) ).
For U empty use H all and B empty, and for an empty internal stock use capacity zero. This formula exposes the exact natural threshold-port data needed by a one-way module solver; an ordinary eight-state table alone may not suffice when only one side is modular. No claim of improved algorithmic complexity beyond the earlier threshold optimizer is made.

## 6. Deletion incidence transform

There is also an exact counting identity for every substock S of size m. Write N_r(S) for the number of its role copies having exactly r outgoing neighbors of that role in S. For any j=0,...,m,
    Σ_(D⊆S, |D|=j) B(S\D)
      = Σ_(r≤j) N_r(S) binom(m−1−r,j−r).
Each role remains and becomes unblocked iff the deletion set excludes its own root, includes all its r outgoing neighbors, and chooses the remaining j−r arbitrarily. This proves the identity including the j=m empty result (use binomial zero outside valid range). The capacity gives an immediate upper bound g binom(m,j) on either side. In particular Σ_x B(S\{x})=(m−1)B(S)+N_1(S). Independent deletion with probability t similarly gives
    E B(S_retained)=(1−t) Σ_r N_r(S)t^r≤g.
These exact transforms may help a future global boundary-exposure argument; they are not themselves a proof of the proposed sharp cardinality.

## 7. Independent controls and scope

Run node check.js. The checker tests all admissible crops and all possible subsets of 403 exact pair-generic integer stocks of up to 10 roots. It finds precisely 5,045 saturated crops and exactly 5,045 one-way modules, checks 31,926 crop constraints, 43,649 pointwise shift triples, 38,935 module-pair rules, 8,544 exact partition capacity entries, and 1,736 general module-composition capacity entries using 15,990 outside cliques and 21,463 direct internal threshold checks. The deletion transform is checked in 336 cases. The explicit one-way-not-two-way control is also stored. These finite controls independently exercise the analytical equivalence, not as a replacement for it.

This packet makes no assertion that every stock has a nontrivial tight subtriangle, that one-way modules suffice to decompose arbitrary large primes, or that the three threshold roles can be replaced by a globally clique-tight linear rank. The exact equivalence and threshold composition give natural new tools for structural families beyond the previously proved binary/ternary two-way templates.
