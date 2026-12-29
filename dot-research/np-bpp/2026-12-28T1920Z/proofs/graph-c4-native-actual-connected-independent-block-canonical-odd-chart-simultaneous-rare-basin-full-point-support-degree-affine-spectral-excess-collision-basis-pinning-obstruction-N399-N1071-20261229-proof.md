# A connected canonical odd chart simultaneously defeats three small-comparator hypotheses

**Date:** 2026-12-29. Ordinary actual proper cubic inventory, supplied canonical chart only. This strict family is easily solved by independent block decomposition. It is a methodological obstruction to claiming generic low entropy deficiency, low degree target-support, or low spectral excess after few affine pins. Not a solver lower bound or raw chart assertion.

## 1. Actual connected construction

Take t independent binary policy pairs x_i,y_i. Use one shared logical force motif (P,F,G),(P,F,H),(P,G,H), with canonical P=1,F=G=H=0. Give each pair private complements xb_i=1−x_i,yb_i=1−y_i using exact rows (x_i,xb_i,F),(y_i,yb_i,F). Add six logical rows per pair: four rows (x_i,y_i,z_j) with distinct private z_j=1+x_i+y_i over GF2, one row (xb_i,y_i,z_5) and one row (x_i,yb_i,z_6), where each private z is chosen as one plus the two incident readouts over GF2. Every listed row is odd, with count-three indicators respectively x_i y_i (four times), (1−x_i)y_i, and x_i(1−y_i). All other rows are exactly count one on the canonical policy assignment. Every variable occurs at least once; the shared F connects the logical incidence graph. No claim of bounded degree before compiling or robust arbitrary-word gap is needed here.

Apply the accepted 21-fold occurrence-cloud compiler, with its canonical p_g=0,q_g=1−logical bit backfill. Each logical row becomes three actual payload rows, all equality cloud rows exact, actual graph proper square cubic and connected. With R=8t+3 logical rows, actual size N=21(8t+3). The supplied actual odd policy chart has dimension 2t and literal risk

  Q3=3 sum_{i=1}^t [4x_i y_i+(1−x_i)y_i+x_i(1−y_i)]
     =3 sum_i (x_i+y_i+2x_i y_i).

For each block the four values are 0,3,3,12. Its only zero-risk policy is (0,0). Thus the entire canonical policy chart has exactly one exact target (all zero); it is an actual legal physical target. The input physical inventory can have other raw phases/cloud orientations, not characterized here.

## 2. The three simultaneous boundary facts

**Low-degree support.** A nonzero Boolean GF2 polynomial supported on a unique target point must be exactly its point indicator. On this full 2t-dimensional policy chart its canonical multilinear degree is 2t (for the zero target, product_j(1+x_j)). Invertible affine coordinate changes preserve that degree. Thus the earlier hidden low-degree target-support certificate is not small on this stipulated chart.

**Rare basin.** Under uniform independent pairs, let B count nonzero blocks, distribution Bin(t,3/4). Q3>=3B. Choose small normalized threshold Q3<=N/200. Since N=168t+63, this implies B<=(168t+63)/600<=0.4 t for t>=1. Hoeffding's lower-tail bound gives probability <=exp(−2(0.75−0.4)^2 t). Hence low-risk entropy deficiency is linear. Any codim-k affine restriction increases the ambient conditional mass of this basin by at most 2^k; polylogarithmic k does not repair it. This is a restriction to the original risk and supplied chart only.

**Spectral excess cannot be cheaply lowered by target-containing affine pins.** Each independent block contributes Fourier constant 9/2, coefficients −3 on x_i and y_i normals, and +3/2 on their sum; thus nonconstant L1 is 15/2, excess E=3 per block. Total E=3t. All active support normals for each block lie in a two-dimensional coordinate plane, and these planes form a direct sum.

Let H be the homogeneous normal subspace of an arbitrary affine restriction containing the exact target, codim k. Because the target is canonical zero, in these coordinates the restricted affine chart is exactly the homogeneous common kernel of H. Fourier restriction projects support frequencies modulo H and merges their coefficients (no sign offsets at this origin). Include the zero frequency as a marker. A potential collision occurs only if the nonzero difference alpha+beta of two support frequencies belongs to H. Every such vector has support on at most two original block planes. Choose a basis of the span of ALL these collision vectors; its dimension is at most k, and the union of its original block supports has size at most 2k. Every collision vector is a linear combination of this basis, hence zero on every other block. Therefore a frequency from any untouched block cannot merge with any other frequency or with the zero marker: if it did, their nonzero difference would have support on that block. All untouched block nonconstant coefficients remain individually unchanged in magnitude, do not merge with coefficients from affected blocks, and their constants are unchanged.

There are at least t−2k untouched blocks, each still contributing E=3. Group all affected blocks as one risk summand. Its restriction is nonnegative and zero at the exact target, so its own spectral excess is nonnegative by the exact sum-of-independent-minima bound already proved. Because no affected frequency collides with untouched frequencies, nonconstant absolute sums add between these parts, and constants always add. Consequently the restricted full risk has

  E_after >= 3(t−2k).

In particular no polylog codimension target-containing affine restriction gives polylog spectral excess. The argument holds for arbitrary virtual affine normals, not just coordinate pins, and any invertible affine basis change does not alter it. This is stronger than simply counting active rank-two planes: it controls all possible Fourier cancellation collisions under the affine quotient.

All three conditional solver hypotheses can therefore fail together on a connected actual canonical policy chart. Yet the risk is explicitly the sum of independent blocks and the exact target is found immediately by solving each two-bit block. This is a reason to seek component/product decomposition rather than a claim of intrinsic problem hardness.

## 3. Independent finite actual controls

Fixed t=2,4,6 produces physical sizes N=399,735,1071. Literal incidence verification: proper distinct row triples, every material degree three, connectedness. Checked all 4,368 actual canonical policy words and 4,581,360 physical row counts; every count-three risk agrees with formula, exactly one zero policy per chart. Exact Walsh expansion E=6,12,18, respectively. At threshold N/200 the favorable policy counts are 1,9,13 out of 16,256,4096.

Independently enumerated many target-containing homogeneous pin subspaces: full generated basis lists through codim three for dimension four and 200 fixed random subspaces per codim in larger dimensions. Across 3,948 subspace checks, 26,296 literal collision vectors, and 38,454 projected coefficient merge checks, all affected-block union bounds and excess lower bounds held exactly. Finite controls exercise the algebra, not the asymptotic Chernoff estimate or generic raw chart structure.

**Conclusion:** conditional entropy, target-support degree, and spectral-excess mechanisms are complementary but none is automatically small even for an easy connected family. Independent normal/risk components are an available positive escape on this example; no arbitrary algorithm lower bound or NP containment follows.
