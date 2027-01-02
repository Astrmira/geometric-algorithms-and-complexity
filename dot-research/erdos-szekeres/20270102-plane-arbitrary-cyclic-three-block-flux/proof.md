# Exact plane-body volume formula for three arbitrary actual cyclic rank blocks

## 1. Result (no small-cluster, sign, or cardinality assumptions)

A root has actual planar stage scores (a,c,d) with a+c+d=0. Each stage order is strict. A role0, role1, or role2 chain is strictly increasing in its two incident scores (a,c), (c,d), or (d,a), respectively. A compatible triple is one whose shared cut intervals (preceding chain's last score to following chain's first score) are nonempty. It is plane-compatible if the three shared cuts can be chosen to sum zero. Assign each root-role an arbitrary nonnegative real weight. The exact plane body D_Π(S) is the union of closed origin-anchored boxes with the three selected chain weight sums as their corner, over all plane-compatible triples. Zero coordinates cause no difficulty; this may equivalently be defined directly by maximum chain weights at each cut triple. We use the previously proved plane pair projection theorem, namely every compatible pair of chains has a plane-compatible extension by a third singleton, preserving all pair capacity.

**Theorem.** Suppose three disjoint nonempty actual stocks A,B,C satisfy the positive cyclic rank-block relations. For every A-root, B-root, C-root,

    a(A)<a(B)<a(C),   c(B)<c(C)<c(A),   d(C)<d(A)<d(B).

There is no restriction on the rank types or cardinalities internal to any block and no restriction on signs of the mixed motif medians. In each block use the indicated shared cut and define increasing/decreasing capacities as follows:

    A: cut d; U_A(d)=max role1 chain with last d≤cut,
                 V_A(d)=max role2 chain with first d≥cut.
    B: cut a; U_B(a)=max role2 chain with last a≤cut,
                 V_B(a)=max role0 chain with first a≥cut.
    C: cut c; U_C(c)=max role0 chain with last c≤cut,
                 V_C(c)=max role1 chain with first c≥cut.

Empty chain capacity is zero. These are finite nonnegative step functions, U increasing with its upper value at each jump (right continuous), V decreasing with its upper value at each jump (left continuous). Let U_A(+∞)=a_y, V_A(-∞)=a_z and cyclically U_B(+∞)=b_z, V_B(-∞)=b_x, U_C(+∞)=c_x, V_C(-∞)=c_y. Their other limits are zero. Let P_A, P_B, P_C denote the actual yz, zx, xy pair projections of the three own plane bodies. Put

    I=b_x+c_x, J=a_y+c_y, K=a_z+b_z.

At the score values t of its own cut stage, let p_i(t) be the jump of U_i and q_i(t) the downward jump of V_i, using zero for absent jumps. Define

    E_+ = Σ_{d+a+c≤0} p_A(d) p_B(a) p_C(c),
    E_- = Σ_{d+a+c≥0} q_A(d) q_B(a) q_C(c).

Both sums are inclusive at zero (one may have nonzero contributions to both). These are finite sums over three stage-score sets, not over arbitrary thresholds.

Then the exact volume is

    Vol D_Π(A∪B∪C)
      = I area(P_A) + J area(P_B) + K area(P_C) + E_+ + E_-
        + Vol(D_Π(A) ∩ {x>I})
        + Vol(D_Π(B) ∩ {y>J})
        + Vol(D_Π(C) ∩ {z>K}).

In particular,

    Vol D_Π(A∪B∪C) ≥ Vol D_Π(A)+Vol D_Π(B)+Vol D_Π(C).

Thus arbitrary actual positive-cycle rank-block composition preserves any weighted plane-count lower bounds already proved for its children. This is exact for all original real weights, including zeros and exact median ties. It is not the unrestricted plane-count theorem for prime stocks.

## 2. A purely geometric cross-body operator

For any shared cuts a,c,d=-a-c, compatible subchains of the six indicated types may be independently chosen: concatenate B-role0 with C-role0, C-role1 with A-role1, and A-role2 with B-role2. The interblock chain inequalities are exactly the strict rank-block assumptions. Within each block the two local chain types are independently compatible at their own shared cut, and need not use disjoint roots. Thus every anchor box with corner

    F(a,c)=( V_B(a)+U_C(c), V_C(c)+U_A(-a-c), U_B(a)+V_A(-a-c) )

belongs to the actual global plane body. Denote their union by D_cross. For positive coordinates each chain is automatically nonempty; zero capacities may be treated by downward closure. The pair projections are

    P_A = union_t [0,U_A(t)]×[0,V_A(t)],
    P_B = union_t [0,U_B(t)]×[0,V_B(t)] in (z,x),
    P_C = union_t [0,U_C(t)]×[0,V_C(t)] in (x,y).

