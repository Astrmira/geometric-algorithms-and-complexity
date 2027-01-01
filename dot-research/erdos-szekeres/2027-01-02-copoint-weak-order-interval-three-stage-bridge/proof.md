# Weak-order interval / three-stage sorting-network bridge for the copoint count conjecture

**Status: exact combinatorial reformulation for the larger pairwise-consistent rank language; new strong conjectures and finite evidence, not an unrestricted ES theorem.** Actual normalized tropical ranks inject into weak-order intervals, but the earlier infinite minimal switching-trade obstruction proves the inclusion is strict and cannot be recognized by a finite forbidden-subpattern basis. The formulation below preserves the exact inflated role-count operation and threshold oracle on the larger abstract class, even when a=b+c is impossible.

## 1. Exact weak-order interval correspondence

Relabel roots in the increasing a order, identifying the natural order with the identity permutation. Let b denote the permutation listing roots in increasing b rank, c the increasing c rank, and let p be the reversal of that c order. Under the inversion convention Inv(σ)={(i,j):i<j but j precedes i in σ}, the weak order is inclusion of inversion sets. The condition that no a-oriented pair is reversed in both b and c is exactly
   Inv(b)⊂eq Inv(p),
because the inversion set of a reversed order is the complement of the original inversion set. Hence every pairwise-consistent rank triple is exactly a weak-order interval [b,p], and conversely every such interval supplies a pairwise-consistent rank triple by reversing its upper endpoint order. The convention here uses inversions of the **order of the labels**, not positional inversions of its inverse word; it is the usual weak order after the appropriate naming convention.

The common-order poset P of the two linear orders b,p has a comparable pair exactly when those orders agree. Its linear extensions are precisely the permutations σ with Inv(b)⊂eq Inv(σ)⊂eq Inv(p): every inversion forced by both orders is required, every non-inversion forced by both is required, and conversely these are exactly the pairwise comparabilities defining P. This is the standard weak-order interval poset (WOIP) construction, studied for example in G. Chatel, V. Pilaud and V. Pons, *The weak order on integer posets*, Algebraic Combinatorics 2(1), 2019, DOI 10.5802/alco.36, https://arxiv.org/abs/1701.07995 .

For any natural pair i<j the three types are unambiguous:
- **omitted role2** iff the pair is in Inv(b), equivalently both b,p order it in reversed natural orientation;
- **omitted role1** iff the pair is in Inv(p) minus Inv(b), equivalently b orders it naturally and p reverses it, so they are incomparable in P;
- **omitted role0** iff the pair is outside Inv(p), equivalently both orders put it in natural orientation.

In particular same-role cliques in the inflated graph become respectively (role0) comparable chains in natural-label increasing orientation, (role1) antichains of P, and (role2) comparable chains in decreasing natural-label orientation. This exact three-way classification uses no additive coordinate values.

## 2. Exact abstract macro and threshold formula

Define the abstract directed class matrix for a consistent rank triple by the following table on i<j:
   if b_i<b_j and c_i>c_j: C[i,j]=1, C[j,i]=2 (omitted0);
   if b_i<b_j and c_i<c_j: C[i,j]=0, C[j,i]=2 (omitted1);
   if b_i>b_j and c_i<c_j: C[i,j]=0, C[j,i]=1 (omitted2).
The fourth sign case is the excluded common inversion. Whenever the orders originate from actual roots z=(a,b,0), c=a−b, this table is exactly the max/min coordinate difference class. For the nonadditive patterns it defines a genuine abstract combinatorial model and must not be called a physically realized stock.

The inflated copy compatibility rule is unchanged: distinct roots x,y permit copies (x,r),(y,s) exactly when C[x,y]≠r and C[y,x]≠s, and all different role copies of one root are mutually compatible. Directly checking the three rows of the table gives the previous cross-role comparison conditions
   a_2≤a_0, b_2≤b_1, c_1≤c_0,
where numbers denote the copy role. For example a role2 copy earlier in a and role0 later always avoid their incompatible directed classes, whereas in the reverse ordering one of the two classes forbids them. The other two equivalences follow by inspecting b or c in the same three cases. Thus the exact threshold characterization, including same-root equality and empty-chain thresholds, is valid solely from the three strict orders. Role0 uses increasing a/decreasing c with a,c both above thresholds; role1 increasing b,c with b above and c below thresholds; role2 decreasing b/increasing a with b,a below thresholds. The semi-local LCS sparse partial-permutation proof uses only those rank permutations and applies unchanged. Enumerating its compressed threshold triples and taking their downward closure gives every actual abstract feasible role-count vector, not merely the maximum total count.

Likewise the exact arbitrary downward-child macro operator
   F_C(D)=⋃_{S} Σ_{i∈S}[D_i∩Face_{ {C[i,j]:j∈S minus {i}} }]
is well-defined for every interval model. A substitution that replaces each macro label by an internal consistent rank triple in a contiguous block in each of its three rank orders stays pairwise consistent: all within-child differences use its own orders, all between-child rank signs are exactly those of the macro. Thus face-union associativity and abstract rank substitution remain exact even when the macro order interval has no additive realization.

## 3. Three-stage reduced sorting-network bridge

Let w0 be the reversal of the natural a order. The weak-order chain
   id ≤ b ≤ p ≤ w0
