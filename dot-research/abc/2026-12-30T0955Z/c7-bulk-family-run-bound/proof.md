# C7: two bulk coefficient families allow at most N−1 disjoint equal-width pairs

This is an unconditional structural upper bound in a new class of old cubic banks. It does not restrict the real offsets, require pair difference irreducibility, discard tangential top ties, or assume generic timings.

## 1. Statement

Let N be the number of old labels with real scores p_i(t) of degree at most three. Partition the scores by their ordered pair (coefficient of t³, coefficient of t²). Let g be the number of distinct pairs (bulk families). Write \(L_{\rm strict}\) for the number of maximal intervals on which one label is the unique strict upper winner (there may be intervals with no strict winner if scores coincide).

For \(g=1\), \(L_{\rm strict}\le N\). For \(g\ge2\),
\[
\boxed{
 L_{\rm strict}\le (2g-2)(N-g)+3\binom g2+1.
}
\]
If all the bulk families have the same cubic coefficient, the coefficient three in the additive term can be replaced by two. In particular for exactly two bulk families,
\[
\boxed{L_{\rm strict}\le2N,\qquad M_{\rm pair}\le N-1.}
\]
When those two families have the same cubic coefficient, \(L_{\rm strict}\le2N-1\), with the same mark bound. Here \(M_{\rm pair}\) denotes the number of disjoint finite runs paired with possibly different displacements in the new constant-offset envelope, with the overlap/equal-width/disjoint-span definitions of 04-paired-times.tex. The proof uses only the old bank and even bounds arbitrary selected finite old runs whose closed spans are disjoint.

This is a restriction of the genuine cubic problem, not a general upper bound when g grows without bound. Its leading linear constant for g=2 is much smaller than the unrestricted known 3/2 lower bound; that lower construction must therefore use more than two distinct leading quadratic/cubic coefficient combinations.

## 2. Linear envelopes within bulk families

Merge precisely identical scores into one class for counting. Keeping only one representative cannot destroy any originally strict winning interval; it may create additional strict intervals where identical old labels tied. Thus it suffices to prove the bound with distinct polynomial scores. Let N'<=N be the number after merging; g is unchanged because identical polynomials have the same bulk.

For each group u write the group scores as \(F_u(t)+\ell_{ui}(t)\), with \(F_u=a_u t^3+b_u t^2\) fixed and \(\ell_{ui}\) affine. The group envelope is
\[
E_u(t)=F_u(t)+H_u(t),\qquad H_u=\max_i\ell_{ui}.
\]
The affine envelope \(H_u\) is a continuous convex piecewise-linear function. Its slopes strictly increase at each actual breakpoint, and it has at most N'_u−1 distinct breakpoints. An affine score which is never strictly maximal may touch at a group breakpoint but makes no additional break. Indeed if it ties a strictly active affine function at an isolated parameter, its difference changes sign, so the currently active affine function cannot remain active on both sides unless the scores coincide (already merged). Thus all isolated internal top ties are among the counted group breakpoints.

Count each group breakpoint separately, even at simultaneous times in different groups. Let m be their total count, so m<=N'−g<=N−g. Call a group breakpoint visible if its group envelope is strictly greater than every other group envelope at that time; otherwise inactive. Write v and i for their respective counts, so m=v+i. A strict winning interval of the full bank can end only at a visible group breakpoint or a time when two distinct group envelope maxima tie at the full upper envelope. The latter times are contained in the union of all pairwise group equalities. If \(r_{uv}\) is the number of distinct real zeros of \(E_u-E_v\), therefore
\[
L_{\rm strict}\le v+1+\sum_{u<v}r_{uv}.
\]
This includes all genuine tangential strict-winner interruptions. Counting zeros of lower, nonwinning groups too can only overestimate the number.

## 3. The two-group zero bound and inactive-jump charging

Fix two distinct groups. Put
\[
D(t)=E_1(t)-E_2(t)=P(t)+H_1(t)-H_2(t),
\]
where P is a polynomial of degree two or three because the groups have different bulk pairs. Thus on any open common linear-envelope cell, D is a nonzero polynomial of degree at least two. In particular it has finitely many distinct real zeros, with no nonempty zero interval. Let r be their count.

A group-1 breakpoint is pair-inactive if D<=0 there, and a group-2 breakpoint is pair-inactive if D>=0 there. Denote their total by i_{12}. This deliberately includes ties at D=0; such a group is not strictly larger than its pair competitor, and hence it cannot be a globally visible group breakpoint.

On an open real interval where \(P''\ge0\), D has nonnegative second derivative between breakpoints, upward derivative jumps at group-1 breakpoints and downward jumps at group-2 breakpoints. Therefore on any closed subinterval without group-2 breakpoints in its interior, it is convex (one-sided derivatives are nondecreasing; upward jumps allowed). The dual statement on a region \(P''\le0\) is concavity in the absence of group-1 interior breakpoints.

Call a sign between D zeros *wrong* whenever it is positive in the convex region or negative in the concave region. Call the opposite sign *good*. Two elementary charging rules hold on either such curvature side:

1. A wrong-sign interval between two consecutive D zeros with both endpoints in that curvature side (including the endpoint where P''=0) must contain a breakpoint of the opposing-jump group in its open interior. For example, convexity and two zero endpoints would force D<=0 if there were no group-2 breakpoint, contradicting a positive interval. Any such group-2 breakpoint there is inactive since D>0. The concave argument is identical with group-1 jumps and D<0.
2. Two consecutive good-sign intervals separated by a D zero strictly in the curvature side likewise require an opposing-jump breakpoint at the separating zero. For example if both signs are negative in the convex region, the zero is a strict local maximum (not just a sign-changing crossing). If no negative group-2 derivative jump occurred there, D would be convex in a sufficiently small neighborhood, which is impossible. At that point D=0, so the breakpoint is inactive. The concave dual is the same.

These two rules charge distinct required breakpoints: intervals used by rule 1 are disjoint open intervals, and rule-2 roots are distinct endpoints, never their interiors. If simultaneous breakpoints occur, the presence of at least one breakpoint of the indicated opposing-jump group still follows; choosing that group's occurrence counts one valid charge even if the other group also breaks there.

This is the key reason that only **inactive** breakpoints, not all envelope breakpoints, govern the cross-zero count.

## 4. Exact sign counting, including the cubic inflection and tangencies

For clarity the counting below is purely about the signs of the open intervals complementary to distinct D zeros. Every sign is positive or negative and remains constant throughout its interval because zeros are finite and D continuous. Tangential zeros may separate two identical signs; they are not discarded.

### 4.1 Cubic bulk difference

Assume first the cubic leading coefficient of P is positive. Then D tends to negative infinity on the left and positive infinity on the right. There is a unique t_0 with P''=0; the left curvature side is concave and the right convex. Consequently if each side is read from its infinite endpoint towards t_0, its initial sign is *wrong* (negative left, positive right). When the cubic leading coefficient is negative, reverse the two sign names and curvature sides; the same initial-wrong property holds.

For a given side with r_s zeros strictly inside, read the r_s+1 intervals ending at t_0. Let p be the number of wrong-sign intervals and q the number of good-sign intervals. If r_s=0 all stated inequalities are immediate. Let i_s count the distinct valid inactive charges inside this side.

First suppose D(t_0) != 0.

* If the final sign at t_0 is good, at least p−1 wrong intervals are bounded by two zeros (all except the initial tail). There are at most p runs of good intervals, since the sign list starts wrong. Thus there are at least max(0,q−p) consecutive-good adjacencies. By the two charging rules,
  \(i_s\ge(p-1)+\max(0,q-p)=\max(p-1,q-1)\).
  Hence \(r_s=p+q-1\le2i_s+1\).
* If the final sign at t_0 is wrong, there are at least p−2 bounded wrong intervals, excluding the initial and final components, and at most p−1 runs of good intervals. Therefore
  \(i_s\ge(p-2)+\max(0,q-p+1)=\max(p-2,q-1)\),
  and \(r_s\le2i_s+2\). This formula is used for r_s>=1; the zero-root case is already trivial.

Since D(t_0) is nonzero, its actual sign is the same on both sides near t_0, but the *wrong-sign* designation reverses when curvature reverses. Thus one side ends good and the other wrong. Their combined zero count is at most \(2(i_L+i_R)+3\).

If D(t_0)=0, count that single zero separately. On each side the final interval before t_0 is now bounded by two zeros whenever r_s>=1; it can be charged if wrong. The number of bounded wrong intervals is at least p−1 regardless of final sign. If the side ends good, the preceding bound gives \(r_s\le2i_s+1\). If it ends wrong, there are at most p−1 good runs and the bound becomes \(i_s\ge\max(p-1,q)\), hence \(r_s\le2i_s\). The zero-root side again causes no exception. Adding both sides and the t_0 root gives at most \(2(i_L+i_R)+3\), whether the root at t_0 crosses or is tangential. Charges at t_0 itself are not needed.

Because different curvature sides have disjoint open interiors, their charged breakpoints do not overlap. Every charge is among i_{12}, so in all cubic cases
\[
\boxed{r\le2i_{12}+3.}
\]

### 4.2 Quadratic bulk difference

Now P has a nonzero quadratic coefficient. Curvature has one fixed sign everywhere, and both infinite tails have the wrong sign (positive if convex, negative if concave). Read the r+1 complementary intervals from left to right. If r=0 the conclusion is trivial; otherwise the sign list starts and ends wrong. With p wrong and q good intervals, there are at least p−2 bounded wrong intervals and at most p−1 blocks of good intervals. Thus \(i_{12}\ge\max(p-2,q-1)\) by the same charging rules, and
\[
\boxed{r=p+q-1\le2i_{12}+2.}
\]
These arguments cover multiple roots, simultaneous breakpoints, and ties where the same strict winner resumes afterwards. No genericity assumption is used.

## 5. Sum the pair charges across multiple families

