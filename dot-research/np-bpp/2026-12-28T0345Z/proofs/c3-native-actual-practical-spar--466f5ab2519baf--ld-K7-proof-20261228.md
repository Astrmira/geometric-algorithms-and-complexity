# Practical sparse Bockstein mod-4 chart and recursive integer half-row acquisition of actual 2-adic-safe native GF2 charts

2026-12-28. Addendum to universal saturated integer homogeneous kernel chart
c3-native-actual-universal-saturated-integer-kernel-mod2-real-nullity-exact-legal-chart-local-two-adic-pivot-old-K7-growing-circulant-connected-fixedgap-loggirth-carrier-proof-20261228.md.
Credit standard Bockstein connecting map, integer Smith/Hermite and row-lattice 2-saturation. New actual use is a cheap single-layer acquisition of all mod-4-liftable homogeneous binary directions by physical half-row constraints (or a small left/right Bockstein matrix). ANY finite partial layer is an exact target-safe GF2 chart for legal exact-one, without having to finish the full integer lattice saturation. No universal low residual rank or near-optimum preservation. Fixed old K7 comparison only, no new sample or stock tuning.

## 1. Exact partial charts and why even a partial layer is enough for exact legal decision

Let A be an integer 0/1 incidence matrix of a true positive proper ternary inventory with N material labels and M actual rows, each row containing three distinct labels. The native cubic case has M=N and every material degree3. Let K_Z=ker_Z A, K_1=ker_GF2 A, and for any integer k>=1 define
        K_k = {u mod2 : u in (Z/2^k)^N,  A u=0 mod2^k}.
This is a binary linear subspace: reducing the solution module modulo2 gives a subgroup closed under addition, hence GF2 linear. We have
                  K_1 ⊇ K_2 ⊇ ... ⊇ K_sat2=K_Z mod2.
Every true binary exact-one word x satisfies the integer identity A(3x-1)=0 because A x=1 and A 1=3·1. Thus x belongs to 1+K_k for every finite k. Conversely every binary x in 1+K_k obeys the actual parity equation A x=1 mod2, and every actual row then has count1 or3. If additionally sum_v deg_A(v) x_v<=M, the sum of actual integer row counts is at most M, forcing all counts1. In the square native cubic case this is exactly the true legal budget |x|<=N/3. Therefore the following is an exact characterization for arbitrary k:
       actual exact-one  <=>  binary membership in 1+K_k and true budget.
There is NO need to finish saturation to use any intermediate chart safely for exact target algorithms. In particular a cheap one-step improvement from K_1 to K_2 may collapse many spurious binary parity modes without large ring precision, and cannot remove a true legal exact word. It does not preserve arbitrary nonlegal odd-word optima or arbitrary soft objective minima; exact-target scope is important.

With integer Smith form U A V=diag(s_1,...,s_r,0,...), r=rank_Q A and nonzero s_i, write v_i=v_2(s_i). The nonzero factor equation s_i y_i=0 mod2^k forces y_i even iff v_i<k; if v_i>=k that equation vanishes entirely at this modulus. Free zero factors always admit arbitrary binary residue. Hence in the Smith coordinates the exact dimension is
              dim K_k = (N-r)+ #{i<=r : v_i>=k}.         (1)
Thus K_k eventually equals K_sat2 of dimension real nullity N-r, and the loss from one layer to the next is precisely the number of Smith factors of that valuation. By the prior Hadamard bound (row norm <=sqrt3), every v_i<N+1, so k=N+1 suffices universally. One does not need this conservative maximum precision for a useful first partial chart. In particular unchanged binary rank at one step is NOT proof of saturation: there may be larger valuations yet to expose.

## 2. Direct physical half-row constraints and one-step Bockstein acquisition

