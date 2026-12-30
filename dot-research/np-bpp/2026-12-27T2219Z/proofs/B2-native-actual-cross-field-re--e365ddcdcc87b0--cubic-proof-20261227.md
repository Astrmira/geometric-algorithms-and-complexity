# Actual cross-field affine cube-hull saturation, integer lifting, and strict full-cubic control

**Scope.** Exact target-safe acquisition for actual proper 3-uniform, 3-regular positive exact-one inventories (the native exact target), and more generally a Boolean instance with a genuine integer affine necessary chart. No near-target guarantee from the new equalities, no universal rank reduction, no claim of arbitrary SAT/NP quasi-polynomial time. Failure means a verified contradiction to necessary exact-target conditions; a stable chart need not contain a Boolean target. The new ingredient is to combine exact real affine projection, finite-field affine projection, and the convex/cube hull of the same actual local bit patterns, with verified integer lifting. This is not merely checking integer rank or reducing a rational rowspace modulo a prime. It can force *new real equations* after every unary, binary and ternary real affine cube-hull test has stalled. The strict full-cubic witness below has 45 actual rows and variables.

## 1. Common actual Boolean law and simultaneous affine saturation

Let n Boolean variables x be actual physical bits. Each retained actual integer row a·x=b has integer entries and RHS; for the native target, every actual row is x_i+x_j+x_k=1, with three distinct variables. One can also start from exact integer equalities and pins/aliases proved independently. The integer rows can be imposed over Q, F_3, F_2 since a binary solution satisfies each reduction. The rational affine chart over Q has the same affine projection equations as the corresponding real chart. Use Q for exact computation.

Maintain affine charts A_Q, A_3, A_2. Each field may carry additional **field-specific necessary** equations. For every true Boolean target x, its image over each field lies in the corresponding chart. Crucially, an equation computed by rational elimination is not automatically reduced modulo 2 or 3. To send it to another field, one must verify that its denominator-cleared integer equation is truly obeyed by every surviving Boolean target. This always holds for rational equations directly implied by a true rational chart; it also holds for an integer equality verified on the set of actual local Boolean patterns below. A congruence alone is not generally an integer equality.

For each index set I of cardinality at most a fixed t (here t=3), form the **joint local menu**
 
    P_I = {u∈{0,1}^I : u∈projection_I(A_Q), u mod3∈projection_I(A_3), u mod2∈projection_I(A_2)}.

The projection over each field is the full affine image of the actual global chart; compute it by exact Gaussian elimination or test each pinned pattern in the global affine system. This is not the product of separate unary menus. Any target restricts to some pattern in P_I. If a chart or P_I is empty, exact target impossible.

For every nonempty P_I, compute its affine hull over each of Q,F_3,F_2, using differences from a fixed point in P_I. The full affine equations of the hull, imposed on coordinates I, are necessary in the respective field. Add every such equation not already implied in that field. In addition, every rational hull equation is denominator-cleared and imposed over F_3 and F_2, as a verified integer equation. Every target survives these additions. A useful equivalent implementation keeps shared integer rows and field-specific rows separately; do not reduce arbitrary F_p identities into integers unless verified on actual surviving bit patterns. In particular the exact truth set for an F_p local constraint is read from at most 2^t genuine patterns, not an assumed distribution or an extension of all p-ary points to Boolean material.

This is an exact polynomial procedure for fixed t. Each genuine nonredundant affine insertion empties a chart or strictly lowers its dimension. At most 3n successful dimension-lowering insertions are needed before all three charts are stable (≤2n if only Q/F_3 used); grouped rounds only improve this. In each pass there are O(n^t) sets and at most 2^t pinned patterns, all tested by polynomial-size Gaussian elimination. The rational defining equations of an affine hull of t-dimensional cube vertices can be chosen with integer coefficients of bit size O(t log(t+1)) by minors of a {0,±1} difference matrix; clearing a denominator in this bounded local operation does not cause repeated coefficient swell. Even if field-specific equations were originally supplied, their initial encoding length is included in the runtime. Exact projection computation and deciding implication by rank/feasibility have polynomial bit complexity. The physical size and objective have not changed; these are necessary equations, not a replacement of arbitrary original physical violations by unweighted new rows.

