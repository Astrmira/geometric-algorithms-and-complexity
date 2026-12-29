# Irredundant O=2,M=1,S=4 nonagons force a semantic double-fiber reduction

## Theorem

In a normalized actual plane arbitrary-signed B5 clique, suppose a reduced face with O=2 remaining old corners, one M side, S=4 suppressed-old sides, and no auxiliary bridge has semantically irredundant old boundary contacts. Then the clique contains two degree-two old words whose union is the entire feasible fiber of a single actual pole-negative requirement. Deleting those two olds and fixing the opposite sign safely eliminates at least one paid pair while preserving the other old traces and planar realization.

In particular no such face occurs in a maximum-m D=0 K17 realization on eight pairs: the reduction would leave fifteen olds on at most seven pairs, contradicting c(7)=14. The same is true in any minimal-budget counterexample to the conjecture c(t)=2t. This generalizes the ordinary adjacent double-word normalization to semantic opposite signs, which need not be actual matched poles.

## 1. The physically necessary gap shape

By b5-two-old-long-face-gap-refinement, the only surviving necessary local gap pattern for S=4 with irredundant boundary contacts is SSMSS|empty. Write the actual boundary order

    A -- a -- r -- p -- q -- s -- b -- B -- v -- A,

with S sides a--r,r--p,q--s,s--b, and actual matching pair p--q. The remaining older words A,B have respective boundary contacts a,v and b,v. The left double-S run forces a-negative incompatible with p-negative, since its two S words meet at r; the right double-S run likewise forces q-negative incompatible with b-negative. Hence a-negative implies q-negative, and b-negative implies p-negative. These are actual full-bank implications, not merely conditions on traces.

A requires a-negative, thus p-positive (=q-negative). By disjointness from S(a,r) and S(q,s), A also forces r-positive and s-positive; by q/b incompatibility it forces b-positive. B similarly forces q-positive, and s-positive by S(s,b) and r-positive by S(r,p). In particular p,r,s,b are all positive throughout the nonempty A trace.

The actual outer q-negative,b-negative conflict cannot be exterior to the nonagon, by the same right-double-S exterior lemma used in b5-two-old-octagon-exclusion Section 1, at the b endpoint adjoining B. Thus it must enter the open face. Its first interior comparator begins at a boundary actual hidden pole h, with preceding exterior prefix giving incompatible q-negative,h-negative.

## 2. The comparator forcing equivalence

The preceding prefix cannot end at a or v, both compatible with q-negative in A. Nor can it end at r, because S(a,r) witnesses a-negative and r-negative together, and a-negative globally implies q-negative. It cannot end at s, by the S(q,s) witness; q itself is individually feasible; and h=b is ruled out by the double-S exterior exclusion. Hence this first interior comparator must begin at p, the actual opposite of q.

Such a comparator has its other endpoint on the face boundary because Q retains every hidden pole and the comparator cannot cross Q. Its endpoint cannot be r,s,b: A has p,r,s,b all positive, and a comparator forbids joint positivity. A p--q comparator is tautological on a matching pair and has no effect; loops are omitted. A p--v comparator is also impossible under irredundancy, because A's a-negative alone implies p-positive, which would force v-negative by that comparator, making A's boundary v contact redundant. These possibilities are exhaustive, so the actual entering comparator must be p--a.

That actual comparator forces a-negative whenever p-positive (q-negative). Together with the reverse implication from the left double-S run we obtain the exact full-bank equivalence

    a-negative iff q-negative iff NOT(p-negative).

No assumption of distinct paid coordinates among other boundary poles was needed: every excluded endpoint is excluded by an actual witness, an implication on the true bank, or irredundancy. Possible repeated physical positions do not create extra comparator endpoints and do not affect the truncation argument (the regular-neighborhood occurrence argument applies).

## 3. Semantic double-fiber elimination

The two distinct suppressed old words corresponding to S(a,r) and S(r,p) have traces

    W ∩ {a-negative, r-negative},
    W ∩ {r-negative, p-negative}.

By the proved equivalence these are precisely the two opposite p-pole choices within the entire r-negative fiber. Thus their union is the full r-negative fiber, and they are disjoint. Every other nonempty old trace lies wholly in the opposite r-positive fiber. Delete those two old vertices and condition on r-positive. At least the paid coordinate containing r is now fixed and can be deleted, along with any further globally fixed coordinates. As in the standard planar normalization, keeping only the internal comparisons of the remaining free coordinates represents exactly the conditioned bank; each retained old's projected trace remains nonempty and pairwise disjoint. All physical operations are deletions, so planarity is preserved.

This is a useful structural simplification even before applying a small-budget contradiction. More generally any two old words, of any degree, that partition the entire feasible fiber of one individually feasible sign admit the same safe deletion of two olds and at least one paid pair. The present local geometry forces such a partition in two degree-two words without requiring a and p physically matched. For K17 at t=8 the safe reduction preserves fifteen olds at budget <=7, impossible. In a minimum-paid-budget counterexample to the 2t conjecture it preserves a strict counterexample at smaller budget, also impossible.

Together with b5-two-old-octagon-exclusion, both O=2,M=1 long face types S=3 and S=4 are now excluded in every D=0 maximum-m K17 profile, and in any other such profile with old boundary contacts irredundant.

