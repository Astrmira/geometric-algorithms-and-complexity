# Elementary rational projection for weighted binary plane rank-cover: linear-dimension bicriteria and exact-rank density-branching barrier

2026-12-28, C4 pure finite combinatorial linear algebra. Parent approved the fully elementary approximate feasibility implementation as distinct from the exact rank-cover LP construction independently identified by NAV; this note credits the common LP and does not claim a tighter rank approximation. No physical application, no raw data, no external systems.

## 1. Definitions and exact relaxation

Let T be the distinct nonzero direction bank of a weighted family of two-dimensional binary subspaces P_i in V, each with its three actual nonzero vectors and nonnegative rational owner weight w_i. For H define missed weight μ(H)=Σ_{i:H∩P_i=0}w_i. Suppose a hidden H* has rank≤k and missed weight≤η. The goal is a deterministic linear-in-k dimension bicriteria approximation at missed weight≤(1+ε)η, not the exact rank-k problem.

Use the established rank-cover fractional relaxation: x_v∈[0,1] for each v in T; y_i∈[0,1] for paid owners; constraints
- Σ_{v∈B}x_v≤k for every basis B of the linear matroid on direction bank T;
- Σ_{v∈P_i minus {0}}x_v+y_i≥1 for each owner;
- Σ_i w_i y_i≤η.

A hidden actual comparator yields x_v=1[v∈H*] and y_i=1[H*∩P_i=0]; a basis contains at most k independent vectors in H*. Exact LP separation for the rank inequalities uses a maximum-weight matrix-matroid basis via greedy. The standard threshold argument gives dimension≤3(1+ε)k/ε and paid≤(1+ε)η with an exactly feasible relaxation. This exact LP fact is shared with NAV prior work. The new element here is a fully elementary approximate feasibility implementation without exact LP, SFM or ellipsoid and explicit bit complexity; the resulting rank bound is slightly weaker, not tighter.

## 2. Normalize paid variables even for weights exceeding η

Handle η=0 by ordinary exact cover rank-two whole-plane greedy (dimension≤2k given exact comparator); remove zero-weight owners freely. Handle k=0 directly. Thus η>0 and positive remaining weights suffice. From the paid constraint every y_i lies in [0,min(1,η/w_i)]. Write
    a_i=min(1,η/w_i), y_i=a_i z_i, z_i∈[0,1],
    b_i=(w_i a_i)/η=min(1,w_i/η).
Then normalized paid constraint is Σ_i b_i z_i≤1. Every original feasible fractional point maps exactly to a normalized point, and conversely. Hidden binary comparator cannot pay an owner with w_i>η; for that owner z_i=0, while every missed owner has a_i=1 and z_i=1. Thus exact comparator feasibility is preserved even for arbitrarily huge ratios w_i/η.

The normalized constraints on u=(x,z) over the N-variable box [0,1]^N are
- rank: Σ_{v∈B}x_v≤k;
- cover: −Σ_{v∈P_i minus{0}}x_v−a_i z_i≤−1;
- paid: Σ_i b_i z_i≤1.
Each coefficient has absolute value≤1, including heavy owners and arbitrary rational weights. Denote each constraint by c·u≤b. Its squared Euclidean coefficient norm is at most N.

## 3. Elementary deterministic approximate feasibility

Choose β=ε/(1+ε) and ρ=β/8. Start u=0. Repeatedly find any constraint violated by more than ρ:
- find rank violation by maximum-weight independent matroid basis greedy with x as weights;
- scan cover and normalized paid constraints directly.
If none exists, stop; otherwise set
    u_new = clip_box(u−(ρ/N)c).
All operations are exact rational operations. Clipping each coordinate to [0,1] is the Euclidean projection onto the box.

For ANY exactly feasible comparator u*, clipping cannot increase distance from u*. Since c·(u−u*)>ρ and ||c||²≤N, we have
    ||u_new−u*||² < ||u−u*||² − ρ²/N.
Initial squared distance≤N. Hence after at most ceil(N²/ρ²) iterations an approximate feasible point must be found if the exact relaxation is feasible. If this iteration cap is exceeded, exact comparator feasibility is impossible (formal squared-distance contradiction). An approximate feasible point can also be found on an exact-infeasible relaxation; its actual rounded output below is still directly certified. No exact LP-infeasibility assertion on such an approximate success.

For explicit bit complexity, take D to be a common denominator (e.g. product or LCM) of every rational a_i,b_i. Coefficients c lie on grid 1/D. Write ρ/N as rational with denominator Q0. Starting at zero, additions are integer multiples of 1/(DQ0); clipping to 0 or 1 stays on this same grid. Thus iterates never need newly growing denominators. All coordinate numerator bit lengths are O(log D + log Q0), polynomial in the rational input bit lengths and log N + log(1/ε). Exact comparisons of greedy weights and direct inequalities use these bounded-size rationals. The iteration count is polynomial in N and 1/ε; the rank oracle is elementary Gaussian under greedy independence. No dependence on W/η in iteration count, unlike naive unnormalized gradient updates.

## 4. Sharp scope of asymmetric rounding

At termination:
    max_B Σ_{v∈B}x_v≤k+ρ,
    Σ_{v∈P_i minus{0}}x_v+a_i z_i≥1−ρ,
    Σ_i w_i a_i z_i≤(1+ρ)η.
Let δ=β/4 and S={v:x_v≥δ}. Output H=span(S).

A basis of S extends to a basis of the actual direction bank, so δ rank(H)≤k+ρ. Thus
    rank(H)≤4k/β+1/2
