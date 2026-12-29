# B2 native regular inventories: colored Moore excess, exact radial defect identity, and the 39-row equality geometry

## Scope and statement

Let H be a simple 3-uniform 3-regular hypergraph on N variable vertices and N distinct row vertices. Its incidence graph is a cubic bipartite graph G. Assume G has girth at least 2g (equivalently, H has Berge girth at least g). The **supplied** set X of variables has |X|=k<=N/3. At each row r let j_r=|X intersect r|, and let D=n_0+n_2 be the original residual of the complement convention, where n_i counts rows with j=i. A legal X meets each row precisely once, and necessarily k=N/3.

This note studies cardinality, ball-layer identities, and extremal geometry for such given sets. No search for an unknown legal set, solver, complexity-class result, or reduction is being proposed.

**Theorem 1 (colored Moore excess).** If a legal X is given and g=2h+1>=3 is odd, then

    N >= 2^g-1 + { 2^(h+1) if h is even,
                    2^h     if h is odd }.              (1)

The unrestricted cubic bipartite Moore bound is N>=2^g-1. Thus (1) is a strict order-sqrt(N) additive improvement near that bound, rather than a change of exponential girth scale. The g=3 bound N>=9 is sharp. The ordinary even-g bound N>=15 at g=4 is sharp with a legal set; no extra improvement for arbitrary even g is claimed.

**Theorem 2 (robust colored Moore profile).** For any supplied X with k<=N/3 and odd g=2h+1, define

    M=2^g-1=2*4^h-1,  e=N-M,  w=N-3k,
    s=(-2)^h,
    L=-2e-w, U=e-w,
    K_h=sum_{a=0}^{h-1} 3*4^a |1-(-2)^(h-a)|
       =(18*4^h-15*2^h-3*(-1)^h)/5,
    P=k(L-2s)_+ + (N-k)(L+s)_+,
    Q=k(2s-U)_+ + (N-k)(-s-U)_+,
    W=(M-s)w.

Then

    K_h (2D-w) >= max(2P+W, 2Q-W),                     (2)

and D>=w, D congruent to w modulo 2. In the balanced case k=N/3 this simplifies to

    D >= N/(3 K_h) * (2^(h+1)-e)_+      if h is even,
    D >= 2N/(3 K_h) * (2^h-e)_+        if h is odd.       (3)

In particular, in a sequence of such balanced near-Moore inventories, if the excess is a fixed factor below the right-hand additive term in (1), every specified balanced X has D=Omega(2^h)=Omega(sqrt(N)). This statement is conditional on that girth and excess regime; it does not assert such an extremal sequence exists.

## 1. Exact local identity: the role of the known one-per-row condition

Use the weights f(v)=3*1_X(v)-1 on variable vertices and t_r=j_r-1 on row vertices. Then sum of f at the three variable neighbors of r is exactly 3t_r.

For each variable root v, the ball of radius 2h is a genuine complete cubic tree ball: two distinct paths to one vertex of length at most 2h would give a cycle of length at most 4h<2g; an extra edge within it would give a cycle of length at most 4h+1<2g. Thus there are exactly M variable vertices in this ball, namely 1 plus sum_{a=1}^{h} 3*2^(2a-1).

Let F_a be the sum of f on variable distance layer 2a, and T_a the sum of t on row layer 2a+1. The root has three child rows; every other variable in a layer has two child rows; every row has one parent variable and two child variables. Hence

    F_0=f(v),
    3T_0=3F_0+F_1,
    3T_a=2F_a+F_{a+1} for 1<=a<h.

Solving this elementary recurrence and summing F_0 through F_h gives the following exact identity:

    S(v):=sum_{dist(v,u)<=2h, u variable} f(u)
        = (-2)^h f(v)
          + sum_{a=0}^{h-1} (1-(-2)^(h-a)) T_a.          (4)

Indeed the coefficient of F_0 is 1-3 sum_{i=0}^{h-1}(-2)^i=(-2)^h, and the coefficient of each T_a is 3 sum_{i=0}^{h-a-1}(-2)^i=1-(-2)^(h-a). This uses the true incidence ball and the actual row multiplicities, not independent per-row approximations.

When X is legal, t_r=0 for every row, and the entire radius-2h imbalance is therefore s f(v). This is the exact alternating colored eigenvalue recurrence underlying (1). The ball contains M of the N variables; only e variables lie outside it. Therefore the number of selected variables inside the ball is between k-e and k, and S(v) is between L and U as defined above.

When X is legal, w=0 and the interval is [-2e,e]. If h is even, an X-root has S=2^(h+1), so e>=2^(h+1). If h is odd, an X-root has S=-2^(h+1), forcing e>=2^h; a non-X root has S=2^h and gives the same necessary bound. This proves (1). For even g, the ordinary Moore bound used for comparison follows from the two edge-rooted depth-(g-1) cubic binary trees: all vertices are distinct or a cycle shorter than 2g results. Across both trees there are exactly 2^g-1 variables and the same number of rows.

