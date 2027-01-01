# Exact virtual-Hall matching on the full central corona family

**Status: proved for the central corona construction p≡0 for every K≥3**, and additional exact controls for several nonzero/nonuniform outer-cluster parameters. This is independent of the classical XES binary-block code bijection, and does not settle general h=K Hall.

The coordinate construction, geometric convex-size bound and larger corona family are previously developed in main's `experiments/erdos_szekeres_20261231/corona.py`, `corona_points.py`, `fan.py`, and accompanying `corona.md`. They are not new here. We take the existing established actual p≡0 stock with full hull size h=K and largest convex subset K. The additional claim is that its root-specific virtual phase-majority supports admit a full matching **analytically in every K**, for both parity regimes. The proof below checks all needed angular facts for the exact coordinates and gives the explicit matching criterion and count.

## 1. The central words and stock size

A periodic code uses a binary word w of length K with even number 2q of ones. Write X_0=−q, X_t=X_0+Σ_(j<t)w_j. For p≡0, the central words from the existing bounds function are exactly those with
  1≤d_t=t−2X_t≤K−1   for all 0≤t<K.
Indeed its default upper bound floor(t/2) is reduced by one at even t; its default lower bound floor((t−K+1)/2) is increased by one exactly when t−K+1 is odd (the bounds from the second half-period). These are precisely floor((t−1)/2) and ceil((t−K+1)/2).

