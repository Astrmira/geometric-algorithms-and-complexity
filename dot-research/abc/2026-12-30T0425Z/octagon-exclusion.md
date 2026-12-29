# Irredundant O=2,M=1,S=3 octagons are impossible

## Theorem

In a normalized actual plane signed B5 clique, a reduced long face with exactly O=2 old corners, M=1 matching side, S=3 suppressed old sides and no auxiliary joining bridge side cannot occur if its old boundary contacts are semantically irredundant. Combining with b5-two-old-long-face-gap-refinement, this excludes the sole remaining m=9,D=1 general K17 profile. In any maximum-m D=0 realization it likewise excludes every such octagon, independent of paid-pair budget.

The proof uses the eight-variable local gap refinement only to select the sole remaining gap shape. The contradiction for that shape is a direct signed route obstruction, with no further finite search or abstract graph realization assumption.

## 1. The forced shape

By b5-two-old-long-face-gap-refinement, the only surviving gap pattern for S=3 is SMSS|empty. Write the actual cycle in order

    A -- a -- p -- q -- s -- b -- B -- v -- A,

where the S edges are a--p,q--s,s--b, and p--q is an actual matching edge. The remaining old A contacts a,v, and B contacts b,v. The six actual hidden pole positions are distinct by the same refinement note, although other pairs of those poles may be matched.

Throughout, x-negative means the required negative state at actual pole x. A comparison wire between actual poles x,y forbids x-positive and y-positive simultaneously. Consequently when x-positive is forced, such a wire forces y-negative.

The adjacent S words q--s,s--b are disjoint and share the s-negative requirement; their outer negatives q-negative,b-negative must therefore be incompatible by pair consistency. Their actual hidden conflict route cannot be wholly exterior to this octagonal face. This is the two-S exterior lemma (b5-general-five-halves Section 2B, applied at the b end adjoining old B): if it were exterior, no exterior incompatibility route from middle s-negative to any boundary negative could exist, since exterior alternating routes would force s-negative incompatible with q-negative or b-negative (both feasible pairs). The S word s--b and old B share b-negative, hence there is a conflict from s-negative to one of B's actual requirements. It would have to be exterior because any first interior comparator supplies an exterior prefix to a boundary pole, just excluded. Appending its last direct contact to B yields an exterior alternating route with the hypothetical outer q--b route. They cannot intersect because s-negative is compatible with both q-negative and b-negative. This gives a Jordan contradiction. Thus every actual outer q--b conflict route enters the open octagonal face.

## 2. No effective comparator from p into the octagon

By disjointness of A from S(a,p), and A's a-negative requirement, A forces p-positive, equivalently q-negative. Then disjointness of A from S(q,s) forces s-positive. The outer incompatibility q-negative,b-negative also forces b-positive throughout A. Therefore A is a nonempty word with all three poles p,s,b positive, making actual comparisons p--s and p--b impossible anywhere.

The other possible effective comparators from p into the open octagonal face would end at a or v. (An edge to q is a tautological comparator across an opposite matched pair, omitted by normalization; a loop is forbidden; the remaining hidden physical boundary vertices are s,b already excluded. Q contains all actual hidden poles, so no comparator can have a hidden endpoint in the open face.)

We show a p--a or p--v comparison would make A's corresponding boundary C contact redundant. Since A forces p-positive, pair consistency supplies some direct requirement r-negative of A incompatible with p-negative. This is not a-negative, because the S(a,p) word makes their pair feasible. It is not v-negative either: B requires v-negative and b-negative, and the latter forces q-positive=p-negative by outer incompatibility. Thus B gives an actual witness to v-negative and p-negative together. Consequently r is some other direct requirement of A, distinct from both a,v. After deleting either a or v from A's word the remaining r-negative still forces p-positive. An actual comparator p--a then automatically forces a-negative, or a comparator p--v automatically forces v-negative. In either case deleting the corresponding direct C contact would leave the entire nonempty word trace unchanged. This contradicts the required contact-irredundancy.

Thus there is no effective comparator from p into the face interior.

## 3. The outer conflict must enter through p

Take an actual simple hidden-only conflict route for q-negative,b-negative. By Section 1 it enters the open face. Its first interior comparator must start from some actual hidden boundary pole h. Truncating the preceding exterior prefix at h gives an exterior conflict between q-negative and h-negative (the standard first-interior prefix rule). The boundary negatives at a and v are compatible with q-negative by A; s-negative is compatible by the S(q,s) word; q-negative is individually feasible. The boundary b-negative incompatibility has just been shown nonexterior. Therefore the only remaining possible h is p (whose negative is the opposite of q-negative). But Section 2 excluded every effective interior comparator starting there. Contradiction.

This argument is unaffected by additional matching identifications among the other physical boundary positions: it uses actual requirements and their witnessed compatibility, not an assumption of six distinct paid coordinates.

## 4. Consequences for the current eight-pair frontier

For the remaining m=9,D=1 K17 profile with this sole octagonal long face, all boundary C contacts are irredundant because a redundant deletion at degree three increases m, and at degree four decreases D, merging the sole long face with another face along a nonbridge edge (the two old occurrences are distinct, as established in the gap refinement). Such a deletion cannot create an all-C hexagon, thus retains saturation vacuously and contradicts minimum D. No paid-pair reduction is possible by c(7)=14. This supplies the precise assumption of the theorem.

In combination with b5-t8-k17-m9-degree4-hexagon-reduction all five m=9,D=1 profiles are excluded. Every O=2,M=1,S=3 octagon in D=0 maximum-m profiles has irredundant contacts automatically, so all such profiles at m=7,8,9 are excluded as well. This is not yet the general K17 exclusion, since other D=0 or D>0 face profiles remain.

