# A4/A5 — Exact radial-greedy threshold for the true relative Euclidean margin, with LP integrality at equality

This theorem addresses a different physical margin from the earlier angular-margin results. It gives an exact threshold for largest-remaining-inverted-radius greedy, and proves integral unit-cost LP price even at that exact threshold, where an arbitrary greedy tie choice can fail. The margin here is a genuine relative Euclidean clearance in the **original** single-source navigation geometry.

## 1. Model and conclusions

Take nonzero distinct original stations \(p_i\), all as both candidates and targets, unit costs, source at the origin. A positive service comparison at relative Euclidean margin \(\varepsilon\in(0,1)\) means
\[
       \|p_i-p_j\|\le(1-\varepsilon)\|p_j\|,
\]
and a negative comparison means
\[
       \|p_i-p_j\|\ge(1+\varepsilon)\|p_j\|.
\tag{1}
\]
Every ordered pair is required to obey one of these two inequalities. Self service is positive. Invert all stations, \(x_i=p_i/\|p_i\|^2=r_i v_i\), with \(r_i>0,\|v_i\|=1\). The standard inversion distance identity gives exactly
\[
    \frac{\|p_i-p_j\|}{\|p_j\|}
     =\frac{\|x_i-x_j\|}{r_i}.
\]
Thus (1) is equivalent to the actual inverted-distance relative margin \(\|x_i-x_j\|\le(1-\varepsilon)r_i\) or \(\|x_i-x_j\|\ge(1+\varepsilon)r_i\), with no approximation. This is not the earlier normalized direction-dot angular margin, nor an unnormalized additive length clearance.

Let \(\varepsilon_*\) be the unique root on \((0,1)\) of
\[
  (1-\varepsilon)^2[4-(1-\varepsilon)^2]=(1+\varepsilon)^2,
\]
equivalently
\[
          2-6\varepsilon-3\varepsilon^2+4\varepsilon^3-\varepsilon^4=0.
\tag{2}
\]
The exact rational bracket is
\[
                 .3043792304<\varepsilon_*<.3043792305.
\]

**Results.** For the shared single-source model in any Euclidean dimension:
- At \(\varepsilon>\varepsilon_*\), the simple algorithm repeatedly selecting a largest remaining inverted radius and deleting all targets it serves gives an optimal integral cover and an explicit equally valued integral LP dual, irrespective of radius ties.
- At **\(\varepsilon=\varepsilon_*\)**, the LP and integral prices are still equal for every valid inventory. A modified algorithm handles the equal-maximal-radius components together. An arbitrary radial-greedy tie choice need not be optimal at equality.
- At every \(0<\varepsilon<\varepsilon_*\) the simple radial greedy may fail even with a unique largest radius at every relevant step. At equality a real tied-radius failure exists. Thus this is the exact universal algorithmic threshold, with strictness of the favorable margin needed if arbitrary ties are allowed.
- A literal rational eight-cycle with \(\varepsilon=.2975\) has gap \(9/8\). In particular the universal **LP-integrality** transition for the relative-margin shared inventory remains bracketed in \((.2975,\varepsilon_*]\), separately from the exact greedy threshold.

No restriction on radius ratios, dimension, symmetry or location of the stations is imposed other than the relative-margin condition.

## 2. Exact three-point chain inequality at a maximal radius

Let a largest-radius station \(P\) serve \(B\), and let \(B\) serve \(S\), with both other radial sizes at most that of \(P\). Scale \(r_P=1\), put \(r_B=t\in(0,1]\), \(r_S=s\in(0,1]\), and define
\[
           a=1-\varepsilon,\qquad \alpha=1-a^2\in(0,1).
\]
By the service inequalities, the angular distances between their unit directions satisfy
\[
 \angle(v_P,v_B)\le\theta(t),\qquad
 \angle(v_B,v_S)\le\theta(s/t),\qquad
 \theta(q)=\arccos\left(\frac{q+\alpha/q}{2}\right).
\tag{3}
\]
The ratios in (3) lie in the interval where the positive square-distance threshold is at most 1; otherwise the asserted service could not occur. All these angle bounds are less than \(\pi/2\).

Consider \(f(u)=\theta(e^u)\). Its cosine argument is
\[
        \sqrt{\alpha}\cosh(u-\tfrac12\ln\alpha).
\]
It is strictly convex and positive, and its sublevel interval at 1 is convex. The arccosine function is strictly decreasing and concave on \((0,1]\): its interior second derivative is \(-x/(1-x^2)^{3/2}<0\), and endpoint behavior follows by continuity. Consequently \(f(u)\) is strictly concave on its whole admissible interval (strict convexity of the inner function gives strictness after decreasing arccosine for distinct inputs).

