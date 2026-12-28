# Complete signed generalized-matroid menu recognition from actual polytope edges, dummy-base lift, and variable-cardinality soft LP certificate

Frozen 2026-12-28, C4. Extends the signed ordinary matroid-base recognition and universally dual-tight soft local-law LP certificate to true **variable-cardinality** Boolean menus. New acquisition: exact exposed-edge tests on the convex hull of the actual explicit profiles, followed by one XOR sign system. Equivalent to the existence of a coordinate gauge for which a canonical homogenized dummy lift is a matroid base family, with a polynomial oracle that never enumerates the potentially exponential dummy-expanded bases. This is a finite constructive geometry/submodularity bridge. In the global certificate it gives integral recovery of an actual soft LP optimum when the acquired tight support admits compatible generalized matroids; it is complete relative to that compatible-tight-certificate class. No generic tractability or LP integrality, no native cubic/exact5/high-girth/NP inclusion assertion.

Classical literature credit: András Frank's generalized polymatroids, *Generalized polymatroids*, https://doi.org/10.1016/B978-0-444-86893-0.50021-8; Satoru Fujishige, *A note on Frank's generalized polymatroids*, Discrete Applied Math. 7 (1984) 105–109, https://doi.org/10.1016/0166-218X(84)90117-3, on projection of submodular base polyhedra; Alexander Postnikov, Victor Reiner, Lauren Williams, *Faces of Generalized Permutohedra*, Documenta Math. 13 (2008), https://arxiv.org/abs/math/0609184, on edge directions/normal fan characterization. See also Murota and Shioura's M-natural-convex set framework, primary article https://doi.org/10.1016/S0166-218X(02)00469-9. The geometry used below is classical; we give a self-contained proof of the particular finite bounded integral edge-to-base statement and dummy transformation. The specific contribution is the **complete sign-gauge acquisition from actual Boolean edge directions**, all gauge choices, explicit dummy-independent-set oracle and universal-tight physical LP composition, not a new generalized polymatroid theorem.

## 1. Actual menu and generalized base projection criterion

Let R be a nonempty explicit finite set of true Boolean profiles on a distinct labeled ports, R subset {0,1}^a. All local hard constraints/private witness semantics are encoded exactly in these profiles. A sign gauge g complements some coordinates, giving R_g={x XOR g:x in R}. Unlike the previous ordinary matroid base setting, these profiles may have different numbers of ones.

Introduce a distinct dummy ground D of a new elements, disjoint from real ports P=[a]. Define the canonical lifted set family

    B_g = { X union Y : X subset P, 1_X in R_g,
                        Y subset D, |Y|=a-|X| }.                (1)

Every member is a subset of the 2a real+dummy ground of fixed size a. We call g a generalized-base gauge if B_g satisfies the usual finite matroid base axiom. This terminology refers precisely to this dummy-projection representation. Empty R is infeasible; a=0 with singleton empty profile is trivial rank-zero lift. We will recognize all such gauges without building B_g or trying all 2^a possibilities.

### 1.1 Actual polytope-edge test and necessary directions

Let P_R=conv(R) be the actual finite profile polytope. Every distinct Boolean profile is a vertex: a convex combination equaling a 0/1 vector requires every positive contributor to have exactly its zero and one coordinates. Thus there are no additional hidden vertices and the actual table gives every vertex. For distinct profiles u,v, [u,v] is an edge iff there exists a linear functional c exposing precisely that segment (the other vertices have strictly smaller value). Equivalently test feasibility of the finite rational linear system

    c dot (u-v)=0,
    c dot (u-w)>=1 for every w in R except u,v.                 (2)

Every edge of a polytope is an exposed face, and strict gaps to the finite remaining vertices can be uniformly scaled to at least one. Conversely (2) exposes exactly the segment. If R consists of those two vertices alone, no strict-gap constraints remain and the whole segment is an edge, correctly recognized. With one vertex there are no edges. Compute all actual edges by at most |R|(|R|-1)/2 exact rational LP feasibility tests, each with a variables and explicit table-size constraints. This is polynomial in the table encoding. A coordinate gauge is an invertible affine reflection on the cube, so it preserves which actual vertex pairs are edges.