Each pair-inactive occurrence of a group breakpoint is globally inactive and involves only one competitor group. A single global inactive occurrence can be counted in at most g−1 pairs. Hence \(\sum_{u<v}i_{uv}\le(g-1)i\). Apply the cubic bound (or the quadratic one for all pairs when cubic coefficients agree):
\[
\begin{split}
L_{\rm strict}
&\le v+1+2(g-1)i+3\binom g2\\
&=m+(2g-3)i+3\binom g2+1\\
&\le(2g-2)(N-g)+3\binom g2+1.
\end{split}
\]
If g=2 this becomes \(2(N-2)+4=2N\). With a quadratic pair difference it becomes \(2N-1\).

Finally, after merging identical score classes all open cells of the listed cuts have a unique strict winner; actual strict runs of original labels can only occupy some of these cells, and merging cannot split an originally strict interval. The first and last cells are unbounded; if a strict winner is absent in an unbounded cell due to coincident scores originally, that cell is still unusable for finite pair marks. Two marked finite cells cannot be consecutive, since adjacent old strict runs share a boundary point and the closed union spans in the pairing definition must be disjoint. If the global bound counts extra nonwinning group-equality cuts, these can subdivide a strict run but do not make it harder to upper-bound marks: choose a cut cell within each marked run, then between any two chosen cells there must be at least one unused cell (otherwise the marked old runs meet at their common cut). Equivalently use only actual strict-run boundaries after merging, whose number is bounded by the same count. Thus at most ceil((L_bound−2)/2) disjoint finite runs are marked. For the two-family bound \(L_bound=2N\), this is N−1.

## 6. Independent exact controls and scope

The replay factors all pair differences of finite integer-score banks into irreducible rational polynomial factors and isolates their real roots exactly. Distinct factor roots are separated with rational isolating intervals, preserving coincidences by factor identity. It computes the actual strict global winner runs, including interruptions by a tangential tie even when the same winner resumes, and each group's actual affine-envelope breakpoints by literal comparisons on complementary rational cells. For every group pair it verifies all actual pair zeros, pair-inactive breaks, the two explicit charging rules on bounded wrong intervals and tangential good-good roots, and both exact zero-count inequalities. It then checks the g-family run bound and the two-family constants.

Controls include constructed tangencies at ordinary smooth times, tangencies exactly at an inactive group breakpoint, cubic inflection roots, simultaneous group breakpoints, inactive internal lines, and random two-to-five-family banks. The proof above, not the finite replay, establishes the result for arbitrary real coefficients.

No improvement for unrestricted equal-width pair counts is claimed. The two-family old-run bound is already tight in order (indeed two individual cubics can have three simple cross roots), and stronger constraints on actual equal-width pairing are possible within this class but not established here.

## 7. Sharp old-run constants in the two-family theorem

The run upper bounds are exact for every N>=2, though this is not a sharpness proof for the pairing upper bound. Write k=N−1 and use one background score zero plus
\[
p_j(t)=\varepsilon t^3-(t-3j)^2+1/4,\qquad j=1,\dots,k.
\]
There are exactly two bulk families; the k foreground scores have the same cubic/quadratic coefficients. With epsilon=0 the k positive bump intervals are disjoint, each around its center 3j, and the zero score strictly wins between them and on both tails. The strict winner word has 2k+1=2N−1 runs, attaining the common-cubic bound.

For rational \(\varepsilon=1/(1000(k+1)^3)>0\), every foreground score at its own center 3j is strictly positive and strictly greater than all the other foreground scores. The zero score strictly wins at the sample preceding the first bump, at all midpoint gaps, and at the sample \(3k+1\) after the last bump: the quadratic loss is at least one at these samples, and the common cubic contribution is less than 1/10 throughout that fixed finite range. Thus at least 2k+1 alternating sampled runs occur. On the far right the cubic contribution dominates and the highest-slope foreground line (label k) eventually wins strictly, giving an additional run. Consequently at least 2N runs occur, and the proved upper bound gives exact equality. Their coefficient data are rational. The replay verifies these exact constants for k=1,...,8 in each case.

An elementary actual equal-width construction within the common-cubic subclass gives floor((N−1)/2) pairs: take the same disjoint quadratic bumps with epsilon=0 and a rational initial radius R>0 (say R=1/2). Pair disjoint consecutive bump pairs (1,2),(3,4),... . For each pair choose a distinct rational positive displacement h<R/2. Add constants to that first bump and second bump equal respectively to \((R+h)^2-R^2\) and \((R-h)^2-R^2\), keeping the background offset zero. Then the bounded background run between those two bumps shifts right by h at both endpoints, retaining its width with overlap. The bump centers may have any fixed sufficiently large separation, so the selected background spans are disjoint. The offsets are pairwise distinct since h values are distinct and the two signs differ; an unused last bump may take a small other offset. Relabel by offset order and, if desired, add a common constant to make all offsets positive. This gives a partial lower within this restricted family, not a match to the N−1 pairing upper or an improvement of the unrestricted 3/2 rate.