can be represented by successive adjacent inversion-adding swaps, in three stages. To see existence directly when Inv(σ)⊂eq Inv(τ), scan the desired order τ from its first unsorted target label, move that label leftward by adjacent swaps over the preceding remaining labels, and repeat. Every swapped pair was ordered naturally in σ's current order and reversed in the desired order; if it were inverted before and natural in the target, inversion inclusion would fail. Thus swaps add exactly the inversions needed, never undo an existing one. Each unordered pair is swapped exactly once over the full chain from id to w0.

Hence every wire pair has a unique crossing stage:
  stage id→b is omitted2,
  stage b→p is omitted1,
  stage p→w0 is omitted0.
A pure role clique is exactly a subset of wires whose relative order fully reverses within its stage, i.e. a decreasing subsequence of the corresponding relative permutation. Role threshold restrictions are also boundary restrictions on the same diagram:
- stage1 (role2): both label endpoints are in prefixes of a and b;
- stage2 (role1): endpoints are in suffixes of b and p (because c is the reversal of p);
- stage3 (role0): endpoints are in prefixes of p and w0 (because a is reversed at w0).
These are precisely the three pairwise LCS tables, with the reversal used for one direction in each role. The cross-role threshold compares their positions at the common boundaries. Thus the desired joint count region is a concrete coupled three-stage subsequence invariant of a reduced sorting network with every pair crossing in just one stage. This is not merely a metaphor comparing geometric chains and RSK.

This viewpoint suggests looking for a genuine three-factor extension of Robinson–Schensted/Greene–Kleitman, or a relation between the three semi-local LCS critical-point matrices under reduced adjacent-swap concatenation / 0-Hecke composition. Existing ordinary RSK for one permutation does not by itself give the required simultaneous threshold capacity; a new compatibility theorem would be needed.

## 4. Main new conjectures (explicitly unproved)

**Weak-order interval count-body conjecture.** For every interval [b,p] in the symmetric-group weak order, regardless of whether its associated strict additive rank pattern is physically realizable, and every assignment of arbitrary finite integer downward count bodies D_i to its labels, the exact face-union parent satisfies
   |F_C(D)^+| ≥ Σ_i |D_i^+|.
Even more strongly, there may always exist a coordinatewise-dominating injection of the disjoint tagged child positive counts into the parent. The latter would give every increasing nonseparable weighted count inequality in one theorem. Both are falsifiable by a single exact weak-order interval and body assignment, and strictly extend the corresponding physical geometric conjecture because the nonadditive minimal trade family is unbounded.

For unit child boxes, the unweighted conjecture asserts n≤|D^+| for every such interval, where D is the exact inflated role-count set of its three-stage wiring. Since every strictly positive triple has sum at most the maximum inflated clique G, it would give n≤binom(G,3) for this whole abstract class. Specializing to true tropical stocks would settle the proposed leading cubic count bound for arbitrary three-anchor exactly-three-copoint geometry without any need to solve the additive-rank realization problem. A much more concrete algorithmic target is a three-stage growth-diagram or tableau map constructing an n-point order ideal of feasible count triples, analogous in output (not known mechanism) to the classical two-order rank or RSK constructions.

The potential failure mechanism is equally meaningful: nonadditive rank obstructions might permit count-body collisions that cannot occur under actual additive coordinates. Finding a counterexample to the interval conjecture while the true-geometry conjecture remains plausible would isolate a new use of geometric feasibility in the cardinality proof. The infinite minimal nonadditive trades show that this distinction could not be eliminated by checking a finite list of pattern obstructions.

This conjecture is separate from the already-proved impossibility of universally obtaining full subparent-volume superadditivity by some adaptive binary partition, and from the false requirement that each input need move upwards in at most one coordinate in a dominating map.

## 5. Independent exact finite probes of the stronger conjecture

The minimal nonadditive six-root pair has induced class matrix recorded in check-six-bodies.js. Its unit-box parent count region is exactly the box (2,2,2), with 8 positive counts for 6 roots. A deterministic 20,000-family arbitrary finite downset sweep, including highly anisotropic endpoints up to powers of 2^11, computes the full exact face-union operator by explicit subset enumeration and finds no positive-count counterexample. This is evidence only.

The independent larger check-trades.js builds all 25 deterministic minimal nonadditive trade patterns of sizes 6,10,...,102 from the proved gluing construction. It works directly with their abstract order lists, never with fictitious additive coordinates. It verifies all unit-child exact count regions by the sparse LCS oracle (for n=102 the positive count is 1,532, G=30). For each target it then performs four anisotropic actual-box substitutions and four random actual geometric inner-child substitutions, concatenating each child's genuine three coordinate orders according to the abstract macro orders. It independently computes each child count and the full substituted abstract count region from the orders. This is a valid exact test of face-union superadditivity for those child assignments by the substitution identity in §2, without enumerating exponentially many macro subsets and without claiming the larger rank stock is physically realizable. Across the 200 such controls, up to 1,784 inner labels, 29,906,135 compressed threshold triples were evaluated (including the unit cases); every positive-count comparison passes, the smallest additional positive-count surplus among substituted stocks being 41. The child choices cover actual boxes and actual finite rank-derived count sets, not arbitrary downsets at the large sizes.

Run node check-six-bodies.js and node check-trades.js, comparing the corresponding control JSON. The exact finite controls do not prove either interval conjecture. Their value is that the abstract generalization is compatible with the most basic and then an unbounded family of true additive-realization obstructions despite this sharp distinction in underlying geometry.
