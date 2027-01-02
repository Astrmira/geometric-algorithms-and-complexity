# Weighted endpoint-feasible angular rank intervals

All-size partial-sector extension of the earlier arbitrary-middle-d rank interval theorem. It permits arbitrary local integer cap weights and endpoint charges, does not assume a uniform middle-cap length, and keeps both exterior edge families fixed throughout the sequence of permutations. This is an ordinary real planar angular geometry result; no ES extremal equality follows solely from it.

## 1. Exact statement

Fix a finite planar GP point set with distinct x order and two strict slope thresholds l<h, avoiding all edges. For x-increasing edges use L/M/H as usual. Give each vertex a nonnegative integer weight w_p and arbitrary integer endpoint numbers ell_p,u_p. For a nonempty M-only cap path p_0,...,p_m (m>=1) charge
  ell_{p_0} + sum_{j=0}^{m-1} w_{p_j}.
The terminal point is not charged. Assume this quantity is <=u_{p_m} for every such actual cap path.

Then there exist two simultaneous real-edge integer layer assignments r^- and r^+ on M edges, with
 ell_p+w_p <= r^-_{pq} <= r^+_{pq} <= u_q
for every M pq, satisfying the following:
* Extend each assignment to all edges by r(H)=-infinity, r(L)=+infinity. At every integer threshold t, reversing exactly r_{pq}>t relative to original x order is a total order. The orders are nested across thresholds (one sequence per assignment), and leave H and L on their fixed respective sides.
* Along every M cap triple p<q<r both assignments satisfy
  r_{pq}+w_q <= r_{qr}.
This includes w_q=0 (non-strict), or is strictly increasing when weights are positive.
* The converse holds already for one feasible layer assignment: adding the cap inequalities and the local endpoint lower/upper bounds along any path gives the required original charge bound. Thus the condition is equivalent to existence of such an assignment, and the stated forward/mirror pair gives a nonempty bounded interval per edge.

We do not assert that independently selecting arbitrary entries from these intervals always yields a coherent total order or cap preservation. The endpoint assignments are the simultaneously valid ones. Integer weights are enough here; rational weights and bounds follow by common positive scaling.

## 2. Forward construction and simultaneous threshold closure

For an M edge pq let U_pq be the maximum actual charged cap ending with that exact edge, using arbitrary possible starting vertices of its actual witness. It is finite, at least ell_p+w_p, at most u_q. Use U(H)=-infinity and U(L)=+infinity.

The base rank is downward monotone in slope at the same left endpoint. Indeed replacing a final target q by a point with a smaller slope in M keeps the preceding cap witness and its charge: the final edge has the same source p and both alternative targets are uncharged. If the smaller edge is L its value is already +infinity. This is the decisive reason to charge vertices at the source, not arbitrary edge costs.

Set
 V_ij=max({U_ij} union {U_gj: g<i and g,i,j turns cap}).
Exactly the same geometric inequalities as in the earlier arbitrary-middle-d proof apply:
  cap i<j<k: V_ij<=V_ik<=V_jk;
  cup i<j<k: V_ik<=max(V_ij,V_jk).
For completeness: on a cap triple, inheriting a witness g of V_ij and crossing to k preserves its strict turn inequalities, and U_gk>=U_gj by same-left slope monotonicity. A witness g of V_ik also witnesses V_jk because g,i,k cap plus i,j,k cap gives g,j,k cap. For a cup triple, the direct U_ik term implies U_ij from smaller slope; an inherited g,i,k cap implies g,i,j cap. If also g,j,k cap, the witness works for V_jk, and otherwise same-left monotonicity gives U_gj>=U_gk, working for V_ij.

Define
 R_ij=max_{i=p_0<...<p_m=j} min_h V_{p_{h-1},p_h}.
At every threshold, this is the directed transitive closure of high edges, so is transitive. If R_ik is high, any proof path that skips j has a spanning edge p->s with V_ps high. The preceding inequality for either turning pattern gives V_pj or V_js high. Attaching its prefix/suffix proves R_ij or R_jk high. Thus the complement is transitive (if the path passes j the assertion is immediate). Reversing exactly the edges above each threshold therefore yields a genuine total order. Nesting holds because these threshold sets use the same bottleneck values, not independently chosen triple orientations.

L edges retain +infinity, H retain -infinity; this follows because any v edge inherited from a L witness has an even smaller slope and still L, and no finite v-high edge can be H. The chord of an x-increasing L/M path stays L/M, and a path consisting entirely of L edges has an L chord. Therefore M edges have finite R.

