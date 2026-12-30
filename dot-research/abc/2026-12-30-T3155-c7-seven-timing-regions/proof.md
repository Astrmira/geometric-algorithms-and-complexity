# Every seven-letter maximal uniform failure has two open timing regions

All 27 exceptional maximal seven-label DS3 words in c7-all-seven-letter-weak are not merely infeasible at one equally spaced list: each has an open impossible time region containing the uniform grid and an open feasible time region containing its stored nonuniform rational witness. Both radii can be computed exactly.

## Negative neighborhoods

Fix one exception word W of length L and one frozen positive Farkas dependence with K terms. Each term is a strict prescribed winner/comparator inequality at one of the samples t_i, with row coefficients +m(t_i) for the winner and -m(t_i) for the competitor, m(t)=(1,t,t²,t³). Let r be the number of labels touched by these K rows (possibly smaller than the seven physical labels). The signed row coefficients sum across labels to zero in each degree. Hence these rows lie in a fixed subspace of dimension at most 4(r-1), and deleting the four coordinates of any one touched label is an injective coordinate map on that subspace.

For all 27 frozen dependencies, K=4(r-1)+1. Form the K×K matrix M(t) whose columns are these reduced signed coefficient rows, with one new row of ones. At base time list t_i=i (zero-based), exact determinant checks confirm M_0 invertible. Thus z_0=M_0^{-1}e_K is the strictly positive normalized Farkas dependence, sum entries one; exact checks reproduce the archived integers divided by their sum. Set

R=||M_0^{-1}||_infty,    μ=min_j z_{0,j}>0.

If all |t_i-i|≤e≤1/4, then |t_i|≤L. For each degree j=1,2,3 the absolute change in t_i^j is at most j L^{j-1}e≤3L²e, and constant terms do not change. The perturbation Δ=M(t)-M_0 therefore has maximum absolute row sum at most 3 K L² e. Choose the exact rational radius

e_- = min{1/4, μ/(12 R K L²)}.

Then ||M_0^{-1}Δ||∞≤μ/4≤1/4. The Neumann inverse bound gives M(t) invertible and

||z(t)-z_0||∞
= ||(I+M_0^{-1}Δ)^{-1} M_0^{-1}Δ z_0||∞
≤ 2·(μ/4)·||z_0||∞≤μ/2.

Thus every entry of z(t)=M(t)^{-1}e_K remains ≥μ/2>0; its reduced signed coefficient sum is zero, and the omitted label coordinates also sum to zero by the fixed zero-label-sum identity. Summing any alleged strict winner inequalities with these positive weights again gives 0>0. All perturbed time lists automatically remain strictly increasing because e≤1/4. This proves nonrealizability throughout the entire coordinate box, not only a generic or one-directional perturbation.

## Positive neighborhoods

At the frozen nonuniform witness p_v, with rational t_i, define for each winner/comparator pair q_{i,u}=p_{W_i}-p_u. Its margin g=q(t_i)>0 is rational. On any |t_i'-t_i|≤1, write L_*=1+max_i|t_i|. The derivative of q is bounded in absolute value by B=Σ_{j=1}^3 j|q_j|L_*^{j-1}; q_j are its coefficient differences. Every perturbation radius ≤g/(2B) preserves the margin by the mean-value theorem (if B=0 no restriction). Take the minimum of these bounds, 1/4, and one quarter of the smallest consecutive sample gap. This rational radius e_+>0 preserves all strict comparisons and sample order simultaneously, with the same polynomials, so the nonuniform positive region is also open.

The two regions can be related to any common affine time normalization; they are statements about prescribed strict sample grids, not exact switch locations. This is a stronger timing-dependence conclusion than isolated rational NO/YES controls.

## Independent numerical-free check

check.py rebuilds all 27 reduced matrices from exceptions.json, uses exact SymPy rational determinant and inverse, confirms all normalized archived weights and K=4(r-1)+1, computes R, μ and both exact radii. Every negative and positive radius is strictly positive. The minimum certified negative radius in the original integer-grid coordinate is 22352/182266652055214125. The maximum certified negative radius is 24167/74839755064944. The individual values are in results.json. The smallest positive radius (in the supplied [-1,1]-normalized nonuniform coordinate) is 3629371422620104216341509/76088881728515625000000000000. These conservative sufficient radii are not claimed sharp. The proof does not depend on numerical LP or floating rank tests.

Run: python3 check.py path/to/c7-all-seven-letter-weak/exceptions.json

This establishes robust timing dependence for all 27 maximal words; it does not create any all-time obstruction, and leaves the unrestricted weak and marked-pair questions beyond seven labels open.