# Linear reciprocal-direction stability with gross pair outliers: sharp failure budget

This is a direct quantitative extension of the exact line-graph failure gap and the sparse cotangent-circle stability theorem. It allows arbitrary unbounded errors on selected exceptional pair identities while retaining linear fit error in the ordinary tested residual, under fixed nonisotropy and separated base cotangents. It is a direction-only theorem, not a physical common point-stock result.

Keep the separated exact-anchor model: m≥4 non-anchor triples with z_i=T x_i−y_i, T>2, |x_i|≤M, gaps ≥s>0. For every ordinarily good tested pair, assume its circle residual |(c_ij−q)²+b_ij²−k²|≤ε, q=T/2, k=sqrt(q²−1). There is no residual bound on pairs declared bad.

## Full pair data: four bad-graph components suffice

Form a graph on the m labels using only the bad pairs as edges. If this graph has at least four connected components, choose one reference point from each of four distinct components. Every pair among these four references is good, and any remaining point belongs to just one bad-graph component, so it has a good pair to at least three of the references (all those in other components). Thus the already proved sparse four-reference/three-contact linear stability theorem applies verbatim, with the same L_s(T,M,s) bound to an exact common reciprocal line. No test within a bad component is needed.

In particular at most f≤m−4 bad pairs automatically suffice, because each edge reduces the number of components from m by at most one. The threshold m−4 is sharp even at ε=0: the earlier star-plus-one-leaf-edge actual rational direction bank has exactly m−3 failed identities, all other circle residuals zero, no common reciprocal line, and precisely three bad-graph components (one component containing the off-line point and its m−3 failed contacts, two isolated successful contacts). Thus no theorem guaranteeing vanishing fit error can uniformly tolerate m−3 arbitrary bad pairs. The four-component form can even tolerate many more bad pairs if they cluster.

## Sparse fault-tolerant selected data

For an allowed number f≤m−4 of bad tested pairs, use exactly the earlier selected graph: K_{f+4} reference labels with all pair checks, and for every remaining point check f+3 distinct reference contacts. There are at most f bad reference pairs, hence the reference bad graph has at least four components. By the preceding result the reference set admits a single exact circle line c',b' fitting all its y residuals by ≤L_s ε. Every remaining point D has ≥3 good tested reference contacts regardless of which f errors occurred.

The following refinement proves a linear bound for **all** points without reselecting or changing the common already fitted reference metric. Let B=max(L_s, (6M²+4M L_s)/s). At D the completed-square two-cluster lemma gives two of its three good incident slopes within sqrt(2ε). The exact two-reference interpolation argument bounds D's deviation from its two reference points' line by 4M² sqrt(2ε)/s. Extrapolating the reference fit incurs ≤4M L_s ε/s. Therefore if ε≥1, its error to the common exact reference circle line is already ≤B ε. If ε≤1, every point has residual magnitude ≤B sqrt(ε). Apply the literal pair-circle tangent identity to any good contact i,D:

R_iD = 2(g_D e_i−g_i e_D)/(x_i−x_D)+Δc²+Δb²,

where d=c'−q, d²+b'²=k², g_i=d+b'x_i and e_i is the residual to the common reference line. Its squared part is bounded by 4(1+M²)B² ε/s². Put K_f=M[1+4(1+M²)B²/s²] and γ=k/[1+2(M+1)/s]. Among any three separated good contact references, at least one has |g_i|≥γ by the two-point argument. For that i, |R_iD|≤ε, hence |g_i e_D−g_D e_i|≤K_f ε. Also |e_i|≤L_s ε and |g_D|≤k(M+1). Thus

|e_D|≤[K_f+k(M+1)L_s] ε/γ.

Combining the regimes and reference errors gives the explicit whole-stock fit bound L_f ε, where L_f=max(B,[K_f+k(M+1)L_s]/γ). The z residual is the opposite of the y residual by the exact anchor sum. This uses only the prescribed good tested residuals; the bad ones may be arbitrarily large. If anchor defects are bounded and the z-gaps are separated as in the previous sparse approximate-anchor theorem, first correct z to T x−y and increase the good literal residual bound by its proved cotangent derivative error. The same graph selection and estimate then apply with the correspondingly increased ε, plus the anchor correction error in original z. There is no assumption of a common multi-site point stock.

The tested-pair count and sharp infeasible f threshold are exactly those of the earlier fault-tolerant exact checker. This is a quantitative strengthening, not a claim of a minimum test design for intermediate f.

## Independent controls

The standalone rational replay uses 32 actual noisy reciprocal-ray stock controls. It checks 80 varied full-pair outlier budgets, 32 masks with arbitrary within-component residual exclusions, 80 sparse K_(f+4) reference/contact fault budgets, 3000 actual selected good residual inequalities, and the existence of the exact reference metric fit within the stated bounds. Separately, 47 exact rational non-common sharp stocks m=4..50 verify precisely m−3 nonzero residual pairs and exactly three bad-graph components at zero target residual. All exit0. The analytic proofs of interpolation and tangent linearization are as in the frozen stability packets; these controls specifically test the new component selection and fault-budget extensions.
