# C7 31/163 exact quota-search source with optional cut guards and deterministic sharding

## The target and its scope

Existing independently verified lambda_3(30)=156, lambda_3(29)=150, lambda_3(28)=144 imply a 31-label word of length 163 would have every single deletion loss at least 7, every pair deletion loss at least 13, and every triple deletion loss at least 19. The deletion average upper is 163, so an exhaustive zero-solution exclusion would close the abstract upper at 162. This packet supplies a necessary-constraint enumerator and controls. It does NOT report a completed 31/163 search.

For n=31,L=163 the original quota theorem writes each multiplicity as 5 plus its global endpoint count plus a nonnegative surplus; total surplus is 6. Its zero-surplus waiver mask forces the single deletion loss exactly 7. The native source preserves all original canonical-first-introduction, latest-active order, endpoint reservation and scalar DS2 cut logic from the independently audited 30/157 quota.cpp packet. It additionally offers three selectable, proved necessary prunes (mask bits 1,2,4), whose proof details are in the companion cut, all-active completion, and multi-deletion ledger/death-Hall packets:

1. Active suffix Hall count via the O(n) scan of last-introduction buckets. A child token is available at parent first rank y exactly when the child's latest appearance is before y's first appearance. For every active prefix of introduction ranks, the cumulative demand left−1 must be no greater than the number of already available child tokens plus the number of as-yet-unintroduced labels. The unreserved final endpoint may underestimate demand by one but not overestimate it.
2. Mandatory death-flank Hall; the current latest active label if penultimate is consumed, or all future introductions if not, thresholds the possible death parent. We overestimate unknown future capacity by (base−1)u+unallocated surplus and one extra unreserved final gap; exempt the possible unknown final death requirement or its known identity. If no surplus remains and the global final label is already reserved while some new labels are unintroduced, the last new label has an impossible death requirement. Only use mask bit 2 when base≥2.
3. For each introduced zero-waiver triple, joint deletion deficit I−E has upper bound 3(base+2)−minTriple (2 in the 31 target). Keep risk triples only after enough internal flanks have already appeared to possibly violate this deficit (threshold one more than that bound). Compute the safe remaining compensation upper via remaining pair projection transitions and an open suffix block, as proved in the separate ledger. For genuine DS3 words a single pair has at most two internal flanks; thus when the threshold is at least three, a newly risky triple has all labels already introduced. This is enforced by the source assertion. Only genuine zero-waiver quota labels are tested; other labels are conservatively ignored. At terminal depth, the triple check remains enabled.

The previous pair gap guard is unchanged: when two zero-waiver labels form a consecutive four-letter alternating block and minJoint>2(base+2)−2, the outer equal neighbor becomes a necessary next label. In the 31 target minJoint=13 exactly forces that. The other mandatory flank checks stay in the old search.

The source enumerates an overapproximation of actual target words; proving no surviving terminal is sufficient even if extra nonphysical/non-DS terminals might otherwise survive. Any surviving terminal must be audited with direct whole-word DS3 and deletion checks. No visit or time cutoff can establish exclusion.

## Reproducible C++ source and exact execution parameters

Compile with

    g++ -O3 -std=c++20 -pipe quota31.cpp -o quota31

Command format:

    ./quota31 n base extra minJoint [minTriple] [mask] [splitDepth] [shards] [shardIndex] [visitLimit]

Default trailing fields: minTriple=0, mask=0, splitDepth=0, shards=1, shardIndex=0, visitLimit=0. Mask bits 1/2/4 are as above. Visit limit zero means uncapped; positive visit limit forces `complete=0` and exit status 3 when reached. The exact target full search is

    ./quota31 31 5 6 13 19 7 14 K k 0

for every shard index k=0,...,K−1 at a convenient positive K. Depth 14 is a proposed initial split depth; shallower or deeper depths are also valid if all shards use the same depth. Pilot with a positive visit limit, never treat that as completion. C++ runtime measurements and complete target shard outputs are not available in the present packet.

## Exact disjoint checkpoints and shard replay

Every recursion branch that reaches the common split depth is assigned an increasing 64-bit ordinal in the deterministic traversal order. All shard executions enumerate the same shallow prefix tree, with identical state pruning and branch order, up to that depth. Only the residue-appropriate branches at the split depth are expanded below it. The search does not use global solution counts as a pruning condition and its quota states do not depend on any other branch's execution, so skipping descendants cannot change the shallow traversal order or assigned ordinals. Thus the residue shards partition all potentially extendible genuine target branches, with no missing or overlapping branch even if two prefixes spell the same partial word with different quota assignments. Branches rejected before splitting are rejected for every genuine word by the proved necessary guards. Each completed shard prints its total prefix count and accepted residue count; all prefix counts must match and the accepted counts must sum to that common prefix total.

For durable partial work, archive the exact compiler version, source hash, all flags and complete outputs of the completed shards. Any shard interrupted or with complete=0 must be rerun. A finer partition can split an incomplete residue k of modulus K into the residues k+K*j modulo K*J (j=0,...,J−1) at the same common split depth. Already complete old residues of modulus K need not be re-run; each child exactly covers the stated subset of the old residue. Mixed-depth partition records must not be merged by this rule.

## Independent JS and small controls

The included JavaScript implementation is an independent exact integer-array control of the same branch logic (integer counts fit exactly in the tested small banks); it was run in this thread without any native build access. A control runner can call it with the enumerated parameters and compare visits, terminal branch counts, individual guards, split prefix counts and accepted residues. The C++ source itself has not yet been compiled in this read-only subagent environment; the parent can independently compile and replay.

Examples checked to completion in JS: n=5,base=3,extra=0; n=6,base=3,extra=1; n=8,base=3,extra=2; n=11,base=4,extra=2. The small n=8 surrogate minJoint=13, minTriple=13 compares 573 old terminal branches to exactly 388 terminal branches satisfying the added triple I−E≤2 bound. In mask 7 it needs 44,444 visits; its depth-8 four-shard replay gives exactly 152 common prefixes, 38 accepted each and terminal counts 110,146,14,118, whose sum is 388. These are algorithmic surrogate control banks, not small-n extremal claims. Full numerical control inventory is in controls.json.

For a known larger excluded boundary, n=26,L=134 has minJoint=13, minTriple=19 and target flags `26 5 2 13 19 7` from the earlier exact lambda_3(25)=127, lambda_3(24)=121, lambda_3(23)=115. This can serve as an additional independent native regression; do not assume runtime until measured. The old mask-0 30/157 regression is already independently proved but very large. Prefer small controls first.

Scope: exact source for a necessary-constraint search and finite verified JS controls, no native target completion, no new 31 upper claim.


**Additional known-bound regression (completed JS).** Parameters `25 5 1 13 19 7` correspond to L=128 and exact earlier lambda_3(24)=121, lambda_3(23)=115, lambda_3(22)=109, hence all three loss minima (7,13,19) are genuine. Complete independent JS replay gave 195,532 visits, deepest prefix 53, zero terminal branches, scalar 52,249, suffix Hall 8,564, death-Hall 1,796, triple 109. This is an especially useful native regression before launching 31 shards. The larger n=26 same-margin JS with a hard 3,000,000-visit cap stopped incomplete and is specifically not claimed as a fresh proof. For the controls.json surrogate mask-7 cases, use minTriple=3*(base+2)−2 (their imposed deficit is 2); for other masks set minTriple to zero or leave it ignored. Thus n8 mask7 surrogate CLI is `8 3 2 13 13 7`.
