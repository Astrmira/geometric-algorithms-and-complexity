# Why full mixed-radix carry paths do not improve the omission leading coefficient, and why actual ordinary ball traces are different

This is a method-level result about the precise mixed-radix path inventory in main `notes/78_mixed_radix_paths.md` (read from main), together with literal physical countercontrols and two simple omission obstructions for the high-trace constructions developed in the preceding research. It concerns ordinary Euclidean ball geometry; it does NOT assert an upper bound on the transversal of the complete ball-trace family of the mixed-radix stock.

## 1. Exact leading coefficient of the complete designated carry-path inventory

Fix radices m_0,...,m_{k-1}≥2, put M_0=1, M_{p+1}=m_p M_p, N=M_k. In note 78 the physically designated path for a≤b consists of the addresses a+((b−a) mod M_p), p=0..k. It has k+1 distinct points precisely when all mixed-radix difference digits are nonzero, in which case it is exactly a cumulative path of successive positive steps d_p M_p with 1≤d_p≤m_p−1. In particular every full designated path is of this form, allowing arbitrary carries.

For the following stronger combinatorial safety statement work on the cyclic group Z_{M_j}. A cyclic j-step path starts at any label and successively adds these first j positive steps, computed modulo M_j. Since their total advance is at most M_j−1, the vertices remain distinct. We construct a safe set T_j containing no full cyclic j-step path.

Base j=1: take the single label 0 in Z_{m_0}. For j≥2, partition the cyclic ring Z_{M_j} into m=m_{j-1} consecutive blocks, each of M=M_{j-1} residues:
 - one special block (take block zero) contains exactly the residue complement of T_{j-1};
 - the immediately following block (block one, cyclically) is empty, a guard;
 - all remaining m−2 blocks each contain exactly a translated copy of T_{j-1} on their own lower residues.

This definition works even when m=2 (then there are no ordinary copied blocks). Any prefix of a full path consisting of the first j−1 steps advances by at most M−1. If it touches the special block and its endpoint is outside that block, the endpoint can be only in the immediately following cyclic block, which is empty. Thus no selected endpoint outside the special block can come from a prefix touching it. If a prefix ending in an ordinary block never touches the special block, every one of its vertices is in an ordinary copied block (the guard has no selected labels). Reducing modulo M gives exactly a full cyclic (j−1)-step path on T_{j-1}: the same positive step list, total<M, distinct lower residues. This contradicts induction. Consequently every prefix endpoint of length j−1 lies in the special block. But its residue is not in T_{j-1}; the final step d_{j-1}M (1≤d_{j-1}<m) moves to a different block with unchanged residue. No other block contains that residue. Hence no full path lies in T_j.

Write t_j=|T_j|. The construction gives the exact recurrence

  t_1=1,       t_j=M_{j-1}+(m_{j-1}−3)t_{j-1}.

In particular for equal radices m and fixed k with m≥3,

  t_k= Σ_{p=0}^{k-1} m^p(m−3)^{k-1-p}
      = k m^{k-1}−O_k(m^{k-2}).

More generally if all radices tend to infinity, expansion of the recurrence gives

  t_k= Σ_{p=0}^{k-1} (N/m_p) ∏_{j>p}(1−3/m_j)
      ≥ N Σ_p 1/m_p −3N Σ_{p<j}1/(m_p m_j)

using m_j≥3 for this inequality and the elementary product bound. Every linear designated carry path embeds in a cyclic path, so T_k is also safe for the FULL linear carry-path inventory in note 78. That note's already proved no-carry independent-set upper bound applies to the larger inventory too:

  α_path ≤ N−∏_p(m_p−1) ≤ N Σ_p 1/m_p.

Consequently as all radices grow, the full carry-path family's omission leading term is exactly N Σ 1/m_p. In particular for balanced m^k,

  **α_path=(k+o(1))N^(1−1/k).**

This shows that using all carries, while keeping only that designated path family, cannot improve the known leading coefficient k of the explicit hard transversal construction. A new geometric mechanism involving additional genuine ball traces is essential. This is not a claim that the full physical stock has so large a safe omission.

## 2. The actual physical family has additional true traces

To distinguish the combinatorial safe set from the actual Euclidean stock, use precisely the note-78 rational unit-cylinder points, with w_i=D^(−4(i+1)), t_i=Σ i_p D^(1−2M_p), D=64 max m_p, x_i=2w_i/(1+w_i²), and P_i=(x_i,(1−t_i²)/(1+t_i²),2t_i/(1+t_i²)).

For five finite radix stocks, the explicit cyclic-safe set above fails to avoid an actual additional ordinary strict ball trace of size k+1. These are NOT designated full paths (the combinatorial proof and exact enumeration already exclude any such path wholly inside T_k). The actual labels of extra traces found are

 radices (3,4): {1,6,9};
 (4,4): {1,2,3};
 (3,3,3): {3,4,5,8};
 (4,3,2): {4,5,7,11};
 (3,4,3): {3,4,7,10}.

