# Direct-sum derivative image banks: private valid guard preimages, commuting safe nonlinear switches and measured matroid packing

2026-12-28, C3. New generalization of automatic derivative-guard switch (14,780B prior) and nonlinear joint retraction. A large bank may have HUGE total mixed control rank (actual full cloud obstacle), so instead require derivative maps on measured valid equation space to have independent dual row spaces. Exact linear preimages give each direction its own guard representatives invariant under all other directions, generating simultaneous safe switch compression with degree bound independent of number of switched bits. Subsumes pairwise disjoint affected original equation sets, allows cancellation/linear combinations. Measured candidate bank selection: greedy (B+1)-approximation for derivative rank≤B, exact ordinary linear matroid intersection when each derivative rank≤1. No generic large bank/candidate rank. Credit usual linear dual spaces and matroid intersection, C3 automatic true selector/Boolean switch, earlier B4/C4 rank and C7/NAV decomposition/actual map work. No new raw or NP inclusion.

## 1. Actual hard-phase polynomial system and derivative maps on valid relation space

Let x∈GF2^d be independent current phase bits parametrizing actual candidate words, with verified hard target equations f_r(x)=0 of degree≤k (simultaneous zero set exactly actual targets within this chart). In native true odd AFFINE chart each original count-three violation polynomial has degree≤2. On a previously nonlinear exact backfill chart use its actual measured substituted polynomials instead; do NOT treat physical readouts as affine unless verified. All polynomials in reduced squarefree Boolean ring. Let Q be measured finite GF2 vector space spanned by valid polynomial equations (zero on every true exact target), containing original f_r. Choose basis actually, degree≤k can increase if using additional identities; maintain degree cap as measured.

For each candidate nonzero direction v define linear map

       D_v: Q -> P_(≤k−1),      f -> f(x+v)+f(x),

known exact coefficient matrix using constant translation and squarefree reduction. D_v reduces degree at least one. Let k_v=rank D_v, and U_v=im(D_v^*)⊆Q* its dual row space (actual linear forms on coefficient vectors of Q, dimension k_v). These are measured actual maps, not individual target-dependent derivatives. For any f, D_v f invariant under v shift, by toggling twice.

Choose measured independent primal directions v_1,...,v_h with DERIVATIVE DIRECT-SUM condition

       dim Σ_i U_(v_i) = Σ_i k_(v_i).                            (1)

Exactly verify by actual GF2 ranks. Equivalently combined map

       D: Q -> ⊕_i im D_(v_i),   f -> (D_(v_1)f,...,D_(v_h)f)

is onto: its rank is dimension of sum dual row spaces, and target vector space dimension sum rank. No assumption about total derivative span size, total mixed guard rank, or global disjoint polynomial supports. This concerns maps from actual equation space. In particular a very large number of individually small derivative ranks allowed.

## 2. Exact private guard preimages and automatic commuting safe switches

For each i set v=v_i, let k_i=k_(v_i). Choose actual basis g_(i,1),...,g_(i,k_i) of im D_i (true reduced polynomials). By exact surjectivity of combined D, for each basis guard obtain actual f_(i,j)∈Q solving

       D_i f_(i,j)=g_(i,j),       D_l f_(i,j)=0 for all l≠i.     (2)

This is ordinary linear system in coefficients of Q basis, complete by (1); no guessed separate source region. These f are TRUE valid polynomial equations (linear combinations of Q equations), though not necessarily original rows. They are private derivative representatives: invariant along every other bank direction. Each g is invariant under v_i by D_i²=0, and under every v_l,l≠i because constant translations commute:

       D_l g_(i,j)=D_lD_i f_(i,j)=D_iD_l f_(i,j)=0.

Choose linear dual defaults u_i on entire phase space with u_i(v_l)=δ_il (possible by independent primal directions, Gaussian). Define exact Boolean first-active-guard switch for each i,

       T_i(x)= Σ_(j=1..k_i)
              [g_(i,j)(x) ∏_(m<j)(1+g_(i,m)(x))] f_(i,j)(x)
                + [∏_j(1+g_(i,j)(x))] u_i(x).                 (3)

Empty guard rank k_i=0 gives default u_i. Selectors partition actual Boolean phase cube, one selected summand. This is the auto derivative switch construction but here use true private guard PREIMAGES, not necessarily original equations. 

