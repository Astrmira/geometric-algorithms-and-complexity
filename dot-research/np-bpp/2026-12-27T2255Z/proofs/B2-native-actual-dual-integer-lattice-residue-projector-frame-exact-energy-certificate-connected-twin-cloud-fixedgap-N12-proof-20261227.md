# Dual integer lattice residue frames, actual coordinate energy gap, and connected physical twin-cloud NO family

**Scope.** Target-free lower certificates on a verified actual integer affine lattice (not an unrestricted physical near lower), plus a two-sided gap-preserving physical twin-column cloud construction for positive proper cubic native incidence. A strict connected physical fixed-gap NO family has linearly large integer kernel dimension, feasible integer Ax=1, and a one-dimensional dual residue certificate of no exact binary target. This carrier has SHORT physical cycles, not high-girth B2. Random expansion existence is proved; no raw stock search or large experiment. Nothing gives a universally favorable dual frame, general approximate CVP algorithm, or NP inclusion.

Credit: classical dual lattice/coset distance and PSD frame bounds, exact normal forms, prior actual positive coordinate energy/physical clamping, prior native N12 analytic NO and physical identical-column clouds. B4/NAV confirmed distinct from their source upper-energy projector frames and finite-group variance. Expansion proof below independent elementary permutation argument, related earlier cubic/block expansion methods. This is a measured mathematical certificate and actual gap transfer, not generic complexity breakthrough.

## 1. True dual lattice residue norm bound

In actual positive proper cubic 3-regular incidence, N rows/N materials, integer chart Ax=1 has physical sum N/3. For any verified target-safe nonempty integer affine lattice L=a+B Z^d inside Ax=1, with genuine exact homogeneous integer basis B, let K=span_R B, G=B^T B (positive definite), μ=(1/3)1 and c its exact rational orthogonal projection to a+K. Write C_0=||c−μ||² and z_*=(B^T B)^{-1}B^T(μ−a). Then physical integer excess

    E(x)=Σ_v x_v(x_v−1)= C_0+||x−c||²−2N/9

is even nonnegative integer, and zero iff actual exact binary native word. Positive E≤e gives legal physical absolute row-count defect U≤3e by the earlier actual integer coordinate clamping/trim: displacement≤E/2, actual degree3 charge and at most that many trim flips. No near word assumption. Integer feasibility and full physical lattice basis by HNF/SNF or exact parametrization; do not use arbitrary scaled rational subspace bases lacking saturation or current subgroup verification.

A **dual witness** is a rational vector q∈K satisfying B^T q=m∈Z^d, i.e. evaluates integrally on the genuine homogeneous integer lattice. Can acquire mechanically from any integer m by q=B G^{-1}m (exact). For any actual integer x=a+B z in chart,

    q^T(x−c)= m^T z − q^T(c−a).

Therefore |q^T(x−c)|≥δ_q := dist(q^T(c−a),Z), a true exact rational distance to nearest integer. The fixed affine offset is essential. Arbitrary real kernel vector or dual of an unverified proper sublattice is insufficient. In particular if q=0 then δ_q=0 and no contribution.

For any finite verified dual bank q_j and nonnegative rational weights λ_j satisfying

    Σ_j λ_j q_j q_j^T ≼ I on K,

we obtain by quadratic evaluation at r=x−c∈K

    ||x−c||² ≥ Σ_j λ_j (q_j^T r)^2 ≥ Σ_j λ_j δ_j^2.

Equivalently, with m_j=B^T q_j, the PSD resource inequality is the finite exact rational d×d test

    G − Σ_j λ_j m_j m_j^T ≽ 0.

This is equivalent by substituting r=B t for all real t, not requiring a floating projector eigensolve. Verify exactly using rational symmetric congruence/LDL or exact principal pivot PSD test; e.g. positive pivot Schur complement, zero pivot requires its entire remaining row zero (otherwise a 2×2 indefinite submatrix), negative pivot rejects. Rational Schur complements are ratios of finite minors of the rational matrix, with polynomial bit complexity in its encoding by exact elimination. Thus the lower certificate

    min_{x∈L} E(x) ≥ C_0 + Σ λ_j δ_j^2 − 2N/9

is rigorous. Round the RHS up to even integer if useful. If >0 then no exact target in a complete target-safe chart. If a verified integer candidate has E equal to this rounded lower bound, it certifies exact minimum lattice excess. For general near physical optimum it is not a lower bound (near physical word may violate Ax=1 or target-necessary added constraints).

