# Target-free native near-integral acquisition by rational tight-frame secant LP relaxations: measured effective-width contraction and conditional exact quasipolynomial decision

Frozen 2026-12-28. C3. Pure theorem integrating the new target-free high-girth fractional variance rounding threshold with exact LP cells, not a generic convex maximization algorithm. Distinct from Graph's integer-measurement cell endpoint exclusion/residual backend and NAV's near-output spectral nets; these adjacent techniques credited. No raw run.

## 1. Actual affine box, energy, and rational frame bank

Let A be the actual square cubic binary incidence matrix and Q_box={x:Ax=1, 0<=x<=1}. This is a nonempty compact rational polytope (uniform 1/3 is feasible). Work in the centered actual homogeneous direction h=x-(1/3)1 in K=ker_R A with rational orthogonal projector P_K. Summing actual row equations gives sum_i x_i=N/3. Therefore

    ||h||_2^2 = ||x||_2^2-N/9 <= 2N/9,
    E(x)=sum_i x_i(1-x_i)=2N/9-||h||_2^2.

A true Boolean exact target has E=0. Conversely the previously proved target-free high-girth rounding theorem shows every x in this ACTUAL real box with

    E(x) < tau_g,
    tau_g=max{ (2/9)(3*2^k-2), (2^j-1)/2 },
    k=floor((g-1)/4), j=floor((g+1)/4),

nearest-Boolean rounds to a true exact-one word (g is actual incidence girth). Recall the proof: row variance f_i=x_i(1-x_i)=x_i x_j+x_i x_k is a nonnegative row triangle-cone vector; local tree growth implies the first bound guarantees every fractional distance <1/3, and any wrong rounded row has variance sum >=1/2 and row-rooted growth gives the second bound. No hidden target premise. The threshold is rational and positive; for a simple cubic bipartite graph g>=4, and tau_g>=1/2. Any stronger separately verified exact rounding threshold can replace it.

Use a measured finite bank of rational weighted tight frames for K. Each frame F consists of finitely many rational vectors a_{F,l} in K and positive rational weights w_{F,l}, with the verifiable matrix identity

    sum_l w_{F,l} a_{F,l} a_{F,l}^T = P_K.

Frames may be redundant; no independence, orthogonality or equal norm is assumed. Each vector/weight is explicitly supplied or mechanically constructed and identity checked exactly. At least one frame is required. The ordinary actual coordinate frame is always available: a_i=P_K e_i, w_i=1, sum_i a_i a_i^T=P_K^2=P_K. A rational orthogonal basis q_l gives another frame a_l=q_l,w_l=1/||q_l||^2; exact rational Gram-Schmidt without normalizing by irrational square roots suffices. Other polynomial-size measured frame banks may be supplied. We assume the total bank size and bit lengths polynomial in native input size for the complexity conclusion.

For h in K define actual rational linear measurements z_{F,l}=a_{F,l} dot h. The tight-frame identity gives

    ||h||_2^2 = sum_l w_{F,l} z_{F,l}^2

for every frame, even redundant ones. Taking the trace of the frame identity gives sum_l w_{F,l}||a_{F,l}||_2^2=d where d=dim K. Consequently no spurious extra total energy or initial width inflation is caused by redundancy.

## 2. Exact secant lower relaxation on any rational affine box cell

A cell Q is Q_box intersected with finitely many rational affine measurement bounds. The root is Q_box itself. If Q is empty (exact linear feasibility), it has no true target. Otherwise it is compact, and for every measurement in every frame compute its exact LP bounds

    l_{F,l}=min_{x in Q} z_{F,l},
    u_{F,l}=max_{x in Q} z_{F,l}.

The numbers are rational, finite and attained; l may equal u. Let the normalized squared width potential of frame F be

    Phi_F(Q)=sum_l w_{F,l} (u_{F,l}-l_{F,l})^2.

For z in [l,u], convex square is bounded above by the secant

    z^2 <= (l+u) z-lu,

with exact nonnegative slack (z-l)(u-z) and slack at most (u-l)^2/4. This equality also holds trivially for a zero-width interval. Thus the affine function

    L_F(x)=2N/9-sum_l w_{F,l}[(l_{F,l}+u_{F,l}) z_{F,l}
                                           -l_{F,l}u_{F,l}]

is a valid lower bound on E over Q, and for every x in the cell

    0 <= E(x)-L_F(x) <= Phi_F(Q)/4.                       (1)

This is a standard convex-square secant bound applied to the exact native centered kernel measurements. It is not merely endpoint exclusion on physical coordinate intervals; general rational measurement directions and redundant frames are permitted.

Strengthen the lower relaxation by using all frames simultaneously: solve the ordinary rational LP

    minimize b
    subject to x in Q, b>=L_F(x) for EVERY frame F.

