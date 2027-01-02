# Separated critical banks: exact cross-cut pressure and a full two-universal count theorem

## Scope and notation

Consider any finite stage-generic pair-consistent three-order stock S with coordinates named a,c,d. No pair is increasing in all three coordinates; equivalently any pair has exactly one ordinary comparison color in the cyclic roles 0=(a,c),1=(c,d),2=(d,a). The ordinary role-r rank in an input/output rectangle is its longest increasing chain. Unit critical arcs are the positive mixed finite differences of these rectangular ranks. We use their established elementary properties: intermediate ordinary rank equals the count of eligible arcs; each bank has distinct input endpoints and distinct output endpoints; each arc is a loop or joins its input root to its strictly larger ordinary output root. All claims below are in pure orders, and therefore include actual real zero-sum scores.

Write (P_{01}(X)) for the number of adjacent compatible pairs of critical arcs of banks 0,1 computed on stock X, and (P_{20}(X)) for the analogous count of banks 2,0. These are **raw pair counts**, not J projections unless actual witnesses justify them. Write (g_0(X)) for its ordinary0 global height. We prove a cross-cut pressure inequality for arbitrary S and arbitrary strict d-cut into nonempty low L and high H:
[
 P_{01}(S)+P_{20}(S)-g_0(S)
 \ge P_{01}(H)+P_{20}(L)+C,
]
where C is the number of critical role0 arcs whose input lies in H and output lies in L. No universal loops or local color exclusions are required for this inequality.

As a consequence, suppose S has universal loops P of role1 and Q of role2, and there is a strict d cut into L,H such that L has no ordinary1 pair and H has no ordinary2 pair. Equivalently, in the presence of both nonanchor banks, all nonanchor outputs of E1 lie strictly above all nonanchor inputs of E2 in the d order (see §5). Then the genuine two-sided count satisfies the stronger exact lower bound
[
 J(S)\ge |S|+C.
]
All three colors may occur between L and H, with no required separation of their a or c ranges. The two blocks need not each be ordinary chains. This is not an unrestricted proof of J≥n for stocks without the separated-bank hypothesis.

## 1. Pair pressure in rank coordinates

Let (T_X(p)) be the smallest c threshold for which the complete ordinary0 output prefix in X has rank at least p, for (1\le p\le g_0(X)). These are the output coordinates of its role0 arcs in increasing order. Let (U_X(q)) be the largest a threshold for which the ordinary0 input suffix in X has rank at least q; these are the role0 arc input coordinates in decreasing order. Distinctness and the mixed-difference cumulative count give both statements.

Define
[
 Q_X(p)=\operatorname{height}_1(X\cap\{c\ge T_X(p)\}),\qquad
 R_X(q)=\operatorname{height}_2(X\cap\{a\le U_X(q)\}).
]
The endpoint root at each threshold belongs to the corresponding suffix/prefix, so both ranks are at least one. Sorting role0 outputs increasingly and role1 inputs decreasingly shows
[
 P_{01}(X)=\sum_{p=1}^{g_0(X)}Q_X(p);
]
indeed the compatible partners of the p-th output arc are exactly the input suffix at that threshold, counted by its ordinary1 rank. The dual sort gives
[
 P_{20}(X)=\sum_{q=1}^{g_0(X)}R_X(q).
]
Call P01−g0 and P20−g0 the off-axis pressures. This is just counting raw adjacent compatible pairs, without any assumption about third-bank witnesses.

## 2. Exact displacement census of ordinary0 arc endpoints

Set g=g0(S), h=g0(H), l=g0(L). Ordinary0 chains have strictly decreasing d, by pair consistency. They can cross the chosen d cut only from H to L; in particular a chain ending at any H root is wholly H and a chain starting at any L root wholly L. Hence no ordinary0 critical arc goes from L input to H output. Their endpoint types are H→H (count A), L→L (count B), H→L (count C), and g=A+B+C. Loops are included in A or B according to their root.

By monotonicity under adding roots, T_S(p)≤T_H(p) for p≤h. If the global p-th critical output is an H root, a witnessing chain of length p at exactly that first rank jump ends in that H root. It must be wholly H. The H prefix rank there is at least p and it cannot reach p earlier than the global prefix. Thus T_H(p)=T_S(p). Conversely equality means the global jump root is in H, because coordinates are strict. Every H output endpoint necessarily has an H input; therefore exactly A of the h rank labels p have equal thresholds. The other h−A have strictly earlier global threshold and their global output root lies in L. This is a count of rank jumps, not a comparison of arbitrary maximum chains.

Dually U_S(q)≥U_L(q) for q≤l. If a global suffix rank jump starts at an L root, its witnessing chain stays L; the thresholds agree. Conversely equality identifies precisely a local L input root. Exactly B of the l thresholds agree and the other l−B have strictly later global threshold (larger a) at an H root. This counts all endpoint displacements, without choosing a common path or assuming that local arcs themselves persist.

## 3. Each displaced output/input pays an off-axis unit

