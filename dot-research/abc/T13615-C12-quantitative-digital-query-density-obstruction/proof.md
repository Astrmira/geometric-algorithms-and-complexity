# 261. Quantitative query-density and mean-error obstruction for reverse-bit band level palettes

Independent addendum to 260. The exact level-density no-go there assumes an entire query table is correctly represented by one physical assignment. We extend it to almost-all query prefixes and to a small mean trace-error threshold. Every assertion still refers to the same labelled reverse-bit signed-band table and a single fixed physical stock, not to free ordinary 3D ball extremal problems.

## 1. Definitions

Fix n and the N=2^n reverse-bit word labels. Delete any D of them, and assign arbitrary actual points in R³ to the surviving labels. Repeated sites, arbitrary real coordinate precision, and arbitrary sphere centers/radii are allowed.

At level L (2<=L<=n), the labelled query table consists of all pairs of binary prefixes of length L, with uniform counting measure on its 2^(2L) entries. Equivalently these prefixes define all complete query pairs with uniform counting measure, since every completion has the same level trace. The trace depends only on the prefixes (indeed the last bit at each coordinate is not needed for an included label). We count query labels, not distinct trace subsets; some entries may have identical traces.

For query label q, let T(q) be its exact prescribed digital band trace on surviving labels. Define e(q) to be the smallest possible symmetric-difference size between T(q) and the trace of any one ordinary physical Euclidean ball on that same labelled stock; either strict/closed convention can be chosen. This minimum exists since there are only finitely many traces. Set

    b_L = fraction of level-L query labels with e(q)>0,
    E_L = mean of e(q) over the level-L query labels.

Thus b_L is the fraction of query prefixes whose full prescribed trace cannot be represented exactly by any ordinary ball on this fixed assignment. E_L allows choosing the best sphere separately for each query.

Let {ell,ell+d,...,ell+7d} be an eight-term progression of levels, ell>=2,d>=1, satisfying the same capacity condition as 260:

    n >= ell-2 + 18d.

Put P=ell-2 and g=n-P-18d. The following quantitative bounds hold:

    max_(0<=j<=7) b_(ell+jd)
       >= 2^(-18d)/32 · (1 - D/2^(n-18d))_+,                  (1)

    max_(0<=j<=7) E_(ell+jd) / 2^(n-(ell+jd))
       >= 2^(-36d-3) · (1 - D/2^(n-18d))_+.                  (2)

The positive-part notation means max with zero. No constant relative-error lower bound compared to the entire heavy range is asserted. Section 4 interprets this scale.

## 2. A uniform distribution on a fixed-density subcube of each query table

Use the exact six 9-bit words, and the 32 base query pairs (x_r,y_r,L_r), r=0,...,31, from 260. Each base query pair has full 9-bit addresses; its L_r lies in 2,...,9.

Choose a fixed split P=p+q with p,q nonnegative. Randomly and independently choose alpha∈{0,1}^p and beta∈{0,1}^q uniformly. For each filler γ∈{0,1}^g, the corresponding six word labels are

    alpha · D_d(W_i) · γ · D_d(W_i) · beta, i=1,...,6,

where D_d repeats each bit d times. These six-label copies are disjoint for every context and filler, exactly as in 260. In particular for a fixed context (alpha,beta) there are 2^g copies.

For each base row r let

    L'_r = P + d(L_r-2) + 2 = ell+d(L_r-2).

Conditional on the random context, construct the row's left prefix of length L'_r by taking the first L'_r bits of the prescribed initial string

    alpha · D_d(x_r),

and filling any remaining prefix positions (past the end of that string) with independent uniform bits. The right-reading prefix is produced the same way from

    rev(beta) · D_d(y_r),

with independent uniform completion inside the prefix. If L'_r stops inside a prescribed repeated code, we can still complete the full n-bit query after L'_r to match the remaining code, then arbitrary bits. Its level trace does not depend on these bits. This observation matters: we are free to use the exact first-mismatch propagation from 260 while sampling actual query *prefix labels* in the full table.

Because p,q<=P<L'_r, the random context bits always occur inside the query prefixes. The number of genuinely fixed bits in the combined pair of prefixes is exactly

    f_r = min(9d,L'_r-p) + min(9d,L'_r-q) <=18d.

All other prefix bits are independent fair bits: they are either the random alpha and rev(beta) coordinates, or independent random completion bits for that row. Hence after averaging over contexts the row query has uniform distribution on a subcube of the full labelled level-L'_r query bank of density 2^(-f_r)>=2^(-18d). In particular for every nonnegative function H of a query at that level,

    E_context,completion H(q_r) <= 2^(18d) mean_level H.       (3)

The contexts are shared among all 32 rows, so the row distributions are not mutually independent after averaging; no such independence is needed. Row-specific completions can be sampled independently conditional on the context, or arbitrarily jointly with those marginals.

For every context and every tuple of completions, the 32 resulting rows restricted to any one of its six-label filler copies give all 32 projective sign classes of the base witness. This is the exact bit-position propagation from 260: shifted first mismatches p+d(i-1)+1 and q+d(j-1)+1 if both original mismatches exist, equality with L'_r precisely when i+j=L_r, and if an original mismatch is missing the new sum exceeds P+9d+1 or remains missing. The equal-sign rule is unchanged. All filler coordinates lie between the two repeated-code copies, so the completions and fillers do not affect this certificate.

