# C1/C3: full-log expensive centered separable traces must be rank-diffuse and countermonotone

## 1. Statement
Take an arbitrary finite planar labelled stock P of N positions, coordinate ties and arbitrary precision allowed. Consider a uniformly bounded-format semialgebraic family of queries
\[
 F(X)+G(Y)<0 ,
\]
where for each query there are pivots u,v such that F is nonincreasing on X<=u and nondecreasing on X>=u, and G likewise about v. We use real-valued functions on the full stock coordinate domains; weak <=0 also works. Axis-parallel ellipses of arbitrary aspect are the principal example. True parabolic-cylinder balls with a unimodal Y profile also qualify; the general quartic with two distinct local minima is **not** included in this statement. The degree/format is fixed. Neither the coordinate spacing nor the pivot and query parameter sizes are bounded.

Let k be a threshold, R=N/k tending to infinity, and assume the family's strong net cost is >=cR ln R with fixed c>0. Fix any small constant xi>0. We construct a net S of at most xi R ln R labels (for all sufficiently large R) such that every heavy query missed by S has the following rank-diffusion property.

Independently sort the two coordinate lists of P, ties in any fixed order, and build balanced binary rank trees, with depth
\[
 D=\min\{\lceil\log_2 N\rceil,\lceil \log_2(R(\ln(4R))^3)\rceil\}.
\]
For a pivot coordinate choose its lower-bound rank, clipped to [1,N], and follow that rank's tree path. A label p's X-exit depth e_X(p) is the first positive depth at which its rank is outside this pivot cell, or D+1 if it never leaves; define e_Y analogously. These exit depths are query-dependent but use the same two rank trees for all queries at this threshold. Then, for either marginal and every interval of w consecutive positive exit depths contained in [1,D],
\[
 \#\{p\in P\cap J:e_X(p)\text{ in the interval}\}
 \le C_{D_{\rm fmt},\xi}\,k\,\frac{w+\ln\ln(4R)}{\ln(4R)} ,
\tag{1}
\]
and likewise for e_Y. The deepest never-exiting cell contains o(k) stock labels. Thus a full-log expensive trace cannot place a positive fraction of its hits in o(ln R) consecutive rank-exit scales on either axis.

Add a common rectangle net of size o(R ln R), also made of actual stock labels. Choose xi<c/4. The family of still unhit k-heavy queries continues to require >=(c/2)R ln R marks for R sufficiently large. For any one of these queries, partition its actual hits into four quadrants about (u,v), with coordinate equality assigned consistently to either one of the two sides. At least one quadrant has k/4 or more labels. In every quadrant containing at least beta k hits, for any fixed beta>0, consider the probability law of
\[
 (e_X/\log_2 R,\ e_Y/\log_2 R)
\]
under the uniform distribution on its actual hit labels. For every sequence R->infinity of such stocks and residual queries, each subsequential weak limit of these laws:
1. is supported on [0,1]^2;
2. has both marginal densities bounded by a finite constant depending only on xi,beta,format;
3. has no positively ordered pair in its support (the partial order is strict increase in both coordinates);
4. equivalently, if its random vector is (U,V) with continuous marginal distribution functions F_1,F_2, it satisfies F_1(U)+F_2(V)=1 almost surely.

This is exact countermonotone coupling in the marginal probability ranks of the limiting exit depths. It is substantially stronger than merely having negative correlation. In particular an expensive ellipse's actual hit inventory in each positive-mass quadrant must spread across a linear number of logarithmic coordinate-rank scales and undergo a nearly perfect reverse matching of those marginal scales in the limit. The constants and the choice of residual query family are explicit in scope; no assumption is made that such jointly hard stocks exist at every threshold. The result does not close unrestricted C1.

## 2. Rank window groups and private alternation
Use the original stock rank order even for ties (do not replace rankings by actual distances). At each depth split each node into two consecutive rank blocks whose sizes differ by at most one; stop at singleton nodes, repeating the singleton through the remaining depths. Every cell is a consecutive index interval.

