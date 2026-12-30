# A4/A5 continuous logarithmic exact transfer of a true hyperbolic thick shell (asymmetric comparisons)

## Result

Let d>=2 and fix W>=0. For L0>=W+2, the entire closed hyperbolic annulus

    L0 <= d_H(root,p) <= L0+W

admits a continuous injective map into actual nonzero Euclidean points in dimension O_{d,W}(1+L0), sending root comparisons to those from Euclidean zero. Every ordered strict navigation comparison, its negation and exact equality are preserved. In contrast to the equal-shell result, the Euclidean radii here are generally unequal, and the hyperbolic comparisons are genuinely asymmetric. The dimension order Theta_{d,W}(1+L0) is sharp even for arbitrary-radius Euclidean maps. More generally for any 0<L_-<=L_+<2L_-, the construction below bounds dimension by a function of d and the ratio delta_+/delta_- times (1+log(1+1/delta_-)), with exact angular chord scales delta_-,delta_+ defined in Section 2. We do not claim a bound uniform over arbitrary width W or annuli extending to zero.

This is an extension of the preceding A5-sphere-threshold-logarithmic-continuous-transfer, not the unrelated finite full-multipartite optimizer-preserving dimension problem. It uses the same graph-color compression lemma after an affine transfer of actual (not unit-normalized) dot comparisons.

## 1. True directed threshold and affine normalization

Write p=(L,x), x unit direction, u=tanh(L/2) in (0,1). For candidate i and target j the hyperbolic cosine law gives

    d_H(p_i,p_j) < L_j
      iff cosh L_i cosh L_j - sinh L_i sinh L_j x_i·x_j < cosh L_j
      iff x_i·x_j > T_ij = u_i coth L_j = u_i(1+u_j^2)/(2u_j).

All equivalences preserve equality and reverse strict inequality because only positive denominators and strictly increasing cosh on nonnegative distance were used. Define

    z_i = [u_i/(1+u_i^2)] x_i,      q_i = u_i^2/(1+u_i^2).

Then multiplying by the positive product u_i u_j/[(1+u_i^2)(1+u_j^2)] gives EXACTLY

    true directed comparison iff z_i·z_j > q_i/2.

The source/candidate i is on the right, not target j. Notice ||z_i||<=1/2 and 0<q_i<1/2.

A key point: actual Euclidean vectors Y_i, not necessarily unit, satisfy d_E(Y_i,Y_j)<||Y_j|| iff Y_i·Y_j>||Y_i||^2/2. Thus one can shrink the actual dot-comparison scale without requiring unit-normalized direction thresholds. We will set

    A=1/2,   ||Y_i||^2=2A+beta q_i,
    desirable cross dot for distinct neighboring patches = A+beta z_i·z_j,

with beta>0 small but constant for a fixed band. This affine form preserves both ordered comparisons and both possible exact ties.

## 2. Angular scales controlling the full thick band

For L in [L_-,L_+], monotonicity of u=tanh(L/2) and decreasing coth L give

    T_min = u_- coth L_+,
    T_max = u_+ coth L_-.

If L_+<2L_-, then T_max<1 (equivalent to tanh(L_+/2)<tanh L_-). Define positive chord thresholds

    delta_- = sqrt(2(1-T_max)),    delta_+ = sqrt(2(1-T_min)).

Every pair with angular chord distance <delta_- is strictly improving in BOTH directions, uniformly across the band; any pair with a true comparison or exact tie in EITHER direction has chord distance <=delta_+.

For the fixed width statement let L_-=L0, L_+=L0+W, L0>=W+2. For every ordered pair,

    1-T_ij = sinh(L_j-L_i/2)/(sinh L_j cosh(L_i/2)).

Here L_j-L_i/2>=1, L_j>=2. Using (1-e^-2)e^x/2 <=sinh x<=e^x/2 for x>=1, and e^x/2<=cosh x<=e^x for x>=0, gives

    (1-e^-2)e^{-L_i} <= 1-T_ij <= [2/(1-e^-2)]e^{-L_i}.

Consequently delta_+/delta_- <=sqrt(2)/(1-e^-2) exp(W/2), and delta_- is between positive fixed-W multiples of exp(-L0/2). No fixed-width assumption goes into the exact geometric formulas, only into the uniform asymptotic dimension.

