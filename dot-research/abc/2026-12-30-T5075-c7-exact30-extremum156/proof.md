# Exact 30-label order-three Davenport–Schinzel extremum: 156

Theorem:

    lambda_3(30) = M(30) = 156.

Here lambda_3 is the abstract order-three Davenport–Schinzel word maximum, and M is the maximum literal strict upper-envelope winner length of 30 real cubic polynomials over the whole real axis (compressing repeated neighboring winners).

The lower bounds use the separately frozen explicit rational construction `c7-whole-axis-30-156-nested-contact`: all 4,524 strict sample comparisons, 1,117 simple separated pair roots, 1,118 exact open root cells and 155 true transitions independently verified. The abstract upper is the subject of this packet.

## 1. Premises and quota reduction

The preceding exact finite proofs establish lambda_3(28)=144 and lambda_3(29)=150:

- `dot-research/abc/2026-12-30-T4075-c7-exact28-extremum144`;
- `dot-research/abc/2026-12-30-T4095-c7-abstract29-150-real149/abstract`.

Deleting a label x from a word, then compressing adjacent repetitions, incurs loss d_x equal to its occurrence count m_x plus the number of x occurrences immediately flanked by equal other labels. Only the first and last x can be so flanked: any interior occurrence flanked by y would give x y x y x. The global first and last word positions cannot be flanked. Thus for a length L word on n labels,

    sum_x d_x <= L+2n-2.

Since every deletion gives a word on n-1 labels, the familiar average gives

    lambda_3(30) <= floor(30*150/29)+2 = 157.

It suffices to exclude L=157 (a longer word is already ruled out). Every single deletion must then lose at least 157-150=7, and every joint deletion of two distinct labels at least 157-144=13. If e_x counts global endpoint occurrences of x (zero, one or two), define its nonnegative surplus a_x by

    m_x = 5+e_x+a_x,  a_x>=0.
    sum_x a_x = 157-5*30-2 = 5.

For a_x=0, every nonglobal first and last occurrence must be flanked. For a_x=1 at most one eligible flank may be absent; for a_x>=2 both may be waived. In the enumeration one may permit a waiver even when the flank happens to hold. This only enlarges the search.

## 2. Exact recursion and cut pruning

The native source is the previous full near-maximum quota enumerator (same implementation as T4095), at the new parameters n=30, base=5, surplus=5, minimum joint loss=13. The complete earlier correctness argument for the delayed final quota and live cut bound is repeated here.

Canonicalize labels by first appearance. On introducing a fresh label in order, choose surplus a from the unallocated excess, and its waiver mask: zero for a=0, either one of the two single waivers for a=1, both for a>=2. Its assigned regular quota is 5 plus its surplus plus one iff it is the globally first label. Do not guess the global final label up front. On exhausting any introduced label's regular quota, a separate branch may reserve one extra occurrence for it at the final position; only one such reservation is allowed. For every actual word the correct branch reserves its actual final label at its penultimate occurrence and accounts for the final endpoint; this covers also the possibility that first and final labels coincide. The code enforces that the reserved last occurrence is consumed exactly at the final position.

A live/active label in this recursion has positive remaining tracked quota. On the genuine branch for a target word, the active labels are precisely the used labels with future occurrences. In particular the true final label cannot prematurely become inactive, because its extra occurrence is reserved at the regular-quota exhaustion. Before it is reserved the tracked future count of that label is one smaller than the actual future count, which can only weaken the following bound.

A repeated label x must have most recent occurrence later than that of every smaller canonical-rank active label y. Otherwise the existing first and last occurrence order supplies y x y, and repeating x before y's still-required future occurrence gives y x y x y. The candidate scan enforces this using a running maximum of recent positions among earlier active ranks. Adjacent repetitions are prohibited. A nonwaived first or actual last occurrence, except at a global endpoint, must be immediately followed by the preceding label, which must have remaining quota. On reserving the final extra occurrence the regular-quota exhaustion is not the true last occurrence, so no last-flank requirement is imposed there.