which is O(k/ε) for ε small (linear k, constants depend ε). This is weaker than exact LP threshold 3k/β but polynomial and fully elementary.

If P_i is missed by H, none of its three directions is selected, so y_i=a_i z_i>1−ρ−3δ. Therefore
    μ(H) ≤ (1+ρ)η/(1−ρ−3δ) ≤ (1+ε)η.
The last inequality is exact: with ρ=β/8, δ=β/4, denominator=1−7β/8, while (1+ρ)(1−β)=1−7β/8−β²/8. We check actual missed owners once, even if their represented directions overlap. This is a genuine deterministic dimension bicriteria (not exact k, and not a claim of tighter rank than the known LP).

## 5. Pure exact finite replay

Companion `c4-pure-weighted-binary-plane-rank-cover-normalized-grid-projection-exhaustive-optimum-replay-20261228.js` uses ε=1/2, β=1/3, ρ=1/24, δ=1/12. It computes exact optimal rank-k missed weights by exhaustive subspace enumeration (rank-one by all actual direction labels, which suffices), skips eight η=0 controls to the preceding exact cover case, and verifies exact normalized comparator feasibility for all other controls. Exact common denominator D via LCM, grid Q=24ND, integer coordinate increments equal to the signed coefficient numerator on grid D. Every single update checks strict squared-distance decrease against a true hidden comparator. It checks exact rank, actual rounded missed owner weight and strict missed threshold.

Observed:
    instances 28; skippedZeroOpt 8; exhaustive optimum checks 1296;
    updates 232446 = 143310 cover + 88646 rank + 490 paid;
    exact distance checks 232446; heavy owners w_i>η 33;
    maximum grid bit length 610; maximum steps 169996;
    max returned rank 5; returned rank exceeded k in 26 controls;
    maximum actual missed/opt ratio 1.
All passed. The rank exceedance explicitly shows the method is bicriteria, not exact rank recognition.

Strict heavy-weight test: dimension4 full plane family with seven star planes having ~2^100 weights, other planes weight1. Exact rank1 missed optimum 28; seven owners individually exceed η. Iteration uses 169996 exact updates, grid610 bits, returns rank1 and miss28. Larger sparse test: d23 pure rank1 star plus four independent noise planes; exact η4 by rank-one label scan, 14 heavy owners, 22010 updates, returns rank1 miss4. These finite controls exercise normalization at enormous weight ratios; not a claim of tight performance.

## 6. Separate barrier to improving literal exact-rank density branching by adaptive positive λ

We retain the exact-rank density branch as a different algorithm (rank≤k and missed≤(1+ε)η), which uses a positive maximizer of direction weight−λ rank and branches on all its labels. It has 2^{O(k²/β)} deterministic time. This literal strategy has an explicit 2^{Ω(k²)} rejection tree even with constant ε.

Take V=GF2^{2k} and all rank-two planes with unit owner weight. Let M_j be missed weight by any rank-j subspace (depends only on j). Choose ε=1/2, β=1/3, and positive η=M_k/2. Every rank≤k subspace misses at least M_k, so no boundary can meet target 1.5η=0.75M_k. No generic algorithm lower bound is claimed; this is the literal branching strategy's rejection behavior.

At a rank-j boundary H, quotient dimension n=2k−j and remaining budget s=k−j. Every uncovered plane projects injectively. Each quotient plane has exactly 2^{2j} original lifts (graphs of linear maps from that quotient plane into H). Therefore the direction bank is the entire nonzero quotient space, every direction has equal incidence weight a=2^{2j}(2^{n−1}−1), and total label weight is (2^n−1)a=3M_j.

A rank-t subset maximizes its weight by including every nonzero label of its span. Best density score at rank t is exactly
    ψ(t)=a(2^t−1)−λ t.
This is a strictly convex sequence in t. Hence whenever the maximum score is positive, its UNIQUE maximizer is the full nonzero quotient bank of rank n (the other endpoint has score zero). No adaptive choice of λ that still asks for a positive maximizing bank can shrink it in this example.

For the proven exact-rank branching scale λ=β M_j/s=M_j/(3s), full score is M_j(3−n/(3s)). For all j≤floor(k/2) we have n/s≤4, so this score is strictly positive. Thus the literal branch-on-every-direction rule enumerates all one-dimensional extensions through depth t=floor(k/2). Even with exact subspace memoization it must visit all rank-t subspaces, numbering
    {2k choose t}_2 ≥ 2^{t(2k−t)} = 2^{Ω(k²)}.
The input lists all planes explicitly and has size 2^{O(k)}. Therefore this is a strategy-specific barrier to a bound 2^{O(k log(1/ε))} polynomial(input) for fixed ε. One may avoid it by an independent recognition shortcut or a different algorithm; no general lower bound is implied. Both pure objective and ordinary uniform-family optimum are elementary.

A separate small-list obstacle: take m=2k independent plane summands, unit weights. Any optimal rank-k comparator chooses a line in k of the m summands, missing η=k. With c=1.5, the root is nonterminal (2k>1.5k). For ANY list of ≤k nonzero proposed directions (virtual combinations permitted), choose one nonzero support summand for each direction and exclude these ≤k summands. A rank-k optimum supported on any k remaining summands contains none of the candidate directions. Thus a one-step candidate list of size independent of k cannot guarantee hitting EVERY optimal comparator in this family. This is not a barrier to finding SOME optimum (this family easy). It isolates why the universal hidden-branch proof cannot be made single-exponential merely by proposing a constant number of arbitrary directions.

No generic exact-rank single-exponential approximation, arbitrary algorithm hardness, or physical problem statement is claimed.