One may mechanically build a finite dual bank from dual basis directions and bounded short integer combinations m, or from actual physical/derived readouts (project onto K if their evaluations integral on the genuine lattice). Optimize λ by SDP if desired, but only a returned rational λ with the exact PSD check is accepted. This does not require claiming an exact SDP optimum. A trivial explicit feasible choice is common λ=1/(Σ ||q_j||²) for nonzero sum, since PSD operator largest eigenvalue≤trace. More adaptive rational weights may come from a verified PSD packing. Bound λ_j≤1/||q_j||² for nonzero q, so finite optimization well-defined. A favorable bound is not guaranteed; even all δ zero on a particular dual bank need not mean a target exists.

## 2. Joint dual subspace residue profiles and exact packing

The one-functional nearest-integer distance may miss linked actual congruences. Let Q be an N×t matrix of independent verified dual columns, all in K, M=B^T Q integral, D=Q^T Q rational SPD. For r=x−c,

    Q^T r = M^T z − v,       v=Q^T(c−a).

The possible integer profiles u=M^T z constitute the actual column subgroup W=M^T Z^d⊂Z^t, computable by HNF; if one relaxes to all Z^t, result is still a safe possibly weaker lower. The orthogonal projection of r onto span Q is Q D^{-1} Q^T r, with squared norm (u−v)^T D^{-1}(u−v). Define any verified lower ℓ_Q≤ min_{u∈W}(u−v)^T D^{-1}(u−v). In particular exact joint minimum can be obtained by finite enumeration when t/profile widths measured small: u=0 feasible gives upper R_0=v^T D^{-1}v. Every improving candidate obeys |u_i−v_i|≤sqrt(R_0 D_ii) by Cauchy in norm D^{-1}. Enumerate integers in these bounded intervals, exact HNF membership in W, exact rational objective. Range may be huge; no generic poly bound, and any certified weaker lower may be used instead. This joint block can retain nonprimitive profile image W even when separate scalar residues happen to be integer near the center. No assumption that all actual profile coordinates independently select their nearest integer.

For a bank Q_j, let D_j, M_j as above, and any verified ℓ_j. Nonnegative rational λ_j with exact

    G − Σ_j λ_j M_j D_j^{-1} M_j^T ≽ 0

is equivalent to packing the actual orthogonal subspace projectors P_j=Q_j D_j^{-1} Q_j^T under I_K. Hence

    ||x−c||² ≥ Σ_j λ_j ||P_j(x−c)||² ≥ Σ_j λ_j ℓ_j.

Add C_0 and subtract2N/9 as in §1, exact even-integer rounding and candidate comparison. Scalar residue frame is special case with rescaled weights. If subspaces orthogonal, all λ=1 feasible; overlaps must satisfy resource bound, not summing arbitrary local residue lower bounds. No general exact decomposability of actual integer profile choices.

## 3. Native coordinate CVP gap transfer, not a solver

If a native instance is YES, a physical 0/1 Ax=1 target has E=0 and squared distance exactly R_base=2N/9 from μ, and retained in every verified target-safe affine chart. For NO with legal physical count defect OPT_U≥ε N, every integer Ax=1 point clamps/legally trims to U≤3E. Hence E≥ε N/3 and any nonempty actual integer chart has squared closest distance at least

    2N/9 + ε N/3 = (2N/9)(1+3ε/2).

If integer chart empty, exact NO already. This is a genuine two-sided PROMISE transfer to a closest-vector norm gap on actual physical integer coordinates, for this physical objective. A hypothetical algorithm producing an affine lattice point approximate nearest distance by factor κ<sqrt(1+3ε/2) would distinguish the fixed-gap promise (compare its squared distance to NO threshold; exact integer feasibility handled first). Or additive squared-distance error < ε N/3 suffices. No such universal CVP approximation is supplied; this is not a new hardness theorem about unrestricted CVP, and requires actual native gap hypothesis. A positive small integer excess always gives actual near word; an individual lower certificate §1 pertains to integer lattice only.

## 4. Connected strict high-dimensional actual integer-feasible NO, one dual residue direction

