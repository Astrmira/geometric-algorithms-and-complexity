# Erdős–Szekeres stretch path dual: exact physical reduction from arbitrary integer costs to one uniform integer cost

Use the actual general-position planar ordered stocks and endpoint chain lengths \(U_{ij},C_{ij},H_{ij}=U_{ij}+C_{ij}\), \(u_i=\max_{h\le i}U_{hi}\), \(v_i=\max_{j\ge i}C_{ij}\) of main/experiments/erdos_szekeres_20261231/stretch.md and path_dual.md. Lengths count edges. For an increasing sequence J define \(L_P(J)=u_{\rm first}+\sum(H_{ij}-1)+v_{\rm last}\), with empty score zero. For nonnegative integer costs \(t_i\), define 
\[
D_P(t)=\max_J[L_P(J)-\sum_{i\in J}t_i]\ \ge0.
\]
The equal-weight stretch inequality that remains open in the main repository is
\[
\sum_i2^{-t_i}\le 1+D_P(t).
\]

**Theorem.** For every actual nonempty general-position stock P and every integer cost vector \(t\ge0\), let \(T=\max_i t_i\). There is an actual general-position plane stock \(P'\), obtained by placing small same-projection-order clusters at the original centers after a common shear, such that
\[
|P'|=\sum_i2^{T-t_i},\qquad 
D_{P'}(T,\ldots,T)=D_P(t).
\]
In particular proving the uniform **integer-cost** bound
\[
|Q|\le2^s(1+D_Q(s,\ldots,s))
\quad\text{for every actual stock }Q,\ \ s\in\mathbb Z_{\ge0}
\]
is exactly equivalent to the complete heterogeneous **integer-cost** equal-weight stretch inequality. This complements the separately established uniform-probability-cap path-dual reduction (dot-research/erdos-szekeres/2027-01-01-uniform-capacity-reduction) but uses a different exact optimization identity: a single uniform dual cost replaces all heterogeneous dual costs, not merely uniform sampling capacities. The theorem does not establish the new uniform-cost inequality or the stronger coefficientwise original ES conjecture.

The core geometric score-addition identity also appears in the preceding probability-cap reduction; for a self-contained proof we include it below. New here is how a perfectly balanced binary local bank makes every optimal nonempty local scored path reduce to exactly an intended single-center integer cost.

## 1. Physical small-cluster identity

For each center i choose a finite actual general-position local stock \(B_i\), ordered by x and nonempty. Shear all centers by the same sufficiently steep downward linear function to make every intercenter slope strictly negative, leaving all triple orientations and chain ranks unchanged. Independently shear each local stock to make its internal slopes strictly positive. Place each localized copy in a sufficiently small translated uniformly scaled neighborhood of its sheared center. This can be done so cluster x intervals are disjoint and ordered by centers, every cross-cluster slope is negative, and every triple from three distinct clusters has precisely the old center orientation, by finiteness and strict general position of centers. A triple with two labels from one cluster and one from another is automatically noncollinear by the internal positive and cross negative slope distinction. Thus the resulting \(P'\) is an actual general-position stock.

Denote a clone by \((i,r)\), with r its local index. Write \(U^i,C^i,u^i,v^i,H^i\) for the local ranks. For \(i<j\) and actual clone endpoints \(a=(i,r),b=(j,s)\),
\[
U'_{ab}=U_{ij}+u^j_s,\qquad C'_{ab}=C_{ij}+v^i_r.
\]
An increasing-slope chain cannot use two labels in any cluster other than the terminal one: an internal positive slope would be followed by a cross negative slope. Its projected initial chain of distinct centers has length at most \(U_{ij}\), as triple orientations are preserved; its terminal internal chain length is at most \(u^j_s\). Conversely a longest center cup may be lifted with a as its starting clone, arbitrary intermediate clones, and the first clone of an internal longest cup ending at b as its last center representative. Cross slopes have the same relative turns as the center chain, and the last cross slope is negative, so the positive-slope terminal cup extends strictly. This realizes the sum. For a decreasing-slope chain the same reasoning permits internal positive slopes only in its starting cluster and yields the second equality.

Within a single cluster the between-endpoint chain ranks are exactly local because no outside label can lie between its endpoints in x order. Maximizing the cross identities over all endpoints, also including chains contained within the cluster, gives
\[
u'_{i,r}=u_i+u^i_r,\qquad v'_{i,r}=v_i+v^i_r.
\]
(Projecting to an empty cross chain if it is internal gives the same zero-center case as these formulas.)

For any increasing clone sequence \(J'\), project each nonempty consecutive visited cluster portion to its center label, obtaining an increasing center sequence J; denote its local portion in cluster i by \(J'_i\). These portions are each contiguous in \(J'\) because the x intervals are disjoint. The identities just proved imply
\[
L_{P'}(J')=L_P(J)+\sum_{i\in J}L_{B_i}(J'_i).          \tag{1}
\]
Indeed each cross-cluster edge \(H'_{ab}-1=(H_{ij}-1)+v^i_r+u^j_s\) supplies precisely the projected edge term, the outgoing local cap suffix and incoming local cup prefix. Within-cluster edges are unchanged, and the initial u and terminal v terms split additively. Thus each local portion receives exactly its full local L score, including when it is a singleton. If J' is empty all terms are zero; if only one cluster is visited, its projected singleton score is \(u_i+v_i\) as prescribed.

## 2. A perfectly balanced physical bank

For an integer \(d\ge0\) there is an actual general-position stock of \(2^d\) points each satisfying \(u_r+v_r=d\) in that stock. This follows from the usual balanced binary hierarchical separation: start with a singleton at d=0. At each recursive node place two already realized subtrees with left x interval before right x interval, and translate the right one sufficiently far down so all cross slopes are smaller than every internal slope of either subtree. Finiteness ensures all inequalities strict, and mixed triples are noncollinear because a two-label internal slope and a cross slope differ. For a left point its incoming cup is unchanged while its outgoing cap gains exactly one edge: append any right point, and there cannot be two right points in that cap after the smaller cross slope because their following internal slope would be greater. For right points the incoming cup gains exactly one (prepend an arbitrary left point) and outgoing cap is unchanged. Accordingly each leaf has u+v equal to its depth; in the full balanced tree all are exactly d. Integer coordinates can be obtained recursively by disjoint integer translations. Shearing the bank as in Section 1 preserves its rank identities.

For every nonempty increasing local sequence \(J_i\), on any stock one has
\[
L_{B_i}(J_i)\le \sum_{r\in J_i}(u^i_r+v^i_r)-(|J_i|-1).
\]
This is because \(H^i_{rs}=U^i_{rs}+C^i_{rs}\le u^i_s+v^i_r\), and each internal edge in the sequence has the subtraction of one. For the perfectly balanced \(2^d\)-point bank, this upper bound is \(d|J_i|-(|J_i|-1)\), attained at each local singleton as \(L_{B_i}(\{r\})=d\).

## 3. Exact equality of the dual optima

Choose \(B_i\) to be a perfectly balanced bank of depth
\(d_i=T-t_i\), a nonnegative integer by definition of T. Thus it contains \(2^{T-t_i}\) actual points, each with local singleton score \(T-t_i\). The total number of clones is exactly as asserted. Every clone is charged the same cost T.

For any nonempty local sequence \(J'_i\) in cluster i,
\[
L_{B_i}(J'_i)-T|J'_i|
\le -t_i|J'_i|-(|J'_i|-1)
= -t_i-(t_i+1)(|J'_i|-1)
\le -t_i.
\]
Nonnegativity of t_i is used at the last step. The upper bound is attained by any local singleton. In particular it works for t_i=0 (a full-size depth-T bank) and for t_i=T (a singleton bank). If T=0 all costs vanish and every bank is a singleton. 

For any clone sequence \(J'\), split its score and costs using (1):
\[
L_{P'}(J')-T|J'|\le L_P(J)-\sum_{i\in J}t_i
\le D_P(t).
\]
Conversely a maximizing center sequence J may be lifted by choosing **one** arbitrary clone in each visited center. Each local score-minus-cost is exactly \(-t_i\), so (1) gives equality with its old score and old individual costs. If the empty sequence is optimal, choose the empty clone sequence as well; both D values are by definition at least zero. Taking maxima proves \(D_{P'}(T,\ldots,T)=D_P(t)\) exactly. Applying the uniform integer-cost cardinality inequality to \(P'\) and dividing by \(2^T\) proves the desired heterogeneous inequality. The converse is the special case all costs equal. All constructions are actual planar general-position configurations; no abstract rank duplication is assumed.

## 4. Independent native controls

Execute dual-uniform-replay.js in Node.js. It builds actual perfectly balanced integer binary banks and independently sheared, tiny-cluster integer point sets for 37 nonempty actual center/cost stocks, including explicit singleton T=0 and T=4 cases, heterogeneous zero costs, and arbitrary integer T≤4. It realizes 899 actual cloned labels, checks 218,203 actual triple orientations/nondegeneracy against center orientations, 32,206 exact within/cross endpoint-rank identities, all leaf u+v identities, and 7,552 actual subsequence score identities (all subsets for small clone stocks and deterministic sampling for larger ones). An independent integer dynamic-program scan computes uniform and heterogeneous D on the actual respective stocks; all 37 exact optimal values and weighted clone counts match. The code uses BigInt exact slopes and determinants. These controls illustrate and verify the explicit construction, not the still-open uniform-cost bound.