**Necessity.** If some g makes B_g a genuine matroid base family, every edge of conv(R_g) is parallel to a real-coordinate vector e_i or e_i-e_j (including opposite signs).

Proof: The base polytope of an ordinary finite matroid has edges parallel to differences of two standard unit vectors. For an elementary verification, two adjacent bases B,C cannot differ by more than one exchange. If |B\C|>=2, strong symmetric basis exchange gives e in B\C and f in C\B with both exchanged sets B-e+f and C-f+e also bases. They differ from B and C. Their indicator midpoint equals the midpoint of the proposed edge [1_B,1_C]. An exposing functional of that edge would then force both exchanged vertices onto the edge, which is impossible because they are distinct Boolean vertices not endpoints. Thus adjacency implies exactly one exchange, edge direction a coordinate difference.

The projection of conv(B_g) to its real port coordinates equals conv(R_g) by definition (1). Every edge F of that projected polytope is the image of the face of conv(B_g) maximizing the pullback of a linear functional exposing F. Both endpoints are images of vertices of that face, since projecting a polytope projects the convex hull of its vertices. The vertex-edge graph of any nonempty polytope face is connected. Follow a path of that face's edges between vertices mapping to the two distinct endpoints; at least one path edge has nonzero projected direction, parallel to F because all images lie in F. That edge is also an edge of the original base polytope, hence has a coordinate-difference direction. Projecting it to real coordinates yields e_i-e_j if both indices real, e_i or -e_i if one is dummy, and zero if both dummy. The selected nonzero edge excludes the last case. This proves necessity without assuming every projected edge is itself a literal single original edge.

Since original profiles are Boolean, a nonzero direction of these types has Hamming difference one or two, and a two-bit direction must change the two transformed bits in opposite directions. Therefore on the actual untransformed edge graph:

* if any actual edge differs in >=3 coordinates, no generalized-base gauge exists;
* a one-bit actual edge imposes no gauge constraint;
* for each actual two-bit edge u,v differing at i,j, necessity imposes

      g_i XOR g_j = 1 XOR u_i XOR u_j.                         (3)

This is only on actual exposed edges, not every pair of Hamming-two profiles. Pairs not adjacent can move both bits without making a forbidden direction in the polytope. The distinction matters.

## 2. Sufficiency via bounded integral generalized permutohedron

Suppose all actual edges have Hamming difference at most two and the XOR system (3) is consistent. Take any solution g. Then every edge of Q=conv(R_g) is of the allowed type e_i or e_i-e_j. We prove that the dummy family (1) is a matroid base family.

Affinely homogenize with one aggregate coordinate 0:

    phi(x)=(x_1,...,x_a, t=a-sum_{i=1}^a x_i),
    Q_hat=phi(Q).

This is an affine isomorphism onto its image, all (a+1)-coordinate points have total a, and every vertex is integral. An original edge direction e_i projects/lifts to e_i-e_0, and e_i-e_j stays the same. Thus all edges of Q_hat are parallel to coordinate differences. Real coordinates are between zero and one and aggregate t between zero and a.

### 2.1 Elementary edge-to-submodular-base-polytope proof

For the coordinate ground U={0,1,...,a}, define

    f(S)=max_{x in Q_hat} x(S), for every S subset U,
    x(S)=sum_{i in S} x_i.

This is an integer-valued set function because vertices are integral and the maximum occurs at a vertex. f(empty)=0, f(U)=a. We prove f is submodular and Q_hat is exactly its base polytope B(f)={x: x(U)=a, x(S)<=f(S) for all S}.

