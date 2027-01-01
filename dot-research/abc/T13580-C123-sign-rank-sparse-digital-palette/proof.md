# 260. Rank-six obstruction for the all-level reverse-bit digital bands, and vanishing density of exactly realizable level palettes

This packet strengthens the VC compatibility theorem 259 by finding an actual finite sign-rank obstruction. It excludes exact ordinary-ball realizations of the same reverse-bit signed-band architecture across a positive density of levels, even after deleting a vanishing fraction of labels. This is a scoped C1/C2/C3 architecture obstruction, not a negative solution of the unrestricted ordinary 3D ball problems. In particular it does not rule out a different stock, approximate realizations with allowed errors, partial query banks, or a critical-level realization on its own.

## 1. Exact six-label projective shattering

Use the signed reverse-bit band family B_n defined in 259. The stock labels are words w of length n (data readings w and rev(w)), and the query pair (x,y) consists of full binary words of length n in the two reading orders. A label belongs to level L when its two first mismatch indices i,j both exist, i+j=L<=n, and its two mismatched data bits agree.

Consider n0=9 and these six words, given by their 9-bit integer values, in this order:

    W=(495,274,431,82,354,16).

A trace restricted to these six words has a six-bit mask. Two masks are projectively identified if one is the complement of the other, i.e. m and 63 xor m. Take representatives 0,...,31. The following table gives, for every representative p, one query with actual level L and actual trace mask m in its projective class. Here x,y are full length-9 words, not length-L prefixes. All signs are given by the exact bit mismatch rule. There is no numerical sphere fitting in this certificate.

    p   x    y    L    m
    0   0  256    2    0
    1 274  491    9    1
    2 495  148    9    2
    3 488  152    8    3
    4 495  496    8    4
    5 274   16    3    5
    6 424  152    8    6
    7 354  256    4    7
    8 495  192    4    8
    9 431  192    4    9
   10 495  150    9   10
   11 492  150    9   11
   12 384  160    5   12
   13  96  448    5   13
   14 428  150    9   14
   15 274   32    5   48
   16 495  145    7   16
   17 480  145    7   17
   18 495  495    3   18
   19 448  192    5   19
   20 416  145    7   20
   21 368  448    6   21
   22 384  192    5   22
   23 495  495    2   40
   24 495  152    7   24
   25 480  152    7   25
   26 274  145    3   37
   27 384   32    5   36
   28 416  152    7   28
   29 256   24    7   34
   30 431   64    4   33
   31 495  145    3   32

The empty-class query in the first row has left first query bit 0 and right first query bit 1, so at L=2 no label can have matching mismatch signs. All other rows were found by a finite search and are verified independently by check.js; the table itself is the exact proof of this projective shattering property.

### A sign-rank consequence stronger than VC dimension four

Associate to six arbitrary physical points P_i in R³ their paraboloid lifts

    z_i=(1,P_(i,1),P_(i,2),P_(i,3),||P_i||²) ∈ R^5.

These six vectors admit a nonzero linear dependence sum_i lambda_i z_i=0. Give each label with lambda_i>0 a positive sign and each label with lambda_i<0 a negative sign; assign arbitrary signs to zero coefficients. No linear functional on R^5 has all six strict signs equal to that pattern: the sum of lambda_i times its value would be strictly positive on the nonzero coefficients, contradicting the dependence. Nor can a linear functional realize its complementary sign pattern, since that sum would be strictly negative. Thus at least one projective class of strict sign patterns is entirely missing for these six vectors.

Every genuine ordinary ball in R³ gives a linear functional

    F(z_i)=r²-||P_i-c||²
          = (r²-||c||²) + 2c dot P_i - ||P_i||².

On a finite stock any open-ball trace with both positive and negative labels can be made strict on all labels by slightly shrinking its radius; all selected labels had positive margin, and the radius is positive if such selected labels exist. Similarly a closed-ball trace can be made strict by slightly increasing its radius, using the positive distances from excluded labels to its boundary. The empty/all cases can also be strictly produced by sufficiently remote small or large balls; for the dependence of these particular lifts the constant first coordinate ensures both positive and negative nonzero coefficients anyway. Repeated physical coordinates cause no exception to the dependence argument.

The witness table contains one trace from every projective class, so no six arbitrary physical points in R³ can realize all these 32 traces by ordinary balls, even allowing a separate arbitrary ball for every row, either boundary convention, and all coordinate precision. In fact no rank-five sign representation of the full signed incidence matrix exists in any real vector space: the same linear-dependence argument applies to arbitrary six feature vectors of dimension at most five. Its sign rank is at least six. This is compatible with VCdim(B_n)=4 from 259; ordinary 3D ball VC alone was insufficient to detect the obstruction.