At a stable chart, each local projection A_f|_I equals aff_f(P_I). Proof: latter is a subset of former, as projection is an affine subspace containing P_I. A strict inclusion would have supplied a new independent equation. Thus every affine projection on ≤t coordinates is spanned by actually jointly admitted local Boolean patterns. This is only consistency of small projections, not global Boolean consistency.

## 2. Specialized ternary rule and cross-field conversion

Pins and signed aliases are mechanically identified as special cases. If all admitted bit patterns fix x_i, add that integer pin. If the admitted two-coordinate patterns have both phases of both variables and are a proper subset of a line, their two patterns must be (0,0),(1,1) or (0,1),(1,0), giving x_i=x_j or x_i+x_j=1. (If the local set has ≥3 distinct Boolean pair patterns it spans the plane over each of Q,F_2,F_3.) Any pair affine dependency, in either field, at a stable feasible chart of unpinned representatives therefore gives such an alias, and alias contraction can be applied with exact lifting. Use the original variables or complement substitutions with integer coefficients; no nonphysical root coordinate is treated as an independent observed bit. All original rows stay checkable after substitution.

After pins and aliases, every remaining pair of distinct Boolean representative coordinates is independent in each field. Consider three distinct representatives. If their F_3 affine projection has rank two, its unique normal has three nonzero coefficients, each ±1 in F_3; otherwise there is a pair or unary dependency. By possibly complementing each corresponding bit, its equation becomes:

    l_1+l_2+l_3 ≡ c (mod 3),    l_i∈{x_i,1−x_i}.

Each l_i is a true binary literal value. Three actual bits have integer sum in {0,1,2,3}. Therefore:

* c=0: possible integer sums 0 and 3 only, i.e. (l_1,l_2,l_3)=(0,0,0) or (1,1,1). The true Boolean relation forces l_1=l_2=l_3, two integer signed aliases. This cannot survive a completed pair-independent saturation.
* c=1: sum 1 exactly, a new genuine signed exact-one row if not already implied over Q.
* c=2: sum 2 exactly, equivalently the complements sum 1. Again a genuine signed exact-one row.

The c=0 branch is especially important: the F_3 relation describes a rank-two ternary plane, but its actual binary part is a rank-one line over Q (and over F_3 itself!). It can strictly reduce the rational chart dimension even when the original rational projection is a completely free rank-three cube. Imposing only F_3/GF3 rank or reducing Q equations prime-wise without inspecting bit patterns misses this effect.

Conversely, a rank-two Q projection on pair-independent bits has a plane with all three coefficients nonzero. Its cube intersection has at most three points: any two points at Hamming distance one imply a zero coefficient; two opposite cube points at distance three exclude every third point, because a third point is adjacent to one of them. Therefore ≥3 cube points must have pairwise distance two and belong to the same parity class. A parity class has four cube vertices forming an affinely independent tetrahedron over Q, so at most three lie on a plane. Three of a parity class become the three singleton-one vectors upon XOR-complementing coordinates to map its missing fourth vertex to (1,1,1). Their affine hull is exactly a signed exact-one plane. If ≤2 actual patterns survive, then some coordinate pins or signed aliases follow; a completed saturation on pair-independent unpinned bits disallows this. Consequently a surviving rank-two rational triple after saturation is a verified signed exact-one equation with all coefficients ±1, which transfers to F_3 and F_2 via integer lifting.

In F_2, a rank-two projection under pair independence is parity of the three coordinates. Its parity class has four Boolean points, with no general integer count equation on all four. If a joint other-field menu removes a point, the remaining three (or fewer) give the rational hull implication just described. In general field-specific F_2 equations are retained only modulo two. This is the reason to use the simultaneous actual-pattern intersection rather than to assert that every congruence has an integer lift. The same general local hull procedure can accommodate additional fixed finite fields, with the sum of their dimensions in the termination bound. The particularly simple exact count lifting above uses precisely modulus three and three bits.

## 3. Terminal virtual design consequences

On the stable unpinned and alias-contracted representatives, every triple is either pair-independent and rank three over both Q/F_3, or has a common signed exact-one plane over both fields. Indeed, rank-two F_3 implies the signed integer plane over Q unless pins/aliases were forced; rank-two Q implies the same integer plane over F_3. Rank at most one is ruled out by pair independence. A signed exact-one plane on three independent pairs is uniquely determined by its three actual cube points. A remaining F_2-only parity plane is possible and must not be conflated with a signed exact-one.

