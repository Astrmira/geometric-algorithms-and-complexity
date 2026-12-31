# Exact population covariance gap of the historical fair-energy counterexample

This is the population-covariance lemma used in a new, noncollinear high-free construction. It refers to the genuine fair collision counterexample M=8,T=5 from fair-collision-counterexample.md. Here A,B,C denote the 31/20,32/20,33/20 margin types respectively, with counts n=(2,1,2), proportions π=n/5. Write e0=16073/12400 and μ=8/5. Then

    e0−e_uni = 13/62000 >0,  e_uni=162/125.

## Exact type moments

Use the proved mixture with base U,V,W (five pure rows of 20I plus the residual lists, all divided by 20) and total weights (649,234,791)/1674. Its symmetries swap equal-margin columns only, leaving the type row-mass moment matrix unchanged. The expected type aggregate row-mass Gram B (sum over all columns of a type on each row, then product and sum over rows) is exactly

    B = [[8251/3100,   8701/74400,   4783/14880 ],
         [8701/74400, 16073/12400,  13901/74400],
         [4783/14880,13901/74400,   25963/9300 ]].

Every individual column expected squared energy is e0 by the proved fair certificate. The type aggregate moment matrix of an isotropic centered covariance with this same diagonal level would be

    Biso_ij = n_i n_j m_i m_j/8 + e0 (n_i 1_{i=j}−n_i n_j/5).

Define the actual deficit matrix D=Biso−B. Its three off-diagonal entries are

    D_AB=−5741/372000,
    D_AC=−926/11625,
    D_BC=−16861/372000.

Its diagonal entries are 11791/124000, 3767/62000, 46493/372000. Each row sums exactly zero; thus D is the ordinary weighted graph Laplacian on these three types with all three strictly positive edges. It is PSD, rank2, kernel span(1,1,1), strictly positive on the quotient. In particular the actual fair moment differs in the favorable direction: actual type cross overlaps exceed isotropic targets, and centered type covariance is LOWER than the isotropic covariance on the centered type subspace. This is not an indefinite incompatibility.

## Population on arbitrarily many actual labels

Take T=5L, M=8L. Repeat L genuine base blocks independently (or use the SAME drawn base table in all blocks), then independently uniformly permute labels within each margin type globally. This defines an abstract mixture of actual row-one M×T tables with fixed margins 31/20,32/20,33/20 repeated L times each type count n_i L. Let H0 be the centered Gram expectation of those score tables, subtracting m mᵀ/M. It is supported on P=1_T^⊥, because each table is row-one.

Besides u=1_T/√T, decompose the label space into within-type contrast subspaces and the three-dimensional type-constant subspace spanned by unit vectors χ_i=1_{labels of type i}/√(n_i L). Its centered portion W_type is the 2-dimensional subspace perpendicular to u (which corresponds to vector √n/√5 in this basis).

The type-constant compression of H0 is the fixed matrix

    Ktype = diag(n)^−1/2 [B−(n_i n_j m_i m_j/8)_{ij}] diag(n)^−1/2.

This is exact, not asymptotic: aggregate moments scale by L under block repetition, and basis normalization divides by L. Its kernel is √n. It is strictly positive on W_type: each original base table contains a pure row of each type, so for any three type coefficients w, zero variance of w·(row type masses) would force all three w_a to coincide (compare the pure rows). The centered type Gram is therefore PSD with kernel exactly the constants in raw coefficient coordinates, and Ktype with kernel exactly √n. 

Moreover the exact computed deficit gives

    e0 (I−√n√nᵀ/5)−Ktype = diag(n)^−1/2 D diag(n)^−1/2.

It is strictly PSD on W_type. Thus there exist fixed constants 0<κ1≤κ2<e0 such that both nonzero eigenvalues of Ktype are between κ1,κ2. The individual within-type contrast eigenvalues of H0 are λ_a=e0−G^raw_{ij} for two distinct labels of the same type (centering cancels on these contrasts). They converge to e0, since within-type off moments are O(1/T) after permutation: total off moment scales O(L), distributed across Θ(L²) pairs, and same for off type pairs.

Thus the population has all T−1 eigenvalues positive and uniformly bounded away from zero on P, and only a fixed TWO-dimensional component has a nonvanishing deficit below e0. The remaining within-type eigenspaces approach e0, with entrywise mean G^raw off O(1/T). No geometric collinearity is assumed in this lemma.

## Opportunity for true geometry (separate construction theorem)

The actual A5 model can afford two additional free type-center directions by taking T=r+3 rather than r+1 high labels. The low simplex uses N=K−T free dimensions including the common g axis, and two centered type directions give N+2=K−1−r, precisely the allowed dimension. Physical normalized cost remains asymptotically unchanged because T−r fixed. Positive target type deficit computed here is the necessary sign for using true extra free Gram (must be PSD), not a formal signed correction. The separate full construction must also preserve actual nonnegative shifted score tables by nonscalar population matrix correction, and actual unit/pair/height geometry; those are not asserted merely from this lemma.