Let L_2=ker_GF2 A^T (left homogeneous kernel), and let l_1,...,l_p be any exact binary basis of it (each written as an actual 0/1 row-selector vector on the M actual row IDs). For each l_a the actual integer row combination l_a^T A is even in every coordinate, by the left homogeneous parity condition. Compute the integral half-row
                     c_a = (l_a^T A)/2.                 (2)
In the native cubic inventory, each actual material has exactly three incident rows. The count of selected row occurrences in l_a is actually either 0 or2 for that material, so c_a is itself binary: its bit is one exactly when two of the actual incident rows were selected. This is a direct sparse computation of true actual occurrence counts. No arbitrary algebraic coefficient is rounded to make a new row. On a non-cubic positive inventory c_a may have larger integer entries; use its exact residue mod2. Its actual row support need not have arity3 and is not invented as a new physical row; it is a verified logical binary consequence.

For any x exact, c_a is in row_Q A and hence annihilates 3x-1, so
                     c_a · (x-1)=0 mod2.                (3)
Thus these physical half-row parity equations are universally exact-target-safe. In native cubic one can also see the RHS explicitly: the number of selected original rows of l_a is even because the sum of its three incidences per row is even by left-null parity; dividing the exact selected row equations gives c_a·x=|l_a|/2. Meanwhile c_a·1=3|l_a|/2, equal mod2, yielding the same (3).

The half-rows give EXACTLY the full projected mod4 chart K_2, not merely a weaker safe subset. For any binary column vector z in K_1, choose its 0/1 integral representative ztilde. Then A ztilde is even, and every mod4 lift with residue z has form ztilde+2t, t binary modulo2. The lift condition is exactly
                      A t = -A ztilde/2 mod2.             (4)
It has a solution iff the half-syndrome belongs to col_GF2 A, equivalently it is annihilated by every actual left kernel basis l_a. But
                 l_a^T (A ztilde/2) mod2 = c_a·z mod2.
Hence
                  K_2 = ker_GF2 [ A ; C ],              (5)
where C has rows c_a mod2. This proves both directions, including actual mod4 witness existence when the half-row tests pass. The algorithm need not construct a mod4 lift in order to use the smaller necessary exact chart, but it can solve the actual linear system (4) if such a witness is wanted.

Equivalently let g_1,...,g_d be an actual binary basis of the full right kernel K_1. Set
          H_{a i}=l_a^T (A g_i /2) mod2 = c_a·g_i mod2.   (6)
This is the Bockstein matrix. On native cubic A g_i has row count0 or2, exactly; the half-syndrome is therefore an actual binary word on physical row positions. The formula is representative-independent as a map to coker A: replacing an integral representative ztilde by ztilde+2u changes A ztilde/2 by A u, annihilated by the left kernel. It is genuinely linear over GF2 even when represented using 0/1 XOR vectors: the integer sum of two representatives and the 0/1 representative of their XOR differ by 2 times an integer carry vector, so their half-syndromes differ by A times that carry and have the same left-orthogonal projection. This explicitly handles all representative carries rather than assuming integer division by2 is a linear mod2 operation.

Writing z=G b in binary coordinates, the exact condition is H b=0, and K_2=G ker H. For square native A, H has dimension d_2 by d_2. Its rank is exactly the number of nonzero Smith factors with valuation1: in integer Smith coordinates right binary kernel uses only even or zero factors, and the half-syndrome map on those coordinates modulo the row/column image is diagonal s_i/2 mod2, nonzero precisely at valuation1. Equivalently this follows by subtracting the dimensions in (1) for k=1 and2. No need to know the Smith factors in order to compute H.

### Mechanical sparse acquisition