There is an optimum (compact x set and finite continuous maximum of affine lower bounds); let (x_hat,b_hat) be any exact optimum. Its scalar objective is min_{x in Q} max_F L_F(x), a rigorous lower bound on min_Q E.

* If b_hat>0, Q contains no Boolean exact target: every such target has E=0 and all L_F<=0, so would supply a feasible b=0.
* If x_hat has actual energy E(x_hat)<tau_g, apply the target-free exact rounding theorem, then verify every original row and integer bit. This yields actual global YES (the rounded target need not remain in this cell, which is irrelevant to a global affirmative answer).
* Otherwise, if the measured width Phi(Q)=min_F Phi_F(Q) satisfies Phi(Q)<4 tau_g, the cell is ALREADY decisive. Indeed if a true target existed then b_hat<=0, and (1) for a frame attaining the minimum would give E(x_hat)<=L_F(x_hat)+Phi_F/4<=b_hat+Phi(Q)/4<tau_g, which forces exact rounding. Equivalently when Phi(Q)<4 tau_g, every nonempty cell either has positive lower optimum and is rejected, or yields an exact word by the above LP optimizer. No residual integer or affine rank enumeration is needed at such a leaf.
* With b_hat<=0, E(x_hat)>=tau_g and Phi(Q)>=4 tau_g, the cell remains OPEN. No infeasibility inference from these failures alone.

All energy evaluations are exact rational squared norms of the genuinely feasible actual x_hat. A TRUE target is only used for completeness of the lower/early-leaf logic; the algorithm does not know it. The secant min objective can be negative; it is not an exact concave minimization and its failure is not interpreted as NO. At a root with K=0 (uniform point fixed), the frame identity allows zero vectors, Phi=0, and the lower objective immediately gives the true positive energy for N>0, so no special difficulty.

## 3. Adaptive frame and widest-interval splitting: exact measured contraction

For an OPEN cell Q, choose a frame F attaining the smallest width potential Phi(Q) (ties may choose the smallest effective rank). Since Phi(Q)>0, define its measured effective width rank

    R_F(Q)=Phi_F(Q)/max_l [ w_{F,l}(u_{F,l}-l_{F,l})^2 ].

It lies between 1 and the number of nonzero-width measurements in that frame, but need not be an integer or the linear frame rank. Choose a measurement attaining that maximum, with interval [l,u] of positive width. Split the actual cell into the two closed cells cut at its rational midpoint:

    Q_- = Q intersect { z <= (l+u)/2 },
    Q_+ = Q intersect { z >= (l+u)/2 }.

They cover Q exactly, overlapping at the midpoint if occupied. Recompute all exact LP intervals on each NONEMPTY child. Every measurement interval can only narrow on a subset of the cell. In the chosen frame the split measurement has width at most half its prior width on either child, while all other widths in that frame are nonincreasing. Therefore

    Phi_F(Q_child)
      <= Phi_F(Q) - (3/4) max_l [w_{F,l}(u_{F,l}-l_{F,l})^2]
       = (1-3/(4R_F(Q))) Phi(Q).

The child's MINIMUM potential over the entire frame bank is at most its potential in this same parent frame, so

    Phi(Q_child) <= (1-3/(4R_F(Q))) Phi(Q).                (2)

This holds even if a completely different frame is best on the next cell. There is no need for a common winner throughout the recursion. Redundant frame measurements cause no problem: LP intervals all restrict under either child, and only the chosen weighted term needs the guaranteed factor-four shrink. This is an exact deterministic measurable contraction, not an approximate geometry heuristic.

For a stipulated measured cap R_max>=1, suppose EVERY visited OPEN cell has a frame attaining the minimum with R_F(Q)<=R_max. Use that frame and split as above. If the measured condition fails, that cell may be left UNKNOWN or handled by another certified solver; it cannot be silently discarded in a NO proof.

## 4. Uniform depth and conditional exact complexity

At the root, |z_{F,l}| <= ||a_{F,l}|| sqrt(2N/9) for any feasible x by the physical centered norm. Therefore

    Phi_F(Q_box) <= (8N/9) sum_l w_{F,l} ||a_{F,l}||^2
                  = (8N/9) d <= (8/9) N^2.

This bound holds regardless of frame redundancy. For any branch of nonempty open descendants under the uniform measured cap, (2) and 1-a<=exp(-a) give

    Phi(Q_depth) <= (8/9)N^2 exp( -3 depth/(4R_max) ).

Since tau_g>=1/2, after O(R_max ln N) steps it is strictly less than 4 tau_g. E.g. take any integer depth larger than (4R_max/3) max(0,ln((8N^2/9)/(4 tau_g))) plus one to ensure strictness. At this point the secant LP/rounding rule is decisive by Section 2. This depth bound is uniform on YES and NO open cells, not merely along one branch having a target. Empty or positive-lower-bound cells can terminate earlier. Each split has exactly two closed children, hence the number of visited cells is at most 2^{O(R_max log N)}. Every cell operation consists of a polynomial number of ordinary rational LPs (linear bounds on all frame measurements, one simultaneous lower LP, exact feasibility and evaluation as needed).