The formula
  d_t = 2q + (#zeros in the prefix) − (#ones in the prefix)
shows that 0≤d_t≤K automatically. It reaches zero exactly when the prefix contains every one and no zero, and it reaches K exactly when the prefix contains every zero and no one. The excluded words are therefore the K distinct words 1^(2q)0^(K−2q) and 0^(K−2q)1^(2q), for possible q, counting the all-zero word once and the all-one word once when K is even. For t at the endpoint K the only extra equality cases are those same constant words, excluded already at t=0. The central label count is exactly
  N_center = 2^(K−1)−K.
Adding the K outer hull labels gives the full extremal size. This also identifies explicitly which weights/last-bit patterns remain in the center.

## 2. Coordinate and angular conventions

Use the exact coordinate setup of the existing corona construction. For t modulo 2 put u(t)=t mod 1, and
  ray(t)=s(t) ((1−u²)/(1+u²), 2u/(1+u²)),
where s(t)=+1 for t∈[0,1), −1 for t∈[1,2). This is cyclically increasing in direction angle (with a positive jump at each integer); ray(t+1)=−ray(t). Away from the jumps its angular derivative is 2/(1+u²)≥1. Therefore consecutive parameter directions are in the same circular order and have angular gap at least their circular parameter gap, including the jumps.

The K hull axis vectors are positive integer scalings by a common denominator of ray(t_i) with
  t_i=(2i+ε_i)/K, ε_i=(i+1)/(4(K+2)²), i=0,...,K−1.
The center construction forms each x by summing certain threshold vectors with successive powers of B=(K+2)^6. At time j (0≤j<K), for each integer threshold between the minimum and maximum X_j of the central words, it uses a rational ray with parameter (j+δ)/K, where δ is its positive threshold index divided by K+2. Since the possible X_j range is less than K+2, this parameter lies strictly between j/K and (j+1)/K. The ray is cleared to an integral vector using its coordinate denominator LCM; all coordinates are nonnegative because the parameter is in [0,1). Thresholds are scanned time-first, then increasing threshold. A center word includes precisely the threshold vectors whose threshold is at most its X_j value.

Write d=K(K+2). Each threshold direction has a rational parameter u/d in (0,1), denominator of each unit-vector component dividing d²+u². The integer vector's norm is therefore at least 1 and less than 2d². The difference y−x for two distinct central words is dominated by its largest differing threshold term. If its power is B^j, the total length of all earlier differing terms is <2d²B^j/(B−1), while the dominant term has length at least B^j. The relative error is less than 1/(8K), since
  (K+2)^4/K³ > 8+K+24/K ≥ 8+2√24>16 .
Consequently the angular deviation from the signed dominant ray is less than 1/(4K). In particular distinct center words yield distinct coordinates. If their last time coordinate X_(K−1) differs, the dominant ray belongs to the last time interval ((K−1)/K,1), with positive sign toward the root with larger last coordinate.

The actual hull vectors in the stock are the axis vectors multiplied by the existing outer scaling
  scale=128 size·rad²,
where size=1+max absolute coordinate of all axis vectors, rad=1+max absolute coordinate of all central points. For K≥4 the center contains at least four different words, hence at least two threshold vectors were used (one threshold could create at most two distinct points). All vectors have nonnegative coordinates, so a word using the second threshold already has some coordinate ≥B, and rad≥B. Any root x in the center shifts a ray from the origin toward an actual hull label by relative vector difference at most
  |x|/(scale |axis|) ≤ √2/(128 rad) ≤ √2/(128B).
Here every integer axis vector is nonzero. Its angular perturbation is thus less than √2/(64B), in particular less than 1/[32(K+2)²]. The angles of antipodal loss/gain events shift by the same bound. The given global projection shear used for integer verification is invertible and preserves the copoint/phase order statements, so it is sufficient to argue in the pre-shear coordinates.

For K=3 the single central point has no threshold variation, equals the origin, and the small case is immediate.

## 3. Odd K: every center root has every odd non-singleton code

At the origin the K hull-label loss directions have parameters t_i. Their gain directions have parameters t_i+1 modulo 2. When K is odd, the corresponding unperturbed numerator positions modulo 2K alternate even and odd. The small ε_i offsets preserve alternation: adjacent parameters have gap at least (1−max ε_i)/K >3/(4K). By §2 the actual direction shifts for any center root preserve the entire event ordering when only the hull labels are used. Therefore the hull-only stock H∪{x} has exactly K copoints at x and each hull label is its own phase class.

Adding the other inner labels only refines phase classes and cannot decrease m_x. Hence every actual center root has all singleton phase classes and m_x≥K. Every odd hull subset of size at least three has at most one selected label per phase and grade at most K, so every inner root accepts **all** N_center such codes. Assign them arbitrarily bijectively to the inner points, assigning the hull labels their singletons separately. This proves the full virtual Hall matching for every odd K.

## 4. Even K: one shared double class and its exact splitting criterion

Write K=2m. At the origin, t_(i+m)−(t_i+1) equals exactly 1/[8(K+2)²] for each i<m. In the first half-period we therefore see losses L_i followed by the gains G_(i+m) from the antipodal paired labels, with all such pairs in increasing i order. In the second half-period the gain G_i precedes the loss L_(i+m), again in increasing i order. There is only one adjacent gain-gain run at the halfway seam and one adjacent loss-loss run at the wrap seam. All other events alternate. The perturbation bound in §2 is less than one-quarter of the smallest antipodal pair separation, hence this hull-only order is identical at every center root. Such a root has m_{H∪{x}}=K−1, and its phase classes are all singleton **except** the fixed double class {H_(K−1),H_0} coming from the wrap loss-run.

With the full center stock restored, each root therefore either keeps this single double class or splits it into two singletons; no other phase grouping is possible by deletion monotonicity. Every root has m_x≥K−1, the largest possible odd hull-subset size. The roots that keep the double class accept every odd non-singleton code except the K−2 triples containing both of these distinguished hull vertices. The reason is that a triple's phase cap is one, whereas any odd size at least five has cap at least two, enough for the sole double class. The fully split roots accept every odd non-singleton code.

Thus in any stock with exactly these hull-only phase properties and h=K even, write M=number of inner roots, B0=2^(K−1)−K, T=number of split roots. There is a full virtual Hall matching iff
  M≤B0 and M−T≤B0−(K−2).
This is exact for the two nested code families just described. In the full central corona M=B0, it suffices and is necessary that T≥K−2. We prove that condition for the explicit coordinates.

A center root x has its double phase split whenever a gain event from another center root lies strictly between the loss events for H_(K−1) and H_0. Equivalently a ray from x toward another center point lies in the open cone opposite this hull edge's angular gap. At the origin that opposite cone starts at the parameter
  t_(K−1)+1 mod 2 = 1−2/K + 1/[4(K+2)²]
and ends at t_0+1≥1 (with the positive angular jump before that ending ray). By §2 the endpoint directions shift very little at x. A positive center-difference ray with highest differing time j=K−1 has dominant parameter in ((K−1)/K,1), separated from the lower endpoint by angular margin greater than 3/(4K) and from the upper endpoint by a margin at least π/2. In the same pre-jump range the first separation follows from the derivative lower bound; the second follows from the jump to directions starting near −x axis while the last-time ray ends before the +y axis. The dominant-ray angular error is <1/(4K), and the hull-direction shifts are <1/[32(K+2)²]. Hence the actual ray lies strictly inside the required opposite cone.

For every center word with a neighbor of larger X_(K−1), the highest differing time is precisely K−1 with this positive ray sign. It follows that every such root is split.

For even K≥6 choose a central word of Hamming weight K−2, with its first and last bits zero and all others one. It is not one of the excluded all-ones-first/all-zeros-first words. Its last coordinate equals K/2−1≥2 (the final bit is zero). Every central weight-two word has X_(K−1)≤1, because q=1 and X_(K−1)=q−w_(K−1). Exactly two of the binom(K,2) weight-two words are excluded (the first two ones or the last two ones). Thus at least binom(K,2)−2≥K−2 distinct roots have a larger-last-coordinate neighbor, and are split.

For K=4 the four center words are 1010,1001,0110,0101 in the original bit order (excluding 0000,1111,1100,0011). The two words with final bit 1 have X_last=0, and either one with final bit 0 has X_last=1, so at least two roots split, which equals K−2.

The necessary split count has now been proved for every even K≥4. To construct the Hall matching, give the K−2 special triples containing the double hull pair to any distinct K−2 split roots. All remaining roots accept every remaining odd non-singleton code, whose count exactly equals the number of remaining roots; assign them bijectively. Hull root singletons are separate. This proves the all-K central corona phase-majority Hall statement.

## 5. Further exact finite controls for the existing larger corona family

Run `node check.js`. This independently ports the actual rational-ray, integer threshold and outer-cluster coordinate generation, including the local short-diagram cells used in `fan_points.py`. It verifies every generated finite bank is GP with K=h and exactly 2^(K−1) labels, computes actual angular copoints and permitted virtual subsets, and verifies a complete matching. For p≡0 at K=3..9 it additionally checks every hull-only phase pattern and split-root lower bound in §4 directly. For parameters p=(1,...,1) at K=6,7, p=(2,...,2) at K=8, and nonuniform examples (0,1,1,0,1), (0,1,2,0,1,1,0), (1,2,2,1,0,1,1,0), the full extremal stock also admits complete virtual Hall matching. These nonzero/nonuniform examples remain finite evidence, not covered by the all-K p≡0 proof.

Exact census and phase summaries are in control.json. No ordinary geometric coordinate or matching claim relies on floating-point numerical feasibility. The broad original ES or general phase Hall conjecture remains open.