## 3. Bounded-degree patch transfer, with specified varying norm

As in the previous sphere packet, choose maximal r/2-separated net of unit directions with r=delta_-/3. Use continuous squared-chord hat weights

    w_k(x)=max(0,r^2-||x-c_k||^2)/sum_l max(0,r^2-||x-c_l||^2).

They depend only on direction, not radius. Join distinct centers when their chord distance <=delta_++2r. The graph has Delta <=(9+12 delta_+/delta_-)^d by disjoint ambient r/4 balls. No isolated patch because the union of open radius-r support balls covers connected S^{d-1}, and any isolated patch's support ball would be disjoint from the others. A single support ball cannot cover S since r<sqrt(2)/3. Active labels at each point form a clique, of size at most M=Delta+1, and any pair with at least one true/tie comparison has every pair of active centers identical or adjacent. Shared active patch implies chord <2r<delta_- and hence strictly true both directions.

Use A=1/2, eta=1/(8Delta), beta=eta/4, baseline b0=A-eta. For each shared edge block define

    V(p)=(sqrt(eta),sqrt(beta) z(p)),  v0(p)=||V(p)||^2=eta+beta||z||^2 <=5eta/4.

Each patch has an incident shared block for every adjacent patch and one private block, all in R^{d+1}. Let

    Loc(p)=sum_{ij graph edge}(w_i(x)+w_j(x))^2 v0(p),
    c(p)^2=[2A+beta q(p)-b0-Loc(p)]/sum_i w_i(x)^2.

As before Loc<=Delta v0<=5/32, so c is positive continuous, and

    c^2<=M(1/2+eta+beta/2)<=M(1/2+1/8+1/64)=41M/64.

The local vector H_k(p) contributes V(p) in each of its incident shared blocks and c(p)e_0 in its private block. Its squared norm <=5/32+41M/64<=M. The uncompressed global feature with first coordinate sqrt(b0) and weighted local sum therefore has the desired squared norm 2A+beta q(p), not one.

Now apply the exact previous block conflict-color/sign-code compression: distinct block labels conflict if they occur in the supports of two identical/adjacent patches. Degree <=2(Delta+1)^2. Proper colors live in mutually orthogonal subspaces; within each color use independent unit sign codes of length O(tau^-2(1+log B)) with all distinct pair inner products of magnitude <=tau=eta/(2M). Tensor with R^{d+1}. This is possible by the same elementary Rademacher Chernoff union bound. Distinct blocks in an individual patch or an adjacent-patch pair are exactly orthogonal. In two nonadjacent patch supports each color appears at most once per support, so Cauchy bounds the entire local inner product in magnitude by tau M=eta/2. The global map Y(p) uses sqrt(b0) and the compressed weighted sum. Pointwise active support is orthogonal across distinct block labels, so the desired varying norm is preserved exactly, and continuity follows from the positive continuous normalization.

For distinct adjacent patch labels k,l the local compressed inner product for p_i,p_j is exactly v_ij=eta+beta z_i·z_j. For k=l it is deg(k)v_ij+c(p_i)c(p_j). Since |z_i·z_j|<=1/4 and beta=eta/4, v_ij>0. For nonadjacent labels it lies in [-eta/2,eta/2].

## 4. Exact directed table, with proportional leakage at every threshold

Fix ordered candidate i and target j. The actual Euclidean source-specific comparison threshold is A+beta q_i/2, by section 1.

For a strict true comparison all active patch pairs are equal or adjacent. Distinct adjacent local dots equal v_ij>eta+beta q_i/2; equal patch local dots are at least v_ij by degree>=1 and positive c. The full dot b0 plus their weighted average strictly exceeds the correct threshold.

If the original directed comparison is a tie, no active patch label can be shared (that would force true both directions), but every active pair is adjacent. The weighted average is exactly v_ij=eta+beta q_i/2, giving the exact source-specific equality. This applies even when the reverse ordered comparison is strict, either true or false.

If the directed comparison is a strict miss, no active patch is shared. Let W' denote the total w_k(x_i)w_l(x_j) weight on adjacent pairs. The precise error law is

    |Y(p_i)·Y(p_j) - [b0+W'*(eta+beta z_i·z_j)]| <= (1-W')eta/2.

