# Angular normal-cone gluing for arbitrary multiway separated planar cluster trees

This is an exact evaluation theorem for actual planar stocks with a finite hierarchical separation construction. Local quotients may have arbitrarily many children, may be nonconvex, and may use mutually different slope patterns. There is no hypothesis of repeated-block sign homogeneity, no restriction to threshold-path labels, and no assumption that all quotient representatives are convex. The theorem computes a maximum weighted convex subset exactly in this physical hierarchy. It is not a threshold upper bound on arbitrary planar stocks and does not assert every order type has such a hierarchy.

The binary uniform-module composition and extreme-ray profiles of the earlier adaptive 54-path result are special cases. Baek–Balko's deep-below decomposable-family theorem and Cinna Davis's ordered-cluster profile gluing (December 14, 2026, https://itsdavis.com/solved-conjectures/results/erdos-szekeres-ordered-cluster-profiles/proof/) are related prior structural work, but their stated repeated-block or deep-below hypotheses are not assumed here. Our proof uses the leading normal cones of an arbitrary quotient, including interior representatives. We make no priority claim for general convex-profile composition.

## 1. Genuine finite geometry

Let T be a finite rooted tree with leaves as point labels. At every branching node v choose q_v≥2 distinct local planar quotient centers c_{v,1},...,c_{v,q_v} in GP, with no three collinear. Centers can be any real vectors. Assume the lines determined by pairs of centers at distinct ancestor-comparable nodes are never parallel. This is a generic condition, and no restriction is needed between unrelated nodes. Within one quotient pairs not sharing a center may be parallel; GP ensures the outgoing rays at a fixed center have no opposite pairs. Let H be a finite strictly convex outer stock containing the origin in its interior, and suppose no two H-rays from the origin have opposite directions and no H-ray is parallel to any quotient pair line. H may be absent; a generic perturbation suffices when one starts with a combinatorial angular template.

For ε>0 put an inner leaf x at

    P_x(ε) = Σ_{v on path to x} ε^{depth(v)} c_{v,i_v(x)}.

For two distinct leaves x,y, their lowest common ancestor v separates them into children i,j. Their difference has leading coefficient c_{v,j}−c_{v,i}, with scale ε^{depth(v)}. Define its leading directed ray d(x,y)=c_{v,j}−c_{v,i}. For every leaf x and other leaf y in another child of an ancestor v, this direction depends only on the corresponding quotient children, not the precise y. For three leaves, if their common ancestor splits them among three children, the leading orientation is the nonzero local quotient triangle. If exactly two share a child, the leading determinant is between the inner pair's lower ancestor ray and the common ancestor ray, nonzero by the nonparallel assumption. This proves all inner points are distinct and in GP for sufficiently small ε. Every mixed statement below is also obtained with actual outer points R H_i for one sufficiently large R, so all P_x lie strictly inside their convex hull. Mixed triple orientations are nonzero by the stated nonparallel and nonopposite assumptions. The actual direction from P_x to R H_i tends to H_i, and from P_x to P_y tends to d(x,y). All relevant leading direction comparisons in the finite tree and all outer rays are strict except duplicates that arise from different leaves in the same quotient child (and are harmless).

An exact integer version is obtained when centers and H are integer/rational: clear denominators and replace ε powers by distinct decreasing powers of a sufficiently large integer B. More simply, use exponent equal to reverse depth, since at the largest differing depth a pair's leading quotient difference is nonzero and lower-depth terms are uniformly bounded. Multiply the outside H by a sufficiently large integer factor. The theorem concerns the exact eventual order type; the checker below constructs actual finite integers and verifies their orientations. It does not claim every choice of finite scale is valid.

## 2. Exact leading support criterion

For a finite set of nonzero rays D, let

    I(D)={normal directions w on the unit circle: w·d<0 for every d∈D}.

For D empty this is the full circle. If nonempty, I(D) is nonempty exactly when D lies in an open semicircle; in that case I(D) is one open circular interval (at most π long), determined solely by the two extreme rays of the unique shortest containing arc of diameter <π. A singleton ray supplies one open semicircle. To verify uniqueness, expand the rays into any containing strict semicircle and take the first and last in that order; if two different shortest arcs of width <π existed, they would have to traverse both ways between some pair and one would have width ≥π. Equivalently the endpoints are the complement of the unique circular gap of width >π. Two rays may agree, but repetitions do not matter.

For any selected inner set A and selected external hull set E, an inner leaf x∈A is extreme in A∪E iff

    I({d(x,y): y∈A\{x}} ∪ {H_i: i∈E})≠∅.              (1)

Here and below the statement uses the sufficiently separated physical realization. To prove it, a finite point is extreme (for distinct points in GP) iff some linear functional strictly maximizes there. Thus the same condition with the actual pair rays is necessary and sufficient. The leading rays from a fixed leaf are drawn from its ancestor-quotient outgoing rays and selected hull rays. There are no opposite pairs: for one ancestor, GP at its selected center rules out opposite rays, for different ancestors nonparallelity rules them out, and the H conditions do likewise. Duplicate rays within a single child direction do not affect feasibility. A finite ray set without opposite pairs has its open-halfplane feasibility stable under small angular perturbations. Indeed if feasible there is a strictly positive minimum separating margin. If infeasible, the origin lies in the interior of the convex hull of the normalized rays: otherwise a supporting line through the origin would put all rays in one closed semicircle, and not in an open semicircle only if it contains two opposite endpoint rays. Interior containment is a strict condition preserved by sufficiently small perturbations. This can also be seen from the strict sign of the largest angular gap relative to π. Hence the leading criterion and actual feasible support agree for every fixed A,E,x simultaneously, since there are finitely many. All H points are globally extreme by construction. This proves (1) and avoids an assumption about the internal pair signs of any cluster.

## 3. Exact multiway recursion

For each subtree v, fixed available leaf set A (possibly all leaves), and an open normal interval I of the form I(D) (including the full circle), define M(v,I) to be the maximum total nonnegative leaf weight of a subset U⊆A∩leaves(v) such that, for each x∈U, there exists w∈I with w·d(x,y)<0 for every y∈U\{x}. We also track whether U is nonempty, permitting weight0 leaves if desired; equivalently restrict to strictly positive weights for the simple formula below. Empty choices contribute 0. At a leaf M is its weight if available and I≠∅, otherwise 0. If I=∅ no nonempty choice is possible.

For a node v with children 1,...,q_v and a nonempty set J of active children, define

    I_i(J)=I ∩ ⋂_{j∈J\{i}} {w:w·(c_{v,j}−c_{v,i})<0}.

Then the exact recurrence is

    M(v,I) = max(0, max_{∅≠J⊆{1,...,q_v}} Σ_{i∈J} M(v_i,I_i(J))),     (2)

where the inner term is allowed only when each child admits a nonempty choice (for positive weights, each contribution positive). For necessity take any feasible U with active J. For a leaf x in child i, every selected leaf in child j has the same leading ray c_{v,j}−c_{v,i}; therefore its exposing normal must lie in I_i(J). The restriction U_i is an allowed child set, with weight at most the corresponding M. For sufficiency independently choose a maximizing nonempty child U_i with the indicated interval. For each x∈U_i, its individual exposing normal w∈I_i(J) already supports it against all same-child selected leaves and, by the definition of I_i(J), against every other selected child, regardless of which leaves they chose. Thus the union is feasible. No simultaneous choice of the same w for different leaves is required: each convex vertex has its own support normal. This proves exactness. If the quotient J itself has an interior representative, its I_i(J) is empty even with I equal full circle, so it is automatically excluded. The recurrence includes every legal subset of an arbitrary nonconvex quotient and not just those occupying a hull arc.

All new intervals are intersections of open semicircles. They are empty, the full circle, or strictly determined by two extreme directed rays (singleton permitted). Implementation may equivalently store these outer-ray arcs. Their endpoints belong to the finite quotient rays from ancestor splits and external H. An exact comparison of angular order and semicircle containment uses cross-product signs. Thus for a fixed tree the algorithm has finitely many contexts; memoizing by the pair of extreme rays suffices. Over all nodes and D distinct directed ray directions there are O(|T|D²) contexts (plus empty and full). Each recurrence enumerates at most 2^{max q_v}−1 active child sets, taking O(q_v²) interval operations if computed naively. Consequently this is an explicit exact finite algorithm for bounded local arity, with a polynomial factor in the number of leaves and ray directions. No asymptotic statement about recognizing such trees or finding an unconstrained maximal stock follows.

For actual H and a selected leaf stock, the maximum weighted convex subset of the full stock is exactly the maximum of the weight of any H-only subset and

    weight(E)+M(root,I({H_i:i∈E})),

    over E⊆H with M>0.                                (3)

All chosen external points remain extreme, and (1) is exactly their interior companions' condition. H may have arbitrary positive weights, so this algorithm works with weighted outer anchors as well as unit weights. If merely deciding whether the convex weight exceeds an integer threshold, each profile value can be capped at the threshold; monotone sum with nonempty states preserves the decision. No assumption about an exterior representative being extreme is needed in the evaluation, since normal cones directly test every selected inner leaf.

## 4. Independent exact controls

The accompanying standard-library test uses genuine integer hierarchical stocks with ternary, quaternary and quinary quotients, including a quotient with an interior center. It verifies the true integer orientation of every triple against the leading quotient rule and checks convexity with all actual outer points. It independently computes maxima by enumerating actual subsets for small stocks, and by an exact ordinary cup/cap chain DP for larger unit-weight stocks. It also tests positive heterogeneous leaf/outer weights using actual subset enumeration. The normal-cone algorithm makes no use of the actual convex hull oracle except in these independent controls. All rays and geometry are exact integers. Related literature is cited for context, not needed as a black-box theorem here.