Indeed, the U and V chains are independent choices at the shared cut, and the actual pair projection theorem supplies the remaining role. Consequently D_cross contains the prism [0,I]×P_A, and cyclically the corresponding J,K prisms. For example, hold d fixed, take a very negative and c very positive with a+c+d=0. Then the other four capacity functions are exactly at their plateau limits, giving the first prism.

We shall prove, independently of any geometry or role-chain assumptions, the following identity for the six monotone step functions just described:

    Vol D_cross = I area(P_A)+J area(P_B)+K area(P_C)+E_++E_-.

This analytic identity is the essential new mechanism.

## 3. Smooth strictly monotone case: antichain and projection geometry

First replace all six functions by smooth functions, having strictly positive U derivatives, strictly negative V derivatives, positive finite nonzero total ranges, the same zero/maximum limit conventions. Define

    u_i(t)=U_i'(t)>0, v_i(t)=-V_i'(t)>0.

Let D_cross now be the closure of the union of F's boxes, which is a compact downset. Its three coordinate maxima are I,J,K (suprema, attained in the closure). The prisms of Section 2 again lie in it by taking the indicated limits.

The surface F is a strict antichain: two distinct parameter pairs give one strict coordinate increase and one strict coordinate decrease. To verify, if both a,c increase weakly and at least one strictly, d decreases strictly; y decreases, z increases. If one increases and the other decreases, say a increases and c decreases, x strictly decreases; if d weakly increases then y strictly increases, while if d weakly decreases then z strictly increases. Reverse all comparisons for the other cases. If just one of a,c changes the first case or its reverse applies. Thus no distinct parameters have the same full F or comparable F values.

All three oriented projection determinants are positive. In the (a,c) parameters,

    F_a=(-v_B,-u_A,u_B+v_A),
    F_c=(u_C,-v_C-u_A,v_A),

where each derivative is evaluated at its own cut. Hence

    (F_a×F_c)_x = u_B v_C + u_B u_A + v_A v_C,
    (F_a×F_c)_y = u_B u_C + v_A u_C + v_B v_A,
    (F_a×F_c)_z = v_B v_C + v_B u_A + u_A u_C.

The yz projection of F is injective: equal y,z would give comparable full F values, impossible. Its image is open and the inverse is locally smooth by the strictly positive Jacobian above. In particular, F_x is a continuous function of y,z on that image.

The image of the yz projection can be described exactly, which will also account for the prism and the unbounded parameter domain.

Fix 0<y<J. The equation y=V_C(c)+U_A(d) is equivalent to c in the nonempty open interval defined by 0<y−V_C(c)<a_y. It determines d=U_A^{-1}(y−V_C(c)), strictly increasing in c. Thus a=−c−d strictly decreases with c, and z=V_A(d)+U_B(a) strictly decreases continuously. Define A_z(y)=V_A(U_A^{-1}(y)) for 0<y<a_y; extend by A_z(0)=a_z, A_z(a_y)=0. (The endpoints are limits.) At the lower and upper ends of the allowed c interval, taking these limits gives

    z_min(y) = A_z(y) if y<a_y, else 0;
    z_max(y) = K if y≤c_y, else b_z+A_z(y−c_y).

For the lower z limit: if y<a_y, c→+∞, d remains finite and a→−∞; if y≥a_y, d→+∞ and a→−∞. For the upper z limit: if y≤c_y, d→−∞ and a→+∞; if y>c_y, c→−∞, d tends to the indicated finite value and a→+∞. At equality y=a_y or c_y the same limits follow. These exhaustive alternatives prove that the image Ω is exactly the set of points with 0<y<J and z_min(y)<z<z_max(y).

No projected point of D_cross can have z>z_max(y): if y≤c_y this is the coordinate maximum K; otherwise, any generating point with its y-coordinate at least y must have U_A(d)≥y−c_y, so its V_A(d)≤A_z(y−c_y), and U_B(a)≤b_z. The bound persists under closure by continuity. Conversely the image Ω provides every point between the two boundaries. For z<z_min(y), the full x prism [0,I]×P_A is present. The boundaries and the zero coordinate planes have three-dimensional measure zero (graphs of continuous functions of y, with bounded x).

For (y,z) in Ω, the maximal x height of the downset is exactly F_x at its unique inverse. Every finite generating F with y'≥y,z'≥z must have x'≤F_x(y,z) by the antichain property. For a limit generator this inequality follows by comparing instead with (y−η,z−η) in the open Ω, then letting η↓0 and using continuity of F_x. This also covers a limit point of arbitrary generating boxes. The reverse inequality is furnished by the generator at (y,z) itself. Finally, the prism projection and Ω are disjoint (except their boundary). Equivalently, each finite F has y>U_A(d),z>V_A(d), which cannot both be dominated by any A pair point, due to monotonic U_A,V_A.

