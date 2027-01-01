# A3 — exact length equality for every strictly convex stock with a navigating rim

This theorem answers a natural broader subcase of the original strict-convex Euclidean free-versus-plane length question, beyond the previously known circle neighborhoods and tiny stocks. It is independent of the greedy-library factor-four obstruction. No restriction to a particular triangulation appears.

## 1. Statement and three equivalent intrinsic conditions

Let P be finite, distinct and strictly convex in the plane, n≥3. Distances may tie. A graph buys an undirected straight edge once at its Euclidean length, and must strictly navigate toward every actual other stock target: row s→t is served if some bought incident su satisfies |ut|<|st|. Let U,C be the unrestricted and plane minimum total lengths.

Define the rim to be the complete cycle of the hull sides. As in main `paper/geometric-transversals/chapters/19-length.tex`, a chord ab is admissible if for every ordered pair v,t on opposite open hull arcs of ab one has min(|at|,|bt|)<|vt|. The following three conditions are equivalent:

(A) Every chord is admissible.
(B) The rim itself is strictly navigating, i.e. for every ordered row one of the two adjacent hull vertices of its source is closer to its target.
(C) For each target t and every three other vertices i,j,k occurring in that order in the linear hull order beginning just after t, |jt|>min(|it|,|kt|). This is strict quasiconcavity (one peak, possibly two equal adjacent maxima) of the target-centered distance order, not a claim that all distances are distinct.

On every stock satisfying these equivalent conditions,

    every unrestricted length optimum is itself plane, and U=C.          (1)

In addition, after the compulsory nearest-neighbor edges are paid, the exact residual optimization is an ordinary minimum weighted edge-cover problem on one residual mark per active vertex, allowing an edge to satisfy one or both endpoints. An explicit maximum weighted matching formula is given below. This yields a polynomial-size weighted matching reduction without any plane feasibility search on this class. The statement concerns exact real edge costs; by itself it does not settle arbitrary sum-of-square-roots bit-complexity questions.

Equivalence: (A) gives (B) by applying the admissibility test to the chord joining the source's two rim neighbors, with the source between them and any nonadjacent target on the other side. Adjacent target rows are direct. (B) gives (C): otherwise an interior vertex of the subarc from i to k attains a minimum target distance over that subarc, since some interior j has distance at most both endpoints. Both its adjacent hull neighbors are within the subarc and no closer, contradicting rim navigation. This also handles equal distances. Finally (C) gives (A): in the linear hull order beginning just after the target of an opposite-arc pair v,t, v lies between the two endpoints of the chord, so the strict inequality of (C) is precisely the needed comparison.

## 2. Only one adjacent residual mark at each active vertex

Write F for the undirected union of all compulsory nearest-other edges, including ties. A row from a nearest other site s to target t forces st, because no third site is strictly closer to t. Every vertex has an incident F edge. Under (B) all these forced edges are rim sides: if a nearest-other site s for t were not a rim neighbor of t, neither rim neighbor of s could be strictly closer to t, contradicting (B).

At a source s with both rim sides in F, every row is already served. Suppose exactly one rim side sv is in F, and let m be the other adjacent rim neighbor. We use the elementary strict crossing length inequality for four distinct convex vertices in cyclic order a,b,c,d,

    |ac|+|bd| > |ab|+|cd|,       |ac|+|bd| > |ad|+|bc|,        (2)

which is obtained from the strict triangle inequalities at the intersection of the diagonals.

If |vm|<|sm|, then v improves every target. Indeed for t other than s,v,m, the chords vm and st cross because v,s,m are consecutive in that cyclic order; (2) yields |vm|+|st|>|sm|+|vt|, hence |vt|<|st|. The rows targeting v and m are already improved by assumption or directly. Thus if any row at s remains unpaid, the missing adjacent mark s→m itself remains unpaid. Call such a source active.

