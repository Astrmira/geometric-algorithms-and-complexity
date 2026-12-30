# Lacunary radial combs: actual ball traces reduce to ordered planar halfplanes, with sharp doubly-logarithmic net order

This studies a genuinely three-dimensional high-precision binary-comb model, rather than a ball query restricted to designated witnesses. It gives two independent ingredients: a finite-error transfer from all actual balls to intervals intersected with origin hemispheres (and an exact reverse transfer); and a doubly-logarithmic strong-net theorem for arbitrary ordered planar halfplanes. Together they give a superlinear but sub-full-log comb class and an exact relation to ordinary geometric range complexity. The unrestricted free-three-dimensional C1 problem remains open.

## 1. Radially separated stock and all true balls

Fix nonzero vectors $d_1,\ldots,d_n\in\mathbb R^d$ with every $d$-tuple linearly independent (if $n<d$ simply treat the bounded-size stock separately). Translate the common terminal anchor to zero and put
\[
                     P=\{0\}\cup\{\lambda^i d_i:1\le i\le n\}.
\]
Here $0<\lambda<1$ is sufficiently small depending on the finite direction stock. This is a literal binary comb with singleton side leaves in radial order and one tail child. It is a genuine ordinary geometric stock; antichain partial width one alone would hold for every arbitrary comb, so our radial-scale restriction is an extra substantive condition.

Let $m>0$ and $M<\infty$ bound the minimum and maximum lengths of the $d_i$. By finite general position there is an $\eta>0$ such that for every unit vector $g$, at most $d-1$ indices satisfy $|g\cdot d_i|<\eta$. Indeed for each $d$-tuple the map taking $g$ to these $d$ dot products is invertible, so its minimum of the maximum absolute dot product on the unit sphere is positive; take the minimum over the finite tuple list and decrease it slightly. The same conclusion holds uniformly under sufficiently tiny perturbations of the directions.

Any ordinary ball that contains the anchor is hit by that single label. A ball avoiding it has power function
\[
  F(x)=D+B\cdot x+\|x\|^2,\qquad D\ge0.
\]
If $B=0$, its open-ball trace is empty. Otherwise put $g=B/\|B\|$ and $\rho_i=\lambda^i$. Any nonexceptional label with $g\cdot d_i>0$ is missed. If $q_i=-g\cdot d_i\ge\eta$, then it is hit exactly when
\[
              D/\rho_i+\rho_i\|d_i\|^2<\|B\|q_i .
\]
In particular it is certainly hit on the inner radial window
\[
             3D/(\eta\|B\|)\le \rho_i
                               \le \eta\|B\|/(3M^2),
\]
and every hit is in the outer window
\[
             D/(M\|B\|)<\rho_i<M\|B\|/m^2 .
\]
The zero lower endpoint when $D=0$ imposes no restriction on positive $\rho_i$. A nonempty inner or outer radial window corresponds to a contiguous integer interval of indices. Their difference is contained in two multiplicative boundary bands, with ratios bounded by fixed constants depending only on $m,M,\eta$; the assertion remains true if the inner interval is empty or its endpoints are reversed, because each outer-window point then violates at least one of the two inner inequalities. Choose $\lambda$ smaller than the reciprocal of both fixed ratios. Each such boundary band contains at most one index, since successive radii differ by factor $1/\lambda$. Thus the true ball trace differs from the ordered hemisphere trace
\[
       \{i\in I:\ g\cdot d_i<0\}
\]
on the inner index interval $I$ by at most $C=d+1$ labels: at most $d-1$ near-perpendicular exceptional directions and at most two boundary-band indices. All strict misses, including a boundary miss at the anchor, have been retained. This upper transfer concerns **every** ordinary ball and all possible centres and radii; no finite witness assumption enters it.

## 2. Exact reverse transfer of ordered hemisphere traces

For any finite strict hemisphere test bank on the directions, all its intersections with arbitrary contiguous index intervals can be realized exactly by balls avoiding zero, after choosing the same sufficiently small common $\lambda$. For convenience let $\lambda=s^2$ with $s>0$ small. For interval $[a,b]$ and strict direction vector $g$ (not necessarily unit), choose
\[
       B=s^{2a-1}g,\qquad D=s^{2a+2b}.
\]
This is a true ball with centre $-B/2$ and squared radius $\|B\|^2/4-D>0$ for sufficiently small $s$, because after factoring $s^{4a-2}$ the second term is $s^{2(b-a+1)}$ and the first is $\|g\|^2/4>0$.