Proof exact properties:
* Along v_i, all guard values invariant. If some active guard first j, selected f_(i,j) toggles since D_i f = g=1; if none, default u_i toggles. Thus D_i T_i=1 identically.
* Along v_l≠i every selected representative f_(i,j), guard, selector AND default u_i invariant; hence D_l T_i=0 identically.
* On a TRUE exact target x all f_(i,j)=0. If any guard active, T_i=0, map fixes x. If all guards0 at x, then every derivative D_i f_r of original target equations vanishes at that x by guard basis span. Therefore x+v_i has same literal original f_r values, all0. Either default choice preserves target. Thus R_i(x)=x+v_i T_i(x) maps any true target to true target, no complete vanishing ideal or new membership solve needed.

Consequently the maps R_i commute by the exact derivative identities D_l T_i=δ_il, are idempotent, joint image picks one representative per coset of span{v_i}, and preserves target EXISTENCE. Explicit coordinate backfill: choose linear complement W, w∈W; representative x(w)=w+Σ v_i T_i(w), dimension of independent residual parameters d−h. Each original coset maps to its actual representative by composition, any true target maps to true target. Verify original actual rows on candidate outputs. This is nonlinear in general, not an affine phase chart unless actually linear; no all-target preservation or arbitrary near-optimum preservation.

## 3. Controlled degree growth WITHOUT total mixed control rank

All f in Q degree≤k. For each switch degree bound from (3),

       deg T_i ≤ k_i (k−1)+k

(using guards degree≤k−1 and f representatives degree≤k, default degree at most k_i(k−1)+1). For quadratic original/valid bank k=2, deg T_i≤k_i+2. Actual reduced degrees may smaller. 

More strongly, all ORIGINAL f_r in Q have no cross finite derivatives along DISTINCT bank directions:

       D_l D_i f =0   for all f∈Q, all i≠l.                  (4)

Because D_i f is a linear combination of its private guard basis g_(i,j), every one invariant under other v_l by (2). Thus D_i f is invariant under translation by any other bank direction (and v_i itself). For arbitrary Boolean toggle bits b_1,...,b_h at a given phase x, telescoping finite translations with (4) yields EXACT identity

       f(x+Σ_i v_i b_i)=f(x)+Σ_i b_i D_i f(x).

This uses no independence of f evaluations or degree approximation, just global derivative invariance. Apply b_i=T_i(x); composition result has polynomial form

       f(R(x))=f(x)+Σ_i T_i(x) D_i f(x).                       (5)

Consequently after nonlinear common representative x(w), original target-function degree ≤max(k, max_i deg T_i+k−1), independent of h. For k=2 and each derivative rank≤B, degree≤B+3 (may reduce). Actual number of monomials/representation growth still measured, polynomial for fixed k,B on bounded dictionary, no generic bound across MANY successive different retractions. Eq.(5) avoids an h-fold substitution degree blowup. No assumption aggregate guard rank small: sum k_i can be linear large; individual ranks and derivative direct-sum structure suffice.

When k=2, (4) says B_f(v_i,v_l)=0, so bank common polar isotropic automatically. But unlike C4 low TOTAL mixed control rank, here individual derivative spans may be numerous and large in aggregate; private equation separation enables switches independently, no branching on union of all guard signs. This is a genuine alternate compression condition. 

### Pairwise disjoint affected equation sets as transparent sufficient special case

If measured directions independent, and their affected original equation ID sets E_i={r:D_i f_r≠0} pairwise disjoint, using Q=span of original equations each derivative basis can be chosen from its own affected rows; each such f_r invariant along all other directions. Then private preimages (2) exist immediately, hence (1) holds. It is harmless to dedup identical actual equation polynomials for this feasibility use (all physical rows still verified). In this special case each ORIGINAL f_r affected by at most one direction and (5) literally has at most one term besides f. If |E_i|≤B then k_i≤B. General (1) allows affected sets overlap in chosen equation presentation, because actual linear combinations may isolate independent private derivative images. It is invariant under invertible basis change in Q, unlike particular row-disjoint support sets.

## 4. Mechanical measured candidate packing: exact rank test, approximation and rank-one matroid intersection

Use any measured finite candidate list V of actual nonzero primal translation directions (e.g. previous actual sparse eval-change support≤b directions, or basis/candidates generated by C4 low derivative rank spans, or provided/verified directions). Compute actual D_v and U_v ranks by GF2. Keep candidates with k_v≤B for desired fixed B/degree budget. No claim this list contains all low-rank vectors or favorable bank; exhaustive candidate enumeration may be too large, cap honestly.

For a subset, require both primal independence of direction vectors and direct sum (1) of their attached subspaces U_v. Test exactly by Gaussian on primal matrix and concatenation of chosen U_v bases. Equivalently group of vectors for each item consists of one primal vector in V_primal and k_v basis vectors in separate Q* direct summand; choose whole groups with total vector set independent. General grouped independence (sizes≤B+1) not claimed polynomial exact.