Orient the hull order from s through m toward v, and delete s to obtain a linear order. For any unpaid target t, the set of vertices closer to t than s is a prefix of this linear order. To verify this, the nonimproving labels (distance at least |st|) form an interval in the order beginning just after t, by strict quasiconcavity (C): any intermediate label between two nonimproving labels is strictly above their minimum. This interval contains s and excludes t. Its cyclic complement, the improving labels including t, is therefore a single cyclic interval avoiding s, hence a linear interval in the order after s. The rim condition (B) says it contains m or v, and unpaidness excludes v. So it contains m and is a prefix.

Now suppose a helper h improves the adjacent mark s→m. For any unpaid target t, if h is no later than t in the chosen order, it is in that row's prefix of improving labels, which contains t. If h is later than t, and t is not m, the cyclic order is s,m,t,h; the crossing chords st and mh give

    |st|+|mh|>|sm|+|th|.

Since |mh|<|sm|, h improves t. The row t=m is the mark itself. In all cases h improves every unpaid row. Thus at an active source the entire residual row system is exactly the one adjacent mark; and its helper options form a prefix viewed from the marked direction, including m and excluding v.

This reduction does not assume that nearest neighbors are unique. A source with two forced incident rim edges has no unpaid rows; an active source necessarily has exactly one forced edge and one missing adjacent mark.

## 3. Local geometry of marked crossing chords

Give each active vertex a fixed orientation + or − according to whether its missing adjacent mark points clockwise or counterclockwise in a fixed cyclic hull order. The preceding prefix rule implies: if an incident chord helps the mark, every other candidate on the marked arc from the source up to that helper also helps. We will use this order monotonicity and a stronger comparison derived from (2).

Consider properly crossing bought optional chords ac and bd, with four vertices in clockwise cyclic order a,b,c,d. Write

    p=|ab|, q=|bc|, r=|cd|, s=|da|, x=|ac|, y=|bd|.

By (2), x+y>p+r and x+y>q+s. By (C),

    x>min(p,s),        y>min(q,p).                           (3)

For an assigned mark at endpoint a served by the diagonal ac, if its orientation is + then its adjacent mark target m_a lies in the arc immediately from a toward b, including possibly b. If m_a=b then the improvement says q<p directly. Otherwise the cyclic order is a,m_a,b,c and chords ab,m_a c cross, giving p+|m_a c|>|a m_a|+q. Since ac serves the mark, |m_a c|<|a m_a|, so again q<p. Moreover ab itself helps the mark by the prefix rule. Reversing orientation or cyclically relabeling yields the following full table. The final column is a real strict length relation, not just a symbolic preference.

    assigned endpoint   mark direction   valid side replacement    inequality
           a                  +                  ab                    q<p
           a                  −                  ad                    r<s
           b                  +                  bc                    r<q
           b                  −                  ab                    s<p
           c                  +                  cd                    s<r
           c                  −                  bc                    p<q
           d                  +                  da                    p<s
           d                  −                  cd                    q<r

For instance if ac serves both assigned endpoint marks, their orientations must be identical: a+ and c− would require q<p and p<q, and a− and c+ would require r<s and s<r. The same conclusion holds for bd.

## 4. Strictly cheaper uncrossing of any assigned crossing pair

Every length-optimal graph buys F. Assign each active vertex one bought incident edge serving its mark, as Section 2 permits. Every optional edge in an optimum is assigned at least one endpoint: otherwise removing it preserves F and all the marks, and strictly decreases the positive Euclidean length. Each optional edge is assigned either one or both endpoints. If it is removed, all other marks keep their original assigned edges; only its own assigned marks must be replaced.

Since F is on the rim, any crossing pair in an optimum consists of two optional edges. We show that it is strictly cheaper to satisfy their assigned mark set with another edge collection. We do NOT need the replacement to avoid all other graph crossings, because the original is an unrestricted length optimum. It suffices that the assigned marks remain served, giving a strict global cost contradiction. All candidate side edges below are actual stock edges and if already bought one simply saves still more cost.

**Two double-assigned crossing chords.** Each diagonal has equal orientations at its two endpoints, by the table. If both diagonals have + orientations, the four strict comparisons give q<p<s<r<q, impossible. If both are −, the reversed cycle is equally impossible. In the mixed orientation case reflect/relabel so ac has ++ and bd has −−. Then ab pays the assigned marks at a,b and cd at c,d; their total p+r is strictly smaller than x+y by (2). This covers both orientations by symmetry.

