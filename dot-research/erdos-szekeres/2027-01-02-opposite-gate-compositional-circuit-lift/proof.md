# Final-polynomial circuit lifting by an exact determinant-ratio transshipment

**General result.** A signed determinant-product nonrealizability certificate for a rank-three abstract order type can be lifted through splitting a label v into A and B by an exact integer-flow condition. Assign each old strict comparison row (including each copy of its integer multiplicity) to a permitted endpoint substitution A or B, retaining rows not involving v unchanged. The old exponent cancellation implies opposite residuals in the A and B determinant layers. Any collection of actual strict determinant-ratio inequalities supplies directed transfer edges between anchor pairs. If their nonnegative integer transshipment cancels those residuals, the new comparisons give a genuine strict-product contradiction for the expanded abstract type.

**Actual example.** The previous exact six-hull, six-inner, convex-seven-avoiding twelve-label order type that is nonrealizable but whose every proper restriction has a genuine real integer realization (manifest deaab2119ad61532644bf6c0cc7029356524a36167089127ff4b61e28c7f6282) admits an exceptionally small compositional certificate: the split of the earlier five-inner parent sign table entry 0 (manifest 7d03753f762d3cdf568f5e693d4208c37eb02f9cc8a94111fc896513b62a943c) lifts a 29-row unit-multiplicity parent certificate with only TWO new unit ratio transfers, giving a 31-row certificate. This replaces its earlier 128-row (multiplicity 20,066 factors per side) certificate by 31 unit rows (62 factors per side), while revealing its algebraic compositional structure. It is not just another unconstrained positive dependency. The fuller old certificate and all coordinate witnesses remain unchanged.

## 1. Determinant comparison rows

For distinct x,a,b,c,d the homogeneous determinants of any real GP planar points satisfy

  [xab][xcd] − [xac][xbd] + [xad][xbc] = 0.

Whenever the signs designate one term as the unique minority sign, its absolute product is the sum of the other two strictly positive products and hence strictly larger than each of them. Select either comparison as one strict row. Write its signed exponent vector in sorted determinant variables with +1 for the two factors on the larger-product side and −1 for the two smaller-product factors. A nonzero finite collection of rows with strictly positive integer multiplicities for which the total vector vanishes is a strict product contradiction. This is the familiar biquadratic final-polynomial mechanism, not a new general nonrealizability method. The new feature is the exact split-layer decomposition below.

## 2. General splitting/transport criterion

Replace one old label v by new A,B, and retain all signs on the remaining actual labels. (We do NOT require that the two endpoint substitutions separately preserve all of the old sign table.) For a particular strict row from the certified old table, call its substitution by A or B allowed if the corresponding five-label Grassmann–Plücker row in the new signs gives the same selected strict comparison. This condition is checked by its term signs, not by a numerical realization. Rows absent v are unchanged. Split each old integer multiplicity between its allowed substitutions, choosing integer copies; multiplicity can first be scaled globally if necessary. Assume a nonzero old valid certificate has such an assignment.

For every unordered pair e={i,j} of retained labels, define the formal determinant-absolute variables X_e=|[ijA]| and Y_e=|[ijB]|. The new substituted row list's exponent sum on determinants containing neither A nor B is zero because the old parent certificate was balanced and only label v has changed. These rows never create a determinant containing both A,B. If D_e is their exponent sum on X_e, their exponent sum on Y_e is exactly −D_e, by projecting both X_e,Y_e back to |[ijv]|. The sole remaining imbalance is therefore the vector D in the formal ratios R_e = X_e/Y_e.

A strict comparison R_e>R_f is equivalent to X_e Y_f > X_f Y_e, where all quantities are positive in a putative realization. Such a comparison may be valid from the new table's Grassmann–Plücker signs: in particular if e and f share a pivot p, a row on the five labels p,q,r,A,B can select strictly larger and smaller products avoiding [pAB] and produce exactly this comparison. Its projected exponent row is zero in the old table. Include any rigorously valid ratio comparison as a directed edge e→f. One unit of its multiplicity contributes +1 on X_e and −1 on X_f, with the opposite contributions on Y.

