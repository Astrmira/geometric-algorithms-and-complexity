# Nongeneric multicurve relative-scale wall via mixed Schur expansion

## A. Analytic multi-block determinant theorem (and limitation of single-block stability)

Let q analytic row curves F_i(t)=Σ_k J_{i,k} t^k in R^D, choose j_i ordered positive nodes in each, plus fixed anchor rows totalling D−Σj_i. A mixed determinant, with rows ordered by blocks then anchors, has absolutely convergent Cauchy–Binet expansion over increasing jet-index tuples K_i in each block:
 Δ / Π_i Vandermonde(t_i)
   = Σ_{K=(K_i)} c_K Π_i s_{λ_i(K_i)}(t_i),
where c_K=det(all chosen ordered jets, anchors), and λ_i determined by reversed exponents minus the staircase (as in previous single-curve Schur theorem). This follows by multilinear Taylor expansion within each block, grouping permutations into its generalized Vandermonde. For polynomial rows it is finite. For analytic rows, fixed small nodes ensure convergence and the same identity follows by truncating the Taylor series, as below.

Unlike one-block greedy completion, with several blocks there may be competing nonzero jet choices involving tradeoffs between blocks. A sufficient condition for uniform sign even with joint-prefix degeneracy: all coordinatewise-minimal nonzero tuples K have the SAME coefficient sign. There are finitely many such minimal tuples by the elementary Dickson property of N^p (every antichain finite, proved by repeatedly extracting subsequences nondecreasing in each coordinate if an infinite antichain existed); every nonminimal tuple dominates one of them because the set of tuples below itself is finite. For K≥K*, each block's Young diagram contains that of K*_i; positive tableau restriction bound gives s_λ_i(t_i)≤(j_i δ_i)^(sum(k_i−k_i*)) s_λ*_i for nodes ≤δ_i. Analytic coefficient bounds via Hadamard control relative tails by convergent geometric-composition products, exactly the previous single-block proof independently in each block. Assign each nonminimal term to one dominated minimal; make all tail bounds small relative to their chosen minimum, possible because finitely many minimum coefficients nonzero. Then combined same-sign minimal terms dominate uniformly, no relative scale/gap restrictions. The usual generic joint-prefix theorem is the special case of unique minimum tuple (all initial indices). Opposite-sign minimal terms do NOT generally admit uniform sign; see concrete counterexample below.

For fixed within-block directions t_{i,a}=ε^{α_i} u_{i,a} with α_i>0 and u_i fixed strictly increasing positive numbers, each product of Schur polynomials scales exactly ε^(Σ α_i|λ_i|). For any weight exponent bound there are finitely many tuples (all α_i>0), so the lowest exponent among nonzero coefficients is attained. The leading coefficient is the sum of c_K Π s_λ_i(u_i) over tuples tying at that exponent. If nonzero, its sign determines determinant for small ε. If zero, proceed to next exponent (which has positive gap; if all group contributions vanish, determinant vanishes along that scaling path). Analytic absolute tail at a fixed small ε₀ is summable by Taylor geometric bounds and tableau monomial bounds; then all exponents ≥E+η are O(ε^(E+η)) as ε→0. For polynomial data the statement is immediate finite expansion. Group degree tuples give the usual Newton lower-face dependence on positive weights: on a region with a unique minimizing degree tuple and nonzero leading Schur sum, sign fixed; on walls or shape cancellations further terms may matter. This is a genuine multiscale determinant mechanism, not a claim that all nongeneric local multicurve geometries have stable relative-order-only signs.

## B. Actual R³ scale phase reversal with original oriented matroid unchanged

Fix the two physical polynomial curves
 L(u)=(-1+u²/2+u³, u, u³),
 R(v)=(1−v²/4, v³, v).
Their own original first-three spatial jets independent; each has nonzero positive local fourth squared-height osculating residual (L relative d=y,e=.5x,f=x+z with fourth coefficient1/4; R as prior example1/16). However jointly their 3L+2R lift prefix determinant vanishes.

Let L_i and R_i now denote homogeneous norm-lift Taylor rows, not sampled points. The needed rows are:
 L0=(1,−1,0,0,1), L1=(0,0,1,0,0), L2=(0,1/2,0,0,0), L3=(0,1,0,1,−2), L4=(0,0,0,0,1/4);
 R0=(1,1,0,0,1), R1=(0,0,0,1,0), R2=(0,−1/4,0,0,1/2), R3=(0,0,1,0,0), R4=(0,0,0,0,1/16).
For 3L+2R determinant, after positive block Vandermonde factors,
  c_(012;01)=0,
  c_(013;01)=4,
  c_(012;02)=0, c_(012;03)=0,
  c_(012;12)=−1/4,
  c_(013;02)=1,
  c_(012;04)=0, c_(012;13)=0.
These are exact 5x5 integer/rational jet determinants.

If u_i=a α_i (i=1..3, α_i strictly increasing positive) and v_j=b β_j (j=1,2, β_j strictly increasing positive), consider fixed positive C, a=C ε² and b=ε as ε→0. Let A=Σα_i, B=β₁+β₂, Q=β₁β₂. The block-normalized determinant has weighted expansion
 D(a,b)=4 A a−Q b²/4 + A B a b + terms of weighted order ≥4
(weight(a)=2, weight(b)=1).
Indeed Schur of one-box shift is sum of nodes, and for R tuple (1,2) the two-box column shape is v₁v₂. The listed zero coefficients rule out every weighted lower omitted term; remaining finite Taylor polynomial terms have higher weighted order. Thus sign is negative if C<Q/(16A), positive if C>Q/(16A), and AT equality the order3 coefficient A B C>0 gives positive. These are fixed-C rays, not claims for paths where C itself varies with ε approaching a threshold.

