# Compatible inner/outer envelopes, small incompatible cores, and minimal-profile cover

Scope: deterministic finite-field extensions of the incremental common-coordinate basis theorem. Safe superspaces yield lower cover relaxations for exact full-word owner identities. These results make no generic favorable rank/profile/pay guarantee and do not establish actual witness realizability.

## 1. Maximum compatible inner subspace, exact profilewise optimum

Maintain a verified common coordinate basis for a preceding family S_1,...,S_j. As in the incremental theorem, write V=direct sum W_P grouped by occurring membership profiles P. Let U_P=direct sum_{Q containing P} W_Q. For a new supplied space S compute

    L_P=projection W_P of (S intersection U_P),   d_P=dim L_P.

Choose a basis of each L_P and lifts in S intersection U_P. By the earlier minimal-active-profile argument the lifted vectors together are independent. Their span T is a subspace of S with dimension sum_P d_P. Extend each projected basis to W_P, keeping the lifts and adding the remaining W_P basis vectors; the resulting basis of V is triangular with nonsingular diagonal blocks, preserving every old subspace and making T a coordinate subspace. Hence this choice realizes T compatible with the old family, even if T is a proper subset of S.

Conversely, if ANY T' subset S admits a common coordinate basis with the old family, use it as an old-compatible basis. Old profile multiplicities are intrinsic by intersection dimensions, and its transition matrix is block triangular with nonsingular diagonal projection on each W_P. Each T'-selected basis vector of old profile P belongs to S intersection U_P and projects into L_P. Thus at most d_P such axes occur in T'. The constructed T simultaneously realizes these upper bounds for all P. It is maximum-dimensional among all compatible subspaces of S, and maximizes each old-profile multiplicity separately. No additional search over old bases is required.

This is an exact local maximum, and may be strictly smaller than S. One must not replace a true owner response span by a proper inner subspace without additional verification that all actual responses are contained there. In contrast the following dual enlargement is always safe for cover lower bounds.

## 2. Minimum compatible outer envelope by duality