An actual exact GF2 elimination on A and/or A^T produces the left basis, and if desired right basis. For each left basis word scan actual material incidences (three per native material) to compute the true integer count and the half-row (2). One option is append those rows to the ordinary GF2 matrix and eliminate as in (5), setting RHS of the odd affine chart to their exact evaluation on the all-one reference. Alternatively if the existing actual readout chart G is already computed, form the small actual H by binary dot products with the half-rows, solve H b=0, and substitute this basis into the true material readouts. All arithmetic is sparse row count and binary basis operations at this first layer; no large 2^N modulus or rational kernel basis is required. The remaining exact objective and all physical row checks stay on actual material IDs. Every accepted pin/equality can be verified in a true exact target via (2),(3), and the full derived chart is exact at the legal threshold by §1. The gain depends on measured H rank; H may be identically zero or may leave large dimensions. This is a practical acquisition step, not a generic small-rank theorem.

## 3. Recursive integer half-row saturation, without unsafe mod2 rank-stall stopping

For a full sequence of layers define actual integer row lattice
           R_0 = span_Z{actual rows of A} ⊂ Z^N,
           R_{j+1} = {u in Z^N : 2u in R_j}
                    = (1/2) R_j intersection Z^N.
These lattices are always contained in the actual rational rowspace of A, and increase by inclusion. Suppose we have ANY finite integer generator list b_1,...,b_s for R_j (row matrix M_j), with full exact integer entries, not a list reduced only modulo2. Compute the binary left kernel of M_j modulo2. For a binary basis vector l of that kernel, the half-combination
                    d_l = (sum_i l_i b_i)/2
is an integral vector. Add every such half-combination to the old integer generator list. The resulting list generates exactly R_{j+1}. The inclusion is immediate. For the converse, if 2u=sum_i a_i b_i with integer coefficients a_i, then a mod2 is in the left kernel. Express this binary residue as an XOR of its binary basis vectors. Lift that combination to the INTEGER sum of those same basis coefficient vectors. Its difference from a is even in every position, say 2t. Dividing the resulting identity for 2u by2 expresses u as the sum of the selected d_l plus the old integer combination sum_i t_i b_i. This is an exact lattice generation proof irrespective of row dependencies, repetition or prior integer generator redundancy.

In Smith coordinates R_0 is generated by s_i e_i on its r nonzero slots, after the appropriate unimodular coordinate transform V. At step j its generator on slot i has simply been divided by 2^{min(j,v_2(s_i))}. This follows inductively from the definition R_{j+1}; an odd remaining coefficient does not produce a new integral half in its one-dimensional slot. Consequently its mod2 rowspace imposes exactly the constraints on slots with v_2(s_i)<=j. Its binary annihilator is therefore precisely K_{j+1}, by (1). This proves that repeated half-row addition, with the WHOLE integer generator lattice preserved at each step, acquires the successive exact projected modular charts. It remains target-safe at every partial j. When no power of2 remains to saturate, its annihilator is the integer homogeneous saturation reduction K_sat2 from the previous theorem. Do NOT replace the integer generator list by a mere independent mod2 rowspace basis: that can drop essential higher-valuation directions, and then the next half-combination may be lost. Do NOT declare completion just because one iteration adds no new mod2 rank; a factor 4 (or higher valuation) gives one or more flat steps before its eventual binary row appears. If the measured binary row rank equals the true rational row rank r, completion is certified; otherwise an iteration cap gives only a partial but still exact target-safe chart. The prior Hadamard bound gives a universal polynomial number of layers sufficient for full saturation.

### Polynomial generator compression and bit bounds (optional after the practical first layer)

The raw first layer can operate directly on the existing actual sparse row inventory. For many layers, repeated generator lists could grow if not compressed. We give an exact polynomial compression using ordinary integer Hermite normal form (standard polynomial algorithms), preserving the whole integer lattice at each layer.

Fix any r independent integer rows B from original A, and r actual material columns J on which their square minor P=B[:,J] is invertible over Q. The coordinate projection pi onto J is injective on row_Q A: every full row v in that rowspace has the unique recovery formula
                       v = (v_J) P^(-1) B.
