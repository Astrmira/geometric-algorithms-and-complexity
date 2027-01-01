# Tight mass capacities for a middle chain under inner-triangle witnesses

Status: PROVED. Ordinary pinned budget-two one-sided geometry. This yields a quantitative strict chain-capacity bound with true witnesses, and closes the special case of one M chain plus a single isolated middle element. No universal G2 mass claim.

## 1. Statement

As in the preceding packets, the actual stock has anchors a=(0,0), b=(1,0), GP points strictly above and between anchors with distinct x, positive integer fees t_i. Put H=U+C and G=max_J [sum_{adjacent a,J,b}(H-1)-1-sum_{i in J}t_i], empty allowed. Assume G<=2. The middle strict order i<_{M}j means r_i<r_j,s_i>s_j in r=x/y,s=(1-x)/y. All M chains are strict cups because every decreasing two-edge M path would give H_ab>=5, contradicting the empty-path bound. A point p strictly inside the triangle a,c,b has strictly larger r and s than c: this follows from positive-normalized barycentric weights, or the two halfplane inequalities against lines ac and bc, plus p above ab.

Let C be any nonempty middle chain of the stock (not necessarily the entire stock). Suppose a point p not in C lies strictly inside *every* triangle a,c,b for c in C. Then
    sum_{c in C} 2^(-t_c) <= 3/2.                       (I)
If there exist two such inner witnesses p_L,p_R with x_{p_L}<min_C x and x_{p_R}>max_C x, then
    sum_{c in C} 2^(-t_c) <= 3/4.                       (II)
Both numbers are sharp with actual GP stocks. The witnesses may be selected or not by paths, and their fees need not be bounded other than the input assumption. Other unrelated points can be present.

## 2. Capacity from the pinned potential and a middle chain

Let the chain C consist of m>=2 points c_0,...,c_{m-1} in original x order; m=1 satisfies both bounds directly from t>=1. Use the exact potentials A_i,B_i from the pinned DP (as in the incidence-packet): A_i>=H_ai-2, B_i>=H_ib-2, A_i+B_i=t_i+1, and B_i+A_j>=H_ij for every actual interior i<j.

Every pair of chain endpoints c_i,c_j, i<j, has a cup through all intermediate C nodes (j-i edges) and at least a direct cap (one edge). Thus B_{c_i}+A_{c_j}>=j-i+1. The usual anchor ranks give A_{c_i}>=1 for i>0 and B_{c_i}>=1 for i<m-1 (any other interior vertex in that interval gives H>=3). Set
  a'_i=A_{c_i}-1 if i>0, else A_{c_i},
  b'_i=B_{c_i}-1 if i<m-1, else B_{c_i}.
They are nonnegative and b'_i+a'_j>=j-i-1. The intervals [i-a'_i-1/2,i+b'_i+1/2] have a common intersection as in the ordinal-sum residual proof; choose z in their intersection clamped to [0,m-1]. Put E(i)=max(0,ceil(|i-z|-1/2)) and W(i)=2^(-1-E(i)) for all integers i. Then a'_i+b'_i>=E(i). The chain's mass per label is at most W(i) for an interior index, 2W(i) at the endpoints. The doubled endpoint bound is exactly funded by the omitted outer tails, because sum_{j<0}W(j)=W(0) and sum_{j>=m}W(j)=W(m-1). Thus the unstrengthened total is bounded by the full lattice sum W, equal to 2 at strict half-integer z, 3/2 otherwise.

## 3. Actual extra ranks from inner witnesses

We need an extra bit beyond the *restricted chain* anchor lower bound on the appropriate side of every witness. Suppose c_i is left of an inner witness p. Then c_i,p is R: both r and s increase, so its slope is below both right-anchor slopes. The two edges c_i,p,b are a strict cup. In the chain-only stock U_{c_i,b}=1, since every point after c_i in C has an M edge from preceding chain nodes, which cannot finish an increasing-slope path to b (M slope is above the right-anchor slope at its end). Equivalently all possible interior edges in a cup to b would have to be R, but C has none. The restricted C_{c_i,b} is at least 2 if i<m-1 (via any later chain point and b), else 1, and it cannot decrease. Hence full H_{c_i,b}>=4 if i<m-1, else >=3. This forces b'_i>=1, including the right endpoint convention.

