# C7: the exact 23-label value is 115; 24 labels give 121–122

Let `M(n)` be the maximum number of successive distinct strict winners on the
whole real axis among n cubic polynomials (degree at most three). Ignore ties
at isolated coordinates; a winner continuing across a tangency is one run.
Let `lambda3(n)` be the extremal order-three Davenport–Schinzel word length.
This packet proves

| n | Actual whole-axis cubic maximum | Abstract maximum |
|---:|:---|:---|
|23|**115 exactly**|**115 exactly**|
|24|**121 or 122**|**121 or 122**|

The 23- and 24-label certificates are explicit integer polynomial tables.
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

This gives 115 at n=23 from 109, and 122 at n=24 from 115, by flooring the
integer inequality. Bounds also apply to words with fewer active labels.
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