The projected lattice pi(R_j) is a full-rank sublattice of Z^r. Since R_j contains the original R_0 and the rows B are among its generators, its integer index (absolute determinant in Z^r) is at most |det P| <= 3^(r/2). Compute an integer HNF basis of the projected lattice from the projected generator list. A standard normalized HNF basis has entries bounded by its determinant (diagonal index factors and reduced off-diagonal entries), hence by 3^(r/2). Lift these basis rows using the displayed rational formula. They are integer full rows: each projected vector belongs to pi(R_j), and injectivity gives its unique preimage within the actual lattice R_j. They form an integer lattice basis of R_j. Their bit sizes are polynomial in N: use the adjugate of P, whose entries are bounded in magnitude by 3^((r-1)/2) by Hadamard, and the HNF entry bound, with at most r^2 terms per coordinate (B has actual 0/1 entries). This yields O(r+log r)-bit magnitude bounds, and the exact denominator det P is a nonzero integer. Thus if one compresses at every layer, one retains just r integer generator rows, at most r additional binary-left-kernel half-combos per layer, and polynomial bit sizes throughout. Compute HNF only when needed by the chosen implementation; known polynomial integer HNF algorithms apply to these explicitly bounded matrices. This establishes a deterministic full polynomial procedure as well as cheap partial acquisition. It is not a claimed practical sparse-fill complexity for arbitrary huge matrices, and the first layer does NOT require this HNF compression.

## 4. Single fixed old physical K7 control, exact actual one-step result

Use exactly the old 21x21 connected proper native K7 incidence inventory previously frozen with the genus-one readout theorem and reproduced in the universal saturated chart control; no new random sample, solver search or tuning. The full GF2 rank is15, d_2=6; the earlier independent actual integer determinant was576=2^6*9 and local pivots all six additional of valuation1, hence the final real-nullity chart is zero-dimensional. The new one-step actual sparse Bockstein method must therefore kill all six extra directions by (1), but we also independently computed the actual left/right bases, half-rows and H on this same fixed raw inventory.

With the actual 0-indexed material/row ordering of that frozen K7 fixture and least-column RREF basis convention, the binary left basis as hexadecimal bit masks is
     c88f, 15991, 27bad, 47f55, 87624, 106447.
The right basis masks are
     3f, 7c1, 7842, 38884, c9108, 152210.
The half-rows c_a from the actual three incident-row bits per material are
     59bcb, 1c734b, 17fb7f, 1eff6f, 12f83e, 29cef.
The resulting actual 6x6 H (rows hexadecimal, bits label right-basis columns) is
     33, 15, 18, 3, 35, 19.
Its GF2 rank is6. The direct augmented actual GF2 row bank [A;C] has rank21, so K_2 has dimension0. The partial mod4-liftable affine chart is already the singleton all-ones physical odd word, actual weight21>N/3=7, hence no legal exact word. This matches the previously frozen full local-rank extraction but requires only one sparse actual integer half-row layer. It does not constitute a new real rank algorithm or practical performance benchmark. The deterministic standalone control contains exactly that same actual raw row array and checks the left/right half counts and resulting rank. No new hard-stock rerun; one old fixed fixture only.

## 5. Limits and use

This actual preprocessing is especially convenient for existing GF2 readout/circuit/matroid/graph algorithms: before building their normal dictionary for exact legal targets, compute any cheap desired partial K_k (or full saturation) and express actual materials on 1+K_k. Every added half-row parity equation is a certified consequence of the actual positive count-one equations, and all resulting legal odd words remain genuine exact-one. If the task instead needs the full raw homogeneous dictionary for source parsing, preserve that dictionary separately. If the task seeks a nonexact near word with legal defect below some positive budget, these target-only pins are not asserted to preserve its optimum or attain a small legal violation. The growing strict real-full/binary-nullity fixedgap carrier of the previous theorem shows full chart reduction can be real and large, but no uniform gain at mod4 or any fixed number of layers is claimed; higher 2-adic valuations may require more layers, and real nullity itself may grow. Neither NP subset BPTIME(n^{O(log n)}) nor NP subset BPP follows. Peer proof audit requested.