## 2. Global error mass and exact signed correction

Write E(v)=S(v)-s f(v) for the correction of (4). A given row has exactly 3*4^a variable roots at distance 2a+1 for each 0<=a<h by the same tree-ball argument. Consequently triangle inequality in (4) gives

    sum_v |E(v)| <= K_h sum_r |t_r|,                    (5)

with K_h as stated. The closed formula follows by setting b=h-a and summing

    K_h/(3*4^h)=sum_{b=1}^h [2^(-b)-(-1/4)^b]
             =1-2^(-h)+(1/5)(1-(-1/4)^h).

The total variable weight is sum_v f(v)=-w, while the total row defect weight is sum_r t_r=3k-N=-w. By symmetry of variable-to-variable distance, each variable occurs in exactly M of the root balls. Thus sum_v S(v)=-Mw and

    sum_v E(v)=-(M-s)w=-W.                             (6)

For each X-root, S>=L forces positive correction at least (L-2s)_+, and S<=U forces negative correction mass at least (2s-U)_+; the analogous two numbers at non-X roots are (L+s)_+ and (-s-U)_+. Hence total positive error E_+>=P and total absolute negative error E_->=Q. By (6), E_--E_+=W, so

    sum_v |E(v)| =2E_++W =2E_--W >= max(2P+W,2Q-W).     (7)

Meanwhile degree balance gives n_0-n_2-2n_3=w. Therefore

    D=w+2n_2+2n_3,    sum_r |t_r|=2n_0-w<=2D-w.

Substitute in (5) and (7) to obtain (2), including the parity statement.

When w=0, (2) is K_hD>=max(P,Q). For h even, Q=(N/3)(2*2^h-e)_+ and P=(2N/3)(2^h-2e)_+, so Q>=P because e>=0. For h odd, P=Q=(2N/3)(2^h-e)_+. This gives (3). Since K_h is asymptotic to (18/5)4^h and N=M+e in the indicated near-Moore regime, the order-sqrt(N) near-defect consequence follows. Neither the exact legal statement nor the robust one assigns a typical value to D in non-extremal inventories.

## 3. Two small equality constructions and one exact near-defect control

- Berge girth 3, N=9: take three disjoint groups of three variables each, rows (a,b,a+b mod 3) with all a,b mod 3. Any pair of variables lies in at most one row, so the incidence girth is at least six; the explicit cyclic stock has girth six. One entire group is a legal X. This realizes (1) with h=1.
- Berge girth 4, N=15: variables are the 15 edges of K_6 (duads), and rows are the 15 perfect matchings (synthemes). Every edge belongs to three perfect matchings. Two different perfect matchings cannot share two edges, precluding incidence 4-cycles. Three distinct pairwise shared edges in an incidence 6-cycle would be pairwise disjoint and determine one perfect matching, so no such 6-cycle exists. A star of five edges at a chosen K_6 vertex is a legal X. The precise incidence girth is eight, independently checked. N=15 meets the ordinary Moore bound.
- Fano plane, N=7, Berge girth 3: rows are i+{0,1,3} modulo 7. For any supplied two-point set, k=2,w=1,M=7,e=0,h=1,K_1=9, and P=6,Q=15,W=9. Equation (2) yields 9(2D-1)>=21, hence D>=5/3; the parity condition then forces D>=3. All 21 pairs have D=3 directly. This is a sharp parity-rounded use of the robust profile even when there is no legal set.

## 4. Equality at the first harder odd order: N=39 and Berge girth 5

For g=5, h=2, formula (1) reads N>=31+8=39.

**Exact structural equivalence.** Any inventory attaining N=39 with a supplied legal X determines a Steiner triple system on the 13 selected variables, with 26 blocks corresponding to the nonselected variables. At each point, its six incident blocks are paired into three rows. Conversely any STS(13) together with a pairing of the six incident blocks at each point yields a connected simple cubic incidence inventory with a designated legal X and N=39; its incidence girth is at least ten precisely when both of these conditions hold in the ordinary point-block incidence graph of the Steiner system:

1. Every simple 6-cycle has at most one of its three successive pairs of blocks paired at their common point.
2. No simple 8-cycle has all four of its successive block pairs paired at their common points.

**Proof.** At an X-root v, (4) has S=8, the upper capacity e=8. Equality means every X lies inside the radius-four ball of v. Distinct X vertices cannot share a row (legal condition), so every pair of distinct X is at incidence distance exactly four. Its intermediate variable has to be a non-X variable. Two different length-four paths would give a cycle of length at most eight, prohibited; hence the common intermediate non-X variable is unique. Each non-X variable belongs to three rows, whose selected vertices are distinct (or there would be a 4-cycle). These three X vertices form its block. Thus every pair of the 13 selected labels lies in precisely one of 26 triples. A row through a selected point uses exactly two of the six block-variables incident with that point, and its three rows pair them. This proves necessity.

