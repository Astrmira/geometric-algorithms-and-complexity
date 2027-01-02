# Cyclic LCS critical triangle lower bounds: weighted two-stage theorem and layered outer orders

## 1. General cyclic setup

Three arbitrary permutations σ0,σ1,σ2 order the same n labels (no weak-order or geometric consistency required here). Use their zero-based positions. For r=0,1,2 define the nonnegative weighted suffix/prefix LCS table L_r(i,j) between the suffix of σ_r starting at i and the prefix of σ_(r+1) through j, with a separate nonnegative weight w_r(x) attached to each common label. Indices are cyclic modulo three. Define the weighted critical support measure

M_r(u,v)=L_r(u,v)−L_r(u+1,v)−L_r(u,v−1)+L_r(u+1,v−1),

where absent/empty boundaries have value zero. The standard suffix/prefix Monge property makes all masses nonnegative. Its cumulative rectangle formula is L_r(i,j)=Σ_{u≥i,v≤j} M_r(u,v). For unweighted permutations M_r is the partial permutation support from the preceding packet. For weighted permutations several atoms can share a row/column, and masses need not be one.

A compatible triangle is a cyclic choice of atoms M_r(u_r,v_r) with v_r≤u_(r+1) for every r (the two bounds in each shared permutation order overlap). Define

T(M0,M1,M2)=Σ_compatible triangles ∏_r M_r(u_r,v_r).

This is trilinear and nonnegative in the three support measures. Moreover it is monotone in each cumulative capacity L_r separately, holding the other two fixed: for fixed compatible atoms in the other two families, sum over all atoms in the remaining family gives its cumulative L_r at the two endpoints prescribed by those atoms. Thus replacing any one L_r by a pointwise larger capacity with a nonnegative support measure cannot lower T. When taking subsets of labels, use the original full permutation positions as threshold coordinates with deleted labels absent; deletion cannot increase any capacity. Hence T is monotone under adding labels or increasing any one role-weight stock, even though individual critical points can move.

## 2. Weighted two-stage theorem

Let the outer orders σ0 and σ1 be exact reversals on the set of labels being studied; the middle order σ2 is arbitrary. Consider M1 (end σ1, start σ2) and M2 (end σ2, start σ0). Their compatible pair mass

Q=Σ_{v1≤u2} M1(u1,v1) M2(u2,v2) ≥ Σ_x w1(x)w2(x).

Proof. Enumerate the middle order's labels x_i for i=0,...,n−1. Let f_i be the largest w2-weight of an increasing subsequence of their suffix x_i,...,x_(n−1) under the σ0 order, and set f_n=0. Let h_i be the largest w1-weight of a decreasing subsequence of their prefix x_0,...,x_i under σ0 (equivalently increasing under σ1), with h_(-1)=0. From cumulative LCS masses,

Σ_v M2(i,v)=f_i−f_(i+1),
Σ_u M1(u,i)=h_i−h_(i−1).

Accordingly Q=Σ_i (f_i−f_(i+1))h_i, the ordinary planar area of the downward staircase U=⋃_i ([0,f_i]×[0,h_i]).

For label x_i let r_i be the largest w2-weight of an increasing subsequence of the middle suffix whose first term is x_i; let s_i be the largest w1-weight of a decreasing subsequence of the middle prefix whose last term is x_i. Place rectangle

R_i=[r_i−w2(x_i),r_i] × [s_i−w1(x_i),s_i].

It is nonnegative and contained in [0,f_i]×[0,h_i]⊂U. For i<j there are exactly two cases. If x_i precedes x_j in the σ0 order, a starting increasing subsequence of x_j can be prepended by x_i, hence r_i≥w2(x_i)+r_j. The two rectangles have disjoint horizontal interiors. If x_j precedes x_i in σ0, a decreasing subsequence ending at x_i can be extended by x_j, hence s_j≥s_i+w1(x_j); their vertical interiors are disjoint. Thus the rectangles have pairwise disjoint planar interiors. Zero weights cause zero-area rectangles and do not matter. Sum their areas to obtain the claimed inequality.

The same argument works for any selected outer antichain (opposite order on that subset) by restriction, and it remains valid as a lower bound on the corresponding original two-stage cumulative pair capacity by monotonicity in each of the two LCS tables.

## 3. Three-stage layered lower theorem

