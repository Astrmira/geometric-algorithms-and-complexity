# Affine-independent guard profiles and a sharp mask Hall criterion for nonincreasing event projection

Graph/C4, 2026-12-28. Abstract extension of C4's rank-two retained guard-plane grouped Gaussian projection. Credit C4's pair-mask pseudoforest idea and exact ≤3-profile method. The new condition allows arbitrary mask sizes when retained profiles are affinely independent, and characterizes the universal rank-count inequality by a finite Hall flow. No favorable guard acquisition or generic termination.

## 1. Retained affine-independent profiles

Use C4's verified binary affine forbidden-event bank, each event on a normal subspace of rank≤2 with a specified forbidden functional. Choose a measured guard space G of any rank, and H=span(G, all event planes P disjoint from G). If H is proper in the current V, eliminate complement Z. As in C4's proof, every affected event P not contained in H has rank2 and intersects G and H in exactly one line h. Avoidance of its forbidden profile is a private affine equation y(c)=e+x(b) activated only when x(h) takes its specified value (all offsets verified). Rank-one events are contained in H.

Let A be the COMPLETE set of allowed functional profiles on G under the retained G-supported constraints. It must be explicitly acquired/verified (e.g. enumerate all 2^dimG phases if measured small); a partial list is not sufficient. Assume A is affinely independent as points of G*, verified by rank of differences from one chosen point. Thus |A|≤dimG+1. Every Boolean labeling of those points extends to an affine Boolean function on full G*: choose arbitrary constant at base point, prescribe a linear functional on the independent difference basis, extend to all dimensions. A proper nonempty mask S⊂A can therefore be specified by a single affine literal x(h_S)=ζ_S on retained profiles (nonconstant there implies h_S≠0); empty/full masks are absent/unconditional. This replaces the rank2 ≤3-profile special mask lemma by a measured general condition. No claim arbitrary large G has such profiles.

Group activated private equations by exact mask S⊂A, with m_S rows and private coefficient rank q_S. Gaussian-eliminate each group, emitting m_S−q_S guarded compatibility failures as rank≤2 events using the mask affine literal. Retain independent pivots. For every allowed profile p merge pivot equations of groups containing p, compute merged private rank r_p, emit their residual compatibility failures guarded by the singleton {p}, again one affine literal (unless unconditional). C4's exact projection proof applies: a retained boundary x selects one p, group consistency plus merged consistency iff the complete selected private system solvable; untouched events remain. Reverse any Gaussian solution with stored actual affine RHS. No branching on all guard profiles is needed beyond this explicit local profile enumeration. Empty/inconsistent prescribed event profiles discarded or rank-reduced as in the mother proof; derived rank0 contradiction safe.

## 2. Universal rank-count correction = mask demand Hall condition

The number of emitted events is at most

    M_affected + Σ_S (|S|−1) q_S − Σ_{p∈A} r_p.

For each active mask group p∈S, the merged rank r_p is ≥q_S because it includes that group's independent pivot rows. A sufficient purely combinatorial criterion for the correction nonpositive for EVERY private coefficient configuration is:

Construct a bipartite flow from distinct nonempty masks S to profiles p∈S, with demand |S|−1 at S and capacity one at each profile p (edges unlimited between a mask and its member profiles, or capacity one per edge). Require a feasible flow satisfying all mask demands. Singleton masks have demand0. Equivalently by ordinary maxflow/Hall, for every subfamily B of masks,

    Σ_{S∈B} (|S|−1) ≤ |union_{S∈B} S|.                      (1)

Given such flow w_{S,p}, we have exactly

    Σ_S (|S|−1)q_S = Σ_p Σ_{S∋p} w_{S,p} q_S
                     ≤Σ_p r_p Σ_{S∋p}w_{S,p} ≤Σ_p r_p.

Thus the event count cannot increase. This is a mechanical polynomial flow test in the explicit mask/profile bank; no assumption disjoint private subspaces. For pair masks, demand one per ordinary edge between profiles, and Hall precisely says every edge subgraph has at most as many edges as vertices (pseudoforest condition for simple pair-mask graph); C4's rank2 three-profile case automatically satisfies it.

The condition is NECESSARY for the universal rank inequality given just a mask family, not asserted necessary for a particular actual projection. If Hall fails on B, choose the same one-dimensional nonzero private row space for every group S in B, q_S=1, and zero spaces for all other groups. Then each r_p=1 on union B and zero outside. The correction Σ_{S∈B}(|S|−1)−|union B| is strictly positive by failure. Hence there can be no universally nonpositive rank correction using only that mask incidence pattern. This abstract private-space example need not make every emitted affine event distinct or be a realized native stock; it proves sharpness of the RANK-COUNT inequality, not of actual final deduplicated event count.

If Hall fails, an actual measured configuration may still satisfy the rank inequality because its merged ranks are larger than those in the extremal common-line example. Compute the actual correction directly and accept any verified nonincrease. No generic failure inference.

## 3. Optional unconditional mask elimination and scoped iteration

If a mask group activates on all A, its private equations are unconditional on the retained boundary. One may Gaussian-eliminate its q-full pivots globally first, emitting its m-full−q-full unguarded compatibility failures, solve those pivot coordinates as affine functions of x and residual private free variables, and substitute them into every other conditional equation. This exact substitution preserves all other masks and may create zero coefficient rows, handled by their guarded compatibility failures. Reverse recovery restores the unconditional pivots after the residual Gaussian solution. This removes the full mask from the overlap count and saves q-full event slots before applying the residual grouped/Hall analysis. It may rescue some otherwise unhelpful rank-count tests, but no generic gain claimed.

Every successful productive projection decreases total normal rank. If a measured acquisition strategy always finds guards with verified full profile list, affine independence, and either the Hall condition or actual nonpositive correction (accounting for unconditional savings), the event count does not grow, and repeated Gaussian transformations have polynomial overhead in the explicit guard/profile bank sizes. Enumerating arbitrary guard subspaces or full profile sets can itself be expensive; supplied/checked small banks are the premise. This is not a universal polynomial termination guarantee, especially for larger unknown guards. If unable to continue, UNKNOWN; exact contradictions and reconstructed witnesses only under the exact projection semantics.

No raw inventory, no all-legal fixed-gap criterion or NP inclusion. This is a sharp finite combinatorial rank-accounting extension to a measured affine-event projection backend.
