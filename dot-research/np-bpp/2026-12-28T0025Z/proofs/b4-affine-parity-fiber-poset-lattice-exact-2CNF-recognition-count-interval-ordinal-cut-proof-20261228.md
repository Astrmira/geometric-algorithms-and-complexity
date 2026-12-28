# Affine Boolean fibers on implication posets: exact lattice criterion, exact 2CNF recognition, and count-cell ordinal cuts

Independent abstract combinatorics. This extends the verified local-chain readout result to a complete characterization for a single affine GF2 readout fiber in a fixed gauge-submodular implication-poset chart. One fiber may preserve the actual lattice even when the support is not a chain, and we characterize it exactly. Separately, for arbitrary hard 2CNF, whether a single parity fiber remains 2CNF can be recognized/acquired in polynomial time using actual forced/alias structure. We also give an exact count-interval lattice criterion relevant to count-cell conjunctions. No general affine-system solver or favorable refinement assumption.

## 1. Actual poset chart and selected parity support

Fix a nonempty hard 2CNF feasible domain with unary/pair objective. As in the earlier exact global gauge theorem, substitute forced variables, quotient signed aliases, and assume a verified successful coordinate gauge. In this gauge the actual hard domain is exactly the lattice of upsets of a finite implication poset P on its free distinct representative bits. The actual extended objective is submodular on that lattice. We work in this SAME fixed gauge for the lattice-preservation criterion. A separate method below can seek another gauge if a fiber stays hard 2CNF.

Any affine GF2 readout on the original bits, after forced/alias substitution and applying the gauge, is

    h(U) = c XOR (|U∩S| mod 2),

where U⊂P is the actual upset (its 1-bits), c∈{0,1} is a constant, and S⊂P is the support of selected representative bits (repeated contributions cancel mod 2). Its fiber at b is

    D_b = {U upset of P : h(U)=b}.

If S=∅ the readout is constant. Otherwise both parity values occur: for any selected element u, its strict successor upset and that upset with u added differ by one selected bit. Empty fibers are genuinely infeasible and may be ignored.

The question of preserving submodularity in the original gauge is precisely whether D_b is closed under intersection and union. If closed, the original objective inequality holds on the restricted lattice and the extended fiber objective is submodular. If not closed, some pair of finite feasible words has infinite meet or join in the restricted objective, so the original-gauge extended function cannot be submodular. Thus the domain criterion is necessary and sufficient for this fixed-gauge preservation; it is independent of the particular submodular cost values. A closed Boolean sublattice is also hard 2CNF (closure under majority follows by writing majority as the union of pairwise intersections, and actual unary/pair hull characterization then applies). We give a direct polynomial hard 2CNF acquisition method in Section 6.

## 2. Exact reduction of any parity lattice failure to two selected addable elements

For two upsets A,B in the SAME parity fiber b, the parity identity

    h(A) XOR h(B) = h(A∩B) XOR h(A∪B)

holds by counting membership (the constant cancels on both sides). Thus meet and join have the same parity. A lattice failure occurs iff BOTH have parity 1−b. Let I=A∩B. In this failure case each exclusive set A\B and B\A has an odd selected count, because h(A)=h(B)=b differs from h(I).

There is no comparability between an element of A\B and an element of B\A. Indeed if u∈A\B and v∈B\A with u≤v, upward closure of A gives v∈A, contradiction; the reverse order contradicts B closure.

Starting from I, add the elements of A\B in reverse topological order (successors first) until just BEFORE the first added selected element u∈S. This is possible because A is an upset and A\B has odd selected count, hence at least one selected element. Every prefix forms an upset together with I; when stopping, all strict successors of u are already present. Similarly start from I, add the elements of B\A until just before the first selected element v. Take T to be the union of the two stopped prefix upsets. It remains an upset, differs from I only by unselected elements, contains all strict successors of both u and v, and contains neither u nor v. By the cross-exclusive incomparability, u,v are incomparable selected elements. Also h(T)=h(I)=1−b. Thus they are both individually addable to a base upset of the opposite parity.

