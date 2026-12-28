# Lattice-normalized equimodular and finite-order residue queries for complete-coin direction banks

This is an abstract exact algorithm extension of verified complete-coin direction grouping. All inputs are the actual integer column matrix and interval capacities obtained from the old-menu evaluation/query system. We do not assume arbitrary source or native data supply such a structure, nor a universal small residue product.

## 1. Exact lattice-normalized equimodular query

After complete-coin grouping and affine shift, the exact query is V q=d, 0≤q_j≤S_j, q integer, with V integral and all capacities integral. If some group is incomplete, this theorem does not replace it by an interval.

Let K=span_Z{v_j} be the actual image lattice, r=rank_Q V. HNF or Smith normal form gives an integral basis of K and tests d∈K including the real-span condition. If d∉K, reject. Otherwise write every column and the right-hand side in this basis, giving a full-row-rank integer matrix W of rank r and an integral target. The columns generate Z^r. This transformation is an exact integer equivalence for all interval variables, including when K has finite index in its saturation.

Call a rank-r integer matrix equimodular when all nonzero maximal-rank minors have the same absolute value, equivalently using any independent row basis. In our full-row-rank normalized W, the gcd of maximal minors is one: this is the Smith index of the image, which equals Z^r. Thus equimodular W has every nonzero maximal minor ±1. Pick any r independent columns T, invert them, and form A=T^{-1}W=[I|M] after column permutation. In this case det T=±1 and A integral. Every square minor of M can be completed by the unused identity columns to an r×r maximal minor of A (expand along those columns); hence is 0,±1. Any square minor of A containing identity columns likewise is zero or reduces to a square minor of M. Thus A is TU. Conversely, if this independent-column test gives a TU matrix [I|M], every nonzero maximal minor of W has absolute value |det T|; because W spans Z^r this is one. For r=0 the query is immediate, all columns zero and target must be zero.

Therefore one detects equimodularity after actual image-lattice normalization without listing maximal minors: exact elimination, one invertible column basis, and exact TU verification on the resulting actual matrix. It is enough to directly verify a signed incidence form, or use an ordinary TU recognizer. Under the test, T^{-1}d is integral, and the transformed bounded LP is integral by the TU vertex argument. Solve it in polynomial binary bit complexity, recover q and original binary menu evaluations using the complete-coin proof. Unlike testing coordinate TU on V, this handles arbitrary integer basis changes and arbitrary nonprimitive embedding index. No rounding of target coordinates or affine offsets is used.

## 2. Finite-order exceptional columns

More generally choose a supplied column submatrix V0 whose columns span the full rational image space of V (not necessarily the whole integer lattice K). Let K0=span_Z V0. The quotient K/K0 is finite because ranks equal. Compute a basis of K0, its embedding in K and the finite quotient by Smith. For each exceptional direction v_j∉V0, compute its exact order δ_j≥1 modulo K0. This is the smallest positive integer for which δ_j v_j∈K0; in Smith coordinates it is the lcm of the orders of the coordinate residues, and all calculations are exact. If v_j is already in K0 its order is one.

For each exceptional bounded count write

    q_j=δ_j k_j+r_j,  0≤r_j<δ_j,  r_j≤S_j,
    0≤k_j≤floor((S_j−r_j)/δ_j).

Enumerate the residue tuple over the indicated intervals. There are at most ∏_j min(δ_j,S_j+1) cases. For a fixed tuple let d'=d−Σ_j r_j v_j and reject if d'∉K0. Otherwise in the actual K0 coordinates the equation is

    W0 q0 + Σ_j w_j k_j = d'_0,

where W0 is the core direction matrix in its lattice basis and w_j is the integral coordinate vector of δ_j v_j. Core q0 retains its original exact intervals, exceptional k_j the intervals above. The coefficient matrix A0=[W0 | w_j] is the same for every residue tuple. If it is TU, every feasible bounded real LP has an integral solution. More generally apply the equimodular test of Section 1 to this actual period matrix (it generates all of K0 by the core); then the same conclusion holds after a verified basis normalization. Core TU alone is not enough: the appended period columns must pass the enlarged test.

Any successful residue tuple gives original q by the displayed expression, in original intervals, and exact old-menu bits by verified complete-coin reconstruction. Conversely every feasible original q has its unique Euclidean division residues and a feasible enlarged integer system, so the algorithm is complete under the matrix condition. If all cases are infeasible, exact old-bank query NO follows. Complexity is poly(input bits) times the measured residue product; QP if log of that product is O(log² input), polynomial if product polynomial. It does not depend polynomially on the numerical capacity magnitudes. This is not a claim of universally bounded δ, few exceptional columns, or a method to find an optimal core. The supplied core is mechanically checked for full real rank and correct image lattice.

One can remove an exceptional direction with δ_j=1 from enumeration but not from the enlarged TU test. No dependency equations from the old menu are discarded: if A=[H;C] is the general query, all operations concern its full augmented column vectors.

## 3. Genuine supplied simplex triangle, non-equimodular original system

Use the earlier stable simplex P={0,e_i} with 2L old coordinates per oriented edge of the triangle on vertices 0,1,2, L≥1. Let potential t_0=0, t_1,t_2 integer. For the two tree edges 0→1,1→2 take old coordinates ±2·2^a(t_u−t_v), a=0,…,L−1; for the chord 0→2 take ±2^a(t_0−t_2). The chart is the image of Z², injective by the connected tree, with rank two and the original simplex rank 6L. Opposite pairs cancel, so the zeroth barycentric coordinate restricts to constant1. Every edge bundle passes complete-coin normalization and has signed count −S..S, S=2^L−1. After the known shift to nonnegative counts each capacity is 2S.

In the two potential coefficient coordinates the direction columns are

    v1=(-2,0),   v2=(2,-2),   v3=(0,-1).

Their nonzero 2×2 minors have absolute values 4,2,2. Therefore no nonsingular common row-basis change can make all the nonzero maximal minors equal: the complete original direction system is not equimodular, including after normalization of its full image lattice (index gcd(4,2,2)=2 in Z²). But its verified tree core K0=2Z² has full rational rank; the chord order modulo it is exactly 2, because v3 has odd second coordinate and 2v3∈2Z². The period matrix in the K0 basis 2e1,2e2 has columns (-1,0),(1,-1),(0,-1), precisely a reduced oriented incidence matrix. This is TU. Hence for any desired restricted affine form, after checking the constant bit b∈{0,1}, exact membership requires at most two bounded integral transshipment tests (chord residue 0 or1). All quantities use binary bit length O(L), although the capacities are exponential in L. The original non-equimodular system is solved without numerical-capacity enumeration.

The carrier is an abstract supplied affine chart and explicit simplex bank, not a physical native inventory, arbitrary source reduction or runtime separation. It establishes strict applicability beyond the preceding full-matrix TU/equimodular condition.

## 4. Limits and relation to the prior query

This bridge uses actual image lattice congruences and integer flow on verified period directions. The core lattice may be highly nonprimitive in the physical coordinate chart. It is essential to retain its exact affine target and finite quotient, not merely real span. The residue enumeration tests only exceptional column counts, not Boolean word patterns; their period counts have exact interval backfill because each original direction group had complete coin support. If the enlarged matrix fails the test, or residue product is too large, this backend gives no general algorithmic guarantee. No universal NP inclusion, fixed-gap consequence or arbitrary source hardness assertion is made.