**One double-assigned and one single-assigned crossing chord.** By reflection and rotation assume ac has ++ and bd is assigned only at b (if assigned at d, rotate by two vertices). If b has +, its replacement bc helps. Because a+ gives q<p, (3) gives y>q. Keep ac and replace bd by bc, strictly reducing its cost. If b has −, buy ab and cd: ab pays a,b, cd pays c. Again p+r<x+y. These are all double/single cases.

**Two single-assigned crossing chords.** The two assigned endpoints are adjacent in the four-corner cyclic order, because they lie on different diagonals. Rotate and choose the names so they are a,b, or reflect to obtain this order. There are four cases.

- a+,b+: a+ gives q<p, hence y>q by (3); keep ac, replace bd by bc.
- a+,b−: ab pays both assigned marks, and p<x+y since p+r<x+y.
- a−,b+: ad and bc pay the marks, and s+q<x+y.
- a−,b−: b− gives s<p, hence x>s by (3); keep bd, replace ac by ad.

Every case strictly decreases total length while paying all the relevant marks. In every case the rest of the true graph remains valid because F and every assigned one-row mark suffice by Section 2. No new crossing analysis is needed for that contradiction. Thus no unrestricted length optimum can have any crossing pair. This proves (1), including arbitrary distance ties.

## 5. Exact matching price formula

Let A be the active sources after F. For each v∈A let c_v be the cheapest Euclidean length of any edge helping its mark; such an edge exists (the adjacent mark edge itself). It is necessarily outside F. Define the mutual-mark graph M on A: edge uv belongs to M exactly when the single purchase uv helps both assigned marks. Give it saving weight c_u+c_v−|uv|, which may be nonpositive (empty matchings are allowed). Then

    U−W0=C−W0
       = Σ_{v∈A} c_v − max_{matching J in M} Σ_{uv∈J}(c_u+c_v−|uv|).

Proof: in an exact optimum take one assigned edge per active mark as before. Double-assigned edges pair disjoint vertices of A and hence form a matching J in M. Each other active vertex has a distinct single-assigned edge of length at least c_v. No unassigned optional edge can appear in an optimum. This bounds the optimum below by the displayed matching minimum. Conversely, for a matching J buy its edges and for every unmatched vertex buy one of its cheapest single-mark options. These purchases pay every mark, so give a true navigator together with F. Some purchases could coincide, only decreasing cost; hence its price is at most the matching expression. Matching upper and lower bounds prove equality; an exact optimal matching construction is a global length optimum, so is plane by the theorem already proved. This is a true ordinary matching reduction of polynomial size given the geometric comparisons, not a new complexity claim for arbitrary A3 stocks.

## 6. Scope, controls and relation to other results

The original A3 strict convex general length constant is still open outside this naturally characterized class. In particular if even one chord is inadmissible or the rim fails a row, the proof's target-centered strict quasiconcavity and mark-prefix reduction no longer hold. The previously known six-site strict length difference indeed has a compulsory diagonal and therefore cannot belong to this class. Not every convex point set has a navigating rim.

The older main book circle-neighborhood and five-point equalities are not credited to this theorem; our new result is the exact structural condition (A)/(B)/(C), the all-optima conclusion, and the consequent one-mark matching solution for arbitrary strictly convex stocks satisfying it. The earlier seven-site greedy factor-four family belongs to this class and thus offers a consistent example where restricting one greedy triangulation is much worse than the genuinely plane optimum.

Independent exact integer native controls enumerate actual stocks, all chords, every target quasi-order and every rim row; check all compulsory side edges (including ties), marks and actual helper equivalence; and search all local replacement subsets in every encountered crossing assigned pair without using the analytical case logic. They also compare independent unrestricted residual DP, weighted matching recurrence, and exact plane subgraph branch search on small stocks. Costs are sums of square-root integers compared by exact squarefree radical grouping and outward integer square-root intervals. The analytic proof is not inferred from these controls.
