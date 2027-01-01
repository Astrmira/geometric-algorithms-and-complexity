# Exact morphological density for a two-generator arithmetic family and its high-arity small-aspect law

## Main result

For any integers g≥2 and m≥1, consider the gcd-one support
  S_{g,m}={0,g,m g+1}.
Let ρ(S) be the exact morphological run-density invariant from the preceding theorem, the supremum over finite nonempty B⊂Z of R(B⊖S)/|B|, with R the number of consecutive runs and B⊖S={i:i+S⊂B}.

**Theorem.**
  ρ(S_{g,m})=m/(m+1).                            (1)
The proof is uniform in g,m and purely combinatorial, not an extrapolation from finite automata tables. The maximizing periodic narrow-gap pattern also supplies actual controllable physical guard starts with tap-inflation coefficient (m+1)/m. Thus for every positive normalized set of weights on this support and fixed d≥2 the unrestricted iid small-C coefficient has bounds
  (1+1/m)^((d−1)/d)
       ≤ liminf_(C↓0)[C−Γ^+_(d,S,w)(C)]/C^(1+1/d),
  limsup_(C↓0)[C−Γ^-_(d,S,w)(C)]/C^(1+1/d) ≤1+1/m.      (2)
In particular as d→∞, after the small-C limit, these bounds converge to the exact common coefficient 1+1/m.

More generally, for any finite support with a controllable periodic chosen-residue pattern attaining overhead 1/ρ(S), the same ordered high-arity small-C limit coefficient is exactly 1/ρ(S). This includes all contiguous supports (limit coefficient q in support length q), and nontrivial common residue-modulus supports (already exact one at every fixed d). It does not imply the criterion holds for every support.

No simultaneous limit in m,g,d,C is asserted, nor the exact finite-d small-C coefficient for this gcd-one family.

## 1. Upper bound via chains of run births

Fix arbitrary finite B⊂Z, B nonempty, and write J=B⊖S_{g,m}. Let A consist of the starts of all consecutive integer runs of J:
  A={i∈J:i−1∉J}.
Thus |A|=R(J). The set A is an independent set in the consecutive-index path: two adjacent integers cannot both belong to A, since the later would have a predecessor in J. Also
  A⊂B, A+g⊂B, A+(mg+1)⊂B
by the actual erosion condition, because 0,g,mg+1∈S.

Partition A into its maximal step-g arithmetic chains. Each chain is a set
  i, i+g, ..., i+(L−1)g
of length L≥1, with neither its predecessor i−g nor successor i+L g in A. This is a partition into maximal consecutive runs within each residue class mod g.

For each chain its terminal successor t=i+L g is in B (because its last A point plus g is in B) but not in A by maximality. This supplies one extra BA point per chain, and all such terminal points are distinct because they are obtained injectively by adding g to distinct last A points.

If L>m, for each j=0,...,L−m−1 consider the additional point
  x_j=i+j g + (m g+1)=i+(j+m)g+1.
It lies in B by the third tap condition. It is at distance one from the chain point i+(j+m)g∈A; hence x_j∉A by independence. All these extra points are distinct globally across all chains, because they are obtained by adding the fixed mg+1 to distinct A points.

Crucially no x_j coincides with any terminal successor of any chain. If x_j were a terminal successor, then its predecessor x_j−g=i+(j+m−1)g+1 would belong to A. But i+(j+m−1)g is a point of the same original chain: its index j+m−1 lies between 0 and L−2 as m≥1 and j≤L−m−1. These two points are adjacent, violating independence of A. This proves disjointness of the two charged classes of extra BA points, including overlaps across residue classes or different chains.

Thus every chain of length L yields at least
  1+max(0,L−m) ≥ L/m
extra mutually unshared BA points, counting all chains together. For L≤m the inequality is 1≥L/m; for L>m it follows directly from L=m+s. Summing over the partition,
  |B\A| ≥ |A|/m.
Hence
  R(B⊖S)/|B| = |A|/|B| ≤ m/(m+1)