Subtract the candidate-specific threshold A+beta q_i/2 and bound from above:

    <= W' beta(z_i·z_j-q_i/2) - (1-W')(eta/2+beta q_i/2) < 0.

Both terms have the required signs, with a strict negative contribution whether W'=0, W'=1 or between. This is the weighted leakage guarantee, not a constant additive uncertainty. It remains safe near either directed threshold; if the reverse direction has a tie or true comparison, then W'=1 and the dot is exact.

The norm itself identifies the radius: q_i=u_i^2/(1+u_i^2) is strictly increasing in L_i>0 and beta>0. If Y(p_i)=Y(p_j), radii therefore agree, and the equality implies both strict improvements (identical nonzero Euclidean point has zero pair distance). All used patch pairs are then identical/adjacent, so their entire used union of different block labels is orthogonal. Select a positive shared-block coefficient as in the prior proof. Its first coordinate sqrt(eta) times this coefficient recovers the coefficient, and the remaining coordinates sqrt(beta) times the same positive coefficient recover z. Equality of z with nonzero u therefore implies equality of x. This proves injection also for same direction at different radii (already distinguished by the norm).

## 5. Dimension and lower bound

The number of net centers is <=(1+4/r)^d. The conflict degree and color count depend only on d,delta_+/delta_-, and the sign-code dimension depends on eta,M and log(number of blocks). Hence the dimension is O_{d,delta_+/delta_-}(1+log(1+1/delta_-)). For thickness W fixed and L0 large as specified, this is O_{d,W}(1+L0).

For the lower bound restrict to any one shell, e.g. L0. On a great circle in the directional sphere choose floor(2pi/alpha) directions separated by at least alpha, where cos alpha=cosh(L0)/(1+cosh(L0)). Neither directed comparison improves. If their Euclidean radii are arbitrary positive, both misses imply their normalized directions have dot <=min(r_i/(2r_j),r_j/(2r_i))<=1/2. Thus normalized image mutual distance>=1; ambient volume packing gives at most 3^D images, yielding D=Omega(log(1/alpha))=Omega(1+L0). This lower requires no continuity. It matches the upper for fixed W, including W=0.

## 6. Exact independent asymmetric physical control

The replay uses rational u=tanh(L/2) parameters and rational unit directions, so the underlying true H comparison is evaluated exactly in rational arithmetic using the cosine-law threshold u_i coth L_j, with coth L_j=(1+u_j^2)/(2u_j). It independently compares that sign to z_i·z_j-q_i/2 for both orientations. The actual Euclidean side uses the desired varying norm and all radical block products evaluated by exact rational outward intervals at 2^-100. The sample includes repeated directions with distinct radii, true asymmetric comparisons and deliberate exact asymmetric ties: for rational directions with dot a, choose u_i=a/coth L_j to attain the directed equality. Opposite signs are checked, not inferred by symmetry.

Six banks, d=3,4 and three true radial bands with u intervals [3/4,7/8], [31/32,63/64], [127/128,255/256], produce 480 physical H points and 420 angular centers. The rational replay uses a slightly enlarged rational-center adjacency radius (an integer multiple of r at least delta_++2r), safely retaining all near/tie guarantees. It constructs the block conflict coloring and uses the exact Walsh-deleted-row test codes of the equal-shell replay (large finite frames to verify nonzero leakage; not claimed to compress these small stocks). Totals: 2,928 blocks, 911,351 code pairs, 408,899 exact conflict orthogonalities, 1,368 direct Walsh sums, 480 exact varying norm checks; 38,016 directed comparisons: 4,364 strict true, 33,634 strict miss, 18 exact ties. Of the 19,008 distinct unordered pairs, 1,890 are mutually true, 16,522 mutually false, 578 strict asymmetric, six one-direction tie/reverse true and twelve one-direction tie/reverse false. The code checks all 19,008 pairwise injectivity certificates, including 78 same-direction different-radius pairs; 630 mixed-weight pairs, 66,150 nonadjacent patch-pair incidences, 5,437 positive and 8,010 negative nonzero leakage cases. All comparisons, threshold-specific equality, injection and proportional leakage certificates pass.

Run node A5-hyperbolic-thick-shell-logarithmic-transfer-replay.js and compare the data JSON. The asymptotic logarithmic code dimension follows the probabilistic sign-code proof, not the finite Walsh dimensions.