At an index $a\le i\le b$ divide the true power by the positive factor $s^{2a-1+2i}$. It becomes
\[
       g\cdot d_i+s^{2i-2a+1}\|d_i\|^2+s^{2b+1-2i}.
\]
The latter two terms are uniformly $O(s)$, so all specified strict signs on the interval survive. At $i<a$, the quadratic term dominates the absolute linear term by a factor tending to infinity (their adverse ratio is at most a constant times $s$); at $i>b$ the positive constant dominates the absolute linear term similarly. Hence all off-interval labels are strictly missed, as is the anchor. The proof holds simultaneously for the finite bank and every interval by a uniform small-ratio choice.

Every open hemisphere trace of a finite general-position direction stock has a strict representative: its boundary zeros consist of at most $d-1$ independent directions; choose a tiny perturbation vector with positive dot product on all of them, making these misses strict while preserving other signs. Thus one may choose a finite strict representative bank of **all** possible hemisphere traces. Rational choices are possible when the directions are rational; choose $s$ rational and the witness centres and squared radii are rational. The radial scales may require growing bit length; this construction is not a logarithmic-bit C2 solution.

In dimension three, divide an arbitrary finite direction stock into the two sides of a generic plane through the origin and centrally project each half onto a parallel affine plane. Origin-hemisphere traces become ordinary affine planar halfplane traces on each side. The inherited index interval is contiguous in each side's subsequence, and a heavy range has at least half of its labels on one side. Conversely arbitrary planar points in an arbitrary index order are represented by direction vectors $(x_i,y_i,1)$, with affine halfplane tests exactly origin-hemisphere tests. Any finite strict test family can be preserved by a small generic perturbation making every three directions independent. Thus the essential range problem of the comb is precisely the strong-net problem for ordered planar halfplanes, up to fixed threshold and finite-error factors.

## 3. Ordered planar halfplanes admit doubly-logarithmic strong nets

Let $n$ planar points have any fixed total index order. A range is the intersection of any contiguous index interval and any open affine halfplane in the plane. At threshold $r$, put $R=n/r$. Then
\[
                       \tau_r\le O(R\ln(2+\ln(2+R))). \tag{1}
\]
Together with the trivial all-label net this gives the natural saturation at $n$.

We supply a proof through anchored halfplane-prefix cells, so no corresponding range-space theorem is assumed. It suffices to work with planar points having distinct horizontal coordinates and no three collinear. For an arbitrary finite original stock, choose a strict halfplane representative for each distinct trace (shift its boundary slightly outward from the hits if needed), then perturb the stock generically to preserve all finitely many strict signs. A net for the perturbed stock transfers by labels to the original ranges. Vertical halfplanes can likewise be represented by an arbitrarily small tilted strict halfplane. Below-oriented halfplanes suffice after also applying the reflected version of the argument; suffixes are prefixes in reversed order.

### 3.1. Canonical complement cells for one anchored subproblem

For a fixed ordered substock, use distinct times $t_i$ in its order. A prefix halfplane query is described by coordinates $(u,a,b)$ with label $i$ hit exactly for $u>t_i$ and $b>\ell_i(a)=y_i-a x_i$. The dual region of a label is the open semi-infinite prism
\[
                        \{u>t_i,\ b>\ell_i(a)\}.
\]
A query missing a sample lies below the lower envelope of active sample lines $\ell_i$ at time $u$.

Sweep $u$ in increasing order, inserting these sample lines one at a time. At any time each line's lower-envelope domain is an interval of the $a$ axis, possibly empty or unbounded. Inserting a line changes only the contiguous interval on which the new line is strictly lower than the old envelope. Convexity of the active interval follows directly from the intersection of its pairwise affine inequalities. The new line can delete any number of old domains, truncate at most two surviving domains (the two ends), and create one new domain. A surviving old domain cannot split into two, since the new inequality is a halfline condition on it. With distinct slopes and no triple concurrence there are no degenerate finite domain intervals of width zero that affect open cells.

