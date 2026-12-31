# Euclidean entrywise majorization does not extend to Gram spectral majorization

For row-sum T and column-sum M uniform transport matrices, the Euclidean greedy table majorizes the sorted entries of every feasible table. It does not in general maximize the ordered partial sums of the eigenvalues of PᵀP.

Small exact counterexample M=4,T=3. Both following integer matrices have every row sum 3 and every column sum 4:

    P₀=[3 0 0; 0 3 0; 0 0 3; 1 1 1] (Euclid);
    P₁=[0 3 0; 0 0 3; 2 1 0; 2 0 1].

Then

    P₀ᵀP₀=[10 1 1; 1 10 1; 1 1 10]=9I+J,
    P₁ᵀP₁=[8 2 2; 2 10 0; 2 0 10].

P₀ Gram spectrum (12,9,9). P₁ Gram spectrum (12,10,6) by the independent eigenvectors (1,1,1),(0,1,−1),(−2,1,1). Hence top-2 spectral sum for P₁ is 22>21 for P₀, while total squared-entry energy is LOWER (28<30). In the row-one normalization these numbers divide by 9. This is also a violation of the tempting inequality Σ(λ(G)−floor μ)_+ ≤ T(e(μ)−floor μ): P₁ normalized has excess 4/9 vs Euclidean residual total 1/3.

Therefore old-score optimization for distributed free-rank modes cannot simply replace uniform transportation entrywise majorization by Ky Fan spectral majorization. A deliberately nonmaximal trace may allocate more energy to selected modes. This narrow transport counterexample does not itself realize a lower-cost original geometry and does not refute geometric Conjecture A. See uniform-completion-geometric-tradeoff.md for an orthogonal theorem limiting coordinate-active singleton reservoirs.