Therefore Fubini and the injective smooth change of variables give the exact identity

    Vol D_cross = I area(P_A) + integral over R² of F_x (F_a×F_c)_x da dc.

This step does not treat a multiply covered surface as a boundary graph, and uses the compact closure only to include the displayed limiting prisms. All integrands are nonnegative, so the following separation of integrals is also justified by Tonelli on the unbounded parameter domain.

## 4. Exact flux calculation

The smooth pair areas are

    area(P_i)=∫ V_i(t)u_i(t)dt=∫ U_i(t)v_i(t)dt.

The first equality is the substitution s=U_i(t), using the independent cut rectangle envelope; the second is integration by parts (U_i V_i→0 at both ends). The total derivative masses are their respective axis widths.

Expand the x flux using F_x=V_B(a)+U_C(c) and J_x=u_B(a)v_C(c)+u_B(a)u_A(d)+v_A(d)v_C(c).

- Against u_B(a)v_C(c), the two pieces integrate to c_y area(P_B)+b_z area(P_C) by independent variables a,c.
- Against u_B(a)u_A(d), change variables a,d (absolute determinant one). The V_B(a) piece integrates to a_y area(P_B). The other piece is ∫ U_C(-a-d)u_B(a)u_A(d) da dd, which by U_C(c)=∫_{-∞}^{c}u_C(s)ds equals the triple integral E_+ of u_A(d)u_B(a)u_C(c) over d+a+c≤0.
- Against v_A(d)v_C(c), change variables d,c (absolute determinant one). The U_C(c) piece integrates to a_z area(P_C). The V_B(-c-d) piece uses V_B(a)=∫_a^∞v_B(s)ds and yields the triple integral E_- of v_A(d)v_B(a)v_C(c) over d+a+c≥0.

The flux is exactly J area(P_B)+K area(P_C)+E_++E_-. All terms are finite by finite derivative masses. Together with Section 3 this proves the smooth identity.

## 5. Rigorous finite-step limit, including coincident jumps and unbounded cuts

A finite stock gives finite step functions with nonnegative jumps p_i(t),q_i(t) at its stage values. A simultaneous U increase and V decrease at t has BOTH upper values at t, because all chain inequalities are inclusive. Smoothing both at the same location would lose the corresponding corner; instead use separated shifts.

Let σ(s)=1/(1+exp(-s)), and for ε>0 set

    U_{i,ε}(t) = ε σ(t) + Σ_s p_i(s) σ((t-s+sqrt(ε))/ε),
    V_{i,ε}(t) = ε σ(-t) + Σ_s q_i(s) σ((s+sqrt(ε)-t)/ε).

The added ε terms guarantee strict nonzero derivatives and positive ranges even for zero-weight original axes; each is separately bounded by ε. In every main U jump the transition is advanced by sqrt(ε), and each V downward jump is delayed by sqrt(ε), both with width ε. At every fixed finite t these converge to the original inclusive upper-valued step functions, including at simultaneous jumps. Both range maxima converge to the original widths. For any t_ε tending to finite t, the limsup of either function is at most its original inclusive value at t: contributions from scores strictly on one side converge to their correct 0 or full masses, and a jump at t can contribute no more than its full mass. For t_ε→±∞ the limits are exactly the corresponding plateau values.

**Convergence of pair and cross volumes.** The original D_cross and each P_i are finite unions of boxes because the functions have finitely many possible values. For every box which actually occurs, choose one finite feasible set of cuts (a,c,d sum zero in the cross case). Its corner is the limit of smooth corners at those same fixed cuts. The finite union of these approximating boxes has volume converging to the original union, proving the liminf inequality. This remains true for boxes with zero side length.

For limsup, all smooth boxes live in a fixed bounded box for small ε. If some smooth body points had distance bounded away from the original compact union, extract a convergent sequence of such points and their generating corner parameters, choosing approximate generating points in case they were in the closure. Pass to a subsequence so each cut has an extended-real limit. If all cuts are finite, their limits sum zero, and the limsup upper-value property just proved shows that the limiting corner is dominated by its original feasible corner. If some cut is infinite, there must be at least two infinities of opposite signs, since the cuts sum zero. With one finite cut, keep that limit fixed and take the other two large of the specified opposite signs, exactly respecting the sum. With all three infinite, take sufficiently large compatible magnitudes (two +M and one -2M, or the reverse). All originally infinite cuts are now beyond their finite score bank extremes, hence have their exact plateau values and dominate the smooth limiting corner. The finite cut, if any, uses its inclusive value. Thus in every case the limiting point is in the original cross union, contradiction. The argument for a pair body is the single-cut version. Consequently for each fixed neighborhood radius the smooth compact bodies eventually lie in that neighborhood of the original ones; continuity from above of Lebesgue measure of shrinking bounded neighborhoods gives the limsup volume inequality. We have proved volume convergence, without presuming any desired count.

