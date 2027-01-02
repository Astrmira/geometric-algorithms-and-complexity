# Exact max-plus chain-rank splice and higher cut displacement pressure

## Scope

For any finite strict pair-consistent three-order stock and any strict d-order cut into low L and high H, ordinary1 and ordinary2 chains traverse the cut only L→H, while ordinary0 chains traverse only H→L. Below are exact formulas for the rectangular chain-rank tables under this split. They require neither universals nor no-coherent triangles, and apply even when all three ordinary colors occur within both blocks or between them.

Let rank_r(X; constraints) denote the maximum ordinary-r chain length in the stated subset (zero for an empty subset). Thresholds in the maxima below range over the finitely many gaps and endpoint positions in the specified coordinate orders, including exterior values; strict comparisons on one side avoid duplicate vertices.

## 1. Exact one-dimensional max-plus splice for the two outer roles

For any ordinary1 cut c≥a, d≤b, write
  rank_1(S;c≥a,d≤b)
  = max_s [ rank_1(L;a≤c≤s,d≤b) + rank_1(H;c≥a,c>s,d≤b) ].
The maximum is exact: a chain in S uses all its L roots before its H roots because its d strictly increases. Its c strictly increases too, so take a threshold between the c value of its last L root and first H root; if a block is absent use an exterior threshold. The chain's length is bounded by the corresponding expression. Conversely any two optimal subchains of the displayed rectangles concatenate as an ordinary1 chain because all L d are smaller than all H d and their c coordinates are strictly separated in the appropriate order. This proves equality for arbitrary rectangular thresholds, including when one summand is zero.

Similarly for ordinary2,
  rank_2(S;d≥a,a_coordinate≤b)
  = max_s [ rank_2(L;d≥a,a_coordinate≤min(s,b)) + rank_2(H;d≥a,s<a_coordinate≤b) ].
Here the threshold separates the a coordinates of the two concatenated subchains, and the d separation supplies the other ordinary comparison. These are literal max-plus (maximum of sums) compositions of local interval-rank tables, not approximations or assumptions about a single optimum matching.

For example, if L globally has ordinary1 height≤2, let b_j(t) be the smallest last c coordinate of a j-vertex ordinary1 chain in L whose c values are all ≥t, for j=1,2, with a nonexistent threshold omitted. Then the full ordinary1 suffix rank at c≥t is exactly the maximum of the H-only suffix rank and
  j + rank_1(H;c>b_j(t)),  j=1,2.
There is no need to rank all contiguous slices anew. Dually when H has ordinary2 height≤2, use the largest first a coordinate of a j-vertex ordinary2 chain in H wholly a≤t, and prepend a local L prefix below that threshold.

## 2. Exact two-dimensional splice for the central role

For any ordinary0 cut a≥u,c≤v,
  rank_0(S;a≥u,c≤v)
  = max_{A,C} [rank_0(H;u≤a≤A,c≤min(C,v)) + rank_0(L;a≥u,a>A,C<c≤v)].
Every ordinary0 chain has d strictly decreasing by pair consistency (its a,c strictly increase), so its H segment precedes its L segment. The last H point and first L point are comparable in both a and c. Choose the two thresholds in those two gaps, or exterior values when a block is absent. The chain's length is bounded by the corresponding sum. Conversely the two indicated subchains concatenate because both coordinate inequalities between the H/L blocks are strict; d need not be separately imposed for an ordinary0 comparison. This proves equality. It is a two-coordinate max-plus splice, rather than the incorrect one-coordinate addition of central heights when the blocks are separated only in d.

All formulas extend verbatim to a nonnegative weighted height in the respective role, because concatenation adds chain weight and an optimum finite chain exists. This does not assert any extra weighted critical-arc mass transport theorem.

## 3. Stronger interval displacement pressure

Use the notation from the preceding separated-bank pressure theorem. Let g=g0(S),h=g0(H),l=g0(L). Let T_S(p),T_H(p) denote the p-th smallest c output-threshold jumps of the corresponding ordinary0 banks, U_S(q),U_L(q) the q-th largest a input-threshold jumps. Define Q_X(p)=ordinary1 suffix rank at c≥T_X(p), R_X(q)=ordinary2 prefix rank at a≤U_X(q). For p≤h, T_S≤T_H, and for q≤l, U_S≥U_L.

The earlier proof appended/prepended a single root at each displaced jump to earn one extra pair-degree unit. The exact splice formulas show the stronger bounds:
  Q_S(p) ≥ Q_H(p) + rank_1(L; T_S(p)≤c<T_H(p)),  1≤p≤h,
  R_S(q) ≥ R_L(q) + rank_2(H; U_L(q)<a≤U_S(q)),  1≤q≤l.
Indeed every root of the displayed L interval has lower c and d than every root of the H suffix at T_H, so an entire maximum chain in the interval prepends. The dual whole H interval appends to the corresponding L prefix. These statements do not require that the displaced global threshold's root was in the interval: the rank is zero for an empty interval and the original single-root displacement proof implies it is at least one at a strict displacement.

For p>h, Q_S(p)≥max(1,rank_1(L;c≥T_S(p))), and for q>l, R_S(q)≥max(1,rank_2(H;a≤U_S(q))), by subset monotonicity and the threshold root itself. Consequently the full off-axis pressures satisfy
  P01(S)−g ≥ P01(H)−h
    + Σ_{p≤h} rank_1(L;T_S(p)≤c<T_H(p))
    + Σ_{h<p≤g} [max(1,rank_1(L;c≥T_S(p)))−1],
and dually
  P20(S)−g ≥ P20(L)−l
    + Σ_{q≤l} rank_2(H;U_L(q)<a≤U_S(q))
    + Σ_{l<q≤g} [max(1,rank_2(H;a≤U_S(q)))−1].
Summing recovers the earlier ≥P01(H)+P20(L)+C bound after restoring one global axis. The new terms measure the entire height of the displaced slabs and can be strictly larger than the number of displaced endpoints. They may be useful where the cut blocks have local height two or more in the unwanted colors.

## 4. Scope

These rank exactness and pressure inequalities are unconditional and independent of the J witness conversion. In the fully separated class the earlier J exact identity supplies the count. They do not prove general near-separated stock count merely by naming the max-plus operations: the additional mixed/cycle contributions and any remaining local rank-code collision debt still require a separate argument.