The angular triangle inequality and Jensen's inequality now give
\[
 \angle(v_P,v_S)\le\theta(t)+\theta(s/t)
               \le 2\theta(\sqrt s)<\pi.
\]
Using \(\cos(2\theta)=2\cos^2\theta-1\) and \(r_P=1,r_S=s\), it follows that
\[
 \begin{aligned}
 \|x_P-x_S\|^2
 &\le1+s^2-2s\cos(2\theta(\sqrt s))\\
 &=1-\alpha^2+2s(1-\alpha)\\
 &\le1-\alpha^2+2(1-\alpha)
   =a^2(4-a^2).
 \end{aligned}
\tag{4}
\]
This is sharp as a three-point upper bound: use \(t=s=1\), actual angles \(\theta(1)\) on consecutive segments of a common great circle, with the middle direction between the other two. No independent radii or angle optimization has been silently replaced by equating them: strict log-concavity proves that equal ratios maximize their angular sum for fixed product \(s\), and the final bound increases strictly in \(s\).

The left side of (2) minus its right side is strictly decreasing in \(\varepsilon\in(0,1)\), since \(a^2\in(0,1)\) decreases strictly, \(q(4-q)\) increases on that interval, and \((1+\varepsilon)^2\) increases. It has opposite endpoint signs, so the root is unique. Above the root (4) is strictly less than \((1+\varepsilon)^2\). A nonservice from \(P\) to \(S\) would contradict this and the relative-margin dichotomy. Thus at the strict margin every service chain from a maximal-radius station is transitive on the current bank.

## 3. Strict-margin radial greedy and integer LP dual

On the current shared inventory take a largest-radius station \(P\). If another candidate \(B\) serves \(P\), then
\[
        \|x_B-x_P\|\le(1-\varepsilon)r_B
                       \le(1-\varepsilon)r_P,
\]
so \(P\) also serves \(B\). Moreover, by (4), any candidate \(B\) served by \(P\) has all its currently served targets also served by \(P\): apply the service-chain implication to \(P\to B\to S\).

Select \(P\) and remove all targets it serves, also removing their candidate labels. Repeat on the remaining inventory. This yields an integral cover \(D\). Independently put dual weight 1 on every selected target in \(D\) and 0 elsewhere.

For each candidate label \(B\), let \(P\) be the selected label on the round when \(B\) is first removed. It cannot serve an earlier selected target \(Q\): at that earlier round \(r_Q\ge r_B\), so \(B\to Q\) would imply \(Q\to B\) and \(B\) would already have been removed. It cannot serve any later selected target because all its targets still present on its removal round are served by \(P\), hence deleted then. Therefore \(B\) serves at most one selected target (possibly \(P\)), and its dual load is at most 1. This proves a feasible LP dual with objective \(|D|\), equal to the integral cover price. Weak duality proves optimality of both. Notice this argument includes arbitrary equal-radius tie choices at the strict margin.

## 4. Equality case: rigid nontransitivity and integral maximal-radius layers

At \(\varepsilon=\varepsilon_*\), (4) equals the negative-service squared threshold. A nontransitive chain \(P\to B\to S\), \(P\not\to S\), with \(P\) a largest-radius label therefore forces equality in every step of (4). In particular \(s=1\), and strict concavity in (3) forces \(t=s/t=1\). Thus \(P,B,S\) have all equal maximal radii. The individual angle and triangle equalities also have their sharp values.

Write
\[
          u=1/2+\varepsilon_*-\varepsilon_*^2/2,\qquad
          l=1/2-\varepsilon_*-\varepsilon_*^2/2.
\]
At equal radii, positive service requires direction dot at least \(u\) and negative service at most \(l\), and by (2) we have \(l=2u^2-1\). The equal-maximal-radius subgroup has a symmetric service graph. For any induced path \(x-v-y\) of length two in this graph (representative unit directions denoted by the same letters), calculate
\[
 \|x+y-2uv\|^2
 \le2+2l+4u^2-8u^2=0.
\]
Consequently
\[
                x+y=2uv,\quad
      x^\top v=y^\top v=u,\quad x^\top y=l.
\tag{5}
\]
These are exact identities, not asymptotic near-collinearity.

There can be no third neighbor \(z\) of the middle vertex \(v\) in this equal-radius group:
- If \(z\) is adjacent to both \(x,y\), (5) forces \(2u z^\top v\ge2u\), hence \(z=v\), impossible for distinct labels of the same radius.
- If \(z\) is adjacent just to \(x\), then \(y^\top z=2u v^\top z-x^\top z\ge2u^2-1=l\). Nonadjacency requires the reverse inequality, so equality forces \(x^\top z=1\), i.e. \(z=x\), impossible. The other asymmetric case is identical after interchanging \(x,y\).
- If neither, \(x^\top z+y^\top z\le2l\), while (5) gives \(2u v^\top z\ge2u^2>2l\), contradiction.