Record each distinct actual virtual signed exact-one equation once, on its triple of representatives; opposite signs and constants are part of the equation. The collection is a linear hypergraph: two distinct triple supports cannot share two representatives. Here is a direct proof. Normalize each equation as three signed literals summing to one. If two equations on shared (a,b) have the same relative signs on a,b, orient their signed normals so the pair coefficients agree (possibly negate one equation). Subtraction leaves a signed binary linear relation between the two remaining representatives c,d, imposing a pin/alias or contradiction after the exact local cube-hull test, incompatible with distinct free representatives. If the two equations have opposite relative signs on a,b, orient so coefficients on a agree, on b opposite. Add/subtract to cancel a, giving a relation on b,c,d with coefficient magnitudes (2,1,1). A dependent free triple after stable local closure must be a signed exact-one plane with coefficient magnitudes (1,1,1), as proved in §2. The (2,1,1) relation cannot define that plane; if it further lowers the rank it violates pair independence. Thus sharing a pair is impossible. On the same triple support two distinct equations either have the same plane and hence represent the same relation, or intersect in lower rank (forcing an alias/pin). This proves the exact stable linear incidence property. 

This strengthens the earlier real-only projection/design acquisition: F_3 and F_2 can create new *actual integer* rows and aliases before the linear design rank bound is applied. For clarity, the following elementary dimension estimate follows directly, without a design-matrix external theorem. Let H be the number of distinct virtual signed exact-one triples and degree d_v the number of these triples containing v. M is their H×n signed normal matrix. For a positive integer D, let T={v:d_v≥D}, L=complement, and normalize each column on T by 1/√d_v. The Gram G of these normalized high-degree columns has diagonal1; due to linearity, for u≠v its entry is either zero or ±1/√(d_ud_v). For each u∈T at most 2d_u distinct v meet it, so sum_{v≠u} G_uv² ≤ 2/D. By Cauchy on the nonnegative eigenvalues of G, rank(M_T)≥|T|/(1+2/D). Since the rational chart is contained in these H affine equations, its dimension is at most n−rank(M), hence

    dim(A_Q) ≤ |L| + 2|T|/(D+2).

One can also use |T|≤3H/D to obtain a bound involving H. This is a measured density certificate, not a generic small dimension: a sparse linear hypergraph can have large dimension and all these local conditions are necessary only. In particular no inference of polynomial/QP solution follows for a general cubic regular graph merely because cross-field saturation is polynomial.

## 4. Strict actual proper open region and full cubic carrier

The following actual proper positive rows on variables 0,...,16 are the fixed witness (row order matters only for the certificate):

    [0,1,2], [0,3,4], [5,1,2], [5,3,4],
    [9,12,7], [11,7,8], [13,7,8], [6,10,12],
    [11,6,8], [11,0,10], [5,9,13], [9,13,6],
    [4,1,14], [10,3,15], [12,2,16].

The fourteen variables 0,...,13 each have actual incidence degree three; the three ports 14,15,16 each have degree one. Every row has three distinct actual variables, all rows distinct, and the incidence graph connected. This proves an open physical exact-one region, not merely a synthetic virtual equation. Exact real rank is 13, dimension4; real port projection has full dimension3. The three true Boolean words are:
 
    00101000111000000
    01010000000111000
    10000111000000111

The first two have ports 000, the third ports111 (strings in variable-ID order). Sum all 15 actual equations modulo3. Internal degree3 contributions vanish, each port has coefficient1 and RHS15≡0. Hence ports sum0 mod3 and, since bits, are equal. Lift to the two true integer equations x_14=x_15=x_16. Added real chart dimension drops from4 to2.

The strict feature is stronger than simply comparing full rank: **every unary, binary and ternary Q affine projection was already the affine hull of its own Boolean points**, so even a full exact Q-only local cube-hull saturation cannot acquire *any* new equation. The histogram of (arity, Q projected rank, number of Boolean points, Q affine dimension of the Boolean points, multiplicity) is

    1,1,2,1,17
    2,1,2,1,12
    2,2,4,2,124
    3,1,2,1,6
    3,2,3,2,51
    3,2,4,2,162
    3,3,8,3,461.