Conversely, suppose incomparable u,v∈S and an actual base upset T exist such that both are absent, every strict successor of either is present, and h(T)=1−b. Then A=T∪{u} and B=T∪{v} are actual upsets of parity b. Their meet T and join T∪{u,v} both have parity 1−b. This is an actual failure witness.

We have proved the exact equivalence:

    D_b fails the lattice property
      iff some incomparable selected u,v admit a base upset T
          of parity 1−b with both u,v individually addable.

The reduction is to single selected toggles even if the original violating upsets differ on large sets. It is not a heuristic local test.

## 3. Polynomial closed criterion using actual incomparable pairs

Fix incomparable u,v∈S. Define their forced-in and forced-out sets for a base upset as

    P⁺(u,v) = {w : u<w or v<w},
    P⁻(u,v) = {w : w≤u or w≤v}.

The first is an upset, the second a downset, and they are disjoint by incomparability. The complementary set

    R(u,v)=P\(P⁺∪P⁻)

consists precisely of elements incomparable to BOTH u and v. The full family of admissible base upsets T from Section 2 is exactly

    T=P⁺(u,v) ∪ W,

where W is any upset of the induced subposet on R(u,v). Necessity follows from the forced-in successors and from excluding u,v (which excludes their predecessors). For sufficiency, P⁺ is already upward closed; a successor of an added w∈R either remains in R or lies in P⁺, and cannot lie in P⁻ because then w would be comparable to u or v. Thus every such union is an actual admissible base.

If S∩R(u,v) is empty, every base has the single fixed parity h(P⁺). If some selected w lies in R, choose W0 to be its strict successors within R and W1=W0∪{w}; both are upsets, differing by one selected bit. Accordingly the possible base parities are BOTH 0 and 1. This explicitly constructs a witnessing base of whichever parity is required.

Combining Sections 2–3 yields the exact criterion:

**The parity fiber b preserves the lattice and the original submodular gauge iff for every incomparable selected pair u,v:**

    S∩R(u,v)=∅
    and
    c XOR (|S∩P⁺(u,v)| mod 2) = b.

There are no conditions for comparable selected pairs. All sets are actual poset comparabilities; the test takes polynomial time (direct O(|S|²·|P|) comparisons using the order relation). On failure the proof supplies actual violating upsets by the base construction, not just a parity obstruction label.

Consequences:

* BOTH parity fibers are lattices iff S is a chain (including size0/1). If any incomparable selected pair exists, its nonempty admissible base family witnesses failure of at least one fiber. This strengthens the earlier sufficient chain-readout theorem for affine readouts to an exact both-fiber necessity in a fixed implication gauge.
* If the selected induced poset has width≥3, some three selected elements are pairwise incomparable. A pair from them has a common-incomparable selected element, so BOTH fibers fail.
* For width≤2, every incomparable pair has a single fixed base parity. If there are incomparable pairs, at most one fiber can be safe. Exactly one is safe when all their base parities coincide, and neither is safe if the base parities disagree. Width≤2 by itself is NOT sufficient for even one safe fiber.
* This criterion is not a statement that a failed fiber admits no different gauge, nor necessarily that it is not 2CNF. Incomparable-pair even/odd fibers below illustrate why these distinctions matter.

Strict examples:

1. Two independent selected bits, c=0 on the full two-bit lattice. Their base P⁺ is empty, parity0. Even fiber {00,11} is a lattice (an equality alias); odd fiber {01,10} is not, although it is valid hard 2CNF and can be re-gauged by flipping one bit if its objective permits. Thus one fiber can safely condition a nonchain support.
2. Diamond poset with selected bottom p, incomparable middle u,v, and top q (all selected). The only incomparable selected pair is u,v, with selected strict-successor union {q} of parity1. The odd fiber is exactly the two nested upsets {q} and {u,v,q}, so is safe; the even fiber fails. This is a nonchain width-two support larger than a pair.
3. Selected chain u≤v plus an independent selected w, with c=0. For incomparable pair (u,w), the selected strict successors have odd count (v); for (v,w) the count is zero. Thus both parity fibers fail. In fact both fail even hard 2CNF: in ordered chain coordinates y_u≤y_v with bit w, the even fiber contains 000,011,110, whose majority 010 is odd. For odd fiber flip w in those three witnesses, similarly majority has even parity. This gives a strict width-two nonbijunctive counterexample.

An added sanity fact: safe fibers need not themselves be chains; selecting two incomparable bits with even parity while leaving other independent unselected bits gives a product lattice with an equality class and the remaining degrees of freedom. Thus the criterion truly goes beyond requiring the conditioned coordinates to be one chain.

## 4. Count intervals: exact ordinal-cut criterion and conjunction

Here is the corresponding result for a non-parity readout relevant to count-cell decompositions. In the SAME implication gauge, use the unweighted count |U∩S| of a selected subset S of poset elements. These are the gauged selected bits, not an arbitrary signed sum of raw pre-gauge bits. Let integer bounds 0≤L≤H≤|S| be given (clip out-of-range bounds or reject a genuinely empty interval). Consider

    K = {U upset of P : L≤|U∩S|≤H}.

Projection U→U∩S preserves meet and join and has image exactly the upset lattice of the induced poset P[S]. Indeed any upset T of P[S] extends to the full upset generated upward by T in P; its intersection with S is exactly T. Thus K is a sublattice iff the family of induced upsets with cardinalities in [L,H] is a sublattice. Necessity follows by projecting witnesses for two such selected upsets; sufficiency by taking the inverse image under this meet/join projection.

All integer cardinalities from 0 to |S| are realized in a finite poset via a linear extension. A finite family of upsets with size in [L,H] is a sublattice iff its size-L level AND its size-H level each contain a UNIQUE upset.

Necessity: two distinct upsets of size L have intersection of strictly smaller size, outside the count interval. Likewise two distinct size-H upsets have union of strictly larger size. For L=0 or H=|S| the respective boundary is naturally unique. Sufficiency: let A be the unique size-L upset and B the unique size-H upset. From any allowed upset T, repeatedly removing a minimal included element gives a nested upset of size L, hence A⊂T. Repeatedly adding a maximal excluded element gives an upset of size H, hence T⊂B. Thus the family is EXACTLY the lattice interval

    {T upset of P[S] : A⊂T⊂B},

where inclusions are non-strict. Conversely every such upset has cardinality in range. In particular the original full count cell K is exactly the old domain plus coordinate pins making every selected element of A true and every selected element outside B false. This is stronger than saying just sublattice: individually safe count intervals introduce no further nonlinear restriction.

**Ordinal cut recognition.** A size-k upset level of a finite poset is unique iff there is an actual upset T of size k such that EVERY excluded element lies below EVERY included element (the trivial empty/full cuts allowed). Proof: every upset is the suffix of some linear extension (its complement is a downset, so concatenate linear extensions). If the size-k suffix is unique, all linear extensions put every excluded element before every included one. In a finite poset, that precedence in ALL linear extensions is exactly the poset comparison: if two elements are incomparable, adjoining the reverse precedence remains acyclic and has a linear extension; if comparable in the opposite direction, none has the required precedence. Conversely the all-cross comparisons force the same suffix in every extension, so it is the unique size-k upset. Compute a single linear extension of P[S], take its size-k suffix and test these actual cross comparisons. This gives a polynomial uniqueness/ordinal-cut test with no enumeration of other upsets.

