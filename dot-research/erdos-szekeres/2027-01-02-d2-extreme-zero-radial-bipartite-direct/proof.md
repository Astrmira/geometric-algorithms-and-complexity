# Direct extreme-zero D2 corollary without a high-right endpoint: radial bipartite inversion graph

This removes the high-right-terminal condition in a complementary original one-zero subclass. The condition is intrinsic to rays from the zero endpoint. It is an exact geometric graded theorem, not general D2.

## 1. Tiny-negative projective normal form for every left extreme zero

Take any GP ordered stock with leftmost h having E_h=0,F_h=2, t_h=0 in a legal D2 table. Translate h to (0,0), all other x_i>0. Shear y->y-Mx with M>max_i y_i/x_i, making old heights negative while preserving x order and triple orientations. For small epsilon>0 apply
  x'=-1/(x+epsilon), y'=y/(x+epsilon).
This positive-denominator projective map has positive determinant, preserves every triple orientation and is strictly increasing in x. Thus all actual U,C,H and table legality are unchanged. The transformed h is (-1/epsilon,0). Its slope to old i is exactly epsilon*y_i/x_i, negative and tending to zero. For old i<j the transformed slope is
  (x_i y_j-x_j y_i + epsilon(y_j-y_i))/(x_j-x_i).
At epsilon=0 its sign is the intrinsic orientation det(h,i,j) and it is nonzero by GP. Hence sufficiently small epsilon makes every old slope sign its intrinsic radial sign, and all h->old slopes negative but larger than every negative old-old slope. This is an actual projective transformation; no right terminal hypothesis is used. Since F_h=2, every two consecutive negative old edges must have increasing slopes (otherwise prepend h's tiny-negative edge to obtain a cap of length three). Thus each negative directed path is a true cup. The following theorem assumes more strongly that there is no directed negative path of two edges at all. This assumption is intrinsic to the radial inversion graph, with negative edges characterized by det(h,i,j)<0. Then there are disjoint source and sink classes A,B with every negative edge A->B, and an isolated class I with no negative incident edge. All retained edges within A union I and B union I are positive.

## 2. Exact graded proof for no isolated rays

Write u_i^+ for incoming cup rank using only positive old edges. The h->old cup has 1+u_i^+ edges because the tiny negative anchor edge cannot precede a more-negative edge in a cup. Its cap has one edge for A/I and exactly two for B (use any incident negative predecessor). Pair h,i with F_h=2 forces E_i>=1+u_i^+ +1_B. Every A cap ending at another A can append a negative outgoing edge there, so F_A>=v_A+1 for the own-color cap rank. For B, F_B>=v_B. If I is empty, ordinary virtual budgets e_A=E_A-1,f_A=F_A-1 and e_B=E_B-2,f_B=F_B dominate true ordinary within-color ranks. Their fees are the original t=E+F-2. The ordinary graded prefix-code bound, following from actual incomparable states in the descending reverse scan, gives
  sum_A binom(N-t,a-E) <= binom(N,a-1),
  sum_B binom(N-t,a-E) <= binom(N,a-2).
The h label uses binom(N,a). Thus all D2 grades close, on any original radial bipartite-inversion h-zero stock without isolates, even if its right terminal has arbitrary geometry. Empty stock of old labels is trivial.

## 3. Arbitrary leading isolates and stronger general retained-cap sufficient condition

Keep the comparisons within A union I and B union I but omit direct A-B edges. These are all positive edges. Use one common scan with virtual endpoints
  e_A=E_A-1,f_A=F_A-1;
  e_B=E_B-2,f_B=F_B;
  e_I=E_I-1,f_I=F_I.
All e dominate incoming cup rank of the retained graph by the h pair bound. For B and I, f=actual F dominates actual retained cap lengths. For A require its maximum outgoing cap length v_A^ret in this retained graph satisfies F_A>=v_A^ret+1. (This can be checked by ordinary slope-rank scan.) The condition holds automatically if all isolates precede all A/B: a retained cap starting A cannot return to earlier I or move directly into B, so stays in A and can append a negative outgoing edge at its endpoint. The resulting theorem covers that entire leading-isolate subclass, and any interspersed isolates satisfying the retained-cap reserve.

Run the descending X,Y updates using the retained edges and reverse all unit changes. Nonnegative residuals follow from actual allowed chain lengths, since the usual scan recurrence works on any fixed edge subset. Every pair within either A union I or B union I gets both strict coordinate comparisons. Thus each sheet has disjoint prefix cylinders, and each isolate gets one literally common raw word in both sheets. Prefix length is t_i for A/B, t_i+1 for an isolate.

At total word length N+1 use grade a-1 horizontal letters in both sheets. Count only A-sheet words ending V (capacity binom(N,a-1)) and B-sheet words ending H (capacity binom(N,a-2)). An original A/B label has prefix length t_i<=N; stripping the final padding letter counts exactly its original grade summand binom(N-t_i,a-E_i). An isolate with t_i<N has virtual length t_i+1, e_i=E_i-1; its two restrictions count the Pascal parts binom(N-t_i-1,a-E_i) and binom(N-t_i-1,a-E_i-1), summing to its original. If t_i=N, its common virtual word has length exactly N+1 and horizontal count E_i-1. Exactly one of the opposite final-bit restrictions counts that same word at a=E_i, and neither otherwise. Hence even the zero-padding boundary is exact. Adding h's binom(N,a) proves the full D2 graded bound at every N>=max original t.

A weaker reserve F_A>=1+v_A^(A union I) guarantees the independent ordinary scans in the two sheets and the same claim for N>=max t+1 via Pascal; without common isolate word this weaker condition alone does not prove the minimal horizon. Under the stronger retained-cap condition the shared scan proves every horizon. Arbitrary isolated arrangement is not claimed.

## 4. Scope and controls

The theorem applies to any original GP extreme-zero stock in the stated intrinsic radial inversion subclass, without requiring a high-right terminal; arbitrary leading isolates and arbitrary legal overbudgets are covered. For rightmost zero E=2,F=0, rotate 180 degrees, reversing order and exchanging cup/cap and E/F, to obtain the symmetric result. Interior zero E=F=1 and negative graphs with consecutive directed paths are different cases. 

Native verification builds actual rational stocks in alternative finite projective charts; it explicitly normalizes h to very-far left, verifies all original/reprojected triple signs and U,C matrices are exactly equal, retains rank-table legality, and checks every padding grade, shared isolate last-bit counts and zero-padding horizon. It also samples interspersed isolates satisfying the actual retained-cap reserve. Smaller independent literal chain and code checks are included.