For every p≤h, the global role1 suffix at T_S(p) contains the H suffix at T_H(p), so Q_S(p)≥Q_H(p). If T_S(p)<T_H(p), let y be the L root at that displaced global output. Every root x in the H suffix c_x≥T_H(p) has c_y<c_x and d_y<d_x. Hence y→x is ordinary1. Prepend y to a maximum ordinary1 chain of that H suffix; the whole chain is in the global suffix c≥T_S(p). Therefore
[
 Q_S(p)\ge Q_H(p)+1.
]
For p>h the rank Q_S(p) is still at least one. Summing after removing the single shared-axis unit per row and using §2 yields
[
 P_{01}(S)-g\ge P_{01}(H)-h+(h-A)=P_{01}(H)-A.
]

For each q≤l, R_S(q)≥R_L(q) by monotonicity. If U_S(q)>U_L(q), the displaced global input is an H root x. All y in the L prefix a_y≤U_L(q) satisfy a_y<a_x,d_y<d_x, so y→x ordinary2. Append x to a maximum ordinary2 chain of that L prefix. It lies in the global prefix a≤U_S(q), giving R_S(q)≥R_L(q)+1. The other global rows have rank at least one. Thus
[
 P_{20}(S)-g\ge P_{20}(L)-l+(l-B)=P_{20}(L)-B.
]
Add the two inequalities and restore one axis of length g. Since g−A−B=C, this proves the arbitrary-cut cross-pressure inequality. In particular no hypothesis about which cross pairs are ordinary1 or ordinary2 was used, beyond pair consistency and strict d separation.

## 4. Two-color rank injection on the blocks

If H has no ordinary2 pair, its pair-count P01(H) is at least |H|. For each root x∈H use the pair (ordinary0 ending-at-x longest chain length, ordinary1 starting-at-x longest chain length). Both are positive and bounded by the two ranks at the shared c cut c_x, hence their integer cell lies in the raw pair degree diagram counted in §1. Distinct roots have distinct cells: an ordinary0 comparison strictly increases the first ending rank, an ordinary1 comparison strictly decreases the second starting rank along its directed edge, and one of these two colors must compare any pair. Similarly, if L has no ordinary1 pair, use ordinary2 ending and ordinary0 starting at the shared a cut to prove P20(L)≥|L|.

Together with §3 this gives
[
 P_{01}(S)+P_{20}(S)-g_0(S)\ge |H|+|L|+C.
]
The raw pair-count result still does not require universals.

## 5. Conversion to the genuine J count by the two universals

Assume universal P in E1 (root with c maximum,d minimum) and universal Q in E2 (d maximum,a minimum). They are the only loops of their respective banks. Every nonanchor arc of E1 is an ordinary1 pair, and its output root cannot be in L: by increasing d an ordinary1 chain ending there lies wholly L, where no ordinary1 pair exists. Likewise any E2 nonanchor input must be in L because an ordinary2 pair starting in H stays H, where no ordinary2 pair exists. Therefore every g≠P has output d strictly above every h≠Q input d, so no arc triple can contain both.

Conversely, if both nonanchor sets are nonempty and all the preceding inequalities are strict, choose the d cut strictly between the largest nonanchor E2 input and smallest nonanchor E1 output. Any ordinary1 pair wholly below the cut has a spanning rank-two rectangle and thus contains some E1 nonanchor with output at or below its last root, contradiction. The dual argument for an ordinary2 pair above the cut is identical. If one bank is all loops (here just its universal), that is a previously solved simpler class; the direct block statement remains valid for any nonempty cut satisfying its hypotheses.

Every compatible E0/E1 pair counts with fixed Q. All adjacent inequalities involving Q hold from its extremal coordinates. For explicit lower/upper witnesses one may choose the output root of the role1 arc (c at least its input c≥the role0 output, d exactly its output, a at least the global minimum) and the input root of the role0 arc (a exactly its input, c at most its output≤the role1 input, d at most global maximum). Dually every compatible E2/E0 pair counts with fixed P. The two slices overlap exactly in all g role0 arcs at the pair P,Q. No other counted box exists, since any box outside their union has both outer arcs nonanchor, whose d overlap is impossible. Thus J=P01(S)+P20(S)−g0(S). Apply §4 to conclude J≥n+C.

This proof allows arbitrary cross ordinary colors and gives additional strict surplus for every global role0 arc that crosses the separating d cut. It does not assert a comparable equality or witness conversion in absent-universal stocks.

## 6. Deterministic replay

Run node check.js. The frozen expected.json records 280 genuine integer zero-sum, globally stage-generic, no-three-collinear stocks and 390 pure pair-consistent stocks filtered to the separated-bank/two-universal hypotheses. Controls include 5,300 roots, 2,484 exact pressure-row comparisons, 196 strict prefix and 506 strict suffix displacements, 389 cross arcs, 331 stocks with a positive cross arc count, and 228 stocks exhibiting all three cross ordinary colors. The checker independently reconstructs each rectangular rank and critical bank, both raw pair counts and the true two-sided J count by exhaustive root witness scanning, every displacement identity and row increment, and the sharpened J≥n+C. Its retained actual fixture has n=15,J=29,C=2 and all three cross colors. The scope of the general pressure inequality is larger than these controls; its proof in §§1–3 is independent of the controls.
