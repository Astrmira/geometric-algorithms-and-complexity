# Exact fair collision energy for T≤3, all M≥T

This is an independent finite transport theorem about historical Conjecture C. Its conclusion is valid for these dimensions despite the counterexample at M=8,T=5 in the separate supplement. Write F(M,T) for the supremum of min_i E[Σ_j U_ji²], with row sums one and arbitrary fixed column sums m_i shared by every table in the mixture. Then

    F(M,T)=E(M,T)/T³   (T=1,2,3; every integer M≥T),

where E is the exact Euclidean uniform table squared-sum recursion. Uniform margins achieve the value by symmetrizing an extremal uniform table among column permutations.

## Column cap and trivial residues

For each fixed column, its nonnegative entries ≤1 and total m give Σ_j U_ji²≤f(m)=floor(m)+frac(m)², by transferring mass from a smaller interior entry to a larger one until one reaches 0 or 1. This continuous f is strictly increasing. Some m_i≤M/T, so every mixture has fair energy ≤f(M/T). The latter equals E(M,T)/T³ whenever T divides M, or the nonzero remainder of M mod T divides T (take one pure row per column for each quotient and disjoint equal groups in the residual rows). This exhausts T≤2 and T=3 except M=3q+2.

## Remaining residue T=3, M=3q+2

The uniform threshold is e=q+10/27 (Euclidean residual E(2,3)=10). Suppose a better mixture exists. Each column cap strictly exceeds e, implying

    q+√(10/27)<m_i<q+2−2√(10/27)<q+1.

The upper follows from the sum 3q+2 and the other two lower bounds. Every vertex of the transportation polytope has acyclic support in the bipartite row-column graph (otherwise an alternating cycle perturbation gives two distinct feasible tables averaging to the vertex). There are M+3 vertices and at most M+2 positive edges. Every row has degree ≥1, so at most two rows are nonpure. A pure row has its sole entry 1, and column i may contain at most floor(m_i)=q pure rows. Thus there are exactly M−2=3q pure rows, q in each column, and two residual rows with column sums r_i=m_i−q in (0,1), Σr_i=2. Residual total support has at most 4 edges; the three nonzero column sums require at least one entry per column. Since all r_i<1 and each pair sums >1, at least one column is split; exactly one column is split, and the two unsplit columns go in distinct rows. Any such residual vertex is a star indexed by the split column i. (Row permutation does not change its collision vector.)

Set t_i=1−r_i>0, Σt_i=1. The two unsplit columns j,k have energies r_j²,r_k²; the remaining column i consists of t_j,t_k, giving energy r_i²−2t_jt_k. Let L_i=2t_jt_k>0. For every such vertex, the weighted sum of column energies (after subtracting q per column), with weights 1/L_i, is exactly

    Σ_i r_i²/L_i −1.

For arbitrary feasible tables the weighted square energy is convex, so is bounded by this same vertex value; the fact that the polytope is compact gives a vertex decomposition. Hence the same upper holds for any mixture, without requiring a measurable choice of decompositions. Its minimum expected residual energy ≤

    [Σ_i r_i²/L_i−1]/[Σ_i1/L_i]
    = Σ_i t_i(1−t_i)^2−2t_1t_2t_3
    = σ_2(t)+σ_3(t) ≤ 1/3+1/27 = 10/27.

The first equality uses multiplication by 2t_1t_2t_3 and Σt_i=1; the last inequality is Cauchy (Σt_i²≥1/3) and AM–GM. This contradicts strict improvement. Uniform margins attain the bound. The proof covers any real fixed margins and arbitrary probability mixtures, not only rational tables.

## Independent exact controls

The verifier enumerates actual integer-scaled residual 2×3 transportation tables and checks the weighted vertex-energy upper on every feasible table, and checks the symmetric-polynomial inequality exactly for a grid of positive rational deficits. Uniform three stars are explicitly verified to attain 10/27. The proof above is continuous; the finite controls are independent diagnostics only.