Suppose the outer pair σ0,σ1 is a concatenation of identical consecutive blocks, with the orders reversed within EACH block (the relative permutation is a layered permutation). The middle σ2 can be completely arbitrary. Then

T(M0,M1,M2) ≥ Σ_x w0(x)w1(x)w2(x).

In the one-block (globally reversed) case, every σ0/σ1 chain contains at most one label. For fixed compatible M1,M2 atoms, T contributes their mass times the largest w0 of any label x satisfying σ0 position≥their start bound and σ1 position≤their end bound.

For t≥0, let A_t={x:w0(x)>t}. Restrict both other-role tables to A_t. Every compatible pair of their restricted atoms is within the same full role0 outer rectangle thresholds, with some label of A_t available: indeed the two-stage theorem alone doesn't assert per-pair availability, but the following separate argument gives the needed aggregate. In reversed outer order, order A_t by σ0 increasing (and σ1 decreasing). For each prefix ending at x, the eligible pair mass at that root's outer thresholds grows monotonically; it is at least Σ_{z in that prefix of A_t} w1(z)w2(z) by the two-stage theorem on that prefix, with the original restricted capacities pointwise dominating the prefix capacities. Thus the full pair mass with ANY A_t label eligible is at least Σ_{x∈A_t} w1(x)w2(x) (indeed evaluate the last, least restrictive label of A_t; every pair active there admits that label). Integrating this bound over t (finite step layer cake) yields the displayed three-stage inequality, because max w0 per eligible pool is the integral of whether that pool admits some A_t root. This proof also handles empty A_t and zero weights.

For several consecutive reversed blocks, chains in the outer pair concatenate across blocks, and therefore L0 = Σ_B L0^B pointwise on all suffix/prefix rectangles (with original absolute threshold coordinates). Each block's sparse measure is nonnegative, so trilinearity gives T(L0,L1,L2)=Σ_B T(L0^B,L1,L2). Monotonicity in the other two tables lower bounds each summand by T(L0^B,L1^B,L2^B). Apply the proven reversed-block theorem independently and sum.

In addition, for an entirely identical outer pair, this is the special case of one-point blocks. No assumption is made about the middle permutation. This proves a weighted lower trace theorem for a genuine large structured class, not arbitrary outer permutations.

## 4. Strong general conjecture and chain-lane formulation

Conjecture A: T(M0,M1,M2)≥Σ_x w0(x)w1(x)w2(x) for all triples of permutations, with completely independent nonnegative weights. For unweighted stocks this is T≥n. It would be a localized, cyclic rank-support strengthening of the elementary product-of-three-LCS-lengths bound. Neither the general conjecture nor the desired geometric ES sharp count upper is proved by the layered theorem.

Stronger unweighted conjecture B: fix M1,M2. For each compatible pair make one lane with eligibility rectangle (σ0 position≥M2's start bound, σ1 position≤M1's end bound). The outer σ0/σ1 increasing-chain order on all labels admits a partition into chains assigned to distinct lanes, with every root of each chain inside its lane. Empty lanes permitted. This implies T≥n by summing the exact role0 LCS lengths over the lanes. This is much weaker than requiring three simultaneous antichain color partitions indexed by critical units; that tempting stronger version is false. The lane formulation permits roots comparable in the outer order to share a lane even if an individual other-role antichain requirement would forbid it.

The first exact packet on the two corner count surjections must be read separately: |D⁺|≤T for unweighted partial supports. Arbitrary common permutation triples can violate T≤binom(g,3), even n=2 with all stage orders identical. The additional weak-order consistency conjecture for that upper bound remains open. Therefore the lower and upper conjectures are logically distinct; no full ES closure claimed.

## 5. Controls

Run node check.js; compare JSON structurally with control.json. The weighted matrices are recomputed from exact integer dynamic programming (the Fenwick code computes the same row LCS tables). The tests separately check the layered weighted theorem, a broader conjecture sample, exact two-stage rectangle-area inequality, and unweighted lane-cover CSP. The general conjecture controls are observations only.

The underlying sparse suffix/prefix LCS representation is classical semi-local LCS; see Alexander Tiskin, *Semi-local string comparison: algorithmic techniques and applications*, arXiv:0707.3619. The new statements here concern the cyclic triple trace, its monotonicity, and the specific layered weighted lower bound.