Use preceding actual N12 proper connected cubic analytic NO (same physical rows):
- A_1,...,A_4, B_1,...,B_6, C_1,C_2.
- R1 rows (A_u,A_v,B_i) with K4 edge sequence 12,23,13,14,34,24.
- R2 rows (B_i,B_{i+1},C_1) i=1,2,3 and C_2 i=4,5,6, cyclic B_7=B_1.
Every material degree3, proper distinct, connected. Verified full real/integer chart A_l=a, B_i=1−2a, C_j=4a−1; integer a∈Z, no binary since a=0 forces C=−1 and a=1 forces B=−1. See frozen actual coordinate lattice N12 proof for direct elimination. Primitive homogeneous direction k=(1^4,−2^6,4^2), squared norm60. Integer a=0 particular valid.

For any positive integer K, replace each of these twelve aggregate materials by its own connected twin-column cloud: 3K physical singleton nodes (each gets 2 pair incidences and 1 exterior occurrence), 2K pair nodes (each has two actual physical materials and 3 pair rows). Use connected simple (3,2)-bipartite graph H per cloud (left pair nodes, right singleton nodes, degree3 and2). Each edge gives actual row (pair u,v, singleton w). Exterior consists of K copies of every original twelve rows, assigning distinct singleton to each actual occurrence (3K per aggregate material). All expanded rows proper distinct, every physical material degree3, incidence connected; 12*(3K+4K)=N=84K materials, pair rows 12*6K=72K, exterior 12K, total84K rows. Internal pair rows force all singleton values in one cloud equal original aggregate scalar x_v and pair sums 1−x_v. Exterior equations impose exact original twelve equations. Conversely any original integer aggregate solution and independent integer pair splits lift; hence expansion preserves exact Boolean feasibility and actual full integer parametrization. It is integer-feasible at a=0 with each pair split arbitrary integers summing to1−aggregate.

Take physical integer direction basis of 24K actual pair anti vectors U=e_u−e_v (orthogonal), plus global g lifting aggregate scalar direction k to every singleton, and to one pair member with derivative −k_v, other zero. This is verified saturated integer basis by exact scalar/split parametrization. Full physical dimension 24K+1=Θ(N). Project g off the anti bank, obtaining g' with derivative k_v on singleton copies of old root v, −k_v/2 on each member of its pairs. Therefore

    ||g'||² = Σ_v (3K + K) k_v² = 4K·60=240K.

Define true physical dual q=g'/240K. It is orthogonal to every U column and evaluates on global g as1. Thus B^T q=(0,...,0,1) integral. With integer particular at scalar a=0, the actual uniform real center μ corresponds to scalar a=1/3 and real pair split giving both members1/3, so q·(μ−particular)=1/3 exactly, C_0=0. Residue δ=1/3. Choose λ=240K. Then λ q q^T is precisely rank-one orthogonal projector onto span g' (norm check), hence PSD feasible. Dual frame lower gives

    ||x−μ||² ≥ 240K/9 = 80K/3 > 2N/9 =56K/3,
    E(x) ≥ 8K.

This single actual dual certificate proves exact NO on arbitrarily high-dimensional connected proper cubic physical instances where integer Ax=1 succeeds. It needs no search over scalar or all private splits. It does not rely on knowing an exact binary target (there is none). The natural full Gram offdiagonal sign gauge can choose anti orientation to make cross nonpositive, but row sum for an anti column with |k_v|=4 is 2−4<0; thus the fixed-basis simple obtuse test there fails. No claim excluding alternative bases or other exact methods.

An exact min lattice E can also be checked analytically here. For scalar a=0, aggregate A=0,B=1,C=−1. Balanced pair splits minimize squared coordinate norm conditional on aggregate. For each old variable value v the contribution is 3K v² +2K φ_2(1−v), with φ_2 balanced integer sum squared norm from previous twin-cloud proof. For v=0 contribution2K, v=1 contribution3K, v=−1 contribution7K. Hence total squared norm at a=0 is 4·2K+6·3K+2·7K=40K, E=40K−28K=12K, actual squared distance to μ is E+56K/3=92K/3. For every other integer a, projection onto g' alone gives squared distance ≥240K(a−1/3)^2≥320K/3, strictly larger than 92K/3. Therefore min E=12K. The simple rank-one frame lower8K is not claimed tight; it suffices for exact NO. This analytic family already exhibits large-dimensional genuine lattice behavior, not a claim of hard instance. Without a cloud expansion condition it only asserts exact NO/lattice lower, not fixed near physical gap. Next section supplies a direct physical fixed-gap subfamily rigorously.

## 5. Existence of constant expansion (3,2)-clouds

