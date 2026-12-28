# Exact mixed-P4 tag classification for implicit rank-one/two single forbidden affine factors; global tag acquisition is ordinary 2SAT

C4–NAV, 2026-12-28. Parent approved separately from the general implicit allowed-table backend. NAV independent conceptual FULL PASS (including all-guard and no-guard corner cases, signed binary tag clauses). Pure mathematical proof and finite exhaustive small controls; no raw stocks. This gives a conditional exact polynomial strategy when these mechanically recognized tags exist; they do not always exist.

## 1. Notation and verified mixed term identities

Each Boolean factor is the complement of one affine flat: `R={x∈GF2^s : Lx≠e}`, where L is given by its binary coefficient columns c_j and has rank≤2. Absorb the actual affine offset into forbidden syndrome e. Ignore zero columns (factor independent of those coordinates; their tags are unconstrained by this owner). Assume e is attainable, so the forbidden flat is nonempty. If unattainable the factor is tautological; rank zero is constant tautology or contradiction, both preserved by any operation; semantic feasibility checks constants separately.

The tag palette P4 consists of four symmetric idempotent ternary Boolean operations: A=AND3, O=OR3, M=majority3, X=XOR3. Encode each tag by its two mixed-layer output bits (ℓ,h), respectively output on one-one and two-one inputs:
```
A=(0,0), O=(1,1), M=(0,1), X=(1,0).
```
Bit conjugacy (translate variables by 1) sends p to its dual p^d, having bits (1−h,1−ℓ); A and O swap, M and X stay. Coordinatewise preservation of R by the mixed ternary operation p means the operation sends every triple of R-tuples into R.

Use NAV's derived binary term `t(x,y)=p(x,x,p(x,y,y))`: on A/O coordinates it is the corresponding oriented meet (A order 0<1, O reverse order 1<0), while on M/X coordinates it is x (the first input). This follows by evaluating the four tags. All term operations preserve a relation whenever p does. Call A/O coordinates guards, and M/X coordinates nonguards. “Top” and “bottom” of guards refer to these oriented orders. On a fiber with fixed guards, `p(x,x,y)` retains x on M coordinates and y on X coordinates. These are the previously established NAV identities, used here on the implicit low-rank forbidden event.

## 2. Structural necessities for any nonempty forbidden flat

### 2.1 Guards with an active nonguard are fixed individually on the forbidden flat

Take any forbidden word z0 (Lz0=e). If an active guard j is bottom, flip it up to form x; if an active nonguard l exists, flip that coordinate from z0 to form y. Both x,y are allowed, since each flip changes the syndrome by its nonzero column. Their mixed t is exactly z0: guard meet restores its bottom at j, and nonguards are the first input x, unchanged from z0. Contradiction.

Therefore every active guard in any mixed guard/nonguard preserving assignment must be TOP at EVERY forbidden word. Such a coordinate is fixed individually on the entire affine forbidden fiber, equivalently its coordinate unit functional is in rowspace(L), equivalently its nonzero column is outside the span of all other columns (a coloop of the column matroid). For the equivalence, constancy on z0+kerL is exactly annihilation of kerL; a functional selecting just that coordinate exists in rowspace iff it separates c_j from span of others. A set of such coloop columns reduces rank by its cardinality when removed. In rank two with at least one active nonguard there can thus be at most one active guard. The sign of its tag is determined by its forbidden value γ: A if γ=1, O if γ=0, to make that value top.

### 2.2 M/X cannot both occur among active nonguards

Fix all guards of a forbidden word z0 and suppose both an active M coordinate and an active X coordinate remain. Take allowed x obtained by flipping just the X coordinate from z0, and allowed y flipping just the M coordinate. Coordinatewise p(x,x,y) keeps the fixed guards, takes M bits from x and X bits from y, hence returns z0. Contradiction. Thus all active nonguards in a preserving assignment belong to only one of M or X.

If all remaining active coordinates are M and their number≥3, three distinct individual unit flips of z0 (all allowed) have forbidden majority z0, contradiction. If only X, preservation by ternary XOR means this allowed set is affine (translate one allowed point to zero and closure under ternary XOR gives a linear subspace). For a full-rank-two single forbidden profile on s active variables the allowed set has size 3·2^{s−2}, not a power of two, so all X without a fixed-guard reduction is impossible. For one residual parity constraint (rank one), the allowed fiber is affine and uniform X preserves it.

### 2.3 All-guard assignments force support≤rank+1