for every finite B. This proves the desired upper on ρ. It is genuinely a run-birth argument: no unsupported assumption that the entire erosion J is independent is made.

## 2. Matching periodic witness and controllability

Take period
  h=mg+1,
choose selected residues
  I_0={0,g,2g,...,(m−1)g},
and narrow residues
  B_0={0,g,2g,...,mg} ⊂ Z_h.
Since S mod h={0,g}, we have B_0=I_0+S mod h. The cyclic erosion of B_0 by S is exactly I_0: of its m+1 occupied multiples of g, every one except mg still has its g-successor inside B_0; mg+g≡g−1 mod h lies outside B_0 because g≥2. The h-shift condition is identical to the original occupancy. Thus there are m isolated eligible run starts in every period, and m+1 narrow bits; their ratio is m/(m+1).

Taking long finite consecutive replications of this periodic B_0 and padding by zeros, all interior periods have exactly that erosion-run count; only a bounded number of boundary periods are affected by the fixed support span. Hence the finite-set ratios tend to m/(m+1). This proves the matching lower for ρ and establishes (1). Equivalently it is the exact positive cycle ratio for the associated de Bruijn automaton, without requiring any exponential-size computation.

Moreover this very pattern is controllable in the earlier multi-residue physical sense. Each cyclic interval between selected starts has at least one unoccupied original site gap: for ordinary successive multiples of g, their following offset +1 is free since g≥2. The final selected start (m−1)g to the end of the period h also contains the free offset (m−1)g+1 below mg. Thus the free-gap condition holds and the physical multi-residue arithmetic theorem applies with n/p=(m+1)/m. Its small-C lower provides the right bound in (2), while the general morphological converse ρ^(-(d−1)/d) and (1) give the left bound. All positive weight choices are included in both transfers.

As d→∞ at fixed g,m, (1+1/m)^((d−1)/d) tends to 1+1/m, proving the ordered double-limit coefficient. We retain separate liminf and limsup at each finite d; their eventual merger as d grows does not prove that any individual finite-d coefficient is exact.

## 3. General equality criterion for the high-arity coefficient

Let any finite positive support S have a periodic residue set I_0 satisfying the free-gap condition of the physical multi-residue lower, and B_0=I_0+S mod h. Suppose this pattern has
  |B_0|/|I_0|=1/ρ(S).
Then its physical lower gives limsup of the small-C inferior deficit ≤1/ρ(S) for every fixed arity d. The universal morphological converse gives the superior deficit liminf ≥ρ(S)^(-(d−1)/d). Since ρ(S)>0, both bounds tend to 1/ρ(S) as d→∞. Therefore, with the small-C limit taken first, the finite-arity liminf and limsup coefficients for both envelopes converge to this common number.

For contiguous support S={0,...,q−1}, the finite erosion argument gives ρ=1/q. Take h=q+1, I_0={0}, B_0={0,...,q−1}; the final residue is free, so the criterion applies. The high-arity ordered limit coefficient is exactly q, consistent with the sharper finite-d correlated-run bound previously proved. For common residue-modulus supports ρ=1, a single selected residue gives the criterion and the stronger existing exact equality for each fixed d. The family S_{g,m} expands the exact ordered-limit cases to infinitely many gcd-one supports where the coefficient is neither one nor their full span/tap count.

The criterion is not automatic. A maximizing periodic de Bruijn word for ρ may have more eligible runs than free original gaps available for independent real control. For example the earlier exact automaton bank for S={0,3,5,7} gives ρ=3/5 with a period containing three erosion runs and only two free original gaps; it does not give an independent-start lower of overhead 5/3. A more subtle correlated code or a stricter invariant might be necessary. We do not equate arbitrary morphological optimal words with globally physical capacity.

## 4. Exact controls

The standard-library checker reproduces the disjoint terminal/shifted charging argument on random finite B and verifies its exact bound, and enumerates finite truncations of the periodic patterns over many g,m values, confirming their ratios approach m/(m+1). These controls are independent of the previously frozen exact de Bruijn ratios; the analytic injection proves the whole infinite family.
