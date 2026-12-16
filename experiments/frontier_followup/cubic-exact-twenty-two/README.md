# C7: the exact 22-label cubic-envelope maximum is 109

**Result.** $\lambda_3(22)=109$, and the whole-axis cubic maximum is also
exactly 109. The upper bound excludes an abstract 110-run sequence. The
matching actual cubic witness is in the [preceding packet](../cubic-extrema-eighteen-twenty-two/),
where all 589 real pair-intersection coordinates are isolated and checked.
This extends the finite table compared with the entries through 21 in
[Klazar, Table 2](https://math.colgate.edu/~integers/c11/c11.pdf#page=6);
we make no priority claim about unpublished or unchecked work.


Use the order-three words defined in the [preceding certificate](../cubic-extrema-eighteen-twenty-two/). Its integer witnesses give lower bounds at all sizes in this proof; the classical/replayed abstract bounds give the corresponding upper values through 21. The geometric 109-run witness at 22 is in that same packet.

## Why the lifting is exhaustive

For a word of length $L$ on $n$ labels, the total deletion loss across the $n$ possible deleted labels is at most $L+2n-2$, by the equal-neighbor argument in the preceding packet. So some one-label deletion loses at most $\lfloor(L+2n-2)/n\rfloor=6$ at every $(n,L)$ in the list
$$ (18,86),\ (19,92),\ (20,98),\ (21,104),\ (22,110). $$
The existing upper bounds at the smaller sizes force loss 5 or 6 at the first step, and exactly 6 at every subsequent step in this list. Thus **every** 18-label maximum is obtained by inserting one label into a 17-label word of length 80 or 81, and every word of the later listed size is generated from the complete preceding list. These claims are only used in the forward direction after verifying the full seed set; a construction that starts from one 17-label optimum would not give the same completeness.

`near.cpp` uses the collision-free Catalan dynamic program and enumerates every canonical 17-label word of length 80 by exploring all legal successors whose exact maximum continuation still can achieve 80. The previous complete 81-word result is included. For a geometric language it is not enough to inspect words with both tails fixed, and no such extra restriction is imposed here.

## Exact insertion test

A site is a boundary between old runs (including the ends), or the interior of one old run, splitting it in two. Add every possible legal placement of the new label $x$ that gains the required length. In a DS3 word, only first or last $x$ can split an old run, since any interior split produces $x a x a x$. Distinct $x$ occurrences must have nonempty stretches between them. For each old $a$, the number of runs in its projection with $x$ is precisely $1+2g_a+\ell_a+r_a$, with $g_a$ the number of internal gaps containing $a$ and $\ell_a,r_a$ its two exterior flags. Consequently the internal alphabets must be pairwise disjoint, and must avoid the intersection of the exterior alphabets; these conditions are also sufficient. Old pair projections do not change except for consecutive copies in that projection. All accepted lifts are additionally checked directly on all pairs and canonicalized by first appearance.

`insert-all.cpp` implements those rules with bitsets of internal and exterior alphabets, visiting all first/last sites and all choices of internal sites. An internal candidate whose left gap already contains a forbidden symbol makes every farther boundary forbidden as well; this is the only early loop break. The optional remaining-alphabet count only prunes a branch that cannot supply nonempty pairwise disjoint alphabets to all its internal gaps. Reconstruction and pair validation use the original word, not a sampled abstraction.

## Results and separate last-stage control

| labels | target length | complete canonical list |
|---:|---:|---:|
|17|80 or 81|8097 + 2|
|18|86|1231|
|19|92|160|
|20|98|18|
|21|104|1|
|22|110|0|

The independently coded standard-library `verify_final.py` begins
with the unique 21-label word emitted by the complete lift. It confirms
zero ways up to canonical renaming to gain six by one inserted label;
as a positive control, gain five gives 275 distinct words. Its old-letter
sets and explicit new-letter two-symbol projection checks are independent
of the C++ bitsets and reconstruction. In a separate test the C++ lift
of the complete 16-label maxima reproduced both exact 17-label maxima.

## Replay

```sh
c++ -O3 -std=c++17 near.cpp -o /tmp/c7-near
c++ -O3 -std=c++17 insert-all.cpp -o /tmp/c7-insert-all
sh lift.sh /tmp/c7-near /tmp/c7-insert-all /tmp/c7-lift | diff - COUNTS.txt
diff -u WORD21.txt /tmp/c7-lift/21.txt
python3 -B verify_final.py | diff - FINAL.txt
sha256sum -c SHA256SUMS
```

The seed DP is the expensive stage, at 245,716,095 integer states. Intermediate word lists need not be committed; the replay generates them deterministically. Compilation with native hardware popcount is optional and speeds the seed computation.