A family of coordinate subspaces in a basis has coordinate annihilators in the dual basis; conversely, a common basis for annihilators gives a common primal dual basis for the original subspaces. The preceding old family remains compatible in the dual. Apply Section 1 to S^perp and the old annihilators S_i^perp. It returns a maximum compatible T' subset S^perp. Put

    E=(T')^perp.

Then E contains S and is compatible with all old S_i; its dimension t-dim T' is minimum possible among such compatible superspaces, because any compatible E' containing S has E'^perp subset S^perp compatible with old annihilators and thus no larger than T'. The reconstructed primal dual basis is exact.

This optimum is even profilewise. A dual axis has membership in S_i^perp exactly when its corresponding primal axis does not belong to S_i, so the old dual profiles are complements of old primal profiles with the same multiplicities. If the maximum inner construction selects d_Q axes in each old dual profile Q, its annihilator envelope contains n_P-d_complement(P) primal axes of each old primal profile P. Every feasible outer envelope contains at least that many, by the inner upper bound. Thus this step also minimizes any nonnegative linear weighting of enlarged profile dimensions. The comparison is among compatible superspaces of the NEW space with the preceding family fixed, not a joint optimum changing all spaces.

Start with no preceding subspaces and process arbitrary true owner span S_r in any order. At each step replace only the new span by the minimum compatible outer envelope relative to the already enlarged preceding family. Reconstruct a basis by duality and continue. Every final owner envelope E_r contains its original S_r, and the E_r share a common coordinate basis. This is a deterministic polynomial construction, with exact measured enlargement dimensions. The result may depend on order; earlier envelopes are never reduced in this procedure. There is no generic bound on expansion or on final owner rank, and no guarantee that the greedily enlarged family minimizes total extra dimension over all possible shared bases.

For an exact full-word owner identity sum U_r=b, U_r in S_r and vanishing on owner success, E_r is a safe superset: every failed-owner response lies in its E_r. Hence b is in the sum of failed-owner envelopes, and any correctly computed weighted envelope cover lower bounds actual failure cost. The enlargement may weaken this bound, but cannot make it unsound. It does not imply existence of a physical assignment matching an optimal envelope cover. If ranks remain at most two the matching cover theorem applies; general ranks admit the profile dynamic program below or ordinary fractional set-cover lower bounds.

## 3. Small obstruction core from a failed incremental insertion

Suppose the true preceding family is compatible and has p distinct occurring profiles. If adjoining a new S fails the exact common-basis criterion, one can explicitly compress this incompatibility to at most p(p-1)+1 subspaces.

For each ordered pair of profiles (P,Q) with P not contained in Q, choose one actual old subspace index in P minus Q. Let J be the union of all chosen indices, so |J|<=p(p-1). Restrict membership profiles to J. Every original inclusion remains, and every original noninclusion remains witnessed by the selected index. Thus the occurring profiles stay distinct (at least one directional noninclusion distinguishes any two) and have exactly the same inclusion poset. The previous basis is also a compatible basis for this restricted old family, with exactly the same profile decomposition W_P (no profile merging). Every corresponding principal upper space U_P is unchanged, since it is the sum of W_Q over the identical upper set in the poset.

Therefore the new-space projection dimensions dim L_P and their sum are unchanged. The original failed equality still fails, proving the selected subfamily plus S is incompatible. This is an actual subfamily witness, not a guessed linear circuit or a mere necessary condition.

A paid structural acquisition can branch on deleting at least one owner from this proven core, since any compatible retained family cannot contain all members. Recompute the incremental test after each deletion, obtaining new cores as needed. With integer positive owner removal costs and a measured bound p on all explored failure-prefix profile counts, budget k gives at most [p(p-1)+1]^k branches and polynomial work per branch (zero-cost owner deletions may be handled initially). Cardinal budget is the unit-weight case. For arbitrary rational costs one needs a separately bounded number of deletions, or the integer scaling bound; we do not claim FPT in a rational monetary magnitude without a minimum positive charge. No generic small p, cheap owner payment or preservation of an unrelated physical objective is asserted.

## 4. Exact weighted cover on minimal active profiles, even at arbitrary rank

In a common coordinate basis, owner E_r contains either all axes in a profile W_P or none, because membership profile P records exactly its containing owners. Thus all axes inside W_P have identical owner coverage. For b, call a profile active if its coordinate block b_P in the direct sum is nonzero. Given any selected owner subset R, condition

    b in sum_{r in R} E_r

is equivalent to each active profile P meeting R (i.e. some owner index r in P is selected). This is exactly coordinate support cover, not merely necessary under a common basis. Within an active profile the number of nonzero axis coordinates is immaterial. More importantly only inclusion-minimal active profiles are needed: every other active profile contains at least one minimal active profile, and any owner covering that smaller P automatically covers its supersets. Let a be the number of inclusion-minimal active profiles.

Each owner now covers a subset of these a requirements. Exact minimum weighted cover is obtained by a 2^a-state dynamic program scanning owners once: from covered mask M either skip owner or set mask M union cover(r) at added w_r, retaining minimum rational cost and predecessor for every state. This is polynomial times 2^a, independent of ambient dimension and owner rank. If b=0 then a=0 and optimum zero. If b is contained in the sum of all envelopes (as the verified identity on a nonempty domain ensures), every active profile has an available owner. No generic bound on a is assumed; measured a=O(log N) gives polynomial cover solving, O(log^2 N) gives QP.

This cover optimum is INVARIANT under changing the common coordinate basis of the fixed family: the equivalent condition b in the sum of selected subspaces is basis-free. No artificial benefit arises from spreading b over more axes. In fact inclusion-minimal active profiles themselves are invariant: transitions between any two compatible bases are invertible block triangular with block P receiving contributions only from Q subset P. A minimal active profile cannot disappear (its diagonal block is invertible, strict active subprofiles absent); any newly active profile must contain some original active profile. Inverse transition has the same form, yielding the same minimal active profiles.

For the enlarged family this statement applies to fixed envelopes; changing the envelope order may change the actual expanded subspaces and hence the cover lower. In the independent local response model (all owner vectors freely chosen in original spans subject only to global synthesis) this support cover is exact if there was no enlargement, since any b in the sum can be decomposed by ordinary linear algebra. For actual correlated U_r it remains merely a sound lower certificate. There is no generic converse or native gap theorem.

## 5. Scope and review

All claims follow from the independently audited triangular incremental compatibility theorem and exact linear duality, not a new stochastic assumption. The core argument was independently conceptually checked by C4. Parent approved freeze; separate envelope/profile peer requested. No raw data accessed. Parent independently reported a negative exact common-coordinate test on the six predeclared small native canonical owner-span banks: all incompatible by the third/fourth owner in both orders, no single-owner deletion restored compatibility. This honest measured failure motivates safe enlargement rather than implying generic incompatibility or a physical lower bound.