For a given query, the center rank path at depths a-1 and b, where 1<=a<=b<=D, has outer parent cell L and descendant cell M. The labels with exit depth in [a,b] consist exactly of L setminus M. This difference has at most two side intervals (lying strictly left or right of M in rank). Each side uses one fixed stock interval. Every coordinate label in the left side interval lies <= the query pivot, and every one in the right side lies >= it. This follows from clipping the lower-bound pivot rank: all ranks smaller than its rank lie at or below the pivot and all greater ranks lie at or above it; if the pivot is beyond the stock the only nonempty side is the correct one. Tied coordinates equal to the pivot preserve the weak direction. Thus the query function on a fixed side interval is monotone in the same direction for every query assigned to that side.

Compare two actual restricted queries in **one common side interval**. At any fixed other-axis coordinate, their sections in this coordinate interval are nested initial intervals (or nested final intervals). Therefore both directions of private membership cannot occur at the same other-axis coordinate. As in c1_twoaxis_stationary_rank_localization, the set of other-axis values admitting an actual private point in that common coordinate domain is a univariate semialgebraic set of bounded format by quantifier elimination. Open/closed boundaries and equal values are preserved. The pair's private labels cannot alternate beyond a uniform fixed s on the other-axis order. If rank ordering split ties at the group endpoint, take the real interval from its minimum to maximum coordinate; it is still entirely on the correct side of each query's pivot, with monotonicity on it. Only actual group labels are used in intersections. The stronger real-domain alternation statement implies it on those labels.

For a fixed window length w=b-a+1, a particular label belongs to one possible outer parent at each depth a-1. This parent has at most 2^w possible descendant rank blocks M at depth b, and at most two associated side intervals for each. Thus, summing the occurrence size over all common side groups for this w and over both axes, there are at most 4 D 2^w occurrences per original label. The same pointwise bound holds after any uniform sample with replacement, with sampled occurrences viewed as distinct labels. The count uses actual fixed rank groups, not an independent partition by each query.

## 3. One sample for every width
We give the argument to avoid paying separately for D levels or one separate global sample per w.

Put L=\ln(4R), J=\ln(2+L) and D=O(L). Use an additive 1/(100 R L) approximation of n=O_fmt((RL)^4) independent uniform draws from original P. The family of all query traces intersected with any fixed axis rank interval has uniformly bounded VC dimension on labelled positions: a trace count polynomial for the original semialgebraic query intersects at most O(m^2) interval traces on m labelled sample positions in the fixed order, including ties; the union over the two axes only doubles. Thus the standard additive VC approximation theorem applies; no semialgebraic expression for tie refinement is needed. Fix one sample on which original relative counts for all possible restricted traces are simultaneously approximated. A constant-size selected subset from this sample maps to genuine stock labels.

For each w=1,...,D define a sample-size threshold
\[
 t_w=\left\lceil C n(w+J)/(\xi R L)\right\rceil
\]
for a sufficiently large format-dependent C (xi is fixed positive). Ignore w for which t_w>n. For each dyadic size band [t,2t) starting at t_w, and on every common side group of length w, choose maximal pairwise full restricted-trace intersection <ell=t/4^s representatives. Apply the Ordered Packing lemma of the main 11-precision.tex to these traces ordered on the other coordinate, using all trace labels as marks and the uniform forbidden alternation s from Section 2. Summing the group's occurrence sizes, the number of representatives in this band is
\[
 O_s\bigl((n/t)D2^w(1+\ln(2n))^s\bigr).
\tag{2}
\]
Each target trace in the same group/band intersects one representative in >=ell labels. This maximal family is chosen on the fixed additive approximation sample, not separately for the random repair draw.

Now make just one common sample of M=floor(xi R L/4) independent uniform draws from those n sample positions. For a particular representative of size in [t,2t), each block of O_s(n/t) consecutive draws gives a constant-density ell/(2t) net on its actual restricted trace with probability >=1/2, by the binomial lower bound on local count and the bounded-VC relative net theorem on that representative. Independent blocks give failure probability at most C_s exp(-c_s M t/n). When t>=t_w, M t/n is at least (C/5) (w+J) for R sufficiently large. For each failed representative add a deterministic constant-size relative net on that representative. Formula (2) bounds the expected number of repairs in the band by its right side times the failure probability.