Fix any order pi of coordinate indices and choose strictly descending objective weights w_pi(1)>...>w_pi(a+1). Let v be a maximizing vertex. The sign of any nonzero root-direction edge's objective difference depends solely on the strict coordinate order: if an edge is parallel to e_i-e_j, its dot product sign is sign of its direction scalar times sign(w_i-w_j). Thus v has no improving incident edge for any other objective with that same strict order. The elementary polytope tangent-cone fact (the cone of feasible directions at a vertex is generated by incident edge directions) then implies it is a global maximizing vertex for every such objective. This holds also for lower-dimensional Q_hat within its affine span. By taking limits of weights preserving the strict order and tending to the indicator of any prefix S_k={pi(1),...,pi(k)}, v maximizes every prefix sum simultaneously:

    v(S_k)=f(S_k) for all k.                                   (4)

Now fix any two subsets A,B of U. Choose an order listing A∩B first, then A\B, then B\A, then the remainder. Its chain vertex from (4) saturates both A∩B and A∪B (with empty/whole trivial). By additivity of coordinate sums,

    f(A∩B)+f(A∪B)=v(A∩B)+v(A∪B)
                  =v(A)+v(B)<=f(A)+f(B).

So f is submodular. By definition Q_hat subset B(f). B(f) is a nonempty bounded polytope: every coordinate has upper bound f({i}) and lower bound a-f(U\{i}). For any real linear objective w, order its coordinate weights nonincreasingly (break ties arbitrarily). On B(f) the telescoping expression

    w dot x = w_pi(last) a
       + sum_{k<|U|} (w_pi(k)-w_pi(k+1)) x(S_k)

is at most the same expression with every prefix f(S_k), using nonnegative coefficients. The actual vertex v from (4) attains this bound within Q_hat. Hence both polytopes have equal maximal value for every linear functional. Separation of compact convex sets implies Q_hat=B(f).

This proves the bounded integral generalized permutohedron/base-polytope characterization in the form needed here. It does not require explicitly enumerating f's exponentially many values for the algorithm; it establishes the mathematical structure from the measured actual edge directions.

### 2.2 Integer one-sided exchange in the aggregate polytope

Let x,y be integer points in B(f). If x_i>y_i, there exists an index j with x_j<y_j such that x-e_i+e_j still belongs to B(f).

Proof: if every deficit j failed, moving one unit from i to j preserves total and would violate some subset upper bound. Such a violating subset S_j must contain j and not i; it was tight at x because f and x are integral and the move raises its value by exactly one. The union of any two tight subsets is tight, by submodularity and additivity of x:

    x(S)+x(T)=x(S∩T)+x(S∪T)
      <=f(S∩T)+f(S∪T)<=f(S)+f(T)=x(S)+x(T),

so both inequalities equalities. Therefore the union S of all S_j is tight, excludes i, and contains every deficit coordinate j. Outside S, all y coordinates are <=x and at i strictly smaller. Since total y=x=a, it follows y(S)>x(S)=f(S), violating y feasible. This contradiction proves the exchange.

The integer points of Q_hat have real coordinates in {0,1}; their projection lies in Q and so must be one of the original true R_g profiles (same Boolean convex hull extremality argument). The aggregate coordinate t equals a minus real selected count. Thus the integer points of B(f) are exactly the aggregated real profiles and their prescribed aggregate dummy counts, not additional false 0/1 profiles.

### 2.3 Split the aggregate coordinate into actual distinct dummy labels

Take two members X union Y and X' union Y' of the canonical lift (1). Their aggregated indicator vectors (1_X,|Y|) and (1_X',|Y'|) are integer points of Q_hat=B(f). We verify ordinary matroid base exchange for any element e selected only in the first member.

* If e is a real port i in X\X', then its aggregate coordinate is a surplus. By §2.2 an exchange removes one unit at i and adds one unit at a deficit coordinate. If the deficit is a real j in X'\X, swap i for j. If it is aggregate dummy coordinate 0, then |Y|<|Y'|, so choose any distinct dummy f in Y'\Y and swap i for that f. In both cases the new aggregate vector is an integer point of Q_hat, and the new literal dummy subset has correct cardinality; hence a member of the lift.
* If e is a dummy in Y\Y', and there is any dummy f in Y'\Y, simply swap those dummy labels; real profile and aggregate count unchanged. If no such dummy exists, then Y' is a proper subset of Y, so aggregate t is a surplus. By §2.2 it can transfer one unit to a real deficit j in X'\X (there is no other aggregate dummy coordinate). Swap e for that actual real j and the new aggregate vector is feasible.