Prepending common zeros to these six data words, and matching them in the left query, shifts the mismatch sum L by the padding length while leaving right mismatch indices unchanged. The reasoning in 259 shows that the same 32 projective classes persist at the final eight levels of every n>=9. Thus the full all-level digital-band family cannot be exactly re-embedded into ordinary balls in R³ for any n>=9.

## 2. Arithmetic progression propagation to arbitrary interior levels

We need a placement theorem not restricted to the last eight levels. Let n be the ambient reverse-bit word length and suppose a level palette A⊂{2,...,n} contains the eight-term arithmetic progression

    ell, ell+d, ..., ell+7d,   ell>=2, d>=1,

with the capacity inequality

    n >= ell-2 + 18d.                                         (1)

Then no single physical R³ stock labelled by all the n-bit words can realize the complete query tables at these eight levels.

To prove this, write P=ell-2 and split P=p+q into arbitrary nonnegative integers. For a 9-bit word v let D_d(v) be its length-9d code obtained by repeating each bit d times consecutively. Repeating a word commutes with reversal. Let alpha,beta,γ be arbitrary words of lengths p,q,n-P-18d, respectively. For each of the six base words W_i of section 1 use the actual n-bit digital label

    w_i= alpha · D_d(W_i) · γ · D_d(W_i) · beta.                (2)

All six words are distinct. Given a base query (x,y,L) from the table, make an n-bit left query by taking

    alpha · D_d(x) · arbitrary completion,

and an n-bit right-reading query with prefix

    rev(beta) · D_d(y) · arbitrary completion.

Completions may all be zeros; (1) guarantees the specified prefixes fit. The query level is

    L' = P + d(L-2) + 2 = ell + d(L-2).                        (3)

This lies in the stated progression, since 2<=L<=9.

Suppose the original first mismatches of W_i with x and rev(W_i) with y are i,j. They exist within the nine original bits. The first new left mismatch is p+d(i-1)+1, since the common alpha matches exactly and all repeated blocks before the original mismatch agree. The first new right mismatch similarly is q+d(j-1)+1, since the final beta matches the right query in reverse order and the repeated suffix code is reversed bit by bit. The two mismatched data bits are unchanged by repetition. The sum of the new indices equals P+d(i+j-2)+2, which is L' if and only if the original sum is L. Thus in this case membership exactly agrees with the original band.

If the old left mismatch does not exist, the new mismatch on that side, if any, occurs after alpha and the entire length-9d repeated left code, at index at least p+9d+1. Any new right mismatch is at least q+1 because rev(beta) matches. Their sum is at least P+9d+2, strictly greater than even the largest target P+7d+2. So the label cannot be hit by this query. The same argument applies if the old right mismatch is missing. A still-missing new mismatch also excludes the label by definition. Hence the equality of traces holds in all cases, without assuming anything about the middle filler or completion bits.

The query bits on the two sides do not interfere: the two repeated code copies in (2) are disjoint, and the proof used only the left first difference in the first copy and the right first difference in the last copy when those differences occur. All six labels therefore realize exactly the six-label projective witness of section 1 in the complete digital band bank at the eight specified levels. If that bank admitted a single physical ordinary-ball realization, restricting it to these six labels would contradict the rank-six witness. This proves the arithmetic-progression propagation.

## 3. A vanishing-density level palette theorem

For every n use the entire abstract digital universe {0,1}^n (N=2^n labels). Suppose a single arbitrary assignment of real 3D sites to its labels is given, and A_n denotes levels L on which all required signed-band queries have their correct traces on that assignment, with each query allowed its own unconstrained ordinary ball. Then

    |A_n| = o(n) as n→infinity, uniformly over assignments.    (4)

The proof is additive combinatorics applied solely to the level index palette. Let r_8(B) be the maximum cardinality of an eight-term-progression-free subset of a B-integer interval. Szemerédi's theorem states r_8(B)/B→0 (E. Szemerédi, On sets of integers containing k elements in arithmetic progression, Acta Arithmetica 27 (1975), 199–245, DOI 10.4064/aa-27-1-199-245; primary publication https://www.impan.pl/en/publishing-house/journals-and-series/acta-arithmetica/all/27/0/100627/on-sets-of-integers-containing-k-elements-in-arithmetic-progression ).

Fix B. Discard the top at most 18B levels (above n-18B); partition the remaining integers in {2,...,n-18B} into consecutive full blocks of length B and one remainder of length <B. Any 8-term progression lying within a retained block has start ell<=n-18B and step d<=B, so ell-2+18d<=n. It is forbidden by section 2. Therefore each full block contains at most r_8(B) elements of A_n. Including the discarded levels and remainder,

    |A_n| <= (n/B) r_8(B) + O(B).