Thus every vertex in the middle of an induced length-two path has degree at most two. A vertex of degree at least three therefore has a clique neighborhood; if any edge extended that clique's closed neighborhood, the extending vertex inside the clique would have at least three neighbors and an induced length-two path through the original vertex, contradiction. Hence connected components of the maximal-radius service graph are cliques, paths, or cycles of length at least four.

### 4.1 Excluding all cycles at this exact boundary

On an induced cycle of length \(m\ge4\), (5) applies at every vertex. Set \(a_0=\arccos u\), \(v_\perp=(v_1-u v_0)/\sqrt{1-u^2}\). The exact recurrence \(v_{j+1}=2u v_j-v_{j-1}\) gives
\[
              v_j=\cos(j a_0) v_0+\sin(j a_0)v_\perp.
\]
Consequently \(v_0^\top v_j=T_j(u)\), the Chebyshev polynomial of degree \(j\). If \(4\le m\le9\), closure requires \(T_m(u)=1\). If \(m=10\), the vertices at offset nine are adjacent, but all adjacent dots on the cycle are exactly \(u\) by (5). For \(m>10\), offset nine is a nonedge requiring dot at most \(l<u\). In all these cases the following rationally certified bounds are contradictory:

| \(j\) | enclosing rational decimal interval for \(T_j(u)\) |
|---|---|
| 4 | \([-0.9554206,-0.9554205]\) |
| 5 | \([-0.9168201,-0.9168200]\) |
| 6 | \([-0.4345811,-0.4345810]\) |
| 7 | \([0.2579465,0.2579467]\) |
| 8 | \([0.8256569,0.8256570]\) |
| 9 | \([0.9938415,0.9938416]\) |

Each upper endpoint for \(4\le j\le9\) is strictly less than 1, while the lower endpoint for \(j=9\) is strictly bigger than \(u<.758056\). The independent BigInt replay first verifies the exact root bracket in (2), applies the monotone formula \(u=1/2+\varepsilon-\varepsilon^2/2\) to that interval, and then interval-evaluates the polynomial recurrence \(T_0=1,T_1=u,T_j=2uT_{j-1}-T_{j-2}\). Thus the cycle exclusion is an exact rational certificate, not a numerical test of irrational angles.

Only cliques and paths remain. They have integral closed-neighborhood covering LP price. For a clique both prices are 1. For a path of length \(m\) in vertices both prices are \(\lceil m/3\rceil\): use the middle vertex of each successive three-vertex block (the lone vertex for a final singleton block), and put dual weight 1 on vertices \(1,4,7,\ldots\); these selected targets have disjoint incident closed neighborhoods.

### 4.2 Lifting the equal-radius layer result through all lower radii

It remains to verify that treating the maximal-radius layer as a graph does not leave an uncontrolled interaction with lower targets. Let \(M\) be the current set of maximal-radius labels.

First, any lower-radius candidate \(B\) which serves any \(P\in M\) is also served by \(P\), as in section 3. If \(B\) served a target \(S\) not served by \(P\), the boundary equality rigidity preceding (5) would force \(r_B=r_P\), contradiction. Therefore the column of this lower candidate is wholly dominated by a maximal-radius candidate. In any fractional cover, move all the weights of lower candidates serving a maximal-radius target to such a dominating maximal-radius candidate. This preserves feasibility and does not increase objective. Now the maximal-radius rows are covered using only maximal-radius candidate columns.

Second, if \(P,B\in M\) are adjacent, their coverage sets on all strictly lower-radius targets are identical. Indeed \(P\to B\to S\) with \(S\) lower cannot fail \(P\to S\) by equality rigidity, and the reverse argument uses \(B\to P\). Along each connected component of the maximal-radius graph, all its candidate columns thus have the same coverage on strictly lower-radius targets.

For each component \(C\) of \(M\), its current fractional candidate mass must be at least its integral domination price \(k_C\), since the maximal-radius rows in this component receive no other coverage. Replace those fractional weights by an integral dominating subset of size \(k_C\). This costs no more, covers all maximal-radius targets, and preserves feasibility on all lower-radius targets: any lower target touched by \(C\) receives full coverage of at least one from the new integral subset, because every candidate of \(C\) serves it. A lower target untouched by \(C\) has unchanged coverage.