Here D=O(L), ln n=O_fmt(L), so the factor D2^w(1+ln(2n))^s is at most exp(O_s(w+J)). Choose C to dominate its exponent with room to spare, uniformly for all widths. For t=2^j t_w the total expected repairs are bounded by
\[
 O_s\left(
 \sum_{w=1}^{D}\sum_{j\ge0}
 \frac{\xi R L}{2^j C(w+J)}
 e^{-2^j(w+J)}
 \right)=o(\xi R L).
\]
For clarity the factor 2^j in the exponent comes from M t/n=2^j M t_w/n; the polynomial/exponential occurrence factor (2) depends on w, not on j, and is absorbed by choosing C once. Consequently the one common draw plus all repaired representatives can be fixed with total cost <=xi R ln R for large R. The selected sample positions project to genuine original labels. The same draw is used for **all** widths and both axes; we do not multiply the net cost by D.

Any actual group trace whose original size is >=C' k(w+J)/(\xi L), with C' sufficiently larger than C, has at least t_w hits in the additive approximation (whose absolute relative error is only 1/(100RL)). It is hit by the repaired net. A query's window consists of at most two such side traces, so if the window has twice that size one side qualifies. This proves (1), with J=O(ln ln(4R)). The query trace itself is never enlarged or approximated geometrically; only counts on the finite sample are approximated and every acquired point is an actual hit.

A rank cell at deepest depth D has at most ceil(N/2^D) labels (or is a singleton). Since tau_k<=N=kR and tau_k>=cR ln R, we know k>=c ln R. Hence the final never-exiting cell is O(k/L^3+1)=o(k). This controls exit depth D+1. Also D/log2 R<=1+o(1), even if D is capped at log2 N. It follows directly from (1) that for each axis and any positive-mass quadrant with at least beta k hits, its normalized exit depth law has a uniformly bounded limiting density: any fixed interval of scaled width h covers at most h log2 R+O(1) levels, so its mass is <=C_{xi,fmt,beta} h+o(1), with o(1) for the never-exiting positions. Apply this estimate to open intervals and the Portmanteau inequality for weak convergence; then all intervals inherit the Lipschitz mass bound. This proves the asserted non-atomic marginals on [0,1].

## 4. Removing true domination rectangles
Set rho=sqrt(J/L). The planar strong axis-parallel rectangle net bound (Aronov, Ezra, Sharir; also main monograph 12-separation/11-projection) at absolute threshold rho k gives
\[
 O((R/\rho)[1+\ln\ln(4R/\rho)])=O(R\sqrt{LJ})=o(R\ln R).
\]
Here rho k tends to infinity because k>=c ln R; a rounded threshold changes only the constant. Buy this one additional rectangle net. It uses ordinary coordinate axis rectangles, arbitrary closed endpoints/ties allowed by finite perturbation or the bound for repeated sites.

For an actual hit p of a query J, the entire closed axis-aligned rectangle between its query pivot (u,v) and its coordinates is contained in J: the two univariate functions do not increase when moving toward their respective minima. This remains true for a strict inequality since p is strictly inside, and for the weak convention including boundary. Thus if this rectangle contained at least rho k true stock labels, the new net would hit J. For every still unhit J and every hit p it contains fewer than rho k actual labels (or <ceil(rho k), which is asymptotically the same).

Partition each query's actual hits into quadrants about (u,v), assigning each equality to a fixed side on that axis (this ensures four disjoint groups). Suppose p,q lie in the same quadrant and e_X(p)<e_X(q). At p's first departure level, p lies in one sibling rank interval outside the pivot descendant and q is still in that descendant. Along their common side of the pivot, rank order implies that q is no farther from u than p. This is a **weak** coordinate comparison and remains valid for coordinate ties. The analogous statement holds for Y if e_Y(p)<e_Y(q). Consequently all q in that quadrant with both exit depths strictly larger than those of p belong to the domination rectangle from the pivot to p, and there are fewer than rho k such true hit labels.

Let M_Q>=beta k be the quadrant hit count and draw p,q independently uniformly from its labels. The probability that both exit depths of q strictly exceed those of p is at most rho k/M_Q <=rho/beta=o(1). The reversed event is the same by exchangeability. This is an exact finite counting inequality following from the rectangle net, not merely a correlation heuristic.