This proves the one-sided base exchange axiom for the nonempty equal-size family (1), hence it is the base family of a genuine matroid on its real+dummy ground. No need to assert a symmetric exchange lemma for integer polymatroids beyond the one-sided exchange just proved.

Combining necessity and sufficiency gives the **complete** signed generalized-base recognition theorem:

    R admits a generalized-base gauge
    iff every actual polytope edge has Hamming distance <=2
         and the actual two-bit edge XOR system (3) is consistent.

Every solution g of (3) works. All valid gauges are exactly that affine XOR solution space; choose any one and keep its connected equation-component freedom. Unlike the fixed-cardinality recognition, sufficiency does not rely on the original profiles themselves being bases or on guessing their exchange components: it follows from the measured actual polytope edges and the aggregate lift.

### 2.4 Oracle, no lift explosion

Although (1) may contain exponentially many dummy-label copies of each true profile, an independence query for a selected subset S of real ports and J of dummy labels is polynomial in the actual explicit table. It is independent in the lifted matroid iff

    there exists x in R_g with S subset supp(x)
                                  and a-|supp(x)| >= |J|.      (5)

Proof: independence means contained in some full lifted base. Equation (5) precisely says the real part can be extended to a true profile and there is enough dummy quota to include the chosen distinct dummy labels and fill the rest from the a labels. No explicit expanded base enumeration or submodular function table is required. The lift rank is exactly a by fixed-size nonempty bases.

## 3. Universal dual-tight soft LP with generalized-base menus

Use the exact local table and actual two-incidence physical soft LP framework of our immediately prior universal dual-tight certificate. Each region v has distinct real ports P_v (a_v labels), and true finite feasible profiles R_v with exact attained local physical cost C_v(x). Private variables/rows are disjoint and all global shared variables have exactly two port incidences with actual equality/complement consistency. The explicit rational local-law LP enforces a unit law per region and exactly the expectation version of those actual consistency equations; its optimum L is a true lower bound.

Acquire an optimal primal law lambda and the canonical minimum dual-tight menus T_v^{min} as before by testing every actual profile for possible positive slack over the exact optimal dual polyhedron, and averaging a rational optimal point with one positive witness per nonuniversal profile. Every coefficient of lambda that is positive belongs to T_v^{min} by complementary slackness, so no canonical tight menu is empty. The selected averaged dual has exactly those minimal menus tight and all other profile slacks positive. No generic assumption on the original menu support or valuation.

Run §1–2 recognition on each T_v^{min}. If any has a long actual edge or inconsistent two-bit XOR system, this certificate fails; keep the valid LP lower bound, return UNKNOWN rather than true NO from this failure. If all local systems are feasible, use their full gauge freedom (one binary flip per connected equation component) to solve the global actual complement compatibility equations across shared physical variables. Namely if original incidence bits satisfy x_a XOR x_b=s_e, require g_a XOR g_b=1 XOR s_e, so transformed bits must be complementary. These are the same actual XOR component constraints as before, now with components from the **two-bit edge graph**, not a fixed-base exchange graph. Completeness follows because §2 identified every valid generalized gauge. If globally inconsistent, this specific certificate fails but an original solution or another method may exist.

On success, fix the actual compatible gauges. Lift each recognized tight local relation to its genuine matroid N_v of rank a_v on P_v plus a_v private distinct new dummy labels. Its oracle is the explicit scan (5). Let P be all real ports and D all new dummy labels; write A=sum_v a_v. Every physical shared bit has exactly two real incidences, so A=2E where E is their count. Let N_loc be the direct sum lifted matroid, rank A, on P union D.

Define the genuine partition matroid N_part on the same ground:

* one block of the two actual real incidences of each physical shared variable, capacity one;
* one additional block comprising **all** dummy labels across regions, capacity A-E (=E).

Its rank is A, since there are E real blocks and |D|=A. A common base must select precisely one real port per edge and the exact remaining dummy quota. It must also select one full lifted base in each local rank-a_v matroid. Hence its real port pattern is precisely a family of true local tight profiles satisfying original physical consistency after inverse gauge. Conversely every such family can be completed by any required a_v-|x_v| local dummy labels; the total dummy count is A-E and gives a common base. Dummies are only proof/backend labels; they are not added physical variables or physical rows.

### 3.1 Fractional existence and objective recovery

Transform the optimal primal local laws lambda by the selected actual gauges. Since complement is an affine real transformation, their shared expectation equations become expected selected real pair sum one. At each region, for each positive profile choose any local dummy completion of the required size (e.g. first a_v-|x| distinct listed dummy labels), expanding the law to an actual distribution over lifted bases without enumerating other completions. Let q be the global expected selection vector on real and dummy ground.

Locally q is a convex combination of genuine lifted bases, so q(U)<=rank_Nloc(U) for every subset U and total q(P union D)=A. For the partition matroid, every real pair sums to one, each dummy coordinate between zero and one, and total dummy mass is A-E. Thus every partition rank inequality also holds for q; the partition constraints groupwise give it directly. Consequently the ordinary matroid intersection rank obstruction is impossible for a maximum common independent set of size <A: its standard partition certificate would have rank_Nloc(U)+rank_Npart(complement)<A whereas q(U)+q(complement)=A. The classical polynomial matroid intersection algorithm with true explicit-table oracle (5) obtains a common base. This argument needs only rank inequalities and actual primal laws, not any extra rounding assumptions.

Remove dummy selections, inverse actual gauges, recover true local tight profiles and private min-cost backfills. Each is tight at the canonical actual dual; summing those equalities with actual consistency yields exact cost L (prior proof). Verify every actual physical hard row and total cost. Therefore the true LP optimum is attained and the original physical optimum solved exactly, even with variable local selected cardinality. No general integrality of the local-law LP is claimed.

### 3.2 Completeness for the stronger certificate class

If there exists ANY optimal dual d_* whose tight menus admit compatible signed generalized-base gauges, then the canonical universally tight menus do also.

As before, each T_v^{min} is a nonempty subset of T_v(d_*) and is precisely the minimizers of an affine-linear slack function on T_v(d_*), namely the difference between the two optimal dual affine price formulas. In the hypothetical valid signed gauge that function is affine-linear in the transformed Boolean profiles. Therefore conv(transformed T_v^{min}) is a face of the corresponding generalized-matroid polytope conv(transformed T_v(d_*)). Every face edge is also an edge of the whole polytope, so its edges retain the allowed directions e_i or e_i-e_j. Necessity/sufficiency from §§1–2 implies it is generalized-base signable under the same gauges. Those gauges still satisfy every actual physical complement compatibility equation, since the port labels/signs were unchanged. All local and global gauge freedoms are represented by our exact XOR systems, so the canonical recognition must succeed. Then the rank argument gives exact optimum.

This is complete only for an optimal-dual tight-face certificate of this specific compatible generalized-base type. Other true integral optima may exist even when it fails, and no converse to all LP integrality is asserted.

## 4. Strict variable-cardinality soft physical control

Take the same simple K4 interaction graph with six actual shared physical Boolean variables e1=01,e2=02,e3=03,e4=12,e5=13,e6=23, each physical equality between endpoint ports. At each vertex sort its three real labels. Let alpha=+1 at the smaller graph endpoint and -1 at the larger, and reference gauge g complement exactly the larger-endpoint ports. The desired tight local transformed menu now permits **every subset of size at most two** of the three real ports, i.e. the seven independent sets of U_{2,3}, not a fixed-cardinality base menu. These have a genuine generalized-base lift: the allowed real patterns have polytope {0<=z<=1,sum z<=2} with axes and swap directions (also directly, lift consists of all rank-three subsets of six real+dummy elements except the set of all three real ports, a genuine matroid base family). No coordinate complement can turn seven 3-bit patterns into an ordinary equal-size base menu, since a Hamming layer on three bits has at most three profiles.