Greedy simple approximation on MEASURED LIST: scan candidates, keep any whose primal direction remains independent of accepted set and derivative subspace adds its full dimension (i.e. intersects current accepted derivative sum trivially). These conditions hereditary; after scan accepted bank is inclusion maximal. Let accepted size a and optimal feasible bank on same list size o. Every optimal direction either lies in span of accepted primal directions (including any shared accepted direction), or not. Number inside span ≤a because optimal primal directions independent. Every other optimal candidate was rejected due derivative intersection at its scan moment (its primal vector not in final span implies not in earlier span); hence U_v has nonzero intersection with final accepted derivative sum U_A. The optimal U_v's pairwise/mutually direct, so choose one nonzero vector in each such intersection; these vectors linearly independent (in distinct direct summands of optimal sum) and lie in U_A. Number at most dim U_A=Σ_accepted k_v≤Ba. Thus

       o ≤ (B+1) a.

Handles rank-zero U_v (cannot fail derivative test), B=0 (greedy primal basis exact) and no targets known. Fixed B constant gives constant-factor bank size guarantee over measured list. This does not imply opt is large or good candidate list complete. If simple affected row sets bound B, same proof or charge each conflicting optimal row-set to a distinct overlap row of accepted bank (≤B per accepted) with primal span charge a. No generic exact optimum for B>1.

Exact polynomial maximum/weighted bank SPECIAL CASE B≤1: each nonzero U_v is line with unique nonzero representative in binary Q*. Let first linear matroid columns be actual primal v for each candidate ID. Second linear matroid columns are the derivative representative for each rank1 candidate; for each rank0 candidate use a distinct artificial auxiliary unit column in independent extra coordinate summand (free in second matroid, faithfully encoding zero derivative contribution). Independent common set iff original primal independent and derivative subspaces direct (rank1 lines independent; free zeros do not constrain). Thus standard deterministic ordinary linear matroid intersection solves exact largest bank, or nonnegative weighted maximum via standard weighted variant. This is a transparent standard matroid-intersection application; no novelty claim for backend, and not generalized unjustifiably to subspaces rank2+. Weight may measure desired direction participation/certified cost, but any such chosen bank still safe by actual criteria.

## 5. Actual previous cloud and scope of bypass

In full odd occurrence-cloud chart of logical positive source with heavy logical labels and independent private p_g split phase bits, actual group violation polynomial d_g=h_g p_g, payload independent of p. Individual pure private direction v_g changes only its one group polynomial (all physical copies identical equation); derivative h_g may constant or nonzero affine, so rank≤1. Distinct groups have disjoint actual affected equations. On Q span of original hard row polynomials the derivative images separate and all private v independent; direct-sum bank holds. These v can be acquired blind from actual support-two changes on distinct normal dictionary in genuine nonzero-heavy-label exact chart, as previous C3 affine retraction proof. The present automatic nonlinear switches also collapse all such modes, EVEN if aggregate mixed derivative normal span large (e.g. bounded-degree cycle cloud earlier all-valid-quadratic low-control bank obstacle). In this specific cloud the earlier affine finite-difference oracle is even stronger degree-one; credit it rather than claim new empirical gain. The new theorem applies to arbitrary measured derivative-separable banks whose switches need not be affine or whose independent valid guard functions emerge only after equation combinations. No claim generic large such bank or that arbitrary degree-rank acquisition succeeds.

After bank compression, residual chart has d−h independent bits with actual polynomial backfill; controlled one-stage target degree (5). If residual dimension small, enumerate exactly; if not, apply another verified polynomial method/retraction with correct residual equations and measured degrees (do NOT assume original physical material normals now affine). Any exact output verified all original physical rows. No general NP/QP/BPP inclusion, no new raw.

Primary standard algorithm references for §4: Jack Edmonds, “Matroid Intersection,” Annals of Discrete Mathematics 4 (1979), 39–49, https://doi.org/10.1016/S0167-5060(08)70817-3 (publisher https://www.sciencedirect.com/science/article/pii/S0167506008708173); András Frank, “A weighted matroid intersection algorithm,” Journal of Algorithms 2(4) (1981), 328–336, https://doi.org/10.1016/0196-6774(81)90032-8. Use ordinary exact matroid intersection on the two measured linear matroids above, with Gaussian independence/circuit tests and rational weights if desired; no new implementation or approximation claim.
