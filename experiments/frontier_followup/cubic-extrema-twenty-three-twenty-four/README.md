# C7: 23 labels give exactly 115; 24 and 25 labels lie within one and two runs

Let `M(n)` be the maximum number of successive distinct strict winners on the
whole real axis among n cubic polynomials (degree at most three). Ignore ties
at isolated coordinates; a winner continuing across a tangency is one run.
Let `lambda3(n)` be the extremal order-three Davenport–Schinzel word length.
This packet proves

| n | Actual whole-axis cubic maximum | Abstract maximum |
|---:|:---|:---|
|23|**115 exactly**|**115 exactly**|
|24|**121 or 122**|**121 or 122**|
|25|**127–129**|**127–129**|

The 23-, 24- and 25-label certificates are explicit integer polynomial tables.
`check.py` independently checks the stated witness points and reconstructs
the entire envelope from disjoint intervals isolating every real zero of
every pairwise polynomial difference. Neither floating point nor optimization
is used for acceptance. Optimization was only a way to discover tables.
The earlier [22-label census](../cubic-exact-twenty-two/) proves
`lambda3(22)=109`; its matching cubic table is [here](../cubic-extrema-eighteen-twenty-two/).
These are finite extremal values, not a classification of realizable words
or a priority claim. For the standard broader setting see
[Pettie, Sharp Bounds on Davenport–Schinzel Sequences of Every Order](https://arxiv.org/abs/1204.1086).

## Upper bound and the one remaining case

In a sparse word of length L, write `d_x` for the length lost when deleting x
and coalescing adjacent equal letters. It is the number of x occurrences plus
the number of neighbor triples a x a. A triple centered at an x that is
neither its first nor last occurrence gives x a x a x, which is forbidden.
The first and last positions are never centers, so

    sum_x d_x <= L + 2n - 2.
    (n - 1)L <= n lambda3(n - 1) + 2n - 2.

This gives 115, 122 and 129 at n=23, 24 and 25 respectively,
by flooring the integer inequality starting from 109 at n=22. Bounds also apply to words with fewer active labels.
Choice of an alternating subsequence of five actual strict winners would
give four distinct zeros of the same nonzero cubic difference; thus
`M(n) <= lambda3(n)` without a general-position assumption.

If a 24-label word of length 122 exists, then each deletion loses at least
7. The sum bound is **exactly** 168, so **every** deletion loses 7 and
**every** first/last occurrence away from the two global endpoints must
be the center of an equal-neighbor triple. Also a singleton is impossible:
its deletion loses at most 2. Consequently each letter appears 5 times
plus the number of global endpoints it occupies (so the first and last may
coincide, in which case that letter appears 7 times).

There is a short consequent obstruction for candidate 115-word parents.
In a putative 122-word let the deleted letter x have k occurrences.
Its deletion merges s=7-k adjacent pairs. Other letters can suffer a lower
deletion loss only if (i) their occurrences merge at one of those s sites
or (ii) an occurrence centered between two x's loses its equal neighbors.
There are at most k-1 sites of the second kind, and unaffected occurrences
with equal neighbors retain equality. In case a merge changes the count
or center status of the merged occurrences, it only affects that same
letter in addition to (ii). Hence at most s+k-1=6 distinct letters of the
115-word parent can have deletion loss below 7. This rejects the supplied
23-label witness and narrows the remaining case; it is not an exclusion of
all abstract parents.

## Reproduction

```sh
python3 -B check.py | diff - CHECK.txt
sha256sum -c SHA256SUMS
```

The coefficient scale in the JSON only rescales all polynomials by a
common positive constant. The checker reports the grid comparison counts,
global real-root census and low-deletion count of each certificate case.

## Further constraints on a missing extremizer

**The endpoints of a 122-word must be distinct.** The two alphabets of any
pair of disjoint gaps between successive copies of the same letter x
are disjoint, since a repeated y in both gives x y x y x. If x is both
global endpoints and occurs k times, all other letters lie in the k-1
nonempty gaps. For nonempty DS3 words on disjoint alphabets, concatenate
across the seam so that the terminal a and initial b give a b a b instead
of a b. This gains two letters and does not break any pair condition:
the only inter-alphabet pair with extra alternation is (a,b), and all
within-alphabet pair words have unchanged run counts. Thus
`sum lambda3(n_i) <= lambda3(23)-2(k-2)` for the gaps. With the outer
letter included the length is at most `115+4-k`, not 122.

**No unguarded contiguous x y x y at length 122.** Over the entire word,
the projection onto x and y has exactly four runs, with the two middle
runs being the singleton middle positions of this displayed substring.
The only neighbor triples lost from the sum of separate deletions that
have both outer and inner labels in {x,y} are the two middle positions.
Deleting the pair jointly also merges the ends of any gap between
successive copies of a third symbol whose alphabet is exactly {x,y}.
Any contiguous gap containing both x and y must include one switch of
their projection. All three switches lie inside the displayed contiguous
block, which cannot be split by a third symbol, so there can be only one
such gap. It exists if and only if the block is flanked by the same third
letter. If it does not exist, pair deletion loses only 7+7-2=12 and
leaves a 110-letter word on 22 labels, impossible. If the guard exists,
pair deletion loses 13 and gives a 22-label extremizer. This is a local
obstruction, not a proof that 122 fails.

**At 25 labels:** the 127-run lower bound is again an explicit whole-axis
cubic example. If a 129-word exists, every deletion loses at least seven
and at most two more than seven can be lost in total over those 25
deletions. If 122 is eventually excluded at 24 labels, the same recurrence
immediately drops the 25-label upper bound from 129 to 128.
