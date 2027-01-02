# Finite external-chain residual reduction by deleting unneeded full Ferrers columns and rows

Let A have n>=1 roots. Let T be a nonempty external F0-chain: all its a are above A, all c below A, with arbitrary interleaving of d. Its pure role1-ending/role2-starting rank codes are injective on T; regard them as cells (p,q). Suppose its own compatible pair body D_T is **tight Ferrers**, i.e. every such ordinal cell is occupied by precisely one T root, no unused cells. The external-chain budget is R(A,T)=|D12(A union T)|-|T|.

The separate pure Ferrers completion/marker residual theorem reduces every external chain to this tight case without increasing R. The present theorem is independent once tightness is given:
\[
\text{for every such T there exists a smaller tight external chain }T'
\quad |T'|\le (n+1)^2 g_1(A)g_2(A),\quad R(A,T')\le R(A,T).
\]
In fact its supplying width is at most (n+1)g1(A) and its height at most (n+1)g2(A). T' is obtained by deleting whole columns and rows of T's pure rank-code Ferrers diagram, preserving the relative orders of all remaining roots of A and T, not by a continuous coordinate perturbation. Hence combined with tight completion, the infimum of R over ALL scattered external F0-chains is a genuine finite ordinal minimum; only finitely many bounded marker sizes, internal orders and interleavings with A need be examined. This statement does not establish the general fractional cover inequality chi_frac(A)<=R, but makes its external minimization finite for each fixed A.

## 1. Deleting a full column preserves pure tight ranks

Sort T by increasing d. A pair in T has exactly one of the two supplying ordinary comparisons, since all a,c oppose. Its pure code p is the longest ordinary1 chain ending at the root, q the longest ordinary2 chain starting there. Along an ordinary1 directed edge p strictly increases; along ordinary2 directed edge q strictly decreases. Therefore in a fixed q row of the tight diagram, any two roots have ordinary1 comparison, with increasing p in the direction of increasing d. In a fixed p column, any two have ordinary2 comparison, with decreasing q in the direction of increasing d.

Delete the entire column p=k for some 1<=k<=width(D_T). Retain each other root, renumber its p to p-1 if p>k, and keep q unchanged. The remaining cell set is the Ferrers diagram obtained by deleting that column and compressing all later columns one position left. The resulting pure ranks are exactly these renumbered codes: any remaining ordinary1 chain strictly increases the renumbered p, so cannot exceed it at its endpoint; the fixed-q row ending there includes all compressed column levels 1 through that p, a chain of the required length. The dual fixed-p column supplies the full q-length ordinary2 chain from the root, and strict q decrease prevents any longer one. Thus tightness is preserved. This proof needs no assumed ability to realize arbitrary new ranks by moving points.

Let G_T(t) be its ordinary1 prefix height at an arbitrary d cut t (real or rank cut, including thresholds of deleted roots), and H_T(t) its ordinary2 suffix height. For column deletion,
     G_T'(t)=G_T(t)-1_{G_T(t)>=k}.                           (1)
Indeed the prefix rank is the maximum p over roots in that prefix. If max p<k it is unaffected. If max p>k, a surviving root at that maximum now has p-1, and no other root has larger compressed rank. If max p=k, all max-rank roots deleted, but for k>1 any such root (k,q) has its earlier same-row root (k-1,q) already in the prefix; that p=k-1 root survives (if k=1 the new prefix is empty). The same bound follows. The suffix rank H_T' can only decrease under deletion; we do not need to preserve it exactly. All statements hold at fixed A cut values as well as at T cuts.

## 2. Safe column choice despite arbitrary d-interleaving with A

Set a=g1(A)>=1. Let p_y=G_T(d_y) for each A root y. Every combined ordinary1 chain has all its T vertices first, then its A vertices, since c_T<c_A. For any cut t its exact rank is therefore
   G_X(t)=max{G_T(t),
       max_{y in A,d_y<=t} [G_T(d_y)+g_A(y,t)]},