Whenever a line's domain changes, close its old cell at that insertion time and open a new cell if its domain is still nonempty. When a newly inserted line first gets a domain, open its cell. All unaffected domains keep their existing cells through the insertion. Initially there is one entire domain with no line (upper height $+\infty$); it closes at the first insertion. A resulting cell has open time interval $(u_0,u_1)$, open slope interval $(a_-,a_+)$, and heights $b<\ell(a)$ for its fixed envelope line, or no upper bound for the initial cell. These cells cover all generic points of the complement of the sampled prisms. Each insertion creates at most three new cells. For a sample size $m$ there are at most $3m+1$ cells.

Each possible cell has a fixed **defining set** of at most five original labels: its own envelope line if finite; the two lines defining its finite left/right domain bounds (the actual envelope neighbors at its opening); the finite insertion events at its start and stop. Coincidences only reduce this number. The initial cell has no line or side bounds, only its optional stop event. Its **conflict list** consists of every original label whose dual open prism intersects the open interior of the cell. Defining labels are disjoint from the conflict list. A cell that appears in any sample has the following exact appearance criterion for another sample $S$:
\[
                  D_{\rm cell}\subseteq S,\qquad K_{\rm cell}\cap S=\varnothing. \tag{2}
\]
Necessity follows from the construction and interior emptiness. For sufficiency, the top line is active through the cell's time interval and no selected conflicting label is lower anywhere in its open slope/time domain: if a sample line were lower there while active, its open prism would intersect the cell interior. Hence the top line is an envelope line on this whole domain. The included side-neighbor lines, already active at the opening, ensure its domain cannot extend past either finite endpoint during the interval: each is strictly lower past its crossing on that side. Thus its actual domain is exactly the stated interval. If the start event is the insertion of the top line, the domain starts there necessarily. Otherwise the original start event truncated the surviving line, producing at least one new finite endpoint at the crossing with that inserted line. No other line has that crossing coordinate with the top line, by no triple concurrence; before the event the domain therefore cannot already equal the new one. The maximal interval of unchanged domain begins exactly at the specified start. At a finite stop event, its included inserted line cuts some open part of this domain, so the interval ends there; at infinite stop the absence of conflicts prevents any later truncation. This proves (2) for cells with a top line. The initial unbounded cell appears exactly when its stop event is the first selected insertion, equivalently inclusion of that event and exclusion of all earlier labels; this is also (2), including the empty-sample infinite initial cell.

Any missed query can be made generic without changing its trace: move the time into a gap between ranks, move the halfplane threshold to make all misses strict while retaining the hits, and then perturb within the resulting open parameter set away from cell boundaries. It therefore lies in an interior cell. If it hits $k$ actual labels, that cell's conflict list contains at least $k$ labels.

### 3.2. Sampling and repair over a truncated time tree

Build a binary rank tree of the whole index order by nearly equal contiguous splits, stopping when a block has fewer than $r$ labels. For $r\ge2$, the tree has $O(R)$ nodes and depth $O(1+\ln(2+R))$: every nonroot leaf has size at least $(r-1)/2$ rounded down, hence at least $r/4$, apart from harmless smallest cases. Any interval with at least $r$ halfplane hits cannot be contained in a leaf. At its first crossing of a split, its left part is a suffix of the left child and its right part a prefix of the right child; at least one side has $k=\lceil r/2\rceil$ actual hits. It suffices to net all such anchored halfplane ranges on each child block, both halfplane orientations and both order directions.

Sample every original label independently with probability $\pi=s/n$, where $s=A R\ln(2+\ln(2+R))$ for a sufficiently large absolute constant $A$. If $s\ge n$ take all labels. Otherwise $\pi k\ge(A/2)\ln(2+\ln(2+R))$. In each anchored block consider its sample-complement cells just described. For every cell whose conflict list $K$ has size $h\ge k$, add any ordinary bounded-VC net of the conflict labels at absolute threshold $k$ for the corresponding anchored query family. Its size is $O((h/k)\ln(2+h/k))$ by the standard VC theorem (these ranges have fixed finite VC dimension). Every missed anchored heavy query is inside one such cell and its entire hit subset lies in $K$, so this repair necessarily hits it. The global sample plus all these local repairs hits every original required interval range.

