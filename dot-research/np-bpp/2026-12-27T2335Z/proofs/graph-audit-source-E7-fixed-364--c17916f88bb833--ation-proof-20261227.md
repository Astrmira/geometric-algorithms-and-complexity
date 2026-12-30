# Fixed E7 rank-five projection control: 364 exact nearest-point mixture certificates

This is an independently fixed finite corroboration on the SAME E7 aggregate evaluation lattice from the C7 construction; no physical stock change, seed tuning or candidate selection by outcome. It does not prove the subsequently identified universal rank-five Erdahl-cone theorem, which has a separate primary algebraic proof.

## 1. Aggregate centered lattice coordinates

Use the E7 lattice Λ and anchor P1=-2e1-(e7−e8) from the preceding physical E7 proof. Identify a dual functional ell with its Euclidean representing vector w=(w1,...,w6,t) in coordinates of metric diag(1,1,1,1,1,1,2). The primitive integer functional condition on Λ is equivalent to:
- w1,...,w6 all integers or all half-integers in one common parity class, and 2t integer, from evaluation on the even-sum D6 coordinate sublattice times the integer t coordinate;
- (w1+w2+w3+w4+w5−w6)/2+t integer, from the extra half-integral generator h displayed in the E7 basis proof.

The affine anchor ell(P1)=1 gives t=−1/2−w1. Put u=w1 and z=(w2,w3,w4,w5,−w6). Then u,z coordinates are all in one common integer or half-integer class, with

    −u + sum z_i an odd integer.

The centered vector θ=ell−P1/6 has independent coordinates (u+1/3,z_1,...,z_5) and squared Euclidean norm

    ||θ||² = 3(u+1/3)² + sum z_i².

So these six coordinates use positive metric diag(3,1,1,1,1,1). The removed last coordinate is the negative of the first centered coordinate and is included in this metric.

The complete nearest-point set at squared norm4/3 is explicit:
- u=0 and one z_i=±1, the other four zero (10 points).
- u=−1 and all z zero (one point).
- u=−1/2 and all z_i=±1/2 with an even number of minus signs (16 points).

To see completeness, in the integer case |u+1/3|≤2/3 forces u=0 or−1; their remaining squared budgets are respectively1 and0 and the parity condition gives exactly the listed z. In the half-integer case the only possible u is −1/2, and the mandatory five half-integer squares use the entire residual budget5/4; the odd condition requires even minus parity. No genuine point has smaller squared norm (same reasoning). Every listed point is therefore an actual integer evaluation, not a pseudo sample. Their scaled-by-six integer coordinate vectors are in the delivered bank.

The original E7 pseudo moment restricted to the six centered aggregate coordinates has mean zero and Euclidean covariance I/6 in the metric's orthonormal coordinates. Indeed each homogeneous functional direction q perpendicular to P1 has pseudo evaluation vector q/√6 and zero mean, so its variance is ||q||²/6. Thus an orthogonal rank-five projection of this aggregate metric has pseudo squared norm expectation5/6.

## 2. Fixed line family and exact certificate meaning

Predeclare ALL nonzero coordinate vectors h∈{-1,0,1}^6 modulo sign, represented by first nonzero coordinate positive. There are (3^6−1)/2=364 actual unoriented lines. Their real spans are rational lattice directions (a suitable integer multiple lies in the homogeneous evaluation lattice; e.g. twice the integer coordinate direction respects its parity). Let P_h denote the metric-orthogonal projection onto h-perpendicular in the six-dimensional aggregate centered space. Every true integer eval point projects to a true member of that affine projected lattice.

For each h, compute a nonnegative rational mixture of the same 27 nearest integer points θ_j, with total weight1, mean in Rh, and projected squared energy

    U_h = sum_j lambda_j ( ||θ_j||² − <θ_j,h>² / ||h||² ) <= 5/6.

Such a mixture has P_h-mean zero. For ANY valid affine lower line ||p||²>=s·p+β on the true rank-five projected lattice, evaluate on these actual integer projected points and average. Then β≤U_h≤5/6, while the E7 pseudo mean is also zero and its projected norm moment is 5/6. Hence every such affine envelope is pseudo-valid for this tested projection. A genuine mixture upper suffices; we do NOT need to prove its optimality for the nearest-only or full projected lattice LP.

Predeclared acquisition used scipy/HiGHS on a finite LP restricted to these 27 nearest points, exact rational reconstruction of the resulting support weights, and separate exact rational verification. There were NO positive-gap lines in this fixed family, so the contingent full-lattice completed-square enumeration was not needed or performed. No hidden physical solution was searched.

## 3. All 364 exact certificate checks

Results: 364/364 lines have the stated exact rational mixture certificate. The certified mixture energy histogram is

    energy      count
    0             1
    5/12         16
    13/30        16
    13/20        40
    2/3         135
    5/7          80
    13/18        40
    5/6          36

The maximum certified energy is precisely5/6, minimum0. These are the obtained exact rational witness values, not a claim of exact full-lattice optima. The standalone Python checker uses only the standard library Fraction arithmetic, reconstructs the exact nearest lattice points and verifies dual parity/common coordinate type and norm4/3, reconstructs the complete 364-line family, checks uniqueness and coverage, nonnegative rational weights summing to1, exact mean in Rh, exact projected metric energy, and threshold≤5/6. It reports PASS for all364; no numerical LP trust is needed.

Portable artifacts (same directory):
- graph_e7_rank5_projection_364_nearest_mixture_bank_result_20261227.json (35,268 bytes, SHA256 df5fa1ae445aabda7d01d35e93ffa79f8365df7338c0ef0b8511e31e7fce40a6 for compact JSON bytes).
- graph_e7_rank5_projection_364_nearest_mixture_bank_verify_20261227.py, run with the explicit JSON filename as its argument; Python standard library only.
- graph_e7_rank5_projection_364_nearest_mixture_bank_replay_20261227.py, original fixed acquisition (requires scipy and sympy; output filename as in script). The fully rational checker is the independent certificate verification, not the LP solver.

This control concerns only 364 rational orthogonal line quotients of the true six-dimensional aggregate metric, not all rank-five directions, rank-five subspaces mixing physical anti-pair directions, or all possible physical chart restrictions. The separate primary Erdahl theorem on nonnegative quadratic polynomials over Z^t supplies a more general proof for all t<=5; this finite bank is an independent concrete corroboration with actual lattice mixture witnesses. No new physical stock, rank6 counterexample change, or solver lower is asserted.
