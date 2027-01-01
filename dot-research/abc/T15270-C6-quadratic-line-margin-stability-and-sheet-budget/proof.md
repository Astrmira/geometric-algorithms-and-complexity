# C6: Quantitative margin stability and a sheet-complexity budget for quadratic line-contact constructions

## 1. Quantitative stability

This is a companion to the universal 39-color theorem for marked planar collinear sets of size≥4 with exact support quadratics in a common annihilator hyperplane. It applies to arbitrary finite planar stock with arbitrary small perturbations of its augmented Veronese feature vectors, including actual non-Veronese perturbations. It is a sufficient certificate selecting a stable subclass, not an assertion that all nearby support margins are stable.

Write the original augmented features
z_i=(1,x_i,y_i,x_i²,x_i y_i,y_i²) in R⁶,
with distinct planar labels p_i=(x_i,y_i). Let z̃_i be arbitrary perturbed augmented features with first coordinate one, and
η=max_i ||z̃_i−z_i||₂, M=max_i ||z_i||₂.
All actual score coefficient vectors are in one common linear hyperplane U⊂R⁶ containing constants (as happens for an affine projection to dimension four). Lower-dimensional score spaces can be enlarged to such a hyperplane. For any marked subset L of at least four distinct collinear original labels suppose a unit score q_L∈U satisfies
q_L·z̃_i=0 for i in L,
q_L·z̃_j≥m_L>0 for every j outside L.
If there are no outsiders, the mark needs no margin condition; it may be handled by splitting its labels into two colors or by choosing any nonzero polynomial in U vanishing on its line, which exists as below.

Choose three distinct original labels of L. Let E_L:U→R³ be the evaluation operator at their original augmented feature vectors, and let σ_L be its smallest positive singular value. In the ambient coefficient space R⁶ these evaluations have rank exactly three because restricting all quadratics to the marked affine line gives all univariate polynomials of degree≤2 and the three chosen labels are distinct. Restriction to the hyperplane U reduces rank by at most one, hence σ_L>0 and the kernel has dimension at least two.

**Stable mark criterion.** If
m_L>η(1+√3 M/σ_L),
there exists an exact original support q'_L∈U vanishing precisely on L among the original labels and positive on all outsiders. Therefore the hypergraph of all marks passing this criterion is weakly 39-colorable, with an independent set of size at least N/39.

Proof. Since q_L has norm one and is zero on each perturbed marked label, ||E_L q_L||₂≤√3 η. Orthogonally project q_L within U to the kernel of E_L, obtaining q'_L. By singular value decomposition (or the definition of the least nonzero singular value on the orthogonal complement of the kernel),
||q'_L−q_L||₂≤√3 η/σ_L.
The polynomial q'_L vanishes at three distinct collinear original labels, so the entire restriction to that line of degree≤2 vanishes, and all original marks are zero. For any original outsider,
q'_L·z_j = q_L·z̃_j + q_L·(z_j−z̃_j) +(q'_L−q_L)·z_j
≥m_L−η−M√3η/σ_L>0.
Consequently q'_L is nonzero and exact. If the mark contains every label, they are all collinear; any nonzero element of ker E_L suffices for vacuous outside signs. All corrected supports share U, so the earlier universal theorem applies to all stable marks simultaneously. In particular no extra originally collinear outsider label is possible for any mark passing the criterion. QED.

Scores with arbitrary normalization can equivalently compare the margin divided by the score norm. One can select any triple of original contacts to maximize σ_L, and choose any convenient common score extension U when the score space is smaller. The test only certifies positive cases; failing it does not prove actual instability or impossibility.

**Unstable-family inverse.** Let H be the full marked hypergraph, and H_bad its marks not certified stable by the displayed test (with vacant outsider case stable). If τ_bad is the minimum transversal number of H_bad, then
α(H)≥(N−τ_bad)/39.
Indeed remove a minimum transversal of H_bad and select the largest stable color class among the remaining labels. It cannot contain any unstable complete mark because all unstable marks meet the removed set. Hence any family of such constructions with α(H)=o(N) necessarily has τ_bad/N→1. The low or uncertified margins must themselves carry almost all transversal complexity; a few exceptional comparisons cannot be responsible. If α≤C N^(1−δ) then τ_bad≥N−39C N^(1−δ). This does not prove that such unstable families cannot exist.

## 2. A local sheet-complexity budget

Suppose some hypergraph H on N labels admits a decomposition of its marked edge collection into arbitrary subfamilies H_s, each on a subset P_s of labels, where each H_s has an independently verified quadratic planar exact line-contact realization, with potentially entirely different planar coordinates, projective charts, and annihilator per sheet. Each sheet therefore has weak chromatic number ≤39. No simultaneous geometric realization of all sheets is assumed or needed. Let d_v count the number of sheets containing label v. Then
α(H)≥Σ_v 39^(−d_v) ≥ N·39^(− (Σ_v d_v)/N).
Proof: choose one of 39 palette colors independently uniformly for each sheet (unused colors allowed). Retain v if it has the chosen color in every sheet containing it. Survival probability exactly 39^(−d_v), and every edge in any sheet contains at least two colors there, so the retained set cannot contain a whole edge. Take expectation; convexity gives the second bound. Thus polynomial independent-number suppression α=O(N^(1−δ)) in any such decomposition requires average sheet membership ≥(δ ln N−O(1))/ln39. This is a conditional architecture budget, not a claim that the original C6 or the main monograph's three-dimensional first-divergence tangent construction admits such a decomposition.

## 3. Scientific scope and controls

The universal color result, and hence these two corollaries, concern planar *line-contact* quadratic features and their certifiably stable perturbed supports. The main monograph already records a four-dimensional inscribed construction achieving sublinear independent fraction; the stronger original goal of polynomial independent-number suppression remains the target. Neither this result nor the earlier line-projection no-go purports to decide that unrestricted question.

The standalone integer/rational control demonstrates passing examples both when the evaluation restriction has rank three and when it drops to rank two. Lower bounds for its least nonzero singular value come from determinant and Frobenius/Gram bounds, so no numerical SVD is needed for these examples. The proof itself uses exact real-norm inequalities, not those finite examples.
