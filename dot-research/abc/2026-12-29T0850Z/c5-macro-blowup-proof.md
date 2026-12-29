# C5: complete multi-cluster blow-up ball catalogue, and six independent sixteen-site cluster layouts

Scope: ordinary Euclidean finite ball traces, including degenerate affine relations and sphere ties. This gives a new exact asymptotic catalogue primitive for multi-point constructions; it does not establish H(16,3)=12. Among the six searched genuine cluster layouts the strongest exact witness below has \(\tau_3=11\), the already known unrestricted lower endpoint.

## 1. Polynomial-trajectory catalogue

Suppose \(p_i(\epsilon)=a_i+\epsilon b_i\) are distinct for all sufficiently small positive \(\epsilon\), and their augmented affine rank is four there. The fixed \(a_i\) need not be distinct. Define for every four-set \(I\)
\[
 D_I(\epsilon)=\det(1,p_i(\epsilon))_{i\in I}
\]
and every five-set \(J\)
\[
 E_J(\epsilon)=\det(1,p_i(\epsilon),\|p_i(\epsilon)\|^2)_{i\in J}.
\]
These are polynomials of degrees at most three and five respectively, by multilinearity in the one constant and three affine-coordinate columns and, for E, the extra quadratic norm column.

For \(\epsilon\downarrow0\), their signs are determined exactly by their first nonzero coefficients (identically zero polynomials have sign zero). In each five-set, signed four-row cofactors are the affine relation if not all zero, and its norm residue is exactly E. The companion complete affine-circuit criterion therefore reconstructs **all strict ball traces** from the signs of these first nonzero coefficients. A five-set with all cofactors zero is invalid as a rank-four relation and ignored. This includes higher-order degeneracies; no limiting ball center, compactness or bounded-radius assumption enters. Nonempty strict score witnesses are true Euclidean balls because some positive power forces their squared radius positive.

The complete catalogue is constant for every sufficiently small positive \(\epsilon\). More quantitatively, for each nonzero polynomial \(F(\epsilon)=c_k\epsilon^k+\cdots+c_d\epsilon^d\), if \(0<\epsilon\le1\) and
\[
 \epsilon\sum_{j>k}|c_j|<|c_k|,
\]
then its leading sign is strict. Taking the minimum over all nonzero D,E gives an explicit positive uniform range where every sign, including the circuit residue sign, is stable. All-zero polys stay zero. For integer input, choose integer \(M\ge2\) with \(M>\sum_{j>k}|c_j|/|c_k|\) for every nonzero polynomial, and additionally large enough that distinct clusters stay distinct. Then \(0<\epsilon\le 1/M\) suffices.

This is particularly useful for blow-up constructions in which several macroscopic sites are replaced by clusters at an arbitrarily small scale. Unlike an argument restricting sphere centers to a bounded region before taking the limit, the signed polynomial catalogue is complete at the physical scale.

## 2. Geometric leading-order formula for at most four independent macro centers

Let \(a_0,\ldots,a_{q-1}\) be distinct affinely independent macro centers in \(\mathbb R^3\), \(q\le4\), and put \(p_{j,k}(\epsilon)=a_j+\epsilon b_{j,k}\). Fix a four- or five-set of selected micro sites. For each represented cluster choose its first selected row as representative. Let g be the number of represented macro centers.

For a four-set, subtract the representative row from every other row of its same cluster and factor \(\epsilon\) out of each such difference. The coefficient of degree \(4-g\) is the determinant with representative rows \((1,a_j)\) and difference rows \((0,b_{j,k}-b_{j,k_0})\), in the original row order. All lower coefficients vanish. This leading coefficient is a nonzero polynomial for generic micro parameters: the macro representative rows are independent and arbitrary micro differences can span the remaining quotient dimensions. A single-cluster four-set is exactly its micro affine determinant times \(\epsilon^3\).

For a five-set with \(g\ge2\), the corresponding coefficient of degree \(5-g\) is the determinant of the representative rows
\[
 (1,a_j,\|a_j\|^2)
\]
and the difference rows
\[
 (0,d,2 a_j\cdot d),\qquad d=b_{j,k}-b_{j,k_0}.
\]
Indeed the quadratic height difference has expansion
\[
 \|a_j+\epsilon b_{j,k}\|^2-\|a_j+\epsilon b_{j,k_0}\|^2
 =2\epsilon a_j\cdot d+\epsilon^2(\|b_{j,k}\|^2-\|b_{j,k_0}\|^2).
\]
All lower coefficients vanish. This leading coefficient is again a nonzero polynomial for generic micro parameters; here one must justify that the tangent subspaces of different macro sites can supply the required quotient dimensions.

To see this, subtract one macro representative row from all other representative rows. Inside the four-dimensional difference space (first homogeneous coordinate zero), the \(g-1\) independent macro differences span a subspace M. For cluster j, its possible first-order difference rows form the three-dimensional tangent subspace
\[
 T_j=\{(d,2 a_j\cdot d):d\in\mathbb R^3\}
\]
in the four nonconstant coordinates. At least one macro difference between \(a_j\) and another represented \(a_k\) lies in M but not in \(T_j\): its height component minus \(2a_j\) dotted with its spatial difference is \(\|a_k-a_j\|^2>0\). Hence \(T_j+M=\mathbb R^4\), and \(T_j\) projects surjectively onto \(\mathbb R^4/M\), of dimension \(5-g\). Every required micro difference row can thus be chosen successively independent in this quotient, even if several rows belong to one cluster. Their independent micro parameters make the determinant polynomial nonzero. This proves the generic leading-order formula simultaneously for every finite choice of rows by excluding a finite union of proper algebraic zero sets.

