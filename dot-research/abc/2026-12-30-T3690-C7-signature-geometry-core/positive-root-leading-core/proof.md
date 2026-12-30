# C7: the internal mark core uses positive-norm cubics and concordant leading/offset ascents

## 1. One-sided interior adjacency lemma

Let X->Y be a strict ordinary adjacent winner change in a compressed DS3 lower-envelope word of cubics. Suppose there is a strict earlier occurrence of Y and a strict later occurrence of X. Choose samples at these two occurrences and at the adjacent X,Y runs. The projected order is Y X Y X. At these four increasing samples the comparison p_X-p_Y has signs +,-,+,-. Therefore it has at least three distinct sign-changing real roots. It must be a genuine degree-three polynomial, with precisely three distinct simple real roots, and strictly negative cubic leading coefficient (its sign after the last of those roots is negative).

Consequently

    A_X < A_Y,
    nu_{XY}=2(B_X-B_Y)^2/[3(A_X-A_Y)^2]
               -2(C_X-C_Y)/(A_X-A_Y) > 0.

The latter is the sum of squared centered roots of the monic cubic, hence strictly positive. Also first(Y)<first(X) and last(Y)<last(X): adding an earlier X before the first Y or a later Y after the last X would yield five alternating runs. Note we require only an earlier Y and later X, NOT both labels fully interior individually.

## 2. Improved hard-core pruning

Use the stronger union-bound observation in c7-sandwich-mark-sharp-linear-and-forward-core/sharper-union-proof.md: at most 2N-4 marks have the owner first/last occurrence in either bank, because such a mark must be the first/last among that owner's ordered marked list (offset extrema cannot own any).

For each other mark, the owner has both earlier and later occurrences in both banks. To ensure the lemma for its old entering comparison H_old->i, only require H_old has a later occurrence: exclude its LAST run as such predecessor. To ensure the lemma for its old outgoing comparison i->R_old, only require R_old has an earlier occurrence: exclude its FIRST run as such successor. Similarly for the new entering/exiting comparisons. Each specified extremal run serves in that specified neighbor role for at most one marked owner. Thus at most N marks per role, total 4N more, are excluded.

After at most 6N-4 exclusions, ALL four endpoint comparisons of every remaining mark are genuine cubics with three distinct real roots, nonzero leading difference, positive centered norm, and an increase in leading coefficient along the strict winner transition. This is stronger for the algebraic purpose than removing all first/last donor occurrences in both directions.

If only the TWO mandatory offset-ascent edges are of interest, prune just the old outgoing first successor and new entering last predecessor, losing <=2N additional marks, hence <=4N-4 total.

## 3. Concordance restrictions and sandwich refinement

At every forward mark old outgoing i->R has d_i<d_R and new entering H->i has d_H<d_i (the strict comparisons in the previous sandwich proof). In the two-edge core above, they also have A_i<A_R and A_H<A_i. Thus H,i,R form a strict chain of length 3 in the common coordinate order on (d,A).

If the stock has no increasing chain of three labels ordered strictly by BOTH constants d and leading A, the unrestricted number of ordinary forward equal-width marks is <=4N-4. In the stronger antitone case d_i<d_j always implies A_i>=A_j, the old outgoing offset ascent alone cannot have an earlier outgoing donor and a later owner. Therefore each mark charges either the owner's last old run (at most N-2 such owners) or its outgoing donor's first old run (at most N-1, since higher offset cannot be the global minimum). The resulting universal bound is 2N-3 (N>=2). These are unconditional structural subclasses and not the unrestricted linear conjecture.