For α=(1,2,3), β=(1,2), D(a,b)=24a−b²/2+18ab+O(weight≥4). The unique local analytic cospherical wall D=0 has derivative24 in a at origin, hence by implicit function theorem a(b)=b²/48−b³/64+O(b⁴). This illustrates a genuine multiscale transition curve, not only two isolated signs.

All original4 determinants on any fixed finite sample with a=C ε² and label order L then R are NEGATIVE for sufficiently small ε, regardless fixed C>0. Original prefix coeffs by number of L labels j=0,1,2,3,4:
   (−1/4, 0, −2, 0, −1/2).
For j=1 (one L, three R), the first R-block one-box shift (R0,R1,R3) with L0 has determinant −2, and dominates L shift due weights1 vs2. For j=3 (three L, one R), R1 instead of R0 with L0,L1,L2 has determinant −1/2, same dominance. Thus original homogeneous orientation remains the same strict cyclic order throughout.

Lift5 prefix coefficients by j=0,1,2,3,4,5:
   (−1/64, 1, −1, 0, 0, −1/8).
For j=4 the first R shift to R1 with L0..L3 has determinant −1, dominating any L shift. Hence every lifted sign fixed except j=3, whose threshold given above. All GP signs stable for each fixed finite set and fixed C, choosing sufficiently small ε as required. No claim one uniform epsilon for unbounded integer sample indices or for C depending on epsilon at exact walls.

Now take the five physical labels L(a),L(2a),L(3a),R(b),R(2b). The unique physical affine circuit coefficient signs are (−,+,−,+,−) by all-negative original4 determinants. Its height sum sign equals lift5 sign. Low C (e.g. 1/100) gives negative, so the triple {L1,L3,R2} is the unique nonrealizable trace among the 32 binary masks. High C (e.g. 1/10), and exact C=1/48 on the specified scaling ray, give positive, so the pair {L2,R1} is the unique bad trace instead. This follows from strict original signed-circuit alternative; all nonempty feasible masks correspond to actual Euclidean positive-radius balls. Thus the entire ORIGINAL oriented matroid and both within-curve orders stay unchanged, but ordinary ball trace families differ due solely to relative physical scale. Their exact strong nets for k=1..5 respectively are
 low C: (5,4,2,2,1),
 high C: (5,3,3,2,1).
Hence not merely a sign distinction: actual observable finite net profile changes. This explicitly refutes removing the generic joint-prefix hypothesis from the earlier multicurve uniform determinant/trace theorem on the basis of separate nondegenerate jets alone.

## C. Exact fixed-scaling 16-point family profile (negative for free H16)

For nL=s, nR=16−s, labels L_i at iC ε² and R_j at j ε, i,j positive consecutive integers, use the preceding proven sign table at sufficiently small ε. There are finitely many positive thresholds for 3L+2R supports:
 C_J=(j₁j₂)/(16(i₁+i₂+i₃)).
Each changes its lift sign from negative to positive at C=C_J inclusive (next term positive). All other signs fixed. Thus exact profile as function of fixed C>0 is finite step function over these thresholds (right-continuous in this asymptotic ray convention).

The ordinary three-trace computation uses original affine circuits. For every five-label support all cofactor signs alternate (−,+,−,+,−). A negative lift sign blocks the triple of positions1,3,5 (one-based); a positive lift sign blocks the pair of positions2,4 extended by any third label outside that support. Every nontrace triple is blocked by one of these minimal original circuits; converse strict feasibility suffices. Safe5 is exactly a five-set whose ten triples all blocked. Starting below all thresholds, exact count update removes the negative-triple block and adds the positive-pair-extension blocks at each threshold event; then update safe5 for affected triples. This gives a full finite profile, not a floating sample search.

verify_profile.py enumerates every split s=1,...,15 and all distinct fixed-C thresholds and intervals. Minimum ordinary safe5 across this entire physical scaling family is 661 (split9 L /7 R, representative C=35/4896). This is FAR worse than the known best 13-hole physical stock; hence no H(16,3) closure or improvement from this family. It is a useful negative family classification, not a global lower bound.

## D. Independent controls

verify_flip.py computes exact Fraction determinant polynomials in epsilon by permutation expansion, confirming all leading orders and signs including actual full lift coefficient C³(48C−1) ε⁹ for standard 3+2 labels (Vandermondes 2a³ and b), and at exact C=1/48 next coefficient +ε¹⁰/147456. It independently enumerates all actual traces using original4-boundary sphere arrangements for twelve rational five-point stocks (three C values times four ε values), checks the single bad mask and exact subset-max net minima. All PASS, actual coordinates included.

verify_profile.py gives full fixed-C N16 family counts as above; expected-profile.json may be split into several lists by nL for size. verify_physical16.py independently replays six actual 16-label stocks at epsilon=10^−7 (representative minimum and other chambers, an exact threshold, 14/2 and 3/13 splits); it verifies every original/lift determinant against the proven sign formula and enumerates all actual strict ordinary-ball traces via original4-boundary sphere arrangement. Every triple and safe five independently checked, so minimum representative actual 661 verified. These six cases include actual counts 183 T3/661 safe5, 184/711,119/1070,165/735,192/674,107/1176. No actual label-only assumption.

All proofs remain local two-scale curve constructions; generic multi-curve theorem and single-curve finite-jet theorem preserved. This packet isolates an authentic scale-transition mechanism plus negative H16 candidate family, without extrapolating unrestricted conjectures.
