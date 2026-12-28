# Native fixed-gap promise: disjoint-row marginal-preserving pre-rounding improves E-to-legal-defect bound; exact linear threshold for adaptive frame secants

Frozen 2026-12-28. C3 with root. Pure theorem; no new raw run by C3. Root's deterministic weighted pair-pipage proof and C3 disjoint-row improvement, then integrate with the previously frozen adaptive tight-frame secant solver. This is a fixed-gap promise decision backend, NOT an exact-target reconstruction from its approximate output.

## 1. Actual feasible affine energy and legal pair rounding

Let A be the actual N by N cubic binary incidence matrix, and Q_box={x:Ax=1,0<=x<=1}. Assume N divisible by three for the native legal weight budget; if not, the exact YES condition is already impossible by total row counts. Every x in Q_box has sum_i x_i=N/3. Define actual energy

    E(x)=sum_i x_i(1-x_i)=N/3-||x||_2^2,

and the quadratic cooccurrence objective on the actual row list

    U(x)=sum_{r} sum_{i<j, i,j in r} x_i x_j.

For x in Q_box, each row gives sum_{i<j}x_ix_j=(1-sum_{i in r}x_i^2)/2, so degree-three actual summation gives exactly U(x)=(3/2)E(x).

The following root-proved weight-preserving pipage rounding works on ANY vector in [0,1]^N with integral prescribed sum W=N/3, not necessarily still feasible to Ax=1. Take two fractional coordinates i,j and vary x_i+=t,x_j-=t over their full feasible interval. The only quadratic-in-t cooccurrence terms involve this pair simultaneously; their coefficient is -m_{ij} where m_{ij}>=0 is the number of actual rows containing the pair. Hence U along this line is concave (affine if no such row). At least one endpoint has U no larger than the current value, and moving there makes at least one of the pair integral. If exactly one fractional coordinate remained the total weight could not be integer, so repetition terminates in an integral binary y of exact W. All operations are polynomial exact rational arithmetic: pair steps replace coordinates by zero or one and the preserved pair sum minus a fixed integer; denominators can be bounded by a common initial product-denominator, and objective comparisons are on polynomial-size rational quadratics.

For the final integral y let n_j count the actual rows of integer count j. Since sum counts=3W=N, the physical count identity n0=n2+2n3 holds. Then

    U(y)=n2+3n3,
    D_parity(y)=n0+n2=2n2+2n3<=2U(y),
    D_all_bad(y)=n0+n2+n3=2n2+3n3<=2U(y).

Here D_parity is the native legal residual being even row counts; D_all_bad additionally counts count-three rows and is no smaller. The elementary pipage bound alone therefore yields a deterministic actual legal word with D_parity<=3E(x), also D_all_bad<=3E(x), from any genuine feasible affine box point. This is not an exact rounding guarantee, unless energy is below a separate integer threshold.

## 2. Disjoint actual rows: remove a constant fraction of pair energy before pipage

Build the simple row-intersection graph on actual rows, connecting rows whenever their physical scopes share a material. Its maximum degree is at most six: each of the three materials in a row occurs in two other rows. Greedy deterministic 7-coloring therefore always partitions the entire actual row list into at most seven classes of pairwise disjoint scopes. Give each row its nonnegative initial weight

    q_r=sum_{i<j in actual row r}x_i x_j.

Choose the color class C with maximum summed weight, so sum_{r in C} q_r>=U(x)/7. (More generally if a proper coloring with b colors is exhibited, use the bound U/b.)

Pre-round each chosen row as a WHOLE independent block: since its original exact fractional row sum is one, select exactly one of its three materials according to their probabilities x_i, set its bit one and the other two zero. Leave every material outside all chosen rows at its original real value for now. The chosen rows are disjoint, so the total actual material sum remains N/3 EXACTLY for every joint realization. Its individual marginal at each pre-rounded coordinate is exactly the original x_i, and distinct chosen row blocks are independent.

Let X' denote the resulting mixed real/binary vector. For each actual cooccurring pair counted in U:
* If both coordinates lie in the SAME rounded block, their product is always zero.
* If they lie in distinct rounded blocks, their expected product is their original product by independence, including pairs in other actual rows that connect the blocks.
* If one is rounded and the other untouched, or both untouched, their expected product likewise equals the original product.