If every active coordinate is a guard, a forbidden word cannot have two bottom coordinates: flipping each individually up gives two allowed words whose oriented meet is the forbidden word. Hence all forbidden words have at most one bottom relative to the guard top vector. Conversely this property is sufficient for oriented meet closure, because if two allowed supersets of a forbidden word had that meet, each must flip a disjoint nonempty set of its bottom coordinates. A radius-one Hamming ball contains no affine plane of dimension two: four distinct points in an affine plane XOR to zero, while four distinct points drawn from zero and distinct coordinate units cannot XOR to zero. Translate by the top vector. The nonempty affine forbidden fiber has dimension s−rankL; it follows that s≤rankL+1.

These necessities use the single forbidden flat hypothesis: any individual active coordinate flip from a forbidden word enters the allowed set. They are not claimed for several arbitrary forbidden syndromes grouped as one relation.

## 3. Complete local classification

All statements now concern the active coordinates only, with nonempty forbidden event.

### Rank one

The allowed relation is the single affine parity equation `Σ x_j = β` (after identifying the common nonzero column), where β is the bit opposite the forbidden parity. For s=1 all tags preserve the constant allowed bit. For s=2 the relation x_v=x_u+β is preserved exactly when the tag on v equals the tag on u conjugated by β. This follows by evaluating any triple of first-coordinate bits; the corresponding second bits are fixed by the relation, so the two operations must commute with that known identity/complement map.

For s≥3 there is no coloop column (all columns equal and repeated). An all-guard tag assignment is impossible by §2.3; mixed guard/nonguard impossible by §2.1. All-M impossible by §2.2 and M/X mixing impossible by its splice. Uniform X is both necessary and sufficient. Thus dense rank-one constraints never require an explicit parity truth table for tag recognition.

### Rank two, s=2

The two columns are independent, so the forbidden fiber is one specific bit pair f=(f_u,f_v). The complement is a binary clause. Translate each variable by its forbidden bit to make f=00, conjugating that tag when f_j=1. For a tag p let cap(p) be the maximum number of ones on which its output is zero:
`cap(A)=cap(X)=2, cap(M)=1, cap(O)=0.`
By symmetry of these operations, all subsets of a given input-position cardinality are identical for output testing. Three allowed input pairs in the translated OR relation can output forbidden 00 iff their sets of one-positions in the two coordinates cover the three input slots, while each set is allowed to give output zero on its tag. This is possible iff cap(p_u)+cap(p_v)≥3. Thus exact admissibility is sum≤2. This is the binary-clause mismatch capacity from NAV, here applied with the actual affine signs.

### Rank two, s≥3: complete coloop classification

If no guards, all-M fails, mixed M/X fails, and uniform X fails by §2.2. If both guard and nonguard present, a guard is necessarily a coloop, hence there is exactly one g; the remainder consists of parallel nonzero columns (rank one). If all guards, §2.3 forces s=3. A rank-two 3-column bank has one-dimensional kernel. Because every column is nonzero, its unique nonzero kernel vector has weight two (a parallel pair) or three (three distinct nonzero types). In the latter case the two forbidden words are complements, so in any orientation their numbers of bottom coordinates sum to three, and cannot both be ≤1. In the former case the common fixed coordinate g is the unique coloop, and the other two coordinates flip together between the two forbidden words. If g were bottom, both remaining coordinates would have to be top in both words, impossible; hence g is top in all cases. This covers the all-guard corner not covered by §2.1.

Therefore **a rank-two single affine forbidden event with s≥3 has any preserving P4 tag assignment iff its active column matrix has a coloop**. Such a coloop g is unique, with every remaining nonzero column parallel to some c independent of c_g. The event can be written exactly as
`x_g=γ AND (Σ_{j≠g}x_j=δ)`.
The tags are characterized as follows:
- g MUST be A if γ=1, O if γ=0.
- The remaining coordinates must preserve the binary/parity ALLOWED fiber `Σ x_j=1−δ`. If there are two, their tags must be equal or dual as in rank one according to allowed parity. If there are at least three, all their tags must be X.

Necessity of this last restriction follows by fixing all three inputs g at γ. Sufficiency follows because for the forced guard tag the output g equals γ only when ALL three input g values equal γ (top is the unanimous-meet output). Then each input belongs to the allowed nested parity fiber and the corresponding remaining tag operation preserves it. Otherwise the output guard already avoids the forbidden event. In particular all-coloop local existence claims are valid, e.g. choose the required guard sign and XOR on all other coordinates. A rank-two plane with the three different active nonzero coefficient column types on three distinct coordinates is a strict no-tag control, even if the instance has an easy true solution. More generally no coloop means no such mixed tags. In normal-space terms existence of a coloop is exactly existence of an inherited coordinate unit axis inside the rank-two factor span. No generic P4 tag assignment or favorable basis follows.

## 4. All tag constraints are ordinary 2CNF on two tag bits per variable