Delete the maximal-radius layer and every strictly lower target covered by the chosen integral subset. A lower candidate \(B\) whose own target was thus removed cannot have any useful residual coverage: choose a selected maximal-radius \(P\) serving \(B\), then \(P\to B\to S\), with \(r_B<r_P\), implies \(P\to S\). Any target served by \(B\) has therefore already been covered. Remove these candidate columns too. The remaining problem is again a shared inventory with the same boundary margin and a feasible residual fractional solution; its optimum can be treated by finite induction on the remaining maximal-radius layers.

This proves an original integral cover of cost at most any feasible original fractional cost. Relaxation gives the opposite inequality, establishing LP integrality at the exact relative margin threshold. The layer procedure can select the appropriate path covers, rather than arbitrary tied maximal-radius labels.

## 5. Sharp failure of the ordinary radial greedy

For every \(0<\varepsilon<\varepsilon_*\), choose a chord length \(d<1-\varepsilon\) sufficiently close to \(1-\varepsilon\) that
\[
                   d\sqrt{4-d^2}>1+\varepsilon ,
\]
possible by the strict inequality in (2) on this side. Take three unit-radius points \(P,B,S\) on a great circle with equal consecutive angular spacing chosen to realize chord \(d\); then their two-step chord is exactly \(d\sqrt{4-d^2}\). Their service matrix is the symmetric three-vertex path: \(P\) and \(B\) serve each other, as do \(B\) and \(S\), but \(P,S\) do not. All nonself comparisons have strict margin slack. Slightly decrease the radial sizes of \(B,S\) in that order to obtain distinct radii \(r_P>r_B>r_S\), preserving every comparison by strict continuity. The radial greedy must select \(P\) first, deleting \(P,B\), then select \(S\); optimum is the single station \(B\). This is a true physical failure even with a unique maximal radius.

At exact \(\varepsilon_*\), take all three radii equal and chord \(d=1-\varepsilon_*\); equality in (2) gives the required exact negative endpoint margin. The path still exists, and choosing an endpoint as the first tied maximal-radius station again costs 2 instead of 1. Thus arbitrary tie-order greedy is guaranteed optimal exactly at **strictly greater** margin than \(\varepsilon_*\); the layer algorithm in section 4 handles the boundary without this failure.

A literal rational close-to-threshold strict example uses \(\varepsilon=.3043\), initial direction \((1,0,0)\), successive planar rotations with rational parameter \(370959/10^6\) under the circle formula
\[
 (C(t),D(t))=((1-t^2)/(1+t^2),2t/(1+t^2)).
\]
Use inverted radii \(1,9999999/10^7,4999999/5000000\), respectively. The exact true relative-margin table is the path above, and greedy cost 2 and optimum 1 are independently checked.

## 6. Directed/symmetric LP lower bracket for the true relative margin

At \(\varepsilon=.2975\), an equal-radius three-dimensional eight-cycle produces gap \(9/8\). An exact rational realization is given by latitude \(q=656717/10^6\), and azimuth directions \((1,0)\), \((C(t),D(t))\) with \(t=207107/500000\), and all their rotations through integer multiples of \(\pi/2\), in cyclic order. Convert each azimuth \((c,s)\) to the unit direction \((D(q)c,D(q)s,C(q))\) and use inverted radius 1 throughout. All pairwise comparisons at the stated true relative Euclidean margin have the literal eight-cycle service matrix.

Its integer domination price is 3: two closed cycle neighborhoods cover at most six of eight vertices; three suffice. Uniform primal and dual weights \(1/3\) give exact fractional optimum \(8/3\), hence gap \(9/8\). This is a rational example in the narrower **relative physical** model, not the distinct angular example. The exact universal LP-integrality margin therefore remains bracketed in \((.2975,\varepsilon_*]\), with the boundary proven inclusive.

## 7. Exact independent controls

The companion BigInt replay independently certifies the polynomial bracket and the Chebyshev interval bounds in section 4; 510 actual rational banks at strict relative margin \(.3044>\varepsilon_*\) (all nonempty subsets of two different eight-station banks, including genuine one-way relations and unequal radii); 9,216 literal true-relative margin comparisons and corresponding original target-relative squared-distance identities; 3,584 literal maximal-radius service-chain transitivity checks; direct original primal and dual feasibility and exhaustive subset optimum on all 510 banks. It additionally checks 3,779 literal positive service chains with independent rational radii and directions against the upper inequality (4), even when the rest of their comparison bank is not assumed valid; the nine ordered comparisons of the near-threshold unique-radius greedy failure; and all 64 ordered comparisons of the hard relative-margin eight-cycle.

The theorem is about the true relative Euclidean margin in the shared unit-cost model, not the angular margin, an absolute additive length clearance, arbitrary costs, independent target/candidate labels, or the general unrestricted A4 gap.