Dually if an inner witness p is left of c_i, the edge p,c_i is L (r,s decrease); a,p,c_i is a strict cup. The chain-only cup a-to-c_i has one edge and the cap has at least two if i>0, else one. Thus full H_{a,c_i} increases relative to the baseline C anchor H>=3 (or 2 at the first point) by at least one and a'_i>=1.

With a single inner witness every C node satisfies at least one of a'_i>=1,b'_i>=1. With witnesses beyond both x ends every C node satisfies both. These inequalities use real strict cup paths and do not discard the other anchors/ranks.

## 4. Sharp mass loss in the lattice argument

For one witness, if z is not a strict half integer the unstrengthened bound 3/2 already proves (I). If z=m_0+1/2, the two central integers m_0,m_0+1 belong to the chain index interval (as z is clamped). Both have E=0. Their a'+b' is actually at least 1 by Section 3, so each of their mass upper bounds is at most half of its previous lattice contribution. Before this strengthening each central term was at least W(i)=1/2, including any doubled endpoint; the drop is at least 1/4 at each. The total therefore drops from at most 2 to at most 3/2.

For two extreme witnesses, a',b'>=1 at every index. The interval bounds impose at least E(i) on the relevant side away from z and the other side is at least 1. Hence a'_i+b'_i>=max(2,E(i)+1). Every contribution is at most one half of its unstrengthened bound, and for E=0 at most one quarter. If z is not a strict half integer, halving 3/2 gives at most 3/4 already. If z is a strict half integer, halving 2 gives at most 1, and the two central terms each lose an additional quarter of their original contribution (at least 1/8 each). This yields at most 3/4. The endpoint doubling is preserved in every comparison, so no boundary fee zero is lost.

## 5. Sharpness and special full-stock consequence

Use actual pure M chain with 4 points and anchor baseline H_ab=4 (the explicit rational construction from the incidence packet with identity permutation works). Insert one p strictly inner than all C triangles at x strictly between c_1 and c_2, choose y sufficiently small positive and avoid finitely many collinearities. Then the middle poset is the old C chain plus isolated p, hence H_ab=4. Fees on C=(1,2,2,1) attain T(C)=3/2. Give the witness any sufficiently large fee. Exact rank/DP replay verifies G=2; in particular large witness fee only suppresses paths selecting it, whereas all H terms still count it as a real geometric vertex. 

For (II) instead insert p_L before all C x and p_R after all C x, both strict inner and compatible with each other (choose distinct y small enough with one r,s larger than the other). Avoid collinearities by a generic rational choice. The pure chain remains the only nontrivial middle component. Set C fees=(2,3,3,2) and large witness fees. Exact G remains 2, and T(C)=3/4. The native examples give all homogeneous rational coordinates, and check actual rank/fee constraints. These are sharp for the capacity statements regardless of positive witness mass.

If a full one-sided stock's middle poset is one chain C plus one isolated p, then either p is strictly inside every anchor triangle of C or strictly contains all of them. Indeed p is componentwise comparable in r,s to every C, and if it lay below one and above another in that componentwise order these two C vertices would be componentwise comparable, contrary to their strict M relation. In the inner case (I) and t_p>=1 give full mass <=2. In the outer case the whole interior is convex: every triple of C is a cup; for two C vertices with p x outside their interval, the slopes show a cup (R then M if p is left, M then L if p is right), while for one C on each side of p the edges to/from p are L then R, a strict cap. Thus if p lies internally in x it is a single strict upper vertex and all C points lie on the lower strict cup; the upper chain with C extremes and p is above their chord and the lower cup below. If p is x-extreme, the entire stock is a strict cup. In either case the earlier arbitrary-convex-interior budget-two theorem applies. (For a singleton C the full stock of two points is trivial.)

This is a chain-level capacity strengthening, not a general reduction of arbitrary disconnected middle components. Multiple inner witnesses at arbitrary interior x positions give at least (I), and at both ends give (II); the summed mass of many witnesses themselves is not included in either statement.

## 6. Finite native controls

The replay generates genuine chain stocks using homogeneous-rational exponential order construction, inserts rational strictly inner points at controlled x positions with sufficiently tiny y and avoids all collinearities, independently recomputes original slope DP and checks H_ab=4, direct inner-triangle inequalities, pinned-feasible fee controls and exact mass bounds. It also checks a separate family of arbitrary GP stocks and extracts actual M chains with real inner witnesses. Exact sharp examples are included. Finite sampling is not needed for the proofs above.