Exact count L=H is the special case: lattice iff the selected size-level is unique, then every selected bit is forced. A full chain has unique every size level; nonchains may have separated safe boundary levels. Example selected diamond: size1 unique {top}, size2 nonunique, size3 unique {u,v,top}; interval [1,3] is safe despite width2, exactly pins top1 bottom0, while exact count2 unsafe.

**Conjunction connection.** Any collection of these individually verified safe count intervals, on any subsets S in the SAME actual gauge/poset, intersects to just a union of their coordinate pins. Thus the conjunction preserves lattice/submodularity and hard 2CNF even without a laminar assumption; inconsistency is genuine hard infeasibility. Because they are actual coordinate pins, the earlier force-closure/strong-modulator monotonicity also applies (substitute fixed values in the actual chart). The converse is not asserted: an intersection of individually unsafe count cells might accidentally become safe, e.g. an unsafe exact-one on two independent bits combined with a pin to one of them yields a singleton. C3's adjacent laminar integral count-cell exchange/matroid-base theorem concerns a different structural class, not this exact ordinal-cut lattice recognition. This result provides a complementary submodular-preservation condition for count-cell conjunctions, not a general matroid or weighted-count theorem. Weighted/signed count intervals outside these unit gauged counts are not included.

## 5. Full GF2 affine hull of a force/alias-free hard 2CNF chart

We next drop the assumption of an existing lattice gauge and study a SINGLE affine parity fiber on any satisfiable hard 2CNF. The earlier free-readout result implies a useful exact linear-algebra theorem:

**After substituting all actual fixed bits and quotienting all exact equality/anti aliases of a satisfiable 2CNF domain, its GF2 affine hull is the FULL cube in the remaining free representative coordinates.**

Proof: if its affine hull is proper, some nonzero affine GF2 equation is constant on the domain. Choose a variable v with nonzero coefficient. Then v is uniquely determined on the projection to all remaining variables by solving that parity equation. The projection is hard 2CNF by the earlier actual partial-menu extension lemma. The original reduced domain is therefore the retained deterministic graph of a Boolean readout v over a hard 2CNF domain.

Recall the short exact retained-graph proof. In any 2CNF defining this graph, the clauses r∨ℓ form a conjunction A needed for r=0, and the clauses ¬r∨ℓ form a conjunction B needed for r=1. On the actual projection all old-only clauses hold. If r is nonconstant, A and B are individually feasible but A∪B infeasible, since otherwise both r values would extend one old word. Partial pin compatibility for 2CNF implies some α∈A and β∈B incompatible. All r=0 words make α true, all r=1 words make incompatible β true and hence α false. Thus r equals a literal of one remaining coordinate (up to complement), or is constant in the constant case. Both conclusions contradict the free/signed-alias quotient for v. Therefore no nontrivial constant parity exists, proving the full affine hull statement.

This proof is independent of any coordinate gauge and needs no enumeration of satisfying words. In particular every affine parity query has exact feasibility test on a hard 2CNF:

1. check hard satisfiability;
2. acquire actual forced bits and signed aliases by unary/pair pin tests;
3. substitute them into the affine readout, canceling equal representative coefficients over GF2;
4. if all free coefficients cancel, the readout has its resulting constant value; otherwise the full affine hull proof implies it is nonconstant, so BOTH binary values occur.

The test is polynomial. It also constructs a true witness to a feasible requested parity by self-reduction: pin one free original coordinate to a value whose conditional parity-feasibility test succeeds, then continue until all coordinates fixed. At least one sign always succeeds because the current instance has a witness. This uses polynomially many actual 2SAT tests, not a general XOR-SAT oracle. For the stated single affine readout, parity feasibility and witness acquisition are exact even when its full fiber is not 2CNF.

An alternate implication-DAG single-flip connectivity proof of the full affine hull is adjacent (C7 confirmed no prior identical theorem in their work), but the retained-readout argument above is already self-contained with the exact partial compatibility lemma.