This finite verification uses exact rational elimination of the actual incidence matrix, then all local coordinate subsets of size at most three, all corresponding 0/1 patterns, and an affine hull rank over Q. No numerical tolerance or inference from a hidden target. The GF_3 actual coefficient rank13 equals augmented rank13; its dimension4 by itself does not reveal the missing real relations without the projected local cube rule.

A full native cubic completion is deterministic: take three disjoint copies of the fourteen internal variables, share exactly the three ports, and retain all 15 rows per copy. In copy c=0,1,2, replace internal variable v<14 by 14c+v, and port v≥14 by 42+v−14. This produces 45 variables and 45 genuine proper distinct rows, all variables degree3, connected because the three connected copies share the same ports. It is a true positive exactly-three-row native inventory. No auxiliary label interpreted as a physical variable, no splitting of original incidence rows. Independent exact verification on this fixed 45×45 incidence gives:

* Real coefficient rank39, dimension6. Port projection onto 42,43,44 has rank3.
* GF_3 coefficient and augmented rank37, dimension8.
* Every unary/pair/triple rational affine projection already equals the full Q affine hull of its own actual Boolean patterns. The exact full histogram in the same convention is

      1,1,2,1,45
      2,1,2,1,84
      2,2,4,2,906
      3,1,2,1,226
      3,2,3,2,417
      3,2,4,2,2934
      3,3,8,3,10613.

  These account for all 45+990+14190 tested subsets. In particular the real-only local saturation has no first step at all, even before contraction, hence cannot proceed to any second step.
* Sum the 15 actual rows of **only one** copy modulo3. Its private internal variables have degree3 within the copy, the three shared ports have degree1 within that row subset (their full physical degree is still3). The same identity gives x_42+x_43+x_44≡0 mod3. True bit profiles are therefore 000 or111. The two lifted real aliases strictly lower real dimension6→4. No auxiliary zero or field equation has been assumed to be a physical row.
* Exact enumeration of the 2^6 assignments to the real chart's free-coordinate bits gives nine actual satisfying words, projected port profiles precisely 000 and111. This agrees independently with the open module: 000 admits two private words per copy, hence 2^3=8 full words; 111 admits one per copy, hence one more. Each has physical weight exactly 45/3=15 from the actual incidence count. The control is a genuine YES example, not a gap-NO example or a girth benchmark.

The open witness was found in a predeclared bounded existence search (seed20261227, cap2000, first witness at trial1935; 378 proper candidates, 377 connected, 170 with full initial real port rank, one first stable full-port witness). The search was for a counterexample to equivalence of the two closure methods, not an average-case experiment. The full 45-row completion was the single analytically determined three-copy construction, with no further search, no parameter tuning. The exact fixed replay is sufficient to verify the mathematical existence claims independently of the search. No claim of minimality.

## 5. Exact replay and boundaries

The accompanying immutable fixed inputs and Python/SymPy/Fraction exact verification are:

* c7-native-cross-field-real-GF3-strict-local-closure-17-open-45-cubic-20261227-data.json
* c7-native-cross-field-real-GF3-strict-local-closure-17-open-45-cubic-20261227-replay.py

The replay checks proper rows, distinctness, actual degrees, connectivity, Q chart dimension and port projection, all rational local cube hulls with exact rank comparison, GF_3 coefficient and augmented rank, sum-of-actual-copy-rows certificate, strict real rank drop after lifting, and every true global Boolean word by enumerating actual free-variable bits. It uses no target data to compute any projection or rank. The actual full-cubic witness is strict even against a real-only algorithm imposing the entire local cube hull at arity ≤3, not merely individual pin and alias tests. The assertion is not about stronger real methods (larger projections, nonlinear elimination, exact SAT search), which may also recover these aliases. It is not an unrestricted algorithmic lower bound.

This extends the prior actual real-affine virtual signed exact-one design closure theorem; finite-field and real closure ingredients are standard mathematical operations. The strict advance is their mutually strengthening **verified integer lifting on the same actual small binary projection**, plus a full proper connected cubic witness where all unary/binary/ternary real hull tests stall. NAV and B4 confirmed no identical prior mechanism in their lanes; independent proof audit requested. Nothing establishes a universal favorable rank/density, exact solution acquisition, gap-preserving reduction to a uniformly easy chart, or NP⊆BPP. Near-exact targets generally need not obey all new equalities; one cannot use the new constraints as a near objective-preserving retraction without a separate physical proof-load/robustness certificate.
