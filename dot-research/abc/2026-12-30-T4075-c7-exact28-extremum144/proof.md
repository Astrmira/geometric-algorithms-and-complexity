# The exact abstract and literal cubic maximum for 28 labels is 144

**Theorem.** Let λ₃(n) denote the order-three Davenport–Schinzel
maximum for an alphabet of n distinct labels, without adjacent repeats
or five alternating occurrences of any two labels. Let M(n) denote
the maximum length of a literal strict-minimizer word of n real
cubic polynomials over the whole real axis (finite successive open
intervals of strict winners, deleting consecutive repetitions).
Then

```
λ₃(28) = M(28) = 144.
```

There are exactly twelve canonical abstract extremizers of length
133 on 26 labels and exactly one canonical abstract extremizer of
length 139 on 27 labels. Our previously supplied rational cubic
stock realizes that unique 27-label word.

This packet gives the complete finite computational upper proof.
The independent exact physical 28/144 lower certificate is in
`c7-extremal-28-lower-144-literal-insertion` (same archive parent):
its 378 pair differences have 954 distinct, simple real roots,
and the 955 interval checks compress to exactly 144 winner runs.
The independently verified lower certificate is therefore literal,
not merely a prescribed-sample subsequence. Any strict winner word
of cubics is DS3: five alternating strict winners of two labels
would force four distinct real zeros of their degree-at-most-three
difference. No genericity assumption on the upper bound is needed.

## 1. Exact premises and completeness of parent reduction

The existing monograph's chapter 04-counts and earlier verified
finite exclusions establish the following abstract maxima:

| n | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | 27 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| λ₃(n) |81|86|92|98|104|109|115|121|127|133|139|

The existing 28 upper is 145, with the only remaining question
whether length 145 is possible.

If a label x is deleted, compress duplicate neighbors in the
remaining word. Its deletion loss is exactly its multiplicity plus
the number of original occurrences of x immediately flanked by
the same old label. Indeed each such flanked occurrence produces
one neighboring merge, with consecutive such merges counted once
per deleted occurrence. Only first and last occurrences of x can
be flanked by equal labels: an interior occurrence would have
x on both sides of the flanking pair and give x y x y x.
The two global endpoint occurrences are never flanked. Hence
the sum of all deletion losses is at most L+2n−2.

For each of (18,85),(18,86),(19,91),(19,92),(20,97),(20,98),
(21,103),(21,104),(22,109),(23,115),(24,121), that sum divided
by n is strictly below seven. Some deletion therefore loses
at most six. The previous abstract maximum supplies the minimum
possible loss. The exact parent lengths and gain ranges follow:

| Target (n,L) | possible parent lengths for a loss≤6 | corresponding gains |
|---|---|---|
|18,85|79,80,81|6,5,4|
|18,86|80,81|6,5|
|19,91|85,86|6,5|
|19,92|86|6|
|20,97|91,92|6,5|
|20,98|92|6|
|21,103|97,98|6,5|
|21,104|98|6|
|22,109|103,104|6,5|
|23,115|109|6|
|24,121|115|6|

For the subsequent levels the independent earlier high-minimum-loss
exclusions are needed, and are part of the proof premises, not
reclaimed as new results here:

* `dot-research/abc/2026-12-29T1705Z/c7-abstract-exact-26-27/proof.md`
  excludes every extremizer at 25/127, 26/133, 27/139 with all
  deletion losses at least seven. Since each target exceeds its
  exact previous maximum by six, every target has a loss-six parent
  at 24/121, 25/127, 26/133, respectively.
* `dot-research/abc/2026-12-29T1825Z/proof.md` and its
  `replay-nearmax.js` exclude all 28/145 words with minimum
  deletion loss at least seven. Thus a hypothetical 28/145 word
  also has a loss-six 27/139 parent.

These earlier exact exclusions have separate independently replayed
certificates. The code in this packet does not recompute them, so
a full self-contained replay of the complete upper proof also uses
those premises and the prior monograph finite bounds.

The reduction includes 21/103 as a possible parent for 22/109.
One cannot assume that all 22/109 words have a loss-five deletion.
Every canonical target word must be obtained by a legal insertion
from a parent listed above: take a suitable deletion and canonicalize
the remaining labels by order of first appearance, with the deleted
label renamed as a new symbol. Insertion and final canonicalization
then recover the original word. No heuristic choice of parent is
used.