Use exact soft cost table on every full 3-bit visible pattern

    C_v(x)=K_v+sum_{e incident v} alpha_{v,e} p_e x_e
                    +5*1[popcount(x XOR g_v)>2],
    p=(1,2,3,4,5,6),
    K_v=1+sum_{incoming e} p_e=(1,2,7,15).

Every local cost positive. For any actual shared-consistent physical word, price terms cancel and cost equals25 plus five per local overflow (three selected ports). A globally complementary orientation with no vertex selecting all three incident edges exists (e.g. the rank(2,1,2,1) feasible orientations from prior control). There are exactly 32 such physical words: among all 64 assignments, each of four vertices has 8 assignments with all three ports selected; those failure sets disjoint pairwise, because two vertices cannot both select their common edge. Thus 64-4*8=32. Every local allowed profile of size0,1,2 occurs in some feasible orientation: verified exhaustively in the replay (and follows also by symmetry and orienting the remaining triangle with needed capacities). The physical optimum is exactly25.

The dual prices p and mu_v=K_v give slack zero on each actual seven-profile desired menu, positive5 on its sole overflow profile. The uniform law mixture over the 32 optimum physical words gives an optimal primal witness with positive local probability for every seven-profile desired menu. Therefore those profiles are universally tight, and the overflow is not (strict slack). Canonical tight menus are precisely the desired generalized supports. All ordinary signable-base tight recognition would fail (seven profiles), so this is a strict extension of the prior compatible base-only certificate. The original full support also is not an ordinary fixed-cardinality menu. True optimum positive, not just SAT of a syntactic menu.

Encode exact nonnegative cost table as actual unweighted proper OR3 rows using the same independent unit-cost gadgets of the prior note. Each unit of C_v(x), with visible 3-literal clause l_1 OR l_2 OR l_3 false exactly at pattern x, creates fresh private z,w and rows (l_1 OR l_2 OR z), (not z OR l_3 OR w), (not z OR l_3 OR not w). Its exact minimum physical failed rows is one iff all three visible literals are false, otherwise zero. Proof as before: if either first visible literal true take z=0; if only the third true take z=1; if all false z=0 fails first or z=1 fails at least one of the contradictory last rows. All clauses proper with fresh private labels, different copies disjoint. Summing costs

    sum_{v,x} C_v(x)=8*25 + 0 signed-price contribution + 4*5=220.

Thus 220 distinct actual gadget copies, 660 corresponding physical proper OR3 rows,440 fresh private variables plus six visible variables=446 total. Degree bounds constant (private degrees2,3 and actual visible degrees >3), not native cubic/exact5; signed last two rows differ in w and are distinct. The graph and physical incidence connected.

The blind parser recovers visible labels by degree>3, groups rows through private labels into actual three-row gadgets, enumerates each exact 8 visible x 4 private truth table to verify the unit-cost relation, groups by actual three-label visible scopes, and sums costs. It then obtains local cost tables from the raw physical rows alone. True finite primal/dual control uses all 64 actual physical visible words to identify the optimum support (not a general LP implementation), recovers p from tight profile pairs differing in one actual port coordinate (their cost difference divided by its signed bit difference), and verifies all 32 dual inequalities and strict slacks with exact coefficients. Optimal primal mixture supports every tight profile; dual and physical optimum exactly25. It then uses generalized polytope-edge recognition, complete gauge compatibility, dummy-oracle common-base recovery, and physical gadget min-witness backfill.

## 5. Immutable exact replay, exposed-edge control advance

Standalone finite JavaScript:

    c4-abstract-signed-generalized-matroid-polytope-edge-XOR-dummy-base-lift-universal-tight-soft-K4-variable-cardinality-OR3-exact-replay-20261228.js