For a five-set wholly in one cluster, translation and positive scaling of the physical paraboloid lift give exactly \(\epsilon^5\) times the micro sample's five-row determinant. This too is generically nonzero. Thus the complete catalogue at all small scales of a generic independent-macro construction is determined simply by the explicit macro/tangent determinants above. For exceptional micro choices with vanishing leading determinant, section 1 remains exact by proceeding to the actual first nonzero coefficient.

## 3. Six exact sixteen-site cluster templates

Use regular tetrahedral macro centers
\[
 a_0=(1,1,1),\quad a_1=(1,-1,-1),\quad
 a_2=(-1,1,-1),\quad a_3=(-1,-1,1)
\]
and take the first q of them for q clusters. The certificate supplies all integer micro coordinates \(b_{j,k}\) for six independently searched cluster-size choices. Search served only to nominate numerical candidates, which were then rounded to integer micro coordinates; all claims here are exact for the frozen integer stocks and all scales in their analytic validity ranges. Each of the six stocks has nonzero leading coefficient in every four/five determinant at the predicted order. The complete trace catalogue has 2517 masks in each case, as expected for simple four-dimensional score-parameter arrangements, but their triple and omission counts differ:

| Macro-cluster sizes | Certified upper bound on epsilon | Exact triples | Safe five-sets | Safe six-sets |
|---|---:|---:|---:|---:|
| 8+8 | \(1/537208507138442\) | 171 | 116 | 1 |
| 10+6 | \(1/7705337273397191\) | 178 | 109 | 2 |
| 6+5+5 | \(1/111739751880818343978\) | 170 | 139 | 3 |
| 7+5+4 | \(1/744417639524210485691\) | 179 | 115 | 1 |
| 4+4+4+4 | \(1/254524405193232281969787014\) | 180 | 83 | 0 |
| 11+5 | \(1/995107643313397\) | 180 | 105 | 1 |

The four equal macro-cluster stock thus supplies an exact \(\tau_3=11\) example for **every** sufficiently small positive cluster size in the displayed range: it has safe five-sets, while every six-set contains a strict exact triple. The unrestricted lower value 11 was already known, but this witnesses it in the independent tetrahedral-cluster regime. This is not a witness for 12; it still has 83 safe five-sets. None of the other five tested cluster stock templates produces a higher candidate, and no universality claim for these cluster profiles is inferred from their searches. The enormous denominators are conservative exact leading-coefficient margins for these particular integer stocks, not a necessary geometric scale.

## 4. Degenerate aligned tetrahedral product control

For a deliberate nongeneric control put \(b_{j,k}=a_k\), with all four macro centers and all four micro labels. Then the sixteen sites are \(a_j+\epsilon a_k\). Here there are many identically vanishing determinants and some higher-order leading coefficients; blindly keeping only the expected generic first term would be wrong. The full polynomial criterion computes 564 identically zero four-determinants and 1584 identically zero five-determinants; 792 four-determinants and 2256 five-determinants vanish at their expected generic order (including the identically zero cases). For all \(0<\epsilon\le1/8\), the exact full catalogue has 1289 masks, 52 triples, 1944 safe five-sets and 1640 safe six-sets.

There is also a direct geometric obstruction to a twelve-hit witness in this aligned product, independently of the computation: the four diagonal sites \((1+\epsilon)a_j\) can be omitted together with any one off-diagonal site. If a ball contains two diagonal sites, it contains both cross points \(a_i+\epsilon a_j\) and \(a_j+\epsilon a_i\) on their segment (by convexity and positive interpolation coefficients). At most one of these cross points is omitted, so the ball cannot miss the hit set. Thus any missed ball contains at most one diagonal and the one additional omission, giving a safe five for every positive \(\epsilon\) for which all sites are distinct. This argument works for an arbitrary four-point base in the same self-Minkowski product, not only a regular tetrahedron. The polynomial control goes further by computing the exact actual catalogue at small scales even in this highly degenerate setting.

## Replay

Run \`node construct.js > regenerated.json\` then \`node audit.js certificate.json\`. The generator forms exact determinant values and uses finite differences at consecutive nonnegative integer parameters to recover their polynomial coefficients, verifies four-row degree at extra parameters, computes the uniform leading-sign margin, and reconstructs the entire trace catalogue by signed circuits. The compact archived certificate gives the integer coordinate stocks, validity bounds, degree histograms, exact catalogue counts and omitted-mask examples.

The independent auditor instead uses fraction-free Bareiss determinants and direct Lagrange polynomial interpolation at negative and positive integer parameters, checks an additional parameter, and verifies every predicted macro/tangent coefficient (including zero in the degenerate control). It independently reconstructs the complete catalogue, then for each template checks **all** physical D,E signs and exact full mask equality at two distinct positive rational cluster scales \(1/M,1/(2M)\), using integer physical coordinates \(M a_j+b_{j,k}\). Across the seven cases the audit verifies 43,316 leading coefficient formulas, 43,316 polynomial extrapolations and 86,632 physical determinant signs. The analytic leading-coefficient inequalities valid throughout the stated intervals, not extrapolation from those two checks, establish all-scale conclusions.