We prove connected simple (3,2)-bipartite graphs H on 2K left pair nodes and 3K right singleton nodes with uniform constant edge expansion for all sufficiently large K. Start with a bipartite 3-regular multigraph G on K left/K right indexed by [K]: identity matching and two independent uniform permutation matchings σ,τ. Parallel edges allowed here; after subdivision each becomes its own distinct singleton node and the resulting H is simple. There are no loops because shores distinct.

First prove on block indices: for every nonempty F⊂[K], f=|F|≤K/2, total directed σ/τ arcs leaving F is >γ f for fixed γ=0.01, with probability tending to1. If not, the union of external images σ(F)∪τ(F) minus F has size≤q=floor(γ f); extend it if needed to W⊂[K]\F of size q. For fixed F and W the two independent uniform f-subset images must lie in F∪W of size f+q, probability [binom(f+q,f)/binom(K,f)]². Union bound over actual label sets F,W of these sizes gives

    P_f ≤ binom(K−f,q) binom(f+q,q)^2 / binom(K,f).

For q=0, P_f≤1/binom(K,f)≤(f/K)^f. For q≥1 let x=q/f≤.01, z=f/K≤1/2. Using standard binomial bounds binom(K,f)≥(K/f)^f (e.g. product formula) and binom(n,q)≤(en/q)^q, obtain

    log P_f / f ≤ (1−x) log z + x[3 + 2 log(1+x) − 3 log x]
                  ≤ .99 log z + .169.

The bracket times x increasing on 0<x≤.01 (derivative 2 log(1+x)+2x/(1+x)−3 log x>0); at .01 it is <.169. Since log z<0 and 1−x≥.99, the displayed inequality follows. It also upper bounds the q=0 case. Thus P_f≤[exp(.169)(f/K)^.99]^f. For f≤√K the base is ≤exp(.169)K^(-.495), whose geometric sum tends0; for √K<f≤K/2 base≤exp(.169)2^(-.99)<.6, exponentially small summed tail. Total probability of any violation tends0. This is a rigorous simultaneous expansion existence for large K, not an independence assumption between sets. A uniformly generated pair of permutations is polynomial-size random construction with high success probability; deterministic efficient expander verification/search not claimed here.

Now for any nonempty vertex set S of G of size s≤K (at most half), classify identity blocks by their two vertices: f blocks full, p partial, others empty, s=2f+p. Identity matching contributes exactly p cut edges. If p≥γ s/16, done. Otherwise f>0,f≤K/2, and at least γ f outgoing σ/τ edges from full block set to other blocks. At most 2p enter partial blocks (each block has exactly two incoming permutation edges); edges from full to empty blocks are actual G cut edges. Thus cut≥γ f−2p>γ s/2−γ²s/32−γ s/8≥γ s/16 (for γ=.01). For all such S, edge expansion h_G≥γ/16. In particular G connected. Parallel matching edges counted as distinct actual graph edges.

Subdivide every original G edge once into its own singleton midpoint node to obtain H. Left pair nodes are original 2K vertices, right singleton nodes the 3K distinct edges; H simple and connected, left degree3 right degree2. For any nonempty S⊂V(H) of size s≤5K/2, let t original nodes and u midpoint nodes in S, so s=t+u, let b cut edge count of H. Summing degree incidences on each selected shore, |3t−2u|≤b (difference equals signed two directions of cut edges). Thus

    |s−(5/2)t|≤b/2.

The same relation on complement gives |(5K−s)−(5/2)(2K−t)|≤b/2. Every original G edge crossing between selected/unselected original nodes contributes exactly one H cut edge regardless midpoint choice. Hence b≥h_G min(t,2K−t). Both t and 2K−t are ≥(s−b/2)/(5/2), because 5K−s≥s. Therefore

    b ≥ h_G (s−b/2)/(5/2),    b≥[2h_G/(5+h_G)] s ≥ (h_G/4)s

for h_G≤3 (true of a cubic graph, or simply use lower h_G=γ/16). This also holds if s−b/2 negative, by rearrangement. Thus H has uniform edge expansion

    h := γ/64 = 1/6400.

Can use the same H in all clouds of the construction, no independence among clouds needed. No highgirth property of actual physical expanded rows: identical pairs inherently create short cycles. This lowgirth gap carrier is not a substitute for high-girth native hardness.

## 6. Direct all-word physical gap and two-sided general objective transfer

