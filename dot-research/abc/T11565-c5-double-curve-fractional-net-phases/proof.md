# Two fixed physical curves yield continuous noninteger strong-net phases

## Theorem

Consider the following two fixed polynomial curves in actual Euclidean R³, restricted to sufficiently short positive arcs:
 L(t)=(-1+t²/4,t,t³),    R(t)=(1−t²/4,t³,t).
Select any s distinct increasing positive parameters for L and t distinct increasing positive parameters for R (their spacings may be arbitrarily uneven and the two sampling scales need not agree). Let P be the resulting actual stock of s+t points. There is one arc length δ>0 independent of stock sizes and parameter spacings such that every following statement holds for all finite choices in (0,δ).

1. Every union of one consecutive interval of L labels and one consecutive interval of R labels is a true ordinary-ball trace; either interval may be empty. Thus the product of the two single-run range systems is realized simultaneously and strictly.
2. Every ordinary ball trace with two or more interior runs on L necessarily contains ALL R labels, and vice versa. In particular any trace missed by selecting the two endpoints of both sampled curves has at most one run on each.
3. Write τ_k for the strong net (chosen from P) hitting every ordinary ball trace of ≥k labels. For 1≤k≤s+t define
   B(s,t,k)=min_{a∈{0,...,k−1}} [floor(s/(a+1))+floor(t/(k−a))].
Then
   B(s,t,k) ≤ τ_k ≤ B(s,t,k)+4.
The upper may of course be capped at s+t. For k>s+t, τ_k=0.
4. If S=s+t→∞, s/S→w∈(0,1), k→∞, k/S→0, then
   τ_k/(S/k) → (√w+√(1−w))² = 1+2√(w(1−w)).
The coefficient varies continuously over (1,2], and is genuinely noninteger for unequal positive weights (e.g. w=1/4 gives 1+√3/2). The two curves are fixed throughout; only sample proportions change.

This is a true 3D multicluster ball-net effect. It contrasts with single local curve plus finitely many fixed anchors, where the leading coefficient is an integer. Here both clusters grow. It is not a general free-ball net theorem, not fixed radii, and not free H(16,3).

## 1. A common sphere realizes the product of one-run traces

The base points are p=(-1,0,0), q=(1,0,0), tangent directions d_L=(0,1,0), d_R=(0,0,1). The sphere h(x)−b·x−λ=0, with h(x)=||x||², that contains both bases and is tangent to both directions is uniquely the unit sphere at the origin: from the two base conditions b_x=0,λ=1, and tangency gives b_y=b_z=0.

Choose two distinct positive cuts on each curve, a_L<b_L and a_R<b_R, all within a sufficiently short interpolation arc. Interpolate a sphere through these four actual cut points. Its four homogeneous original rows, ordered two L then two R, divided by their positive within-cluster differences after consecutive row subtraction, tend as cuts jointly approach zero to rows
   (1,p), (0,d_L), (1,q), (0,d_R).
These are independent, so the interpolation solution (b,λ) exists uniquely and converges uniformly to (0,1) for ALL choices of cuts, no bound on their relative separations or relative cluster scales. This follows from continuity of the first divided differences and nonsingular limiting matrix. Its squared Euclidean radius ||b||²/4+λ→1 is positive.

Let F_L(u)=||L(u)||²−b·L(u)−λ, similarly F_R. The coefficients of u² in ||L(u)||² and ||R(u)||² both equal 1/2: 2p·e_L+||d_L||²=−1/2+1, and same for R. Since b→0, the second divided difference of either residual at its two chosen cuts plus any sample u in the short arc tends uniformly to 1/2>0. Its exact value is F_i(u)/[(u−a_i)(u−b_i)], because the two cuts are its roots. Thus the sign is strictly negative between cuts and positive outside. Choose cuts on each side of desired consecutive sampled block; for an empty interval place both cuts before the first sample. For an interval touching first/last sample put relevant cut before/after it, within a somewhat larger interpolation arc (shrink stock interval accordingly). Distinct finite sample parameters always leave open intervals, so all choices possible. The resulting single actual positive-radius sphere simultaneously realizes the two independently chosen intervals strictly on the full stock. No abstract independent-range assumption.

## 2. Mutual osculating-sphere shielding

At L base, relative displacement is (u²/4,u,u³), with jets d=(0,1,0), e=(1/4,0,0), f=(0,0,1), independent. Relative height is u²+u⁴/16+u⁶. Its unique four-root limiting osculating sphere has relative affine coefficient β=(4,0,0) from β·d=0, β·e=1, β·f=0. Hence actual center p+β/2=q, radius2; the R base lies strictly inside, at the sphere center. Symmetrically the R osculating sphere is centered at p with radius2.