For tiny arities a<=3, the replay acquires all actual edges exactly by a finite bounded integer-functional enumeration rather than a generic LP solver. To justify the finite enumeration: system (2) has integer coefficients in {-1,0,1} and RHS0/1. Restrict the free-variable columns to an independent column basis of its row coefficient matrix, of rank s<=a; any feasible vector can be replaced by one supported on those s columns with exactly identical constraint values. In that reduced space the coefficient rows have full column rank, so the nonempty polyhedron has no lineality and a vertex (if no constraints/s=0 use zero). At a vertex s independent active rows give a square system. By Cramer's rule, numerator determinants have absolute value <=s! (each summand product has absolute <=1), with nonzero integer denominator absolute >=1. Multiply the rational solution by the positive absolute denominator; it becomes an integer exposing functional with each coordinate bounded by s!<=a!, preserving the >=1 inequalities. Thus enumerate all integer weights in [-a!,a!]^a, and mark pairs that are exactly the maximizing two vertices. A pair is an edge iff exposed by one of these bounded weights. This supplies a rigorous exact tiny control without approximating LP adjacency.

On every Boolean relation of arity a<=3 compare our generalized edge+XOR recognition to a separate brute test of the **entire dummy-base table** under each of the 2^a possible gauges (matroid base exchange checked directly). Also exactly compare the set of all gauges described by the acquired XOR components to the brute valid-gauge set, not only existence. Results:

|a|Boolean relations tested|signable generalized relations|total valid gauges|
|---:|---:|---:|---:|
|0|2|1|1|
|1|4|3|6|
|2|16|15|48|
|3|256|133|536|

All 278 complete relation and gauge-space comparisons pass. This is a finite implementation control, not a proof by experiment; the general recognition proof is §§1–2.

The fixed actual physical K4 soft instance in §4 yields:

* raw-only parser 660 rows,446 variables,220 gadgets,6 visible; 7040 local truth assignments checked (220*8*4);
* independent 64 visible word enumeration,32 optimum patterns, exact best25;
* canonical recovered tight menus [0,1,2,3,4,5,6], [0,1,2,3,4,5,7], [0,1,2,3,5,6,7], [1,2,3,4,5,6,7] in each sorted local label order; all seven profiles supported by optimum mixture; each has exactly12 actual polytope edges;
* recovered exact prices [1,2,3,4,5,6], 32 dual inequalities, min positive slack5, exact dual/primal value25;
* every local tight menu fails ordinary fixed-cardinality signable-base recognition but passes generalized recognition; direct explicit dummy-base enumeration validates all 256 local subset independence queries of the scan oracle (four local 6-label grounds);
* actual global common-base algorithm selects a full rank12 set in the lifted system after 12 augmentations (all length one in this fixed control; not claiming a difficult augmentation), exactly six dummy labels and real local selected counts [2,2,1,1]. Inverse-gauge visible word 110111, independent true private min-cost backfills, all 660 original rows checked, exactly25 physical failures.

This is a strict variable-cardinality actual soft optimality certificate, not a global solver for arbitrary source formulas. It demonstrates generalized recognition beyond ordinary matroid base menus and exact physical cost preservation. Prior distinct K4 control had nontrivial length-three augmentation; we do not conflate that with this control.

## 6. Scope

Classical generalized polymatroid geometry plus an explicit complete two-bit edge sign test gives all gauges admitting a canonical dummy-base lift of the true finite Boolean profile menu, with an oracle avoiding exponential dummy-expanded enumeration. Combined with universal optimal dual-tight acquisition and a real/dummy partition matroid, it certifies and recovers exact physical soft LP optimality whenever the actual tight menus admit compatible generalized-base gauges on the true two-incidence port chart. Completeness is relative to that certificate class. No generic local decomposition, bounded explicit menu size, shared port incidence condition, signed edge structure, arbitrary LP integrality, native high-girth transfer, NP inclusion, or arbitrary solver lower bound.