Use such H inside the N84K connected physical carrier of §4. Fix ANY binary physical word, not necessarily legal weight. In a cloud treat singleton nodes as their actual binary values; each pair node has material values u,v. Assign its comparison bit b_p=1−(u+v) if u+v∈{0,1}, and b_p=0 if sum2. Whenever its adjacent singleton's actual bit differs from b_p, the corresponding real physical row (u,v,w) fails count-one (if pair sum2, all its rows fail anyhow). Thus #cut edges of comparison binary labeling on H≤actual number of bad pair rows≤actual absolute pair-row defect U_pair.

Choose majority bit among all H nodes, with deterministic tie. Number of minority nodes ≤ U_pair/h by expansion applied to minority set of size≤half. In particular changing all singleton values to this one common aggregate bit changes at most U_pair/h genuine singleton materials. Each changed singleton has exactly ONE exterior physical row occurrence; as it flips a Boolean bit, its exterior absolute count defect can increase by at most1. Changing comparison pair-node bits is not an extra physical flip in this estimate: we are only evaluating exterior rows on rounded singleton profile to bound original defects. Summing over clouds, rounded aggregate exterior copies have total absolute physical defect ≤ U_ext+U_pair/h. But this profile is a constant-copy Boolean assignment of actual base twelve rows, which is NO for exact target; every binary word has integer absolute defect ≥1. With K copies its exterior defect ≥K. Therefore

    U_expanded ≥ h K,     U_expanded / N ≥ h/84 = 1/537600.

This holds for all binary expanded physical words, hence in particular under legal weight threshold, proving actual fixed relative gap on the connected proper lowgirth physical NO family. The constants are conservative; no optimal gap claim. This is separate from the dual residue lower bound on integer affine chart (which did not require expansion). Exact feasibility fails, integer chart nonempty, and measured dual frame certifies NO as §4. Nothing implies highgirth or arbitrary algorithmic lower.

More general actual pair-cloud compiler: start with any proper distinct positive cubic native inventory of n rows/materials, N0=n, each actual material degree3. Give each variable the same (3,2)-cloud H with 3K singleton occurrences matched bijectively to its K copies of each of its three actual original incidences, and 2K private pair nodes. The expanded actual rows are 7nK, degree3 proper distinct, connected if base connected (components can remain independent otherwise); exact target preserved by identical singleton copy and each pair sum1−v. Full integer aggregate equations recover base Ax=1, with exact independent pair-split fiber. If base legal weight W≤n/3, literal extension has physical weight W'=2Kn+K W≤7Kn/3 (each old variable v contributes 3K v singleton selections and 2K(1−v) pair selections) and all pair rows exact, exterior absolute defect exactly K U_base. Conversely any expanded physical word rounds singleton clouds as above to base Boolean word with

    K U_base ≤ U_ext+U_pair/h ≤ U_exp/h.

If base word weight exceeds n/3, summing actual count deviations shows 3(W−n/3) = Σ_r(row_count−1) ≤ U_base; remove excess actual selected materials (degree3), paying additional defect≤3(W−n/3)≤U_base. Legal rounded base defect ≤2 U_base. Therefore

    (hK/2) OPT_base_legal ≤ OPT_exp_legal ≤ K OPT_base_legal.

In particular any fixed relative base legal gap ε gives expanded relative legal gap at least h ε/14 (N=7nK). This is a true physical two-sided constant-factor gap-preserving expansion with randomized expansion existence (can take all sufficiently large K for the proof; fixed K realizing h can also be hardwired via existence). It does not make the aggregate base system easy, and the raw pair quotient mechanically recovers the same hard base. No deterministic high-girth compiler or universal useful structure from this added degree/expansion. No NP inclusion.

## 7. Scope and verification

All results here analytic; no new raw stock runs. The N12 base and twin-column physical construction are explicitly specified in prior frozen actual coordinate lattice and orthogonal pair-cloud notes. Strict N84K direct fixed-gap claim assumes the now-proved existence of expansion H; connectedness, row counts/degrees, exact/near word transfer and physical legal weight all verified analytically. Independent Graph audit requested specifically for expansion/physical gap, plus dual frame scope checked by B4/NAV overlap. Lattice exact lower and legal physical gap are logically distinct: E lower does not prove physical near lower, which was derived directly from expansion and actual row counts in §6. The known CVP reductions and dual projection resource are classical mathematical ingredients; no generic favorable CVP/frame or arbitrary native solver asserted.
