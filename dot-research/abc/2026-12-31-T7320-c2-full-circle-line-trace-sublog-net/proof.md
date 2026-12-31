# C2/C1: sublogarithmic strong nets for actual full-circle and full-line traces

This theorem uses the new precision-free relative row-overlap incidence count with exponent on R=N/k, rather than the earlier restriction to prescribed common circle pencils. A true connecting fact is that distinct supporting circles/lines have at most two shared physical labels, while on one carrier a true ball's trace is a single circular or linear interval. No common inversion origin, fixed carrier repertoire, or numerical precision is assumed.

## 1. Statement

Let P be any N distinct real three-dimensional sites. Consider any family of actual ordinary open-ball traces of size at least k, subject to the hypothesis that the **entire actual trace** of each row lies on some (row-dependent) true Euclidean circle or straight line. Set R=N/k. Then its primal transversal satisfies
\[
                               \tau_k=o(R\ln R)
                       \qquad\text{uniformly as }R\to\infty .
\tag{1}
\]
In particular this holds at k comparable to ln R, with arbitrarily high geometric precision and no bound on the number or mutual orientations of carriers. If k is so small that k/ln R tends to zero, (1) is already trivial by choosing the entire stock; the proof below handles all other scales uniformly. For exact heavy thresholds k->infinity the nontrivial content is that a family of entirely circular or collinear true traces cannot force the full logarithmic factor. The estimate is not a general linear bound and does not cover approximate circular support.

We use the incidence theorem in c2_sparse_incidence_ratio_exponent: for every fixed eps>0, whenever k is sufficiently large and distinct actual rows of size at least k have pairwise overlap at most zeta(eps) k, their number is at most C_eps R^{1+eps}, with no precision restrictions. We will establish overlap <=2 for the appropriate subfamilies, independently of eps, so the prior small-relative-overlap quantitative circularity does not arise.

## 2. Exact trimming and unique carriers

We may assume exact size k when proving a net upper bound. For any actual open-ball heavy row, first slightly shrink its radius preserving all currently strict hits and making every original miss strict outside; then make a sufficiently small center perturbation that preserves these classifications and avoids the finitely many stock bisectors. Choose a radius between its kth and (k+1)st ordered distances to retain exactly k of the original hits (if it already has k, no trimming is necessary). This yields an actual ordinary-ball trace, never adding exterior labels. A hitting set for these chosen subtraces hits all original rows. The trimming need not remain in the original restricted query repertoire because it is used only to certify subsets that suffice for hitting; the incidence theorem itself allows arbitrary actual balls. Repeated equal subtraces can be deduplicated.

Assume henceforth k>=16; the smaller case will be subsumed by the final trivial whole-stock comparison for sufficiently large R. Any k distinct points lying on a true circle are not collinear, because a line intersects a circle in at most two points. Three such noncollinear points uniquely determine that circle in R^3. Similarly a collinear set determines its straight line. Thus each exact-k row has a unique carrier among these two types. Two distinct carriers share at most two distinct points: different circles either lie in a common plane (intersection at most two) or their planes meet in a line (again at most two); line-circle at most two and distinct lines at most one. These properties are exact for physical labels.

For a fixed circle C, the true score of any ball restricted to C, parametrized as o+r_C(u cos theta+v sin theta), has the form a+b cos theta+c sin theta. Its open positive set is empty, full, or one connected circular arc (including the full circle minus a possible endpoint in a degenerate equality case). Consequently on the finite stock P intersect C ordered cyclically along C, every actual row on C is a single contiguous circular interval, and any actual ball restricted to a chosen subset of C still has that property. Boundary ties are classified by the original strict hit convention. For a fixed line, ball intersection is an ordinary interval in its linear order, with the same discrete property.

## 3. Actual representative arcs with a constant number of disjoint packs

Fix one carrier containing n_C stock labels and all its assigned exact-k rows. If it is a circle and n_C=k, there is just one distinct full carrier row, so keep it. Otherwise choose a cut of its cyclic label order (or use the ordinary order on a line) and number the labels from 0 to n_C-1. Each row is specified by its start label and the next k labels in that order, allowing wrap on a circle. Its start is unique when n_C>k. Put d=floor(k/2).