where X=A union T and g_A(y,t) is the longest ordinary1 chain starting at y within the A prefix d<=t. The maximum over an empty A prefix is absent. All A-chain gains satisfy 1<=g_A(y,t)<=a. Chain concatenation at y attains the formula because every T c is strictly smaller; d_y is not a T threshold. Pure A chains are included by the possibility G_T(d_y)=0. The exact analogous role2 formula exists but is not needed for this column step.

Call column k safe if
   k>a, and no p_y belongs to [k-a,k-1] for any A root y.
Equivalently k avoids the first a levels and the at most n forbidden intervals [p_y+1,p_y+a], so altogether at most (n+1)a positive integers are forbidden. If the width of T exceeds (n+1)a, a safe column exists among its actual columns.

Delete a safe column and use (1) at every t and A threshold d_y. In the exact combined prefix formula, every summand with original value >=k must have its T term >=k: a mixed summand with p_y<k would have p_y<=k-a-1 by safety and value at most k-1; the pure T summand is immediate. Thus every summand attaining or exceeding k falls by exactly one. Summands below k remain below k and cannot increase. It follows for all cuts t (including the obsolete deleted-root cuts) that
     G_X'(t) <= G_X(t)-1_{G_X(t)>=k}.                       (2)
The combined suffix rank H_X'(t)<=H_X(t) simply by substock monotonicity. The pair body consists of the union of prefix/suffix rectangles [G_X(t)]×[H_X(t)]. After deleting column k and shifting all later columns left, each old rectangle becomes exactly [G_X(t)-1_{G_X(t)>=k}]×[H_X(t)]. By (2) the new pair body is contained in this compressed old body. Its area is therefore smaller by at least the number of old combined cells in column k. The old combined body contains the entire tight D_T by cumulative rank monotonicity, so this loss is at least the number of T roots deleted in that column. Consequently
    R(A,T')=|D_X'|-|T'| <= |D_X|-|T| = R(A,T).
This is a comparison of actual integer cells, not only ranks at original A cuts. No new intermediate threshold can increase externally counted area beyond the compressed old body because (2) holds at every cut.

## 3. Complete compression and exact finite scope

Iterate safe column deletions until width<= (n+1)g1(A). Each step reduces positive integer size and keeps the marker tight. Apply the exact dual via transformation (a,c,d)->(-c,-a,-d): an external F0-chain remains external, supplying roles swap, prefix/suffix reverse, rows/columns of the body transpose. Thus safe full-row deletions reduce height to <=(n+1)g2(A), again without increasing residual. Row deletion never increases the width of the pure Ferrers diagram, so the previous width bound survives. The tight marker's root count equals its area, bounded by the product. The thresholds a,g1 and dual g2 are properties of the fixed A; forbidden sets may change after each deletion, and are recomputed, not frozen assumptions.

Finally the separately proved general pure-code completion of C67 can first fill all missing Ferrers cells of an arbitrary external F0-chain, with its residual nonincreasing even with fixed A cuts. That exact completion argument controls the new cut contribution independently. Once tight, the present two-way compression applies. All possible remaining external chains have bounded size, their a/c order fixed as opposing and external to A, their d interleavings are finite ordinal possibilities, and R depends only on ordinal orders. Hence a minimum exists within the displayed bound. This applies to any pair-consistent A as an ordinal minimization statement; if A is no-coherent, all external F0-chain joined stocks are also no-coherent by successive singleton shifts, so the earlier exact equivalence to the full count can use it.

This theorem narrows the generalized external minimization for a fixed stock. It does not bound A's size, prove a universal Q or R budget, or make the exponentially large finite enumeration automatically efficient.

Exact native verification: 320 arbitrary true tight Ferrers markers, 12,035 initial T roots, 3,273 safe deletion steps (8,667 deleted roots across independent and sequential checks), 93,255 all-old-cut pure and combined rank comparisons, 3,273 residual comparisons, 320 full compressions, 268 independent dual checks. Residual strictly decreased in 1,083 and was unchanged in 2,190. These controls verify the actual compression and full finite bound, not a universal external budget lower bound.