Encode each variable's tag by the two Boolean bits (ℓ_j,h_j). A fixed tag is two units. Equal tags are two bit equalities; dual tags require ℓ_v=1−h_u and h_v=1−ℓ_u, each exactly two binary clauses. For support-two parity owners use this equality/conjugacy. For dense rank-one owners force X on all active variables. For support≥3 rank-two owners test coloop and apply the unary guard sign plus the remaining parity rule of §3; if no coloop, insert contradiction in the TAG instance only. All these are polynomially acquired from exact Gaussian/column-type tests with actual forbidden syndrome and signs.

For a rank-two support-two binary clause use its translated tags' mixed-layer literals (ℓ'_u,h'_u),(ℓ'_v,h'_v); in sign-flipped coordinates ℓ' is ¬h and h' is ¬ℓ, otherwise the original bits. For the translated OR relation, cap≥2 iff h'=0, cap≥1 iff the tag is not O, i.e. not both bits one. Thus cap_u+cap_v≤2 iff neither (cap_u≥2 AND cap_v≥1) nor the reverse holds. Exactly the three distinct binary clauses are
`h'_u OR ℓ'_v`, `h'_u OR h'_v`, `h'_v OR ℓ'_u`.
These formulas preserve all signs and all four tags; no relaxation. For zero/one active bit constant/unary relations, use the above vacuous or unary rules. Include all actual owner constraints conjunctively.

Hence the problem of acquiring unknown variable-specific P4 symmetric idempotent tags simultaneously preserving ANY explicit represented bank of rank≤2 single affine forbidden events in a FIXED verified coordinate basis reduces EXACTLY to one ordinary Boolean 2SAT instance with two tag bits per coordinate. No enumeration of exponential original truth tables, no supplied tag assignment, no generic CSP theorem needed for this narrower acquisition. In the dense rank-two case every owner either forces simple tags or rejects the tag route. The tag-SAT result is mechanically verifiable by the local proof. Tag-UNSAT means only no such mixed operation assignment in this basis; it is not actual feasibility NO. There could be solutions with other polymorphisms, a rechart, or entirely different backend.

If tags exist, the separate C4–NAV general implicit semantic backend (the companion proof in this batch) solves the original implicit factor CSP exactly in polynomial time: oriented guard least projection, target recourse, majority 2CNF and XOR Gaussian split. For actual odd chart factors, the reconstructed true word is checked on all original owners, giving exact W=N/3,D=0 if feasible. Exact contradiction on the full verified target chart rules out exact target; no universal fixed-gap reduction or NP inclusion is established. If no tags, return UNKNOWN for this conditional route.

## 5. Exhaustive pure local replay

Companion `c4-synthetic-implicit-GF2-rank-one-two-single-forbidden-event-all-small-column-banks-P4-tags-signs-exact-closure-and-2CNF-replay-20261228.js` uses actual Boolean operation evaluation on the eight ternary input patterns. Independent reference closure checks all reachable quadruple syndromes (three input syndromes and output syndrome), via exact finite XOR DP, then tests all four forbidden syndromes simultaneously; for dimensions 0..3 also directly enumerates every input triple of every tag assignment and compares with the DP. It separately tests the exact classification and the constructed TWO-BIT Boolean CNF on every tag assignment and every syndrome, including unattainable syndromes and zero columns. No actual stock is read.

All ordered coefficient-column banks for d=0..3 are checked directly, including all zero/inactive columns. For d=4,5 enumerate EVERY multiset of columns from {0,1,2,3}, in canonical ordered form, and ALL tag assignments on those column positions and ALL forbidden syndromes. Since arbitrary coordinate permutation simultaneously relabels tags and factor variables without changing preservation, this exhaustive canonical control covers every labeled column sequence at those dimensions, including every sign/offset. Additional fixed 1,800 larger d=6..14 tag/column controls include deliberately dense rank-one and guarded parity patterns. The exact replay result:
```json
{"banks":176,"smallDirect":4369,"tagChecks":70673,"signChecks":282692,"rank1":39864,"rank2":197504,"noTagLocal":128,"canonical":91,"expandedOrderedChecks":4473924,"large":7200}
```
Here signChecks counts actual canonical/direct tag×syndrome comparisons, rank1/rank2 count the corresponding attainable-syndrome checks, and expandedOrderedChecks counts permutation-equivalent labeled checks (not independently rerun). All three paths—exact reachable closure, direct classification, constructed tag-bit CNF—agree. Direct d≤3 enumeration independently agrees with syndrome DP on all tag assignments. The larger controls also all pass. NAV independent conceptual audit covers the proof cases and encoding; this finite replay is not a general empirical complexity guarantee.