Conversely, for every paired pair of blocks at a point, create a row containing that point and those two block-variables. Each point belongs to three rows, each block to one row at each of its three points, and there are 39 distinct rows. The chosen points are legal. The graph is connected because each pair of points has a block linking them, and each block has rows to its points.

A simple cycle in the expanded incidence graph encounters a cyclic sequence of distinct block-variables; it must encounter at least one because each row contains only one selected point. Between successive block-variables it uses either two edges through their paired row, or four edges through their common point and two rows (unpaired case). The intervening common points for consecutive block-pairs must be different, since at a block there is only one row for that particular point. Hence the contracted walk in the Steiner incidence graph is nonbacktracking, with at least three block-variables (two blocks cannot share two points). A cycle shorter than ten then has exactly three or four block-variables. For three, all intervening points are distinct. For four, the only possible repeat would be opposite common points, which would imply two consecutive blocks share two different points; impossible. Thus the contracted cycle is a simple 6-cycle or simple 8-cycle, respectively. Original length is twice the number of block-variables plus twice the number of unpaired intervening corners. Length below ten occurs exactly in the two prohibited cases. Conversely a prohibited simple cycle in the Steiner incidence graph expands to a simple cycle of length six or eight, because its points and blocks are distinct and its rows do not coincide except at the specified paired corner. This proves the equivalence.

**Exact finite negative control, not a general nonexistence result.** Consider the cyclic STS(13) with blocks B_i=i+{0,1,4} and C_i=i+{0,2,7} in Z_13; their ordered differences partition the 12 nonzero residues. Impose only the additional symmetry that every point's pairing is the translate of the pairing at zero. There are precisely 15 such possibilities (pair six labels). Independent exact enumeration of these 15 *fixed construction templates*, each with the designated legal X, finds an incidence 8-cycle in every one. Each has 13, 26, or 39 Steiner 6-cycles with exactly two paired corners; none in these 15 has a three-paired-corner triangle. Literal eight-cycle certificates are included for every template in the replay data and were checked for distinct vertices and actual edges. The obstruction is only for this cyclic-pairing construction. It does **not** rule out non-translation-invariant pairings or other Steiner systems, and it does not decide whether N=39 is globally attainable.

## 5. Reproducible independent checks

The companion replay JS contains only explicit incidence construction, exact integer row/ball accounting, BFS girth checks, and the 15 fixed cyclic Steiner templates.

- Six literal stocks: Fano 7, Latin 9, K6 15, cyclic lift 129 and 303, and an independent affine group lift with N=816 and actual incidence girth 14. The latter uses the affine group (a,b), a!=0 mod 17, with multiplication (a,b)(c,d)=(ac,ad+b); its three row classes connect the three known groups via right multipliers ((1,0),(1,0)), ((4,1),(9,11)), ((15,8),(5,9)). Every row directly includes one variable of each group, so the legal set is specified without discovery. All actual incidence graphs are verified connected and simple, with exact all-root BFS girth.
- The replay verifies 46,921 exact identities (4) at roots across 157 supplied set/radius controls, including the 21 Fano pairs. Of those controls, 94 have strictly positive robust right-hand side before parity rounding. It checks (5)-(7), the weight/residual parity identity, (2), and (3) when balanced. The closed formula for K_h is also independently tested at h=1,...,15.
- Six stocks and the 15 cyclic templates account for at least 3,728 complete rooted girth BFS checks. The 15 templates independently check all 260 non-block triples per template, as well as the simple 8-cycle condition; each first bad triangle expands into a checked literal incidence 8-cycle.

## 6. Comparison with prior monograph statements

Main \`notes/22_strict_biregular_wl_blind_hardness.md\`, Proposition 22.3, has the standard Moore bound for an even parity support. Earlier dot \`B2-given-legal-cover-trade-distance\` uses the cubic bipartite trade graph between two supplied legal covers; that is a separate distance result about the changed support. Here the object being bounded is the *entire* incidence inventory even when only one legal cover is known, and the correction is a colored physical ball imbalance. Main \`paper/geometric-transversals/chapters/20-connected.tex\` has fixed-weight row count identities but the inspected statements do not use (4), the colored additive Moore excess, or the equality STS(13) geometry. The simple degree-balance identities, ordinary Moore bound, and elementary design definitions are not claimed new; novelty is scoped to this monograph's inspected results, not a literature-priority claim.

No algorithmic conclusion is drawn from the near-Moore bounds or the finite cyclic template exclusion.