Therefore

    E_random[U(X')] <= U(x)-sum_{r in C} q_r
                    <= (1-1/b) U(x).

Even when two rows of a non-linear incidence system share a physical pair, any additional appearances of same-block pairs only give more nonnegative reduction; no need to assume away those pairs for this quadratic argument. Every conditional expectation is exactly computable from the actual listed pairs, currently fixed block outcomes and still-independent unprocessed block choices. Use deterministic conditional expectation to choose one of the at most three positive-probability outcomes for each block so the conditional expected U never increases. This obtains a concrete weight-preserving partial vector x' with the displayed bound. Then apply the pair pipage of Section 1 to all remaining fractional coordinates without increasing U. Finally actual legal binary backfill y satisfies

    D_parity(y) <= D_all_bad(y) <= 3(1-1/b) E(x).

With unconditional greedy b=7 this gives

    D_parity(y), D_all_bad(y) <= (18/7) E(x).                (1)

There is no additive balance or rounding term in (1); exact total weight is preserved through both stages. This is stronger than the elementary all-pair constant 3.

For actual incidence girth greater than 6 (in particular eventually on logarithmic-girth families), one may use b=6 by constructive Brooks coloring. The row graph has max degree six and no K7: two distinct rows share at most one material (otherwise incidence 4-cycle); any three mutually intersecting rows must share a common material (otherwise their three distinct pair intersections make incidence 6-cycle); and each material belongs to only three rows. Thus any row clique of size >=3 has size at most three, and in particular no K7 component. For each connected component of max degree <=5 greedy uses at most6, and for max degree6 Brooks yields six colors, since it is not K7 (the odd-cycle exception has degree2). A constructive polynomial, even linear graph-time implementation is standard: Bradley Baetz and David R. Wood, *Brooks' Vertex-Colouring Theorem in Linear Time*, primary arXiv:1401.8023, https://arxiv.org/abs/1401.8023 , explicitly supplies algorithmic details. Thus in this high-girth case we obtain deterministic

    D_parity(y), D_all_bad(y) <= (5/2) E(x).                (2)

A proper verified coloring with still fewer colors improves the same formula, but no generic smaller b is asserted. All coefficients are fixed constants. C3's new part is the disjoint-row pre-round improvement; B4 confirmed distinct from prior nonincident multilinear rounding.

## 3. Adjacent multilinear local-penalty bound and exact scope

For reference, root also independently checks the Bernoulli expected actual row defect as a multilinear polynomial. On the initial feasible box, write t_r=product of the three row probabilities. The expected bad-row count (not exactly one) is

    F_bad(x)=sum_r (2 q_r-3 t_r)=3 E(x)-3 sum_r t_r,

and expected native parity residual is

    F_parity(x)=sum_r (2 q_r-4 t_r)=3 E(x)-4 sum_r t_r.

Indeed the row-one probability is sum x_i-2q_r+3t_r, and the row-even probability is (1+product_i(1-2x_i))/2, with initial row sum1. These formulas for the initial feasible point should not be substituted as energy identities after arbitrary rounding steps; use the original local multilinear polynomials at all later steps.

If two fractional coordinates do not share any actual row, either local expectation is affine along their fixed-total transfer (each row involves at most one changed variable). Choose an endpoint of nonincrease. Repeat until the remaining fractional set is a clique in the cooccurrence graph, whose maximum degree is at most6, hence clique size<=7. If incidence girth>6 (no Berge2 or Berge3) a clique of at least three materials comes from a single actual row: if their three sharing rows differ, they create a Berge3; if any pair of sharing rows coincide, linearity makes the third pair occur in the same row. A fourth material joining such a triple would create a distinct-sharing-row Berge3 or repeat a pair, impossible. Hence clique size<=3 in that case. Residual exact-weight integer completion exists (fractional total integer), can be enumerated, and affects at most 3*clique_size actual rows, giving general additive21 or high-girth additive9. Prior B4 Dec25 nonincident multilinear parity rounding already gives a sharper specialized additive 14/27 for the high-girth clique case, so this coarse generic additive bound should not be advertised as beating that result.

One can also pre-round a disjoint actual row class weighted by F itself when the incidence is linear: any unchosen row meets a chosen row in at most one material, so across its varied coordinates the above independent block law preserves the original multilinear expectation, while chosen rows become exact. This gives a factor (1-1/b) reduction of F before the specialized multilinear rounding, combined with whichever independently verified additive balance bound is used. The main no-additive guarantees (1)-(2) need no such specialized prior and suffice for the next fixed-gap application.

## 4. Constant relative farthest-radius gap on the actual affine box

For the native promised problem, assume either a true exact Boolean target exists or EVERY legal binary word has D_parity>=delta N for a fixed promised delta>0. On a YES instance some x in Q_box has E(x)=0. On a promised fixed-gap NO instance the above deterministic rounding from ANY x in Q_box would yield a legal word with D_parity<=C E(x), where valid C=18/7 always and C=5/2 at incidence girth>6. Thus on NO every feasible real box point necessarily has E(x)>=delta N/C.

In centered form h=x-(1/3)1, the actual box affine identity is

    ||h||_2^2=2N/9-E(x).

Hence the global farthest squared Euclidean radius over the actual affine box has promise gap:

    YES: max ||h||_2^2 = 2N/9;
    NO:  max ||h||_2^2 <= (2/9-delta/C) N.

This is a constant relative gap for fixed delta, in contrast to the earlier exact-NO near-integral rounding threshold of order 2^(g/4). It does not produce an efficient general farthest-norm optimizer. Finding any true real feasible point with E(x)<delta N/C (strict), by any verified method, and applying the actual rounding above gives a verified legal D_parity<delta N, certifying promise YES. That output may have nonzero defect and is not asserted to be an exact target. On arbitrary unpromised NO instances such a near word may exist, so the affirmative decision meaning is explicitly per the fixed-gap promise only.

## 5. Much larger early threshold and conditional POLYNOMIAL frame-secant solver

Reuse the previously frozen target-free measured rational tight-frame secant LP cell algorithm. For a verified finite polynomial frame bank representing P_K, the exact actual affine measurement width potential in a nonempty cell Q is

    Phi_F(Q)=sum_l w_{F,l} [max_Q z_{F,l}-min_Q z_{F,l}]^2,
    Phi(Q)=min_F Phi_F(Q).

Each actual convex square of z is upper bounded by its interval secant, giving affine lower functions L_F(x)<=E(x) with gap <=Phi_F(Q)/4. Solve min b subject to x in Q,b>=L_F(x) all frames. If a true exact target belongs to the cell then b_hat<=0; if b_hat>0 exact YES cannot belong and this cell is safely rejected. In any case E(x_hat)<=b_hat+Phi(Q)/4. Let

    tau_gap = delta N / C.

If the actual feasible LP optimizer E(x_hat)<tau_gap, run disjoint-row pre-round + pipage and verify its actual legal weight and D_parity<delta N; this certifies promise YES without an exact target. When Phi(Q)<4 tau_gap, the cell is decisive for the promise algorithm: if min b>0 reject exact-target presence, otherwise the above feasible x_hat has energy strictly below the near threshold and yields the physical near witness. On promised NO that witness cannot occur. This does not require the near word to remain in Q; a global witness suffices.

For unresolved OPEN cells choose a frame attaining Phi(Q), split its largest weighed squared interval at midpoint. With measured effective width rank R_F(Q)=Phi_F(Q)/max weighted squared term, both nonempty children satisfy Phi(Q_child)<=(1-3/(4R_F(Q)))Phi(Q) by the already proved secant cell theorem. Require a measured cap R_max uniformly on ALL visited OPEN cells, or leave exceptions UNKNOWN unless another exact/promise backend handles them. Direct original physical verification always protects affirmative outputs.

Crucial improvement for the linear threshold: INCLUDE the ordinary actual coordinate tight frame a_i=P_K e_i, weights1 in the bank. Its measurements h_i=x_i-1/3 have width at most one over ANY cell in the real unit box. Therefore

    Phi(root) <= sum_i 1 = N,

irrespective of full real nullity. This does not require a favorable frame; it is the always available coordinate frame. Consequently under the measured cap both children contract the minimum potential, and the root-to-threshold ratio is at most

    N/(4 tau_gap) = C/(4 delta).

For a fixed promised delta and chosen valid C, this ratio is an absolute constant independent of N. Thus depth O(R_max log(2+C/delta))=O(R_max) suffices to cross the strict early threshold on either YES or NO open branches. The extra 2 inside the logarithm covers the case when the initial potential already satisfies the threshold. Every cell operation remains polynomial exact rational time by the previous fixed-coefficient frame/LP bit proof. Total deterministic time

    2^{O(R_max log(2+C/delta))} poly(N,frame input size).

In particular for fixed delta, a measured uniform R_max=O(log N) now gives a **POLYNOMIAL promise decision backend**, rather than the quasipolynomial exact-NO backend whose threshold tau_g is sublinear. Constant R_max is likewise polynomial, and R_max=O(log^2 N) gives quasipolynomial promise time. If some required OPEN cells violate the cap, no global NO conclusion is made just from those failures. Exact target completeness of the root/cell cover ensures that a YES instance cannot be incorrectly rejected by discarding only positive exact lower bounds; the other way to terminate is the legal near witness. The NO conclusion is valid under the given YES vs fixed-gap-NO promise, not for arbitrary instances in the gap middle.

This is an important change in the acquisition problem: one need only reach a linear measured width threshold, and the coordinate frame bounds initial potential by N. There is still no generic small effective width rank proof, nor a generic successful frame selection mechanism.

## 6. Scope/provenance

Root's exact feasible-box U=1.5E and pair pipage linear legal-defect bound, C3's disjoint-row weighted block pre-round, and previous exact rational secant/width algorithm combine as above. Classical conditional expectation, pipage and Brooks coloring are standard techniques. Root separately supplied finite rational replay for the initial pair bound; C3 made no raw run. Prior B4 multilinear parity expectation and sharper additive nonincident balance rounding are credited rather than duplicated. The distinct results are the no-additive improved constant and the linear-threshold frame promise-time interpretation.

No generic farthest-norm approximation, low-rank frame cap, or all-instance QP/BPP result is established. The expanding high-girth D=2 Hamming-far exact YES family only obstructs Hamming seed acquisition and does not contradict this legal near-objective rounding. No ETH assumption.