For fixed B take n→infinity, then let B→infinity using Szemerédi. This proves (4), with a uniform bound independent of all physical site positions and radii. Equivalently, any palette of fixed positive density δ eventually contains the required arithmetic progression with a step bounded by a constant depending only on δ.

Consequently no fixed finite number of separately re-embedded physical R³ stocks can cover a linear-size level window of this *same* reverse-bit signed-band architecture, if each level is assigned wholly to one stock (that stock is required to realize all queries of the level). Their respective palettes each have o(n) levels, and a constant-size union does too. This addresses a precise restricted C3 stock-cover mechanism. It does not exclude an arrangement assigning individual queries of one level to different stocks, and it is not a limitation on the unrelated unrestricted C3 definition.

## 4. Deletion resilience and a limited exact error bound

The arithmetic-progression argument is robust to deleting a positive fixed but possibly very small fraction of the labelled stock. Keep n,ell,d satisfying (1), and the split p+q=P fixed. Vary over all choices of alpha,beta,γ in formula (2). This gives

    2^p 2^q 2^(n-P-18d)=2^(n-18d)

pairwise disjoint six-label witnesses. Indeed the word positions parse uniquely into the prescribed prefix, first repeated code, filler, last repeated code, and suffix; changing any context or filler changes a fixed disjoint substring, and different base labels give different repeated codes.

Suppose some labels are deleted, and all level tables in the progression are required to be represented exactly on the surviving labels by one physical stock. If a six-label witness survives entirely, restrict the matching 32 query balls to these labels to recover the contradiction. Thus at least one label must be deleted in every disjoint copy. The deletion count is necessarily

    at least 2^(n-18d) = 2^(-18d) N.                            (5)

For the same fixed contexts alpha,beta, all 32 witness queries work simultaneously for every filler γ: the constructed query prefixes do not depend on γ. Even without deleting labels, if an arbitrary ball is chosen for each of these 32 queries, there is at least one wrong incidence across those queries for each six-label filler witness. The filler witnesses are disjoint, so the total sum of their query symmetric-difference sizes over the 32 queries is at least 2^(n-P-18d), hence at least one query has symmetric-difference size

    at least 2^(n-P-18d)/32                                   (6)

(round upward to an integer). This is an exact incidence-error lower bound for the particular witness bank, not a constant-relative-error bound compared with its heavy range cardinalities. It does not say that approximation with o(k) wrong labels is impossible.

A fixed positive-density palette implies an obstruction of bounded step even after small deletion. More explicitly, fix δ>0. Choose a finite B so r_8(B)/B<δ/4 by Szemerédi. If fewer than 2^(-18B)N labels have been removed, no retained block of B levels in section 3 may contain an 8-term progression: its step d<=B and (5) would require at least 2^(-18d)N>=2^(-18B)N deletions. Thus the same block bound |A_n|<δ n/4+O(B) holds. For sufficiently large n this is below δ n. In particular for any deletion fraction tending to zero, (4) still holds. A fixed constant family of separately re-embedded stocks each deleting o(N) abstract labels and each required to realize complete assigned levels likewise cannot cover a linear level window.

This robust claim concerns deletion of *labels from the known reverse-bit universe* while preserving all surviving trace incidences, not the addition of arbitrary proxy labels or the loss of a chosen sample-dependent fraction of hits per query. No claim applies to generic free 3D balls that are not constrained to this digital incidence table.

## 5. Scope and independent checks

This is a negative result for a specific strong architecture which previously achieved exact all-polynomial-window logarithmic nets for true concentric shells. It rules out converting that signed reverse-bit table into one ordinary-ball table at all levels or at any positive density of levels, no matter how nonlinear, unstable or high-precision the physical re-embedding. It is strictly stronger than the earlier no-go results based on low degree, fixed analytic maps, or coordinate precision, but only for this particular abstract table. It does not rule out a different high-overlap ball construction, a Pascal rather than reversal digital sequence, an all-threshold lower bound obtained without preserving the exact signed bands, or independent geometries for a sparse palette. It also does not establish an obstruction to a fixed critical band L=n alone, since the certificate uses multiple levels.

The native file verifies all 32 projective patterns, the simple leading-zero padding, and the arithmetic-progression bit propagation on a wide finite range of prefix/suffix splits, repetition factors, filler lengths and arbitrary contexts. An independent exact determinant control computes a null relation among six actual integer-coordinate paraboloid-lifted points; its sign class is always covered by the witness table. Rank deficiency and general real coordinates follow from the analytical dependence argument, not from this finite test. The use of Szemerédi's theorem is an external standard theorem, not inferred from enumeration.