## 6. Exact polynomial recognition and acquisition of any SINGLE 2CNF parity fiber

Let D be any original hard 2CNF domain, h a specified affine GF2 readout on its actual bits, and target b. No hard lattice gauge is assumed. First apply Section 5 to determine if the requested fiber F={x∈D:h(x)=b} is nonempty. If empty, it is explicitly infeasible.

For nonempty F, acquire every ACTUAL unary and pair menu of F. For each of the O(n²) original pin patterns of size at most two, add these ordinary hard pins to D and run the exact parity feasibility test of Section 5. This tells whether that pattern extends to F, even though F may not be 2CNF. Define H to be the 2CNF whose hard constraints are the cylinder conditions of all these acquired unary and pair menus, forbidding each missing pattern.

Necessarily F⊂H. Also H⊂D, because an original violated 2CNF clause would give a unary/pair pattern absent in every F word, hence forbidden in H. We may therefore test h on the hard 2CNF H via Section 5. If no assignment in H has parity 1−b, then H⊂F and H=F: the affine fiber is hard 2CNF and H is its exact acquired formula. If the opposite value is feasible in H, a true witness x∈H\F proves the fiber is NOT hard 2CNF. Indeed any 2CNF with exactly F as its feasible set would have to be its actual unary/pair hull by the earlier partial compatibility theorem, contradicting x. This decision and exact positive formula or negative witness are polynomial in the original explicit Boolean input and n.

Consequently, for ANY given single affine readout on a hard 2CNF:
* its two fiber feasibility statuses can be decided;
* exact hard 2CNF representability of each nonempty fiber is recognizable and a positive representation is acquired;
* if acquired, substitute its actual fixed/alias quotient into the objective and apply the previous exact global gauge criterion to test whether that fiber is gauge-submodular under SOME coordinate gauge. A positive answer gives its exact mincut optimum. This may succeed even if the original-gauge lattice criterion of Sections 2–3 fails (e.g. an anti-alias), but is not guaranteed. If both feasible fibers are recognized gaugeable, their exact optima give the original optimum by taking the smaller. If one is not, no false global optimum claim follows from solving the other.

This is recognition of a structural class of fibers, not optimization of arbitrary parity-constrained weighted 2SAT domains.

## 7. Every bijunctive affine fiber is just actual pins and aliases on the old domain

A further exact consequence gives concrete chart refinement geometry beyond local chains.

Let F be a NONEMPTY single affine parity fiber of a hard 2CNF D, and assume it IS hard 2CNF. Acquire its actual forced values and all exact signed aliases. Let D' be D intersected with the ordinary unit pins and equality/anti-equality equations expressing all those actual F forced/alias relations. Then

    F = D'.

Proof: F⊂D' by construction. On F, substitute its forced bits and alias expressions into the original parity readout. Its resulting free quotient is hard 2CNF, with full GF2 affine hull by Section 5. The parity is constant b throughout that quotient, so all surviving free coefficients cancel and the resulting constant equals b. But those same substitutions are logically enforced on every D' word by definition, irrespective of any extra one-way implications. Hence every D' word already has requested parity b, so lies in F. Equality follows. There is no need to introduce independent new one-way implication clauses to describe an exactly bijunctive affine fiber: the old domain plus its newly detected coordinate pins and signed aliases suffices.

This also gives another exact recognition test using the previously acquired actual fiber unary/pair menus: extract all its forced bits and signed aliases, substitute in h, and check whether the reduced parity cancels to constant b. If so, D' above equals F and is an exact 2CNF acquisition. If not, F cannot be 2CNF by the full affine hull theorem. One can verify this alongside the pair-hull test. The actual fiber might still be nonempty and useful outside these charts; no false infeasibility claim.