To bound expected repair, compare independent sampling at $\pi$ to sampling at $\pi/2$. By (2), the appearance probability of a fixed possible cell with defining size at most five and conflict size $h$ is $\pi^{|D|}(1-\pi)^h$. Its ratio to the probability at $\pi/2$ is at most $2^5e^{-\pi h/2}$. For $h/k\ge1$ and $\pi k$ sufficiently large, multiplication by the local net bound $(h/k)\ln(2+h/k)$ still leaves a uniform bound $O(e^{-\pi k/4})$ on the ratio times cost: split the exponential into two equal factors, use $h/k\ge1$ on the first, and bound the polynomial-log factor times the second by an absolute constant. Thus expected total repair cost is at most
\[
 O(e^{-\pi k/4})\sum_{\text{anchored blocks}}
                  \mathbb E_{\pi/2}(\text{number of cells}).
\]
The number of cells in a block is at most $3m+1$ for its sampled size $m$. At each rank-tree depth the blocks partition a subset of the original stock; summing their expected sample sizes gives at most $s/2$ per depth, and summing their additive one bounds gives $O(R)$ for the whole tree. The constant number of orientation/direction variants only changes constants. Therefore the sum is
\[
                 O\big(s(1+\ln(2+R))+R\big).
\]
Our choice of $A$ makes $e^{-\pi k/4}$ at most a suitably high inverse power of $2+\ln(2+R)$, leaving total expected repair $O(s)$. The initial expected sample size is $s$. There is therefore a particular sample and repair choice of total cardinality $O(s)$, proving (1). This proof uses the exact complement cell appearance criterion; it does not infer a primal net result from union complexity alone.

## 4. Return to the actual comb and sharpness

In dimension three apply (1) to the two central-projection subsequences of hemisphere directions. For robustness to the at most $C=d+1=4$ exceptional labels in §1, choose the anchor and $C+1$ successive ordered-hemisphere nets on the remaining angular labels, each at absolute threshold $r-2C$. A true ball avoiding the anchor with $r$ hits has an approximating ordered hemisphere trace of at least $r-C$ labels. If at most $C$ of these have previously been selected, at least $r-2C$ remain for the next net; after the $C+1$ selections there are at least $C+1$ hits in the approximating trace or it already has that many. Since at most $C$ are false positives for the true ball, at least one selected label is genuinely inside. For $r\ge4C$ the inverse threshold is comparable to $R$, so the cost is $O(R\ln(2+\ln(2+R)))$. For smaller $r$ use all labels, and always take the smaller trivial cover if useful. This proves the claimed upper order for all actual ordinary balls on the sufficiently lacunary generic radial comb.

For matching superlinear asymptotic lower examples, use the known rectangle strong-net lower bound of Pach and Tardos, Tight Lower Bounds for the Size of Epsilon-Nets, JAMS 26 (2013), primary paper https://users.renyi.hu/~pach/publications/EpsilonNetAMS041311.pdf . Given such a planar rectangle stock, order labels by their first coordinate and let the directions be $(y_i,y_i^2,1)$ for their second coordinates. A rectangle's first-coordinate interval is a contiguous index interval, and its second-coordinate interval is selected by the strict quadratic sign $(y-a)(y-b)<0$, hence by an origin hemisphere on these directions. The finite witness bank can be made strict and all coordinates distinct by tiny perturbations; the direction triples are then Vandermonde independent. Section 2 realizes every one of these rectangle witnesses by a genuine open ball on one radial comb, missing the added anchor. Therefore the known lower order $\Omega(R\ln\ln R)$ transfers along those asymptotic rectangle examples. This does not assert an exact saturated formula at every pair of integers $n,r$; the general upper is uniform and the lower is on the known asymptotic sequence. The familiar rectangle upper order also follows from Aronov, Ezra and Sharir, SIAM J. Comput. 39 (2010), DOI https://doi.org/10.1137/090762968, but our ordered-halfplane upper was proven independently above.

Thus this high-precision genuine comb class has a sharp doubly-logarithmic superlinear worst order, while the arbitrary width-one comb without radial separation can still represent any free geometric stock. It cannot realize the unrestricted full-log polynomial-window C1 profile. Its precision requirements may be large and do not solve the logarithmic-bit question. The independent replay checks exact exhaustive canonical cell appearance for finite ordered line banks, the linear cell bound, exact physical reverse transfers for complete hemisphere-interval banks, and the finite-error forward comparison against complete true ordinary-ball traces.


## 5. Dimension transition already on the radial comb: linear in 2D, full log in 4D

The transfer of §§1–2 holds in every fixed dimension. It gives an instructive sharp transition on this same radial model.

In dimension two, origin hemispheres central-project onto affine rays on a line (split directions into two sides as in §2). For an ordered scalar stock an interval intersected with either an upper or a lower ray has a linear strong net: partition the time order into consecutive blocks of size at most $r/4$ and within a constant factor of it, with the usual smaller last block. Select the minimum and maximum scalar labels of every block. Any interval with at least $r$ ray hits cannot have all of them in its two partial endpoint blocks. A complete interior block contains a hit; its corresponding chosen extreme is also in the ray and in the index interval. This costs $O(n/r)$, with small thresholds handled by all labels. Apply the same constant-error robust repetitions from §4. Thus the actual planar radial-comb ball class has linear worst order.

In dimension four the central projection gives ordered three-dimensional halfspaces. These already contain the full-log lower examples of Pach–Tardos Theorem 2 for four-dimensional origin-anchored boxes on positive-orthant stocks (the primary paper cited above). To see the transfer directly, order the stock by its first coordinate. Replace each of its other three coordinates by $K^{j}$ for the rank $j$ of its distinct value, with fixed integer $K>4$. Every origin-anchored box trace has a prefix constraint in the first order (ties enter together), and three upper coordinate-rank constraints $j_i\le b_i$. On the transformed three-dimensional points these last three constraints are exactly the single strict halfspace
\[
                \sum_{i=2}^4 K^{-b_i} X_i < 7/2 .
\]
Indeed a label satisfying all three has sum at most three, whereas any offending rank has one summand at least $K>4$. Empty coordinate conditions have empty trace and need no witness. Hence the ordered prefix-halfspace family on these transformed labels contains all original anchored-box traces. The finite strict signed bank can be perturbed generically without loss of traces, then lifted to origin hemispheres with directions $(X_2,X_3,X_4,1)$ and realized by actual four-dimensional radial-comb balls via §2. This gives $\Omega(R\ln R)$ along the established anchored-box lower examples. The usual fixed-dimensional VC bound is the matching upper, with saturation by all labels.

Therefore this one concrete family exhibits linear, doubly-logarithmic superlinear, and full-log worst asymptotic orders respectively in dimensions two, three, and four. The four-dimensional reduction is pointwise in threshold using the known lower examples; no all-scales conclusion for a single stock is inferred from it. The exponential coordinate-rank map and subsequent lacunary radial scaling have high bit requirements. In particular the dimension transition does not address the special log-bit three-dimensional C2 question.


## 6. Stronger exact trace identity after choosing the lacunarity sufficiently small

There is in fact no exceptional-label loss for a sufficiently small ratio on a fixed generic direction stock. The earlier explicit finite-error comparison is useful for a coarser quantitative separation, but this stronger statement gives the exact asymptotic radial transfer.

For any ordinary ball avoiding the zero anchor, let $H$ be its actual set of hit indices. If $H$ is empty there is no constraint. Otherwise let $a=\min H$, $b=\max H$, and $I=[a,b]$ be its minimal contiguous interval. Put $g=B/\|B\|$ as in §1 (nonempty $H$ implies nonzero $B$). Every hit has $g\cdot d_i<0$, because $D$ and the quadratic term are nonnegative. Moreover the hit endpoints give the necessary inequalities
\[
         D/(\rho_b\|B\|)<M,\qquad
         \rho_a/\|B\|<M/m^2 .
\]
For any strictly interior index $a<i<b$ one has $\rho_i\ge\rho_b/\lambda$ and $\rho_i\le\lambda\rho_a$. Consequently the normalized sum of the other two power terms obeys
\[
 \frac{D}{\rho_i\|B\|}
      +\frac{\rho_i\|d_i\|^2}{\|B\|}
      \le \lambda(M+M^3/m^2)=C_0\lambda.
\]
If such an interior index is missed, including a boundary miss, its dot product therefore satisfies $g\cdot d_i\ge-C_0\lambda$. Both indices at the ends of $I$ are hits by definition. Thus for the signed vector bank formed by $d_i$ for $i\in H$ and $-d_i$ for $i\in I\setminus H$, every dot product with the unit vector $g$ is at most $C_0\lambda$ (hits are strictly negative).

