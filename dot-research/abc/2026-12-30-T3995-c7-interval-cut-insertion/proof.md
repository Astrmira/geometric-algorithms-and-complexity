# Quadratic-time counting of all single-new-label DS3 insertions

Let W be any finite order-three Davenport-Schinzel word on a fixed
alphabet, of length L, with adjacent different labels. Inserting one
new label z means that deleting z from the resulting word and compressing
equal neighbors recovers W. Count *raw insertions* with specified length
gain g; canonical deduplication after relabeling is separate, since a
canonical output could admit different deletions. For g>=3, the following
method counts all possible insertions in O(L²) arithmetic and word
operations, and enumerates them in O(L² + K L) time where K is the raw
output count (fixed-size output word encoding, or O(L²+K g) if only
slot tuples are emitted). In the usual finite-alphabet bitset model
each set intersection takes O(1) when the alphabet fits a machine
word; otherwise include the standard O(ceil(n/w)) factor for the bitset
operations. For arbitrary rank counting the interval-cut thresholds
themselves require only O(L²) scalar operations. The binomial count
uses exact arithmetic, not truncated machine integers.

## 1. Endpoint span characterization

Number positions of W by 0,...,L-1 and slots by 0,...,2L. Slot 2i
places z before W[i], and 2i+1 splits W[i] into W[i] z W[i].
The final 2L slot appends z. No old run can be split twice because
a z a z a is forbidden. No interior z occurrence (i.e. other than
first or last) can split an old run, because its old label would
belong to both consecutive internal gap alphabets, forcing five
alternating runs in that two-label projection. All intermediate
insertion slots are therefore even.

Write the first slot as 2a+l and the last as 2b-r, with
0<=a<b<=L and l,r in {0,1}. The span of old letters between these
two z occurrences is exactly W[a:b], using half-open slice notation.
The exterior alphabets are W[:a+l] and W[b-r:]. The two split flags
l,r increase the length gain beyond the number m of z's by l+r,
so m=g-l-r. Require m>=2 (automatic for g>=4; the one-occurrence
cases at g=1,2 and the special g=3 case are handled separately).
All m-2 intermediate z's cut the span into m-1 nonempty contiguous
intervals.

For an old label x, if it belongs to g_x internal gap alphabets
and the left/right exterior indicators are L_x,R_x, its projected
word on {x,z} has exactly 1+2g_x+L_x+R_x runs. Thus a legal insertion
requires that internal gap alphabets be mutually disjoint and
that no old label in the span occur in both exterior pieces.
These conditions also suffice, since old-old projections do not
change. In particular, the exterior test can be performed once for
the entire span:
 
    alphabet(W[a:b]) intersect
    alphabet(W[:a+l]) intersect alphabet(W[b-r:]) = empty.

A cut k with a<k<b is valid exactly when the two old alphabets
W[a:k] and W[k:b] are disjoint. A set of internal cuts partitions
the span into pairwise disjoint-alphabet pieces iff every chosen
cut is valid: a label appearing in two pieces would straddle a
chosen cut, and conversely. Therefore let c(a,b) denote the number
of valid cuts in this span. Once the endpoint exterior test passes,
the exact number of completions for these endpoint slots is

    binomial(c(a,b), m-2),

with zero when m-2 exceeds c. Enumerating the subsets of valid cuts
gives every raw insertion exactly once. For g=3 a single new
occurrence cannot give gain three (at most two), so m>=2 for all
actual cases.

## 2. Quadratic-time sweep

For every cut k, let next_k(x) be the first occurrence of x at
position >=k, or L if none. For a<k define

    R[a,k] = min_{a <= i < k} next_k(W[i]).

This is computable for all a,k in O(L²) by maintaining a minimum
while moving a leftward for each fixed k. The next arrays may
be obtained by reverse scanning the word. Cut k is valid in
[a,b) exactly when b<=R[a,k].

For each fixed a, increase b from a+1 to L. A new potential cut
k=b-1 enters; it is active if R[a,k]>=b and expires at b=R[a,k]+1.
An array of scheduled expirations maintains the active count c(a,b)
in amortized O(1) per b. Incrementally maintain the span alphabet
and use precomputed prefix and suffix alphabets to test all four
endpoint split choices l,r. This gives O(L²) time and space for
all binomial counts, and only those spans with nonzero completion
count need list their active cuts to enumerate outputs. Listing
takes O(L) per nonempty span (at most one per output); writing a
raw word also takes O(L). Canonical output deduplication, if needed,
is ordinary hashing on the emitted words. The count itself does
not assume all outputs are canonically distinct.

This removes the earlier recursive search over all internal
insertion slot combinations. In the repeated near-extremal
enumeration problem it makes a large difference for parents with
few legal insertions.

## 3. Independent finite controls

The supplied JS checker compares the entire canonical output set
and raw count with an independent brute-force enumeration of all
slot subsets on every small valid word generated on up to three
labels and length at most seven, for gains 3..6 (116 comparisons).
For the new actual 27-label, 139-letter parent in data.json, the
new interval algorithm independently reproduces all 462 gain-five
raw/canonical descendants, each with three new occurrences and
two splits, and zero gain-six descendants. In fact each of the
462 admissible endpoint intervals has exactly one completion.
This verifies the fixed-parent method limitation independently of
the previous run-count DFS. It says nothing about gain-six
insertions from any other unknown 139-letter parent.

Run `node check.js` (reading adjacent data.json). The checker uses
exact Number integers within its tested small finite count range.
For arbitrary alphabets and unbounded counts the theorem uses
exact integer binomial arithmetic.
