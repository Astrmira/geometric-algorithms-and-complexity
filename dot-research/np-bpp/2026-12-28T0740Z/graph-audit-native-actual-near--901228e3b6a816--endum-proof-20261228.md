# Near-integral actual rational Gram rounding recovers an EXACT integral root metric

Companion to verified integral unit root-metric ADE solver. New bridge proposed by root, proof below. This is an exact acceptance certificate for approximate candidates, not generic metric existence or approximation algorithm. No new physical stock.

Let A actual proper ternary incidence, N=d×n matrix of full real homogeneous normal columns n_i, exact rational rank d. Then A N^T=0 and ker_R N=im_R A^T by full chart rank (dimensions n−d equal), same over Q. Let P any symmetric rational candidate (need not itself positive definite if final check succeeds) and G=N^T P N. Form symmetric nearest-integer H by rounding each G_ij consistently (ties may fixed; below strict conditions exclude ties when uniform). Require rounded diagonal H_ii=2 (e.g. |G_ii−2|<1/2 suffices). For every actual row r of A and every material index j, verify
 Σ_{i∈r} |H_ij−G_ij| < 1.
Uniform entrywise rounding errors ≤δ<1/3 sufficient since actual row has three distinct materials. This is not generic closeness claim, merely exact measured rational inequality (alternatively directly verify AH=0, then error test unnecessary for acceptance).

Because normals sum0 per actual row, Σ_{i∈r}G_ij=0 exactly. Therefore rounded row sum Σ H_ij is integer of absolute value<1, hence0. Thus A H=0 EXACTLY. Symmetry gives H A^T=0, so H annihilates all ker N, not just discarded rows. Choose actual indices I of d independent normals by Gaussian, let N_I invertible d×d, and α=N_I^{-1}N (anchor columns identity). For every j, n_j=Σ_{i∈I}α_ij n_i, so corresponding formal relation belongs ker N=im A^T; annihilation gives H[:,j]=Σ_i α_ij H[:,i], and by symmetry similarly rows. Thus exact factorization

 H=α^T H[I,I] α = N^T P' N,
 P'=N_I^{-T} H[I,I] N_I^{-1}.

No rounding of actual normals or approximate rank change. Verify H[I,I] positive definite exactly; iff P' positive definite by congruence. This d×d rational anchor test suffices, no full large PSD check. H integer, diag2, so P' verified rational integral unit root metric and previous ADE exact solver applies. Candidate P can be nonpositive provided exact rounded anchor passes; failure means UNKNOWN for this route, not original exact NO.

Optional pure sufficient spectral condition: if P SPD, then G PSD of rank d and its smallest positive eigenvalue exceeds n δ (uniform rounding error bound), while operator norm of H−G≤nδ by row/column norm bound. Both G,H vanish on ker N; restricted to its orthogonal complement, H SPD by perturbation, hence anchor SPD. Direct rational anchor positivity is simpler and avoids spectral approximation. All constants strict as above; diagonal condition separate.

No generic method to find near-integral P, no claim approximate Gram data alone without actual row annihilation/full real chart suffices. This converts measured near-integer candidate to an exact root-system certificate, including underdetermined metric equations if such candidate available. All arithmetic exact and polynomial in input bits (rounding integer magnitudes and rational anchor solve).