Take an M edge ij and a path attaining R_ij. Whenever consecutive edges turn cap, delete their common vertex using V_ij<=V_ik on that local triple, without lowering the path's bottleneck. The resulting cup path ends with an edge hj of slope >=slope ij; it is M (finite-positive threshold here means any finite attained value above -infinity; no H edge can occur, and the chord ij prevents a smaller L slope on the final cup edge). Its V-witness has a base M edge gj with g<=h, slope gj>=slope hj, U_gj>=R_ij. That base value comes from an actual cap ending j, hence R_ij<=u_j. The direct edge term gives R_ij>=ell_i+w_i. If ij,jk is an M cap, the same actual witness can append jk, since slope gj>=slope ij>slope jk. Its charge increases by w_j, giving R_ij+w_j<=U_jk<=R_jk. Take r^-=R.

## 3. Reflected endpoint charge and the other simultaneous assignment

Reflect x and reverse its order; slopes negate, so L and H swap and M caps remain caps with reversed vertex order. At each reflected copy of original vertex p assign
  ell'_p=-u_p-w_p,
  u'_p=-ell_p-w_p,
using the same w_p. The original charge assumption is exactly equivalent to its reflected counterpart: on reversed path p_m,...,p_0,
 ell'_{p_m}+sum_{j=1}^m w_{p_j}
 = -u_{p_m}+sum_{j=1}^{m-1} w_{p_j}
 <= -ell_{p_0}-w_{p_0}=u'_{p_0}.
Apply the forward construction. For an original M edge pq set
 r^+_{pq}=-R'_{q,p}.
Its local bounds, strict-or-weak weighted cap inequalities and exterior orientations are precisely the required ones after reversal; transitivity of every threshold and its complement is preserved under this sign/order change.

## 4. The two intervals cannot conflict

Assume a forward threshold t and a reflected threshold 1-t are simultaneously attained at the same original M edge pq (the integer condition exactly expresses r^->_r^+). First show this is impossible for the two pre-closure relations V and V'.

The forward witness furnishes a genuine original M cap s,...,g,q with g<=p, slope gq>=slope pq, and charged value
  F = ell_s + sum_{v=s,...,g} w_v >= t.
Reflecting the opposite witness back gives a genuine M cap p,h,...,z with h>=q, slope ph<=slope pq, whose reflected charged value is
  F' = -u_z + sum_{v=h,...,preterminal(z)}w_v >= 1-t.
Both witnesses have at least their final/initial M edge and may have no additional edges. Shear pq to horizontal; g is on/below the chord line to its left, h on/below it to its right. As in the unweighted two-sided proof,
  slope(ph)<=slope(gh)<=slope(gq).
This follows by comparing y_h-y_g with -y_g and y_h, respectively, and the denominator x_h-x_g with x_q-x_g and x_h-x_p. Therefore gh is M and splicing s,...,g to h,...,z via gh gives an actual M cap, with all needed strict turns (when a witness side is a single edge, that side has no extra turn to check). The original caps' x orders and g<=p<q<=h ensure every vertex of the splice is distinct.

Its original endpoint charge is exactly F+F'+u_z, strictly larger than u_z since F+F'>=1. This contradicts the assumed path charge. Thus direct threshold memberships are disjoint.

For the closed threshold relations, take a purported overlap of minimal x span. A witnessing path with any intermediate vertex would put both subedges in its threshold relation; complement transitivity of the opposite relation would put one of those subedges also in the opposite relation, contradicting minimality. Hence both memberships must already have been direct V/V' memberships, impossible. This proves the two-sided interval inequality on every M edge.

The unweighted d-cap bound is recovered by w=1, ell=0, u=d, where the reflected negated-rank convention differs from the earlier d+1-rank formula only by shifting the reflected charge origin. Arbitrary endpoint lower/upper arrays go beyond that uniform-bound case.

## 5. Reproducibility

The standalone Node replay uses actual GP integer points, random strict angular sector windows, independent integer weights (including zero), and endpoint lower values that can be negative. It chooses upper budgets from the actual weighted dynamic program plus random slack. It then verifies both one-sided ranks, all triple threshold transitivity/complement inequalities, all weighted M-cap inequalities in both directions (the reverse weight convention), local interval bounds and the forward<=backward inequality. For small stocks it separately enumerates every M cap subset and compares its actual charge to the DP. It also lowers a realized endpoint budget below its witnessed charge to record a true infeasible control; a coherent assignment would contradict the charged cap bound directly.

Use Node with small/default modes. This is a structural extension of the repository's weighted endpoint rank construction (permutation.md) to a partial angular sector with fixed opposite exterior edge types and a rigorously compatible two-sided interval, not a claim of priority for the existing full-stock one-sided theorem.
