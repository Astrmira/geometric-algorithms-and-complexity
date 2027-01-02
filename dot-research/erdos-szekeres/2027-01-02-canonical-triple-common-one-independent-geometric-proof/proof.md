# Independent geometric proof of the three-direction canonical necklace with common bounds 1

Status: exact, all sizes. This is a shorter independent proof of the weighted three-run necklace theorem already proved by the main repository's `necklace.md` by a potential. It is **not** a new claim of priority. It also applies whenever an otherwise larger canonical table contains this exact subtable, by the main repository's graft deficit transfer. Scope: ordinary planar general-position Erdős–Szekeres geometry, not an algorithm for any unrelated decision problem.

## 1. Model and canonical count

Fix three observation rays on one full circle in the canonical K-sector model of `graft.md`, with direction rank (maximum convex monotone chain length in edges) bounds A,a,b >= 2. For each pair the common rank bound is exactly 1. Thus the pair's minor canonical angular gap is the sum of its two radii minus 2. The three minor gaps sum to 2K; equivalently A+a+b=K+3. Each is strictly less than K. This is the genuinely three-way case, not three rays in one open semicircle.

The binary canonical model has the even-parity K-bit words; relative to the anchor center at the A-direction, word supports have weight w <= A and w = A mod 2. The left and right difference sets D,E have sizes A+a-2,A+b-2, respectively. They cover all K coordinates, and their intersection has size A-1; their exclusive parts have sizes a-1,b-1. Each of the two remaining ball constraints is |S intersection D|, |S intersection E| >= (w+A-2)/2. At w=A, either S uses A-2 common coordinates and one from each exclusive part, or all A-1 common coordinates and one additional coordinate. The number is (A-1)(a-1)(b-1)+(K-A+1). At w=A-2, all support lies in the common part (A-1 choices). At smaller feasible w the required intersection exceeds w. Hence the exact canonical count is

  K + (A-1)(a-1)(b-1).

The standard canonical word construction (main `band.md` and `graft.md`) gives physical general-position stocks attaining this size; the native control constructs them by integer radial-threshold sums, independently measures every direction, common rank and largest convex-position subset.

## 2. Rotate the anchor north

Choose coordinates with the A-direction positive vertical, and distinct x-coordinates. All slopes and inequalities below are strict; one can perturb the observation rays within the same projection-free sectors if needed. The other two observation rays lie below/left and below/right, with the left ray's (unoriented) slope threshold h strictly larger than the right ray's threshold l. Classify x-increasing edges into L: slope < l; M: l < slope < h; H: slope > h.

A chain of increasing x is an ordinary cup if slopes increase, cap if they decrease. The anchor common-rank-1 restrictions with the other rays imply that no L-only or H-only cup has two edges. The other pair's common-rank-1 restriction implies that no M-only cap has two edges (its feasible convex direction is reversed relative to the north-anchor convention). Thus every all-L and all-H path is a cap and every all-M path is a cup. These assertions also follow by writing the two projection-halfplane constraints: on right/anchor common monotone convex chains allowed slopes are L, and in the left/anchor sector they are H; the common left/right sector uses the reversed M edges.

For a point p let alpha(p) be the longest cap length ending at p using slopes < h (M or L), and beta(p) the longest cap length starting at p using slopes > l (H or M). Both include the empty path. Because the allowed edge slopes in a cap decrease, any M prefix of such an alpha path consists of at most one edge; any M suffix of such a beta path consists of at most one edge. More generally an L edge into p is a legitimate final edge of any alpha path ending at its predecessor: if the preceding edge is M its slope is larger, and if it is L their two consecutive L edges must decrease. Similarly any H edge before a beta path can be prepended.

At the left direction, a convex monotone chain can consist of its backward/x-decreasing cap part (when reversed, our ordinary cap using M or L) followed by its forward/x-increasing H-only cup part, of at most one edge. Equivalently its length is alpha(p) plus the indicator of some incoming H edge at the turning point p. At the right direction the analogous length is beta(p) plus the indicator of some outgoing L edge at p. This is just the sign of horizontal projection onto the appropriate observation halfplane: at the turning point the x-order reverses and the convex orientation forces the cap/cup concatenation automatically, since slopes belong to disjoint intervals. In particular

  alpha(p)+1[there is an incoming H edge] <= a,
  beta(p)+1[there is an outgoing L edge] <= b.

An L edge p->q satisfies alpha(q)>=alpha(p)+1, and an H edge p->q satisfies beta(p)>=beta(q)+1.

## 3. Interior rank cells

Group points with the same pair (alpha,beta), where 1<=alpha<=a-1 and 1<=beta<=b-1. Every pair of points in a group has an M edge: L or H would strictly change one of the corresponding ranks. Their x-increasing sequence is therefore a cup.

Choose a last edge of an alpha witness before the first point of this sequence, and a first edge of a beta witness after the last point. These exist by positivity. The former is L or M, the latter H or M. Each joins the group's M cup in the proper order: L < M < H, and consecutive M edges necessarily increase. If the group consists of one point, the same argument joins the two chosen edges directly (including the M-M case). A group of size k thus gives an anchor cup of k+1 edges. Consequently k<=A-1. There are (a-1)(b-1) interior cells.

## 4. All remaining points form one convex polygon

Let Z contain every point outside the interior cells, so each of its points has alpha=0, beta=0, alpha=a or beta=b.

Call alpha=0 or beta=0 an axis point. An axis point is not the center of any increasing-x cup triple: alpha=0 excludes all incoming L/M (so the first edge would be H, and an increasing second edge would also be H, impossible); beta=0 excludes outgoing H/M (so the second edge would be L, and an increasing first edge would also be L, impossible). Every triple centered at an axis point is consequently a cap.

Call alpha=a or beta=b an exceptional point. The marker bounds and the strict L/H increment inequalities imply that such a point has neither incoming H nor outgoing L. Indeed alpha=a forbids incoming H by its marker, and outgoing L would increment alpha beyond a; beta=b forbids outgoing L by its marker and incoming H would increment its predecessor's beta beyond b. Thus every increasing-x triple centered at an exceptional point uses incoming L/M and outgoing M/H. It is a cup, including M-M by the sector rule.

A point belonging to both types has no points on at least one side, since an internal point would be forced to be both a cup and a cap center. Form the chain of axis points and the two x-extremes of Z, and the chain of exceptional points and these extremes. All internal triples in the first chain are caps, all in the second cups. The former is above the extreme-to-extreme chord and the latter below it (strict for internal vertices). Together they are a strictly convex polygon containing every point of Z as a vertex. For |Z|<=2 the same conclusion is immediate. The original hypothesis chi(P)<=K therefore gives |Z|<=K.

Summing with Section 3 proves the required canonical upper bound. It is exactly the canonical lower count of Section 1. No assumption that a stock's internal direction rank map itself is a canonical word map was used.

## Controls

`replay.js` (Node, no dependencies) constructs exact integer physical stocks from canonical words and measures the geometry, then tests the upper proof independently on random GP integer stocks with actual compatible projection sectors. All computations, including slope ordering and convexity, use integer arithmetic. Run `node replay.js small` or `node replay.js default`; compare the supplied JSON outputs. The controls are checks of the proof and its implementation, not a substitute for the all-size argument.

Known dependency: the repository's `experiments/erdos_szekeres_20261231/{graft,band,necklace}.md`. The m=3 weighted odd necklace expression there is K plus the product of its odd run parameters; here the three parameters are A-1,a-1,b-1 and sum to K.