Process the starts in increasing numerical order. Keep the smallest currently uncovered start s, assigning to its representative all as-yet uncovered rows whose starts t satisfy s<=t<s+d. This defines an actual representative row family and a row-to-representative assignment. Its selected starts differ by at least d in the linear numerical order (the last-to-first wrap gap need not be large). Every assigned row has at least k-d+1>=k/2 actual labels in common with its representative: the unwrapped integer intervals [s,s+k-1] and [t,t+k-1] contain k-(t-s) common integers, which correspond to distinct cyclic labels as k<=n_C. This holds even if one interval wraps.

There is an absolute constant number of colors making the selected rows within this carrier pairwise disjoint in each color. On a line, at any label the selected start indices of covering rows lie in an interval of length k and are spaced by d, so depth is <=1+k/d<=4. The interval graph can be greedily colored with that many colors. On a circle the eligible covering start positions comprise a cyclic interval of k labels, which splits into at most two ordinary intervals around our fixed cut, total length k. Thus their count is at most 2+k/d<=5. Wrapping representatives have starts in a single suffix of length <k, so at most four of them occur; give every such representative its own color, not shared with the other representatives. The remaining nonwrapping representatives form ordinary intervals of depth at most five and admit a greedy coloring with at most five colors. Hence a fixed palette of twelve colors more than suffices uniformly, including endpoint and wrap cases. In the full-circle single-row case use one color. Each representative is an actual original trimmed row, not a manufactured subset or union.

Apply this procedure independently to every unique carrier, reusing the same finite color palette across carriers. In any one global color, two representatives on the same carrier have no shared labels, while representatives on different carriers intersect in at most two physical labels by §2. Thus the overlap premise of the precision-free R-exponent incidence theorem is <=2/k relative, tending to zero for sufficiently large k. For every fixed eps>0, once k is large enough that 2<=zeta(eps)k and its other fixed minimum size requirement holds, the total number M_* of representative rows satisfies
\[
                               M_*\le C'_{\eps} R^{1+\eps}.    \tag{2}
\]
The constants include the fixed color palette. This argument controls the actual sphere query traces of the selected representatives, not just a sparse abstract family of intervals.

## 4. Constant-size actual circle-stock repairs under random sampling

Every row has been assigned to an actual representative A with at least k/2 shared actual labels. On the induced circle or line order of this representative's own k physical labels, divide them into eight consecutive blocks of sizes floor(k/8) or ceil(k/8), so every block has at least k/16 labels. This is possible for k>=16. Any actual assigned row intersects A in a contiguous circular or linear interval by §2, of length at least k/2. Such an interval contains an entire block: if it contained no complete block, it could meet at most two consecutive blocks partially (a cyclic interval that wraps is treated in the same cyclic block order). Its size would then be at most 2 ceil(k/8)<k/2 for these k. The full interval case is immediate. Thus selecting at least one label from each block hits every row assigned to A; replacing the whole repair by eight fixed labels suffices.

For a small fixed positive number c, sample each original stock label independently with probability
\[
                             p=\min(1,c\ln R/k).               \tag{3}
\]
If p=1, selecting all N=kR<=c R ln R labels already achieves the intended bound, without any large-k assumptions. Otherwise p k=c ln R, and the probability some block of a fixed representative A is missed is at most
\[
                8\exp(-p k/16)=8R^{-c/16}.                    \tag{4}
\]
This is an exact actual-label block calculation, stronger than needing a generic epsilon-net failure bound on A. For each such unfinished representative add one available physical label from each of its eight blocks. Once repaired, every original row assigned to that representative is hit (even if the earlier sample had in fact already hit it). All events may be correlated; linearity of expectation is sufficient.

Choose eps<c/32 in (2). In the nontrivial case p<1, we have k>c ln R->infinity, so (2)'s fixed minimum k and overlap requirements hold uniformly for all sufficiently large R. The expected resulting hitting size is at most
\[
        c R\ln R+ 8\cdot 8 R^{-c/16} M_*
            \le cR\ln R+O_c(R^{1+\eps-c/16})
            =cR\ln R+o(R).
\tag{5}
\]
A realization no larger than its expectation exists. Since c is an arbitrary fixed positive number, this proves (1) uniformly as R->infinity. If a requested fractional upper bound on R ln R is specified, use half that fraction as c and then take R sufficiently large. There is no dependence on actual numerical precision or a prespecified carrier list; uniqueness was obtained from each row's own true hits.