## 3. Average over disjoint intact filler witnesses

Fix a context (alpha,beta). A deletion can destroy at most one of its disjoint six-label copies, and each deleted label anywhere participates in at most one of the disjoint copies over all contexts and fillers. Let J(alpha,beta) be the number of intact copies in that context. Summing over the 2^P contexts gives

    sum_context J(context) >= (2^(P+g) - D)_+,
    E_context J(context) >= (2^g - D/2^P)_+.                 (4)

Also the fraction of contexts having at least one intact copy is at least

    (1 - D/2^(P+g))_+ = (1 - D/2^(n-18d))_+,

because killing an entire context requires deleting a label from each of its 2^g disjoint copies.

For every context with an intact copy, and every tuple of query completions, at least one of the 32 queries cannot be represented exactly on the physical surviving stock: otherwise restrict those ordinary balls to the intact six labels, violating the exact rank-six obstruction of 260. Thus the sum of the indicators e(q_r)>0 is at least one in such contexts. Average this and apply (3) with H=1_(e>0):

    2^(18d) sum_r b_(L'_r)
       >= sum_r Pr[e(q_r)>0]
       >= (1 - D/2^(n-18d))_+.

Since there are 32 rows and every row is on a progression level, (1) follows. Repeated occurrences of the same L'_r cause no problem for the max bound.

For the symmetric-difference estimate, choose one minimizing ball for each of the 32 queries in a fixed context and completion tuple. Every intact six-label filler witness must have at least one wrong incidence across these balls. Distinct intact copies are disjoint label sets, so each such error is separately counted in the sum of the 32 query symmetric differences. Even choosing minimizing balls independently for each query does not avoid the contradiction. Therefore

    sum_r e(q_r) >= J(context).

Averaging and applying (3) with H=e gives

    2^(18d) sum_r E_(L'_r)
       >= (2^g - D/2^P)_+
       = 2^g (1 - D/2^(n-18d))_+.

Since each L'_r>=P+2, each 2^(n-L'_r)<=2^(n-P-2). Write
Emax=max_r E_(L'_r)/2^(n-L'_r). Then
sum_r E_(L'_r)<=32 Emax 2^(n-P-2). Substituting g=n-P-18d proves

    Emax >= 2^(g-18d) / [32 · 2^(n-P-2)]
                    · (1 - D/2^(n-18d))_+
         = 2^(-36d-3) · (1 - D/2^(n-18d))_+,

as asserted in (2).

Notice that both arguments allow some queries to be exact even if other queries at the same level are not, and the second allows arbitrary false-positive and false-negative errors. No query sign convention has been changed to a shell or a different geometric family.

## 4. Consequences for a positive-density palette

Let n grow and suppose D=o(2^n) labels have been deleted from each stock. Fix any delta>0. Choose a constant B as in 260 so that the eight-progression-free maximum r_8(B)<delta B/4. If a palette of at least delta n levels is proposed, discard the top 18B levels and a final remainder of fewer than B levels, then partition the rest into full length-B blocks. For all sufficiently large n at least one block retains at least delta B/4 palette levels; by the finite form of Szemerédi's theorem it contains an eight-term progression. Its step d<=B and start ell<=n-18B ensure the capacity inequality. The deleted fraction satisfies D/2^(n-18d) <= 2^(18B) D/2^n = o(1). Consequently some palette level must have

    b_L >= 2^(-18B)/64,

and some (possibly different) palette level must have

    E_L/2^(n-L) >= 2^(-36B-4)

for all sufficiently large n. Therefore for every sequence epsilon_n→0, the set of levels with b_L<=epsilon_n must have size o(n), uniformly over all physical assignments and deletions with D=o(N). The same assertion holds for the set of levels with E_L/2^(n-L)<=epsilon_n.

In the full digital stock, for a fixed level-L query every eligible split i+j=L contributes exactly 2^(n-L) labels, since the two prescribed prefixes together fix L distinct bits. Different splits give disjoint labels, as the left mismatch index is unique. Under uniformly random query prefixes, a split is eligible iff its two query bits agree, with probability 1/2. Thus the mean full-stock range cardinality at level L is exactly

    Kmean_L = (L-1) 2^(n-L) / 2.

The surviving prescribed traces can only have smaller mean cardinality. The lower bound (2) is therefore a lower bound on error on the scale of *one eligible mismatch layer*. When L grows it is at least a constant depending on d divided by L-1 of the full-stock mean range cardinality, rather than a fixed proportion of that cardinality. In a polynomial L-window it corresponds to a mean relative error on the order of at least 1/ln N for some level, with constants depending on the palette density. It does not rule out a general o(k) approximation or an independently designed geometric incidence table.

For a fixed finite collection of physical assignments, each of which has its own near-exact complete level palette as above, the union of these palettes is still o(n). This does not decide the substantially different problem of selecting a different physical stock separately for each query (for example a coloring of the query grid into a fixed number of stocks). The union bound here applies to a single stock for all 32 rows of a witness.

## 5. Native and provenance

The proof uses the exact 32-row rank-six certificate and arithmetic-progression propagation already frozen in 260, not a new sign-rank computation. The independent check tests the prefix-truncation/completion density count, including both shared context lengths, and the disjoint-context deletion average with finite exact word samples; all asymptotic steps and use of Szemerédi are analytical. The reference for level progression is the same 1975 primary theorem cited in 260.
