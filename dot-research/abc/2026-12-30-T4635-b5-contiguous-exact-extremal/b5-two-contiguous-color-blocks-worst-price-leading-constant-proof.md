# Two contiguous color blocks: sharp leading worst-price constant 1/12 in total old count

## Dependency and statement
Use the companion exact frontier-price theorem for bipartite B5 demands with two contiguous old color blocks (no direct old-old comparisons, actual fixed-rim geometry). After isolated roots are removed, let a,b be old color counts, n=a+b, and F/G the coordinatewise minimal/maximal demand frontiers of its monotone interval board. Write p=|F|, q=|G|, C for strict comparable F/G pairs, which are exactly their physical chord crossings. The companion states t=C plus singleton-port and isolated-anchor terms, both O(n).

**Theorem.** Among all realizable such fixed color-block layouts with n old labels, the worst minimum paid price is
                                  n²/12 + O(n).
This is a sharp leading constant in this contiguous-biclass restriction, not the worst constant over arbitrary interlaced bipartite rim orders, and not an exact integer maximum price. It improves the known n²/16 grid lower scale even within these two contiguous color blocks. More precisely, for balanced a=b=m the largest possible *crossing term* C is exactly floor((m²-m+1)/3) for all m>=1 (the small empty-comparability cases yield zero). This last exact formula is for C, not automatically the maximum of total t.

## 1. Exact extremal count for fixed frontier cardinalities
Index rows and columns from 0 up to a-1,b-1. In each strictly decreasing antichain F or G list cells by increasing row coordinate. If F_s is the s-th of p anchors (0<=s<p), its row is at least s and its column at least p-1-s. If G_t is the t-th of q (0<=t<q), its row is at most a-q+t, its column at most b-1-t. Every strict comparison F_s<G_t therefore requires
                   s < a-q+t   AND   p-1-s < b-1-t,
equivalently
                         q-a < t-s < b-p.                  (1)
This follows solely from the distinct row/column positions in each frontier and counts potential pairs separately (no assumptions on their original complement).

For any p,q between 1 and min(a,b), choose the extreme frontiers
               F_s=(s,p-1-s), G_t=(a-q+t,b-1-t).
They are simultaneously realized by the monotone interval board
        lower endpoint lo_i=max(p-1-i,0),
        upper endpoint hi_i=b-1-max(i-(a-q),0)
for 0<=i<a. Both decrease monotonically; lo_i<=hi_i since p,q<=b and their maximum cumulative decrease cannot exceed b-1 at any row (if i<a-q, upper is b-1; if i>=a-q and i<p, hi_i-lo_i=b+a-q-p>=0; if i>=p, lower is zero). First row has hi_0=b-1, last has lo_(a-1)=0, adjacent intervals have no missing column gap since endpoints drop by at most1. Hence all rows and columns have positive demand degree. The left endpoints change down one per row until zero, so precisely the stated F are minimal anchors. The right endpoints stay at b-1 until row a-q and change down one per row thereafter, so precisely the stated G are maximal. Thus every pair allowed by (1) is strictly comparable in this actual board and no other comparison occurs. This proves exact maximization of C for fixed p,q, including coincident frontier cells when both anchors represent an isolated edge.

Let s=p+q, d_a=max(s-a,0), d_b=max(s-b,0). Among p q ordered index pairs (u,v), the forbidden weak inequality t-s<=q-a removes exactly binom(d_a+1,2) pairs if d_a>0, as a triangular corner: for t-s<=-(p-d_a), enumerate s from p-d_a to p-1 and t from 0 to s-(p-d_a). Similarly the forbidden inequality t-s>=b-p removes binom(d_b+1,2). Here s,t in the inequality are the frontier indices (use u,v to avoid confusion with total s). Each d lies at most min(p,q), ensuring the corner formula. These two excluded sets are disjoint unless p+q=a+b, which since p,q<=min(a,b) happens only for a=b=p=q; then allowed set is empty, C=0. Thus except that harmless degenerate case the exact extremal crossing count is
               C_max(p,q)=pq-d_a(d_a+1)/2-d_b(d_b+1)/2.     (2)

## 2. Universal sharp leading upper from this extremum
For all p,q, including the exceptional p=q=a=b with C=0, equation (2) yields
      C <= (p+q)^2/4 - (1/2)(p+q-a)_+^2 - (1/2)(p+q-b)_+^2.
At the exceptional equality the right side is zero, so the inequality still holds. Convexity of x↦(x_+)² gives, writing s=p+q and n=a+b,
                            C <= s²/4 - (s-n/2)_+².
For s<=n/2, this is at most n²/16. For s>=n/2 the quadratic equals -3s²/4+n s-n²/4, whose maximum over real s is at s=2n/3 with value n²/12. Hence C<=n²/12 for every board, with no asymptotic assumption on a/b. The exact price's singleton obligations count at most a+b=n, and remaining isolated anchors count at most p+q<=n, while matching subtracts a nonnegative number. Consequently t_min<=n²/12+2n. Isolated roots in the original problem only increase n without changing the computed minimum, so the same global upper holds with them counted.

## 3. Balanced exact maximal C and matching leading lower
Let a=b=m. For fixed integer d=max(p+q-m,0), if p+q<=m the product bound is floor(m²/4). For positive d and p+q=m+d<2m, maximize pq by the two closest integers summing to m+d. The extreme-board construction realizes their crossing count exactly, namely
                     floor((m+d)^2/4) - d(d+1).
(The exceptional p=q=m yields C=0.) Over all d this is at most floor((m²-m+1)/3) by completing squares:
                 (m+d)^2/4 - d(d+1)
                 = (m²-m+1)/3 - 3/4*(d-(m-2)/3)^2.
For m>=2 choose as follows:
  m=3k:   d=k-1, p=2k-1, q=2k;
  m=3k+1: d=k,   p=2k,   q=2k+1;
  m=3k+2: d=k,   p=q=2k+1.
When m=2 this gives d=0,p=q=1. All choices obey the parameter bounds; direct substitution yields respectively 3k²-k, 3k²+k, 3k²+3k+1, which equal floor((m²-m+1)/3). For m=1 the unique nonempty board has C=0 and floor(1/3)=0. This proves the exact maximal crossing term.

The prior exact physical formula gives t_min>=C in each extremal board (the proof needing only pairwise-disjoint anchor paths within each family and their real Jordan crossings suffices for this lower). With n=2m, these boards therefore require at least floor((m²-m+1)/3)=n²/12-O(n) actual paid pairs. With odd n, add one isolated old root to the larger side at a rim position preserving both blocks; the demand geometry/minimum is unchanged under deletion/reinsertion of an empty-trace word. This supplies the matching leading lower for all n. For suitable m divisible by 3, the explicit demand boards have F and G frontier sizes near 2m/3, so they require a strictly larger asymptotic constant than the earlier balanced geometric grid's n²/16. The new construction is an actual board demand, not a count on a formal graph absent physical feasibility: the companion constructive theorem or the published bipartite crossing-closure theorem ensures it is realizable.

## 4. Scope and independent checks
This extremal crossing theorem is an ordinary finite antichain/counting consequence of the exact-price frontier theorem, with an explicit extremal interval board; all lower price obligations are real pair intersections in the planar signed model. A native board exhaustive enumeration for small a,b (separate from geometry replay) checks the max C formula, and balanced extreme-board controls verify actual physical realization and count. The exact integer maximum of t may include additive singleton/anchor terms, so no claim that t_max equals this exact C_max is made.