For either side of a cut, restrict to labels A that occur on both sides and compress adjacent repetitions. The result is DS2: four alternating runs in one side extend to five with an occurrence from the other side. If |A|=a>0 its length is at most 2a-1. Every merge on restricting a suffix is bridged by a nonempty gap of as-yet-unintroduced labels. Select one such label per gap; no label can serve two gaps, because the active label of the later gap has a prefix occurrence, yielding the prohibited alternating five with the two gap representatives. The analogous prefix argument uses extinct gap labels and a later suffix occurrence. Thus necessarily

    future active occurrences <= 2a-1+n-used,
    past active occurrences <= 2a-1+used-a.

The native code checks these bounds on its tracked sums (the future sum can be smaller by the unreserved final endpoint). Remaining tests enforce quota and surplus bookkeeping. These are all necessary conditions, not assumptions that every traversed prefix will be extendible.

## 3. New joint-deletion guard: why it is valid at 30/157

A previous compile-time-available guard was disabled for the 29/151 run, where minimum pair loss was only 12. It is enabled here because minimum pair loss is 13.

Suppose a word contains the consecutive four-letter block x y x y. There are exactly three cross transitions of its two-label projection inside this block, and these exhaust its permitted cross transitions. There can be no other mixed contiguous run of length at least two on these two labels anywhere else in the word. The four-letter block is itself maximal: extending either side by one of x,y either repeats an adjacent label or yields a five-run alternating pair.

Compare the loss from separate single deletions and the actual joint deletion. The two middle occurrences of this block are flanked by the other deleted label and contribute exactly two merges in the sum of the separate single losses. Neither merge exists in the joint deletion. No other internal equal-neighbor merge is lost: any other x or y occurrence is isolated from the other deleted label and cannot be flanked by it. All isolated single-deletion merges with a surviving label are unchanged. Removing the entire four-letter block creates exactly one additional merge if and only if the two immediately outside neighbors exist and are equal (and they are necessarily surviving third labels). If consecutive merge gaps share a surviving occurrence, compression counts each such merge once, as usual. Therefore the exact identity is

    d_{x,y} = d_x + d_y - 2 + indicator(both outside neighbors exist and are equal).

At zero surplus a_x=0, the quota and required flanks force d_x=7 on any genuine branch, including a possible global endpoint label. The waiver encoding is zero precisely for zero surplus. Hence if both labels in the block have zero waiver mask, the required joint loss at least 13 forces the two outside neighbors to exist and be equal. On appending the fourth alternating occurrence, the guard in `take` identifies the third/fourth repetition pattern, rejects if no preceding outside neighbor or no next position exists or if the preceding neighbor cannot recur, and forces the next label to equal that neighbor. If an independent flank rule also forces a next label, their requirements must agree.

This guard applies only to the consecutive four-letter block with both masks zero, not to arbitrary nonconsecutive ABAB subsequences. It is necessary for every genuine 157-word.

The independent auxiliary control in `c7-ds3-cut-dominance-matching` checked the displayed joint-deletion identity against direct deletion and compression on 7,764 consecutive alternating blocks in the exhaustive canonical words through five labels and the two long literal banks. The control is corroborative; the preceding direct argument is the proof.

## 4. Native complete replay

Compile and run:

```sh
g++ -O3 -std=c++20 -pipe quota.cpp -o quota
./quota 30 5 5 13
```

The exact native program completed successfully with

```
n=30 L=157 visits=15798404343 deepest=148 solutions=0
```

The 15,798,404,343 visits are counted in a 64-bit counter. The recursion has no visit limit, sampling, wall-time cutoff, or early stop. The deepest visited prefix had length 148; no accepted length-157 path exists. As every genuine 157-word has a valid canonical quota/waiver/reservation branch and passes the necessary pruning constraints, this proves lambda_3(30)<=156. The independent real 30/156 witness gives the matching lower and M(30)=lambda_3(30)=156.

The source also replays T4095 with the old parameters `28 5 3 12` and `29 5 4 12`, where the joint guard is disabled and the earlier reference outputs were 484,420,095 and 4,456,660,680 visits respectively. A stronger cut-dominance matching variant is separately archived; the present proof does not depend on it.

No general formula for larger n or unrestricted marked-pair result follows from this finite theorem.
