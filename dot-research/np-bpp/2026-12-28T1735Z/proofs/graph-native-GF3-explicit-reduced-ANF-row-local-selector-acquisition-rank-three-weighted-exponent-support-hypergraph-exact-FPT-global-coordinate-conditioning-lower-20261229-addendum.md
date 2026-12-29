# Exact FPT acquisition of row-local coordinate selectors from explicit reduced GF3 polynomials

A mechanical refinement of our row-local piecewise-quadratic character risk sampler. It is exact for an explicit reduced native GF3 readout bank. No generic small selector rank or compact bank, and no restriction on arbitrary virtual linear/nonlinear rechart is proved.

## 1. Algebraic equivalence: all pin branches

Let P(z) be the unique reduced polynomial of a function F3^f→F3, exponents in {0,1,2}. Fix a coordinate set S. The following are equivalent:
 (i) for every pin assignment β∈F3^S, the reduced polynomial P|_{z_S=β} has total degree≤2 in the remaining coordinates;
 (ii) every nonzero monomial of P has total exponent sum outside S at most 2.

The direct implication from (ii) is substitution. For the converse, uniquely group P by monomials in the coordinates outside S. The coefficient of each such monomial is an explicit reduced polynomial in the S coordinates. Any group with at least one nonzero term has nonzero reduced coefficient polynomial, hence is nonzero on at least one pin assignment (uniqueness of reduced polynomial representation of a finite-field function). If the outside monomial has degree>2, this assignment violates (i). This reasoning distinguishes all branch assignments from allowing one lucky assignment, and excludes a false cancellation argument among coefficients. For several actual readouts the condition is applied to their union of monomials; one selector set must work for each readout simultaneously. Actual residual orientations add only constants and hence do not change this condition.

## 2. Small hyperedges and exact acquisition

For a nonzero monomial with coordinate exponents e_i∈{0,1,2}, form every inclusion-minimal subset E of its nonzero support with sum_{i∈E} e_i≥3. These support sets are size at most 3, and in the native reduced GF3 case at least 2. The repeated-variable exponent is counted as two units: for example z_i² z_j yields edge {i,j}, not a three-distinct-coordinate condition. One can enumerate all size-two and size-three support subsets and retain those meeting the minimal condition. The row's hypergraph is the union of these edges across all readouts in the row, with duplicate edges removed.

Then condition (ii) is exactly that S hits every acquired hyperedge. Indeed if any outside exponent sum≥3 there is an inclusion-minimal such support subset entirely outside S, whereas an unhit edge itself certifies outside degree≥3. For given k, choose any unhit edge, branch on at most three of its coordinates, subtract one budget and remove all hit edges; terminate at no edge (success) or budget zero with an edge (failure). This is exact by necessity and sufficiency; complexity O(3^k poly(explicit ANF encoding)), including O(f³) candidate edge formation per monomial. Iterating budgets from zero finds the minimum coordinate selector size. For a row with local k=O(log N), and polynomial-size explicit ANFs, acquisition is deterministic polynomial, a stronger bound than the earlier blind N^{O(k)} scan. No claim about acquiring an arbitrary compact circuit's ANF. If there is no qualifying set of the prescribed size, this only refutes this local coordinate selector representation, not a valid physical target.

The row-local native quadratic-character risk theorem now has fast mechanical acquisition for measured local logarithmic k. Its coefficient-mass bound remains S≤3^{3(k+1)}, and tilt degree K=O(log1/γ) for fixed a,b. Thus log of the required sample inverse error is O((k+1) log1/γ plus log N) including earlier expansion and positive-margin bounds; with inverse-polynomial basin and k=O(log N), the sample is quasipolynomial. For fixed k and inverse-polynomial basin it is polynomial. No universal basin, local cap, or NP containment.

## 3. Strict actual global coordinate-conditioning lower

In the earlier actual dense NOR-chain carrier, gadget i has actual logical clone readout u_i=a_i b_i with a_i=2 z_{a_i}²+2 z_{a_i}, b_i=2 z_{b_i}²+2 z_{b_i} in distinct independent native ternary fresh coordinates. The product contains the nonzero degree-four monomial z_{a_i}² z_{b_i}². Its hypergraph includes the edge {a_i,b_i}. Every actual selected/readout copy of u_i has this monomial; private residual orientation changes only constants, so no loss of the edge. Across t gadgets these pair edges are disjoint. Any *single global coordinate selector set* making all those original actual readouts degree≤2 under every pin branch must hit every pair and hence have size at least t. The actual complete carrier has certified local selector k≤1 per row, including the dense linked D_i readouts of essential support m+2, and the measured union exactly t. Selecting one coordinate from each gadget also suffices globally for this explicit carrier (all chain terms already quadratic). This is a strict representation separation, not a lower bound against arbitrary affine selector lines, general solver, or target-only conditioning.

## 4. Finite independent exact controls

160 fixed pseudorandom reduced GF3 coefficient banks on n=3,4,5,6 coordinates, 40 per n, up to 12 inserted monomials (duplicate insertion coefficients reduced exactly). For each bank enumerate every coordinate subset. Compare hyperedge hit predicate with direct pin substitution, checking every pin assignment for a passing subset and stopping on first nonzero high-degree term for a failing subset. Separately exact 3^k branching checked for every budget 0,...,n against brute minimum. Results:
{
  "instances": 160,
  "checks": 4800,
  "branch": 140087,
  "maxmin": 5
}
No mismatches. These are algebraic controls, not raw physical inventories. Strict actual physical NOR-chain compiler and original witness data are in the preceding standalone proof; no raw external stock was accessed.