If all OPEN cells along all explored branches satisfy the cap, the procedure therefore decides the actual native exact-one problem exactly on this measured class. A true target is contained in at least one child at every split until affirmative rounding or a decisive terminal; it cannot be rejected by any valid lower bound. On NO every branch is infeasible or rejected/decisively fails true feasibility, and no affirmative result can be returned because of original physical row verification. If some required branch is UNKNOWN, global NO may not be reported absent another certified method disposing of it. The running-time consequence is deterministic

    N^{O(R_max)} poly(native input and frame precision)

with the rational arithmetic justification in Section 5. In particular measured R_max=O(log N) gives N^{O(log N)}, and constant R_max gives polynomial time. No generic bound on R_max is established. A favorable effective-width rank only on the target's branch is insufficient for a complete conditional NO/complexity theorem.

This is a genuine target-free near-integral acquisition mechanism on the measured class: rather than reconstructing all uncertain variables or assuming a target-near reference, its finite cells and affine secant optimizer guarantee a feasible fractional point of energy below the high-girth exact-rounding threshold if the cell contains a true target and its width potential has decayed enough.

## 5. Exact bit complexity through adaptive rational midpoint levels

The frame vectors and weights are fixed rational inputs of polynomial bit length, with a polynomial total count. The root equality Ax=1 and box constraints are rational; all split normal vectors come from the FIXED frame bank (possibly sign-reversed). This fixed finite coefficient set is important. Clear its denominators once so the available constraint coefficient rows in x variables are integers with bit length polynomial in the input; also include fixed constants from h centering by 1/3 and all objective measurement-vector denominators. The common scaling can be taken as a product of the fixed denominators; since there are polynomially many input entries, its bit length is still polynomial. Let D_fixed denote a sufficiently large fixed common denominator.

Only the affine right-hand sides of split constraints change from cell to cell. In a nonempty bounded rational cell, each linear measurement bound is achieved at a vertex. Even when the cell is lower-dimensional, a vertex is determined by N independent active constraints including appropriate equalities; exact rational LP returns the optimal value of such a basic solution. The determinant of any nonsingular N by N submatrix of the fixed cleared coefficient set has bit length polynomial in the input by Hadamard. Maintain along each root-to-leaf path a common denominator D_path divisible by the denominators of all current scaled right-hand sides and the fixed denominators. By Cramer's rule, every such vertex coordinate has a denominator dividing D_path times the absolute determinant of its basis coefficient matrix. The corresponding measurement value z=a dot (x-1/3) additionally introduces only a divisor of a fixed denominator.

For one new midpoint cut, the selected lower and upper measurement bounds each arise from some vertex basis (not necessarily the same). The new rational midpoint and its centered-to-x offset therefore have a denominator dividing D_path times the product of the two basis determinants, the fixed denominator factors, and 2. Store any such common multiple as an upper arithmetic bound for all prior/new RHS values along this child path. Its logarithmic size increases by only a polynomial amount PER DEPTH, rather than squaring the previous bit length; using a common D_path accounts for shared denominator factors. Measurement values are bounded on the original compact box (frame coefficient norms of polynomial bit length), so their numerators also have polynomial bit length along polynomial depth.

The proposed depth is O(R_max log N), in particular polynomial in input size for the measured caps of interest (including O(log N)). Therefore all child polytope coefficients, LP values and secant slopes/intercepts have polynomial bit length throughout. The lower-bound LP uses one additional variable b and rational secant coefficients formed from these bounds; its bit lengths are polynomial and its optimum is exact by standard rational LP. Its optimum is NOT used as a future measurement constraint, so it does not introduce new evolving coefficient rows in the cell system. Exact rational arithmetic, rational projection/frame identity checks, and graph girth computation by polynomial graph search all fit the stated complexity. This proof does not assume exact solutions of a numerical SDP.

## 6. Scope and provenance

Classical secant linear relaxation of a convex square and interval branching are standard global-optimization tools; the new native integration is the true physical fractional variance gap, adaptive tight-frame measurement width potential, and exact target-free early rounding. Graph's exact endpoint-exclusion / integer cell closures are adjacent but distinct: here cells may have large erased nullity and need only shrink an energy width certificate, not determine every unknown bit separately. NAV's rational spectral nets for actual near output are also adjacent, but no supplied low-rank target approximation or suspected noise law is used by this cell LP algorithm.

The measured effective rank may be large, and choosing a favorable bank or proving the uniform small effective-width cap on all unresolved cells is open in general. The established high-girth threshold alone does not guarantee an optimizer or small caps, so there is no generic QP/BPP claim. No raw experiment or new carrier, and no ETH assumption.