Any subsequence of the normalized exit rank laws has a weak limit on the compact limiting [0,1]^2. Independent product laws then converge weakly too. The set of pairs of vectors with both coordinates strictly ordered is open. Its mass in the limit is zero by the preceding finite bound and Portmanteau. Hence there cannot be two support points of the limit strictly increasing in both coordinates: their sufficiently small support neighborhoods would yield a positive open concordance probability in the product law. The bounded-density marginals are non-atomic by Section 3.

Write the limiting random vector as (U,V), with independent copy (U',V'). For almost every (U,V), neither coordinate ties (the marginal distributions have no atoms), and the zero concordance condition implies that U'<U is equivalent up to a conditional null event to V'>V. Consequently their conditional probabilities satisfy F_1(U)=1-F_2(V) almost surely. Each marginal probability rank is uniform on [0,1] by continuity of its distribution function. This proves exact reverse coupling, even if one or both marginal CDFs have flat intervals outside their supports.

Finally take xi<c/4. For large R, the combined rank-window and rectangle selections cost at most (c/2)R ln R. If the family of unhit k-heavy traces could be hit by fewer than (c/2)R ln R further labels, the original cost >=cR ln R would be contradicted. Every remaining query avoids the selected labels, hence all its original actual hit labels remain, and some quadrant has >=k/4 of them. This yields the asserted residual statements.

## 5. Scope and independent controls
This theorem states a necessary coarse structure for full-log expensive traces of centered, globally coordinate-unimodal separable geometry, without bit assumptions. Its rank depths use balanced **stock rank** trees relative to each query pivot, not arbitrary integer encodings of coordinate scales or logarithms of numerical distances. The rectangle argument uses true containment of domination rectangles for actual hits and must not be applied to a nonmonotone side of a general quartic or to rotated/nonseparable ellipses.

It is consistent with a single-threshold Pach-Tardos style lower construction: long anti-diagonals of rank scales are precisely one natural way to create countermonotone coupling. The unresolved C1 challenge is to reconcile many different costly thresholds on the same geometric stock or to exclude their simultaneous realizability; the rank-coupling condition by itself does not settle that. In contrast to the monograph's numerical-time comparison 12-separation, this result removes all precision dependence from a concrete rank-based diffusion and coupling requirement.

The companion replay checks exact actual ellipse and unimodal parabolic-cylinder ball power, rank path windows and tie conventions, monotonicity of every actual restricted side menu, domination rectangles (including exact boundary labels), and the finite concordance inequality counted from actual quadrants. Numerical data illustrate the required implication; the analytic sampling and limit proof above supplies the actual theorem.


### Genuine single-trace realization of the limiting anti-diagonal
The limiting constraint is not by itself contradictory, even for a unit circle. Let d>=6, k=d-2, N=2^{d-1}. Put k marked sites p_i=(i/(k+1),1-i/(k+1)), i=1,...,k. Their strict actual unit-disk trace about the origin contains them all. For the X order insert unmarked filler sites with y=100 and distinct positive x strictly between successive marked abscissas (including between 0 and the first one) so that the actual increasing rank of p_i in X is 2^i+1. The preceding rank determines a nonnegative integer number of fillers in each interval. Independently insert Y fillers with x=100 and increasing distinct positive y so the i-th mark in increasing Y order has rank 2^i+1. These two filler banks do not interfere with the other's marked ranks because the other coordinates are 100. There are 2(2^k+1-k)+k=2^{k+1}+2-k real sites after the two banks; pad to N=2^{k+1} by distinct far stock positions with both coordinates>100. All fillers strictly miss the disk. No two distinct marked sites are coordinatewise comparable in the positive quadrant, so every closed pivot-to-mark domination rectangle contains only its own mark.

On dyadic rank trees (with singleton final depth d-1), the pivot is before all stock ranks, hence the first rank's path is used. For mark p_i the X and Y first exit depths are exactly (d-1-i,i). Thus each marginal has one hit at each of k consecutive depths and their sum is exactly d-1. Since log2 R=d-1-log2 k, their normalized laws tend to the uniform probability law on the anti-diagonal in [0,1]^2. The exact replay verifies this for N=32,...,1024. This example is only one specified true disk trace and is trivially hit by one mark; it emphatically does not witness full-log strong net cost or simultaneous hard thresholds. It shows why the diffusion/countermonotonicity criterion is a necessary structure, not already an impossibility theorem.