The replay finds a noncoplanar four-contact sphere via exact homogeneous affine and lifted determinants of actual rational points. For a fixed affine-independent contact quadruple, the last row's lifted determinant divided by its affine determinant has the true physical sphere-power sign. It chooses an interior plus boundary label inventory belonging to T_k of exactly the requested size. Solving the exact linear equations recovers the rational center and constant term of that contact sphere. Interpolating an affine form with value −1 at the desired boundary labels and +1 at the others, and adding it with a sufficiently small rational positive coefficient to the sphere power, realizes the chosen strict boundary resolution while preserving every outsider's strict sign and positive squared radius. The replay explicitly checks every actual label's rational squared-distance power and records center, radius², and coordinates for each positive example. Thus these genuine ordinary (not necessarily common-origin unit) sphere traces defeat the proposed designated-path omission set. This does not show the complete actual family's maximal omission is smaller by any asymptotic factor; it proves additional true geometry must be analyzed for that question.

## 3. Trace count versus omission: line, surface and scalar-product obstructions

If a finite stock is contained in g actual straight lines, partition the labels among these lines (pick an arbitrary assigned line for any intersection label). Sort each group along its assigned line and omit alternating labels of that group. The resulting omission set has at least Σ ceil(n_i/2)≥N/2 labels. A ball intersects a line in an interval (or empty). An exact trace of size r>g entirely in the omission set would contain two omitted labels assigned to one line, and hence also an intervening unomitted label of that assigned group, a contradiction. Thus for any fixed r>g such stocks have safe omissions of at least half their labels, even for the COMPLETE actual ordinary ball family. This observation applies directly to the new periodic high-threshold physical tensor stocks: their points lie on a fixed number (at most six) of horizontal lines, because each residue's weight is constant. So their large exact-k trace counts and sharp method convolution constants cannot serve as sublinear-omission hard constructions at high k.

More generally if points lie on g planes/spheres, use the known planar true pair graphs and independent sets of at least one quarter in each group (the earlier C5 actual two-surface argument). For r>g a trace entirely selected would have at least two selected labels in some group and hence a true pair within the selected group's restricted ball trace (the established connected-trace/shrinking property), contradiction. Thus boundedly many such surfaces likewise give linear safe omission at thresholds exceeding their group count.

For completeness the independent scalar tensor's DESIGNATED rank catalog also has a simple omission obstruction with no geometric line hypothesis. In a generic scalar affine table, choose either all labels never appearing in its top1 set, or alternate the top1 labels in slope/lower-envelope order. The first choice contains no complete top-j set of any j≥1 (a strict set contains the actual top1 at its witness). The second contains no complete top-j set for any j≥2: the active labels' dual points (slope,intercept) lie on a strictly convex lower chain, so at each x the score sublevel among those labels is consecutive in their chain order; between any two selected alternating labels there is an unselected active label that must also be below the strict threshold. If there are h active labels, the better choice has size at least max(N−h,ceil(h/2))≥N/3. Generic perturbation preserving all original strict rank sets transfers this statement to degenerate tables too. Taking such a set in each of two independent scalar groups avoids every designated mixed trace of total cardinality≥3, and any pure scalar rank set of that size, and has size at least N/3. This last statement is about the scalar product catalogs, not about additional off-catalog actual physical traces.

These exact distinctions explain why the preceding improved high-order trace COUNT results are useful but by themselves do not close the fixed-threshold leading omission constants. Further work must exploit a richer actual geometric trace mechanism (or a different hard construction), rather than merely append all carry paths to the existing designated inventory.

## 4. Independent exact controls

The cyclic prefix dynamic program and explicit path enumeration test 48 equal/mixed radix stocks, including all tested m=3..10 with k up to five and size≤100000. The replay independently propagates exact reachable prefix endpoints modulo N, checks the recurrence and absence of full cyclic paths, and for small stocks explicitly enumerates every linear address pair and every cyclic positive-step sequence. The separate physical replay above verifies all five actual strict extra-sphere witnesses from the original rational unit-cylinder coordinates. It searches actual four-contact sphere powers, not a surrogate hypergraph, and checks exact point/center/radius rational coordinates. The original note 78's own positive construction of all designated paths is not replaced or re-proved here, and no Lean audit claim beyond the read source is made.

Exact aggregate:
{
  "stocks": 48,
  "prefixChecks": 1754261,
  "cyclicPaths": 88296,
  "linearPaths": 113361,
  "physicalStocks": 5,
  "sphereSearchChecks": 56094,
  "literalPowerChecks": 115
}
