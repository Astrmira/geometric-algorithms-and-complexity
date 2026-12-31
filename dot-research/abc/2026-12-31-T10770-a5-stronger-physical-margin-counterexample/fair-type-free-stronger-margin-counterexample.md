# A stronger exact genuine geometric counterexample via four margin tables

This supplement improves the proved physical upper from fair-type-free-geometric-counterexample.md. It uses the general dominated-fair physical type variational bridge or directly the same rank-two type-deficit construction. We do NOT claim this new constant sharp unrestricted.

Keep μ=8/5, T block size five, M block size eight. Use fixed margins (47,47,48,49,49)/30 rather than the earlier (31,31,32,33,33)/20. Define four actual integer tables, each containing five pure rows of 30 I_5 followed by these respective residual rows:

    A: [17,13, 0, 0, 0]
       [ 0, 0,18, 0,12]
       [ 0, 4, 0,19, 7]

    B: [ 0,12,18, 0, 0]
       [17, 0, 0, 0,13]
       [ 0, 5, 0,19, 6]

    C: [ 0,17,13, 0, 0]
       [17, 0, 0, 0,13]
       [ 0, 0, 5,19, 6]

    D: [ 0,17, 0,13, 0]
       [17, 0, 0, 0,13]
       [ 0, 0,18, 6, 6].

Divide all entries by 30. Every table has exactly row sum one and the SAME fixed column margins. Mix them with probabilities

    3376/9011, 7541/270330, 506019/1171430, 58156/351429

respectively, and independently symmetrize within each equal-margin type. All probabilities are positive and sum one. Exact column energy on all five labels is

    e1=701563/540660 =1.297604779343...,
    e1−162/125=21691/13516500>0.

In particular e1 also strictly exceeds the previous physical competitor's energy e0=16073/12400.

Aggregate the row masses of the three margin types α,β,γ with counts n=(2,1,2). Let B be their exact expected type row-mass Gram in this 8×5 stock; let Biso be the corresponding hypothetical e1-isotropic Gram

    Biso_ij=n_i n_j m_i m_j/8 + e1(n_i 1_{i=j}−n_i n_j/5).

Direct rational calculation gives actual-minus-isotropic off differences

    (B−Biso)_αβ=9267/1802200>0,
    (B−Biso)_αγ=0,
    (B−Biso)_βγ=59837/1081320>0.

Row sums of B−Biso vanish. Thus deficit Biso−B is the connected three-vertex PATH Laplacian (no direct α–γ edge), still PSD with rank2 and kernel constants. The centered covariance itself positive on the type-centered subspace follows as before from the pure rows of each type appearing in every table. Repeating blocks and symmetrizing within types gives true fair-type moment limit e1, with strict spectral domination on the two type-centered modes (ordinary population within-type eigenvalues tend to e1 as before).

Therefore the exact physical construction from the earlier counterexample applies without change: with T=5L,M=8L,K=M−h,r=T−3, any fixed h≥1,

    limsup c_min(K,h,r) h²/(4Kr)
       ≤ μ/e1 =865056/701563 =1.23304108112885...

strictly better than 19840/16073 from the earlier margin pattern and than the historical conjecture's 100/81. A concrete strict improvement even over the earlier physical upper is normalized C=617/500=1.234, with fixed θ=9999/10000; the verifier checks C θ²>865056/701563 and C<19840/16073. All exact physical requirements follow the proved nonscalar type-center transfer; no reliance on a numerical optimization LP remains in the final certificate.

Independent verifier checks the four actual row/column tables, type-sym fair diagonal energy, all aggregate cross differences, exact PSD Laplacian sign template and row sums, and explicit constant arithmetic. It does not claim the LP discovery exhausts other margins.