In a SAME-gauge sublattice fiber of an original implication chart, these detected free aliases must be equalities rather than anti-equalities in that gauge (projection of a sublattice onto an aliased pair cannot be antidiagonal). Thus every safe parity fiber in Sections 2–3 is exactly the old implication domain plus ordinary fixed bits and equality identifications in the preserved gauge. Conversely if a nonempty affine fiber is hard 2CNF and all its detected new signed aliases are equality in that gauge, the resulting old domain with fixed bits/equalities is a sublattice, hence preserves the objective. This is an alternative chart description of the safe fibers, complementary to the direct incomparable-pair test.

The pin/alias sufficiency statement generalizes as a purely structural fact to a nonempty intersection of ANY NUMBER of affine GF2 equations with D, IF that intersection is itself hard 2CNF: each equation is constant on its full quotient affine hull, so the same actual forced/alias substitutions imply every equation on D'. The exact set equals D plus those pins/aliases. This does NOT supply a polynomial algorithm to acquire its actual menus or decide its feasibility for many coupled parity constraints; the polynomial recognition proof in Section 6 is for ONE affine readout only. A finite sequence of single-readout refinements can be recognized iteratively if each preceding fiber remains hard 2CNF. Conditioning success at each step is not assumed generically.

## 8. Fixed exhaustive finite controls

Predeclared exact replay with no tuned choices.

**Implication posets:** enumerate all labeled partial orders on n=1,2,3,4 vertices (1,3,19,219 respectively). For every selected subset S and both parity values (constant c=0 suffices, the other swaps fibers), enumerate the entire upset domain and test direct meet/join closure of the actual fiber against the criterion in Sections 2–3. For every safe nonempty fiber verify that its actual unary/pair hull equals the fiber. For every count interval 0≤L≤H≤|S|, compare direct lattice closure to unique boundary levels and verify the resulting exact pins whenever safe. For each induced selected poset and size k compare unique level to the ordinal-cut criterion.

Results:
* 7,340 parity fibers, 5,444 safe (including empty fibers), zero discrepancies.
* 23,541 count interval cells, 16,346 safe, zero discrepancies.
* 10,919 ordinal-cut level tests, all passed.
The labeled poset count totals 242.

**General hard 2CNF affine fibers:** enumerate all nonempty exact unary/pair-hull Boolean domains on n≤3 (3,15,165 domains), quotient actual forced bits and signed aliases, compute the explicit GF2 rank of differences of true residual words and verify full rank. For every selected parity support, test the exact quotient-based parity option prediction under every unary and pair assumption against direct enumeration. For every parity fiber construct its actual unary/pair hull from these options and test opposite parity in that hull, comparing predicted bijunctivity to direct exact fiber pair-hull equality.

Results:
* 183 full quotient affine rank tests, all full.
* 25,638 affine feasibility assumption queries, zero discrepancies.
* 2,772 parity fibers, 403 empty, 2,311 nonempty and bijunctive, 58 nonempty and nonbijunctive; zero recognition mismatches.

Frozen replay/result:
`b4-affine-fiber-poset-parity-count-control-20261228-replay.js`
`b4-affine-fiber-poset-parity-count-control-20261228-result.json`

These are exact finite controls of the theorem implementation and small domains; they do not assert that arbitrary fibers stay in the recognizable positive class.

## 9. Scope

Sections 2–4 concern the actual implication poset in a fixed gauge; parity support after sign substitution is exact. The criterion fully characterizes preservation of that gauge's submodular extended objective for a single parity fiber. A failed fiber may or may not admit another gauge; Section 6 recognizes its hard 2CNF status polynomially and the previous exact gauge theorem can test an acquired fiber. There is no generic guarantee of a gauge or favorable split. Count cells must be unweighted selected-bit counts in the chosen implication gauge; their exact ordinal-cut conjunction differs from arbitrary laminar weighted/exchange models. Multiple affine equations are structurally covered by the pins/aliases statement only when the fiber is already 2CNF, not by a new generic polynomial feasibility algorithm. No broad complexity inclusion is claimed.