## 5. A conditional approximate-carrier extension (not a consequence of near-sphere concentration)

Here is a precise stability target. Suppose exact-k **actual** ball traces I are assigned to carrier keys G, each with its own fixed physical label stock S_G carrying a chosen cyclic or linear order. Assume different carrier stocks intersect in at most eta k actual labels, where eta->0 at the scales under consideration. For each row assume there is an intended contiguous arc B_I of exactly k distinct labels in its S_G, with physical-label symmetric difference |I triangle B_I|<=eta k. These are explicit table-quality and cross-carrier premises; the physical coordinates of S_G need not lie exactly on a circle. If k,R->infinity, these assumptions also imply tau=o(R ln R).

Indeed apply the start-selection and constant coloring of §3 to the intended arcs, but select their corresponding **actual** queries as representatives. If several rows have the same intended arc, one actual representative suffices because all such rows have large actual overlap. Same-color intended arcs within one carrier are disjoint, so their actual traces overlap in at most 2 eta k; across different carriers actual overlap is at most 3 eta k. Thus the relative incidence theorem still bounds the actual representative bank by (2) for every fixed eps once eta is sufficiently small. Every assigned actual row overlaps its actual representative in at least k/2-2 eta k>=k/4 for small eta.

The exact eight-block repair no longer applies because actual restrictions need not be contiguous. Instead use the actual generic VC epsilon-net theorem on each representative stock A at relative threshold 1/4. Under a global Bernoulli sample with expected pk=c ln R labels on A, the probability of failure on that fixed stock is at most poly(1+pk) exp(-c_1 pk) with an absolute c_1>0. For completeness, condition on its binomial sample size m_A being at least pk/2 (otherwise a Chernoff tail exp(-pk/8) suffices). Its conditional distribution is a uniform distinct m_A-subset. The paired relative-sampling lemma in c1_c2_arbitrary_threshold_precision_free_inverse_concentration with p0=1/4 and fixed error 1/2 bounds the probability of missing any true restriction of size >=k/4 by O((1+m_A)^v exp(-c_2 m_A)), where v is the absolute actual-ball trace-growth exponent. For pk large this is at most poly(1+pk) exp(-c_3 pk), uniformly m_A>=pk/2. Repair a failed stock with a fixed constant-size relative VC net. The expectation argument (5) then works by choosing eps<c_1 c/2. Thus all actual-overlap and sampling steps survive this explicitly small Hamming-error model.

This does not follow merely from each true row lying close to some geometric circle. In particular the recent thin-slab inverse often produces a circle **on that row's own query sphere**, where projection onto the circle makes its own true ball power identically zero. Neither the arc Hamming quality nor the small intersection of different carrier stocks is automatic in such a zero-margin setting. Proving an appropriate common-carrier/near-arc grouping under actual arbitrary precision remains an open geometric step, and the main free-ball full-log C1/C2 questions are not implied by this exact or conditional theorem.


The companion controls use 539 distinct rational physical labels on two genuinely intersecting circles, two separated circles and one line. All 543 actual sphere queries are verified on the entire stock (292,677 exact power checks); after rejecting 30 mixed-carrier traces, 410 distinct exact-16 full-carrier rows remain, with 513 true arc checks and 14 wrapping query cases. The actual representative/color procedure yields 59 representatives, covers all 410 rows, verifies all 410 actual eight-block repair obligations and 627 same-color pair overlaps. A separate physical bank on two perpendicular semicircles has two exact-16 true ball traces sharing both common circle points, attaining the cross-carrier bound two. The shifted intended-arc control retains all 410 physical rows, uses 61 representatives and checks 716 same-color overlap pairs under the stated Hamming-error interface. These are exact geometric/combinatorial controls; the asymptotic o(R ln R) conclusion uses the earlier incidence theorem, not a finite fit.