## 2. Enumerating the entire necessary 17-label base

Use the standard live-label survivor-state recurrence of chapter
04-counts. A label becomes permanently dead once a two-label
projection has the four-run pattern x y x y; x can never occur
again. For any legal prefix, arrange the currently live labels
by last occurrence from earliest to latest, rank them by relative
first occurrence, and encode the resulting permutation p of r
entries. Also let u be the number of unused labels.

The next occurrence can be a fresh canonical label, appended as
the largest rank, reducing u by one. Alternatively, choose a
nonfinal live label x, move it to the last position, and delete all
lower-ranked entries strictly to its right before standardizing the
remaining ranks. This identifies exactly the labels made dead by
the repetition: for a live y to become dead on appending x, the
existing prefix must contain y x y, and hence y's first occurrence
must precede x's first occurrence and y's last occurrence follow
x's last occurrence (otherwise x was already dead). Conversely
those two inequalities give y x y x after the append. No other
pair changes. Dead labels are never eligible and the final live
entry cannot repeat immediately. Thus this recurrence describes
exactly all legal continuations.

The live permutation avoids 312. If live ranks a>b<c with a>c
occur in that last-occurrence order, first b precedes first c
precedes first a≤last a<last b<last c. So b c b c already
appears, contradicting that b stays live. A 312-avoiding
permutation is ranked in the Catalan recursion by the position
of its minimum: every left entry is smaller than every right
entry, and the two subpermutations have the same avoidance
property. The code's `rank_tree` is this exact bijection.

Let f(p,u) be the maximum remaining length. The recurrence is
one plus the maximum of the allowed successors, with zero at
a terminal state. For u=0, we use the exact independently proved
final-layer formula

```
f(p,0) = 2r − 1 − k(p)  (r>0),
```

where k(p) counts the right-to-left maxima, or zero for an
empty state. For completeness, a repetition deleting d=0 raises
k by one, and one deleting d≥1 loses at most d old maxima.
Thus 2r−1−k decreases by at least one. Conversely, choose
a nonfinal right-to-left minimum whenever one exists: this
deletes none and reduces the potential by one. If none exists,
the global minimum is final; repeating the penultimate entry
deletes precisely the final entry and reduces k by one, again
reducing the potential by one. Repeat until r=1; equality follows.
This replaces an exact DP layer, not a heuristic bound.

`solve` evaluates the remaining u>0 states using the original
recurrence and Catalan dense ranks. The exact number expanded
at n=17 is 67,310,939, and the maximum is 81. In
`emit_exact`, follow every legal transition when the remaining
target length does not exceed f and is at least u. Accept
exactly at remaining target zero and u=0. The actual label
names are propagated separately from their ranks. Each canonical
word is generated once, since it has a unique sequence of
fresh-label and repetition choices. The resulting complete
base has:

| Length | Canonical words |
|---:|---:|
|81|2|
|80|8,097|
|79|5,678,432|

These counts were also independently obtained from the exact
counting recurrence in `count-near17.cpp`; that source and
stdout are included, as well as the integrated enumerator.
The original monograph inventory agrees on lengths 80 and 81.

## 3. Exact insertion enumeration

Given a DS3 parent W of length L, let slot 2i insert z before
old letter W[i], and slot 2i+1 split W[i] into W[i],z,W[i].
Slot 2L appends z. Multiple splits of the same old occurrence
are forbidden by the five alternating pattern. An interior z
(neither first nor last z) cannot split an old occurrence:
its old label would appear in two internal gaps between z's,
giving z x z x z.

All gains needed here are 4,5,6. Write the first slot as
2a+l and last slot as 2b−r, l,r∈{0,1}, 0≤a<b≤L.
The old span is W[a:b], with exterior pieces W[:a+l] and
W[b−r:]. The number of new occurrences is m=g−l−r,
at least two. The m−2 middle z occurrences choose even
cuts between a and b, partitioning the span into nonempty
pieces. For any old label x its projection with z has
exactly 1+2p+e_left+e_right runs, where p counts internal
pieces containing x and the two e's are exterior indicators.
Therefore legality is equivalent to:

1. Every chosen internal cut separates disjoint old alphabets;
   equivalently all span pieces have pairwise disjoint alphabets.
2. No label of the span appears in both exterior pieces.

No old-old pair projection changes; these two tests are
necessary and sufficient. They cover every inverse deletion
of the specified gain. Enumerate all endpoints and all valid
subsets of m−2 cuts.

The scalar implementation precomputes each label's first
and last occurrence f_x,l_x and the next occurrence next_k(x).
For a<k,

```
R[a,k] = min(next_k(W[i]) for a≤i<k).
```

The cut k is valid for [a,b) iff b≤R[a,k]. A sweep in b
maintains active cuts through exact integer expiration at
R[a,k]+1. Independently maintain

```
H_l(a,b)=max{l_x : x in W[a:b], f_x<a+l}.
```

The exterior condition is exactly H_l(a,b)<b−r.
The empty maximum is −1. Whenever these tests pass,
the code lists all active cuts and enumerates every needed
subset. It emits the entire resulting word and canonically
renames by first appearance. All arithmetic is exact:
the only hashes are for string lookup, with actual string
equality on collisions, never a hash-only deduplication.
The source's per-thread sets are combined by exact set union.
Every base and later parent is submitted once; no queue
sampling or cap exists. The validation sampling on huge sets
is merely a diagnostic; insertion legality and exhaustive
coverage follow from the preceding proof.

## 4. Full native replay result

The actual integrated execution exited successfully.
The complete timing-independent catalog summary is:

| Parent size → target | Distinct parent inputs | Target lengths | Distinct results | Raw insertions |
|---|---:|---|---|---|
|17→18|5,686,531|85,86|1,395,862; 1,231|14,336,612; 11,991|
|18→19|1,397,093|91,92|353,769; 160|3,665,846; 1,582|
|19→20|353,929|97,98|87,447; 18|918,200; 184|
|20→21|87,465|103,104|21,378; 1|227,521; 11|
|21→22|21,379|109|5,233|56,026|
|22→23|5,233|115|1,330|14,212|
|23→24|1,330|121|334|3,576|
|24→25|334|127|74|806|
|25→26|74|133|12|136|
|26→27|12|139|1|12|
|27→28|1|145|**0**|**0**|

The 18/86, 19/92, 20/98 and 21/104 maxima reproduce previous
catalog counts. The literal 12 words at 26 and the sole word at
27 are included verbatim in final-words.json, as well as in
the complete raw output. The unique 27 word agrees exactly
with the independent rational physical certificate.
Because the reduction from a hypothetical 28/145 word is
complete and its catalog is empty, λ₃(28)≤144. The physical
28/144 lower gives equality of both maxima.

## 5. Independent terminal verification and replay commands

The attached second implementation `check-final-insertion.js`
does not use the interval-cut formula. It performs exhaustive
slot DFS with bitsets recording each old label's current
two-symbol projection run count. It tests all 12 distinct
26/133 parents: 6,206,722 recursive visits, exactly 12 raw
gain-six outputs, all the same unique 27/139 canonical word.
On that one parent it makes 572,467 recursive visits and finds
zero gain-six outputs, independently agreeing at the terminal
level. This verifier checks every parent and every emitted
word against the direct DS3 predicate.

Run from the directory containing these files:

```sh
g++ -O3 -std=c++20 -pthread -pipe classify-through28.cpp -o classify
./classify 2 > replay.txt 2>&1
node check-final-insertion.js "$(cat final-words.json)"
g++ -O3 -std=c++20 -pipe count-near17.cpp -o count-near17
./count-near17
```

The integrated enumeration uses two worker threads by default,
may require substantial memory for the 18-label catalog, and
runs several minutes on the reference environment. Thread
progress log ordering is nondeterministic, as is the order in
which the final canonical strings are printed; compare the
exact counts and the sets of words, not their textual ordering.
The -100 second-length marker in stdout denotes a disabled
target, not a negative word length. No floating-point arithmetic
occurs in either upper verifier.

This is a finite classification result for n≤28 at the listed
lengths, not a general formula for λ₃(n), and does not prove
the unrestricted equal-width marked-pair conjecture.