Suppose a nonempty index mask $H$ cannot be represented as the strict origin-hemisphere trace of these directions on its minimal interval. For its signed direction bank, there is no nonzero vector with all dot products strictly negative. There is also none with all dot products weakly nonpositive: the zero-dot directions of any nonzero vector number at most $d-1$ and are linearly independent, so a tiny perturbation taking strictly negative values on all those directions can be chosen while preserving all the strictly negative values. For a finite bank, the absence of a weak all-nonpositive vector is equivalent by elementary convex separation to zero lying in the interior of the convex hull of its signed vectors. Hence there is a positive $\eta_H$ such that every unit vector has dot product at least $\eta_H$ with some vector of this bank. Compactness of the unit sphere also proves this directly from the strict positivity of the maximum support value.

There are finitely many masks $H$; if any is nonrepresentable, take the minimum $\eta_*>0$ of these values. Choosing $\lambda$ sufficiently small that $C_0\lambda<\eta_*$ makes the existence of such a true ball trace impossible, by the preceding uniform estimate. If there are no nonrepresentable masks there is nothing to prove. This gives the promised exact identity for every ball avoiding the anchor; singleton intervals are included trivially. The argument needs no lower bound on $B$, $D$ or ball radius and uses no fixed query bank.

With the exact reverse transfer of §2, the collection of all true ball traces avoiding zero is **exactly** the ordered origin-hemisphere family on these directions. In particular, writing $\tau_r^{\rm ord}$ for its strong net number on the $n$ angular labels,
\[
                 \tau_r^{\rm ord}\le \tau_r(P)\le\tau_r^{\rm ord}+1 .
\]
The lower inequality is because the zero label cannot hit any of these traces; the upper follows by adding zero to a net for that family. The case of an empty range family at a threshold above $n$ is included.

There is also direct quantitative precision for this exact identity. For fixed dimension and rational direction coordinates of bit height at most $B$, any signed-bank convex hull containing zero in its interior has its supporting facet distances from zero at least $2^{-O_d(B)}$. Indeed each facet contains $d$ affinely independent signed vectors, and its distance is the absolute determinant of those $d$ vectors divided by the $(d-1)$-dimensional parallelepiped volume of their differences. The determinant is nonzero (the facet cannot pass through the interior origin); clearing a constant number of rational denominators bounds it below by $2^{-O_d(B)}$, and the denominator is at most $2^{O_d(B)}$. The ball about zero of that radius lies inside the hull, so this lower bounds every $\eta_H$ uniformly, regardless of the number of masks. The length constants $C_0$ are at most $2^{O_d(B)}$. Therefore a dyadic $\lambda=2^{-O_d(B)}$ suffices for the exact forward transfer.

For the reverse transfer one can choose a strict representative direction of height $O_d(B)$ and margin at least $2^{-O_d(B)}$ for every hemisphere sign pattern. For example maximize a nonnegative variable $t$ over $g\in[-1,1]^d$ subject to the signed inequalities $z_i\cdot g\le-t$. A strict pattern gives a positive optimum, attained at a vertex of this bounded rational polytope in fixed dimension. Cramer's rule on a constant-sized active subsystem gives the stated rational height and lower bound on the nonzero optimum. A common sufficiently small dyadic $s$ of height $O_d(B)$ in §2 then works for every strict sign pattern and interval. Taking $\lambda=s^2$ small enough for both transfers gives exact identity with actual site and finite witness heights $O_d(n B)$. This remains a high-precision construction as the number of radial scales grows; it does not make the C2 logarithmic-bit problem disappear.