Consequently a nonnegative integer edge flow w whose outflow minus inflow at each pair e equals −D_e exactly cancels the residual. Together with the substituted old row list it yields a nonempty new strict product certificate with zero exponent vector. No other determinants are affected. This proves the new abstract table nonrealizable whenever that splitting/flow construction is feasible.

For a fixed integer row assignment, the flow exists iff sum_e D_e=0 and **D(S)>=0 for every vertex set S with no outgoing arc from S to its complement**. Necessity follows by summing the divergence equation over S: minus D(S) equals minus total incoming flow. For sufficiency let b_e=−D_e and introduce a source with edge of capacity b_e to each b_e>0 vertex, and an edge of capacity −b_e from each negative vertex to a sink. Give each transfer edge capacity B0=sum_{b_e>0} b_e (if B0=0 use zero transfer). A cut containing the source either cuts a transfer edge, whose capacity by itself prevents a deficit, or its ordinary vertex set S has no outgoing transfer. In the latter case its capacity is B0−sum_{e∈S} b_e = B0+D(S)>=B0. By integral maxflow/mincut a flow of value B0 exists and yields exactly the divergences b_e. This also constructs integer transfer multiplicities. The general criterion is a sufficient compositional method, not an iff characterization of every possible new final polynomial or stretchability. Allowing a joint search over parent certificates, row allocations and transfer flows is a finite rational linear cone search; whenever rational data obey the equations, a common denominator recovers a positive integer certificate.

## 3. Exact witness of the mechanism in a fully minor-minimal twelve-label AOT

The frozen parent-signs.json and extension-signs.json are the two complete sorted triple sign tables (165 and 220 signs respectively). Labels 0,...,5 are the hull in order. The parent has inner 6,...,10; the extension has inner 6,...,11. The split deletes old v=9 and uses new A=9,B=10, with old 10 now new 11 and every other retained label unchanged. The checker independently verifies agreement of every retained triple sign.

The rows in lift-circuit-result.json are unit multiplicities; 29 marked 'old' project to legitimate parent strict comparisons, while two are transfers. By projection the old rows alone yield a balanced, 29-row, entirely unit-weight parent certificate (58 determinants on each side). They are assigned to A (10 rows), B (4), neither (15), and the independent checker verifies the signs of every parent row and its actual substituted new row.

Restricting their new residual vector to the A layer gives precisely

  D_(2,5) = −1;  D_(4,5) = +1;
  D_(2,8) = −1;  D_(5,8) = +1,

with zero on all other pairs. The B layer is exactly opposite. The two exact transfer inequalities are

  |[5,2,A][5,4,B]| > |[5,2,B][5,4,A]|,
  |[8,2,A][8,5,B]| > |[8,2,B][8,5,A]|.

Their minority terms are verified from the five-label GP identity (at pivots 5 and 8 respectively). They are exactly the directed edges (2,5)→(4,5) and (2,8)→(5,8), each one unit. These edges cancel the entire residual vector. The final expanded 31-row certificate balances 62 actual determinant factors per side, independently checked. The original 128-row proof and complete actual integer deletion realizations in the six-interior theorem are not needed to verify this alternative nonrealizability proof; they establish separately that this extended type is inclusion-minimal under deletion and satisfies the six-hull, opposite-gate and no-abstract-seven conditions. This is an actually achieved split-lift of a fully minor-minimal extension; the general split criterion itself does not guarantee deletion minimality or preservation of avoiding seven.

Run `python verify.py` with standard-library Python; it checks both strict-row lists, exact projected parent exponents, exact new exponents, two transfer signs and multiplicities, and A/B residual cancellation. The discovery lift_circuit.py searched only legitimate inherited rows and pure projected-zero transfer rows for a nonnegative dependence, then recovered integer coefficients. The frozen proof requires no LP. The theorem does not assert an arbitrarily long hierarchy in a fixed avoiding-seven class, which has a finite absolute size bound; further extensions and minimality require independent analysis.