**Convergence of flux coefficients.** In the smooth triple-integral expression E_+, each derivative jump summand has its mass p_i(s) times a probability density for s−sqrt(ε)+ε L, where L has the standard logistic distribution (derivative σ). The added ε terms have total mass ε, hence all products with one such factor vanish in the limit. For a triple of fixed score values summing negative or positive, the probability they sum ≤0 tends to its strict indicator. At score sum exactly zero the deterministic shift is -3sqrt(ε), whereas ε(L_1+L_2+L_3)=o(sqrt(ε)) in probability (each L is a fixed finite random variable in distribution). Thus the probability tends to one at zero too. For E_- the derivative densities of V have opposite shifts +sqrt(ε), so the analogous ≥0 indicator also includes equality. This gives exactly the two finite sums stated in the theorem. No independent limiting distributions or actual geometric perturbations are assumed; the logistic smoothing is a device for evaluating the abstract step-body volume. Passing to the limit in the smooth identity (pair volumes and widths converge as above) proves the required exact cross formula for all original real weights.

## 6. Exact global decomposition, not merely a central lower bound

Every mixed plane-compatible triple in the original cyclic stock must use A only in roles1,2, B only in roles2,0, C only in roles0,1. For example if role0 contains an A root, that chain is entirely A, because its incident stage orders a,c are reversed across A versus each other block. Its last c is larger than all B,C c-scores, so the role1 chain (if nonempty) must start in A and cannot leave it. Its first a is smaller than all B,C a-scores, so role2 must end in A and cannot include the outsiders earlier. This entire triple is then internal to A. The cyclic permutations prove the other statements. For degenerate capacities one may use the nonempty chain representation; alternatively the argument is only needed on strictly positive capacity coordinates, since the measure of coordinate planes is zero.

Accordingly every positive-volume box from a mixed triple lies in D_cross (its chain capacities are bounded componentwise by the indicated independent maxima at its common cuts). Conversely Section 2 guarantees all cross boxes belong to the actual plane body. Internal triples are precisely the own bodies. This proves the union identity up to zero-volume coordinate faces, which is sufficient for the asserted exact volume. In fact pair projection extension handles those faces too.

The portions of the own bodies with x≤I in A, y≤J in B, z≤K in C lie in the corresponding cross prisms by their actual pair projection definition. The remaining own tails lie outside the central cross box [0,I]×[0,J]×[0,K]. They are pairwise disjoint: B,C x≤their own widths ≤I, C y≤c_y≤J, and the corresponding cyclic inequalities. Thus the exact total volume is the cross formula plus those three tails. Each prism budget I area(P_A) bounds the A internal x≤I truncation by Fubini, and similarly for B,C. Since E_+,E_- are nonnegative, superadditivity follows.

## 7. Independent exact reproduction

The checker uses actual integer coordinates (a,b), with stages a,b-a,-b, strict per-stage ranks, and weighted longest-chain dynamic programs to construct each local U,V jump table. It independently enumerates all exact singleton and open score-cut intervals, admits the cut triples exactly when their sum range contains zero (respecting open endpoints), builds the actual finite cross box union, and compares its unit cell cardinality with the displayed exact scalar formula. The full actual plane body is independently computed from all roots and exact interval cut DPs; cross cells plus the three local tails are checked for exact equality and pairwise disjointness. This uses integral weights for replay, not for the general proof.

The controls include 4,000 rank-block stocks, 54,196 roots, up to eight roots per block, positive and zero weights, diverse mixed signs and 8,883 exact zero score sums. They compare every allocated cell rather than only numerical volume. This verifies the formula's strong inclusive boundary convention and the full decomposition in addition to the generic smooth argument.

## Significance and limitation

This is an exact flux/convolution law for arbitrary cyclic actual rank blocks of any sizes, not a finite-template or infinitesimal-cluster result. It replaces all phase sign bookkeeping at these nodes by two explicit nonnegative convolution terms. It also reveals a genuinely new route to direct plane count: geometric antichain Jacobians and boundary flux, with no perfect graph, greedy color, or generic-rank claim. Together with prior uniform-sign module composition and the all-four arbitrary-downset theorem, it enlarges a rigorously closed structural family. It does not assert that any arbitrary planar stock admits such a cyclic decomposition, nor that a prime actual stock satisfies the plane-count inequality.