For ANY sphere whose residual has four distinct roots on the L short arc, it is the unique affine squared-height interpolant through these four points (original four-point determinant nonzero). By within-curve Newton divided differences of orders0..3, coefficients converge uniformly to this osculating solution as the four roots approach the base, even if their gaps have arbitrary ratios. Thus for a sufficiently short common arc, every such sphere contains every point on the R short arc, strictly (limiting sphere includes R base with fixed margin4 in squared power). Symmetric statement holds with L/R swapped. If an actual ball trace has at least two interior runs (neither touches first nor last sampled label) on L, then its residual has at least four sign transitions, hence four distinct roots by continuity. Before using this argument make all finite stock labels strict by changing radius slightly (open ball decrease; closed ball increase, preserving finite labels; singleton tiny ball). Therefore its trace includes all R labels. This proves mutual shielding.

The endpoint net selects first/last label of each curve. Any ball missed by this net has neither boundary run on either curve. If it has two or more runs on L, they are interior, so it contains all R labels, contradiction to missing their endpoints. Hence every missed trace is simply at most one interval per curve. This uses actual full labels, not a claim that the entire unrestricted trace family is exactly product intervals (there are other ranges touching endpoints or containing whole opposite cluster).

## 3. Exact allocation bound and fractional leading coefficient

For b selected labels on an ordered sequence of s labels, the largest consecutive missed block has minimum size floor(s/(b+1)) over choices of selected positions: the b+1 gaps total s−b, balance them; ceil((s−b)/(b+1))=floor(s/(b+1)). For a prescribed maximum gap a≥0, the minimum b is floor(s/(a+1)) (integer division equivalence).

For any full-stock net with b_L,b_R selected on respective curves, the two largest curve gaps can be simultaneously realized as a product trace by §1. Therefore their sum must be <k; even the best balanced positions require floor(s/(b_L+1))+floor(t/(b_R+1))≤k−1. Equivalently choose integer gap budgets a,b≥0 with a+b=k−1 and minimize floor(s/(a+1))+floor(t/(b+1)). This is B(s,t,k); lower follows. Take balanced positions attaining B and add at most four endpoints. Any missed range has at most one block per curve by §2, so its total is no larger than the sum of largest remaining gaps, <k. Hence upper B+4. All these finite statements hold for every s,t≥1 and every threshold k (with endpoints possibly coinciding as labels on a one-point cluster, making extra cost smaller).

Put x=a+1,y=b+1 with positive integers x+y=k+1. Cauchy–Schwarz gives
 s/x+t/y ≥ (√s+√t)²/(k+1),
so B≥(√s+√t)²/(k+1)−2. Conversely the real unconstrained optimizer is x*=(k+1)√s/(√s+√t), y* similarly. If s/S→w∈(0,1), these values are positive and bounded away from their interval endpoints by a constant times k; rounding x* to a nearest integer and setting y=k+1−x changes objective by O(S/k²), negligible relative to S/k. Floors can only decrease. Together with fixed +4 endpoint overhead, k→∞ and S/k→∞ establish the exact coefficient limit.

Thus, although each cluster individually exhibits the single-interval behavior once its opposite cluster is treated as fixed anchors, simultaneous product ranges couple their point-allocation budgets. This yields a continuous fractional global net coefficient under proportional growth, not an integer single-cluster phase.

## 4. Exact physical controls

verify.py independently builds six rational actual stocks of these same two curves, with sizes (6,6),(5,9),(7,11),(8,16) and two strongly uneven/nearly coincident parameter banks (6,7),(7,5). It checks every original 4-point and lifted 5-point determinant by integer Bareiss elimination; all are GP. It directly enumerates all true strict ordinary-ball trace masks using complete original4-boundary sphere arrangement (normal rows span; no fifth boundary, every feasible cell's closed pointed polyhedron has vertex; all 16 independent boundary sign choices locally attainable). Every nonempty strict mask has positive true radius. This independent enumeration then verifies:
 - every prescribed product of contiguous blocks, empty allowed, appears;
 - every trace with ≥2 interior runs on one curve includes ALL opposite labels;
 - every trace missing all endpoints has ≤1 run per curve;
 - the allocation B lower bound and concrete balanced-plus-endpoints upper for all thresholds;
 - exact actual strong-net minima for every threshold on stocks of n≤18 by subset-max propagation from the full actual trace family.
The sample parameter sets are independently checked; proof's sufficiently short arc need not use the finite-control cutoffs exactly.

Six stocks all PASS: 16392 original4 determinants, 55945 lifted5, 21151 full actual trace masks, 9334 product interval masks verified present, 76 L and 1666 R multiple-interior-run traces all satisfy shielding, 3680 endpoint-missed traces each one-run per curve. The largest stock has 24 physical points. Exact allocation benchmarks for large counts/proportions (mathematical B, not new physical enumerations) show the predicted continuous coefficients.

Run python3 verify.py > replay.json and compare expected.json, which contains actual rational coordinates and trace/net control summaries. No external package dependencies. Proof uses only local Euclidean interpolation and strict finite trace property; no general multi-curve generic theorem needed here.