For marks that are sandwiches in both banks there is a further capacity constraint. If an owner has two such marks, the first sandwich is its first occurrence in both banks and the last is its last occurrence in both (because the other marked pair supplies a later/earlier occurrence). At its first sandwich H i H followed by a later i, the signs of p_i-p_H on H i H i are +,-,+,-, giving A_i<A_H. At its last sandwich, preceding i gives i H i H, signs -,+,-,+, giving A_i>A_H. These statements apply in old and new bank separately. Both old donors must have higher offsets than i; both new donors lower offsets. Consequently an owner with two doubly-sandwich marks requires a leading point in EACH of the four strict quadrants around (d_i,A_i). Let q count these quadrant-rich labels. Then the doubly-sandwich family has

    M <= (N-2)+q

as well as the prior bound 2N-6 (N>=4). In any globally monotone or antitone leading/offset order there are no quadrant-rich labels, so M<=N-2. This does not constrain the wider same-donor union to one per owner; its separate asymptotically sharp bound is 2N-4.

## 4. Positive-only bad signature budget in the fixed-leading generic proof

The earlier T2175 fixed-leading constants theorem discards bad colors, retains independent old cyclic cubic comparison fields over a common quadratic extension, uses its local field obstruction for the one/two old color fields and up to two new colors, and derives m<=6t+3log_3(29)(N-1) on a proper-hypersurface complement in the constant coefficient fiber. Its bad color definition includes zero leading difference, zero norm, and collisions of trace or norm (including factor three) with another color in the same owner star.

By section 2, after 6N-4 boundary exclusions every actual endpoint color is among the POSITIVE pool: nonzero leading difference and nu>0. Apply the exact same independent private-divisor proof only to these fixed leading colors. Their ν>0 ensures nondegenerate critical roots. In the local obstruction, every actual old/new endpoint color is in this pool; hence every invocation of mean/norm equality or factor-three exclusion is between two such colors in one owner star (or a norm of 3 times an old positive norm, itself positive). There is no use of collisions with nonpositive-norm or leading-degenerate colors. Thus define t_+ to count only positive-pool colors bad by signature collision against another positive-pool color at the same owner. Discard marks touching them (<=6t_+ as before). All remaining hypotheses of the proven T2175 field and local branch sample argument are unchanged. This gives the scoped generic refinement

    m <= 6N-4 + 6t_+ + 3log_3(29)(N-1)

outside a proper algebraic hypersurface of the fixed leading constant space. This refinement is NOT a proof that the exceptional constants can be removed.

As in the separate planar-group budget, if the positive bad colors can be covered by leading affine-rank-two groups of total incidence L, plus t' uncovered positive bad colors, replace 6t_+ by 18L+6t'. The grouped endpoint event bounds themselves are unconditional.

Many raw leading-signature collisions can be irrelevant. For example take leading triples (A,B,C)=(a,a²,a³) on distinct integer a. Then every pair has

    nu_{ab}=-(2/3)(2a²+ab+2b²)<0,

yet for fixed even a the value repeats under b -> -a/2-b, yielding quadratically many collision colors in the symmetric interval of integers. The leading affine span is three for four or more different a. Here no pair belongs to the positive pool and in fact there is an unconditional elementary stronger bound: each comparison is strictly monotone in t with direction determined by A, since its derivative quadratic has negative discriminant. Thus all actual winner changes decrease A, and each label wins at most one interval. At most N-2 finite owner runs can be marked (for N>=2). This concrete family demonstrates why counting all raw norm collisions can overstate the true obstacle.

## 5. Exact controls

Run node check.js with the 19 bank JSON files from c7-hard-maximal-9-10-letter-cubics as positional arguments. It checks the leading coefficient and centered-norm strictness for every adjacent sampled pair with earlier second/later first labels, using exact BigInt coefficient differences; strict sample comparisons were certified in that separate bank proof and imply this test. Across 1,000 hard words there are 17,866 such adjacencies, all pass. It also checks the exact quadratic symmetry of the negative-norm moment-curve example. In the symmetric a interval from -64 to 64 (129 labels) it records 5,520 bad norm colors by the indicated mirror symmetry, out of 8,256 total, while every norm is strictly negative. Smaller stocks give the same phenomenon. These are exact controls of the analytic order reductions, not numerical discovery of an unrestricted bound.
