# All cross-leaf facets of sufficiently small circular kinetic clouds, away from two extreme labels per leaf

The relative-circular realization lemma (c6-relative-circular-kinetic) proves existence of prescribed reciprocal 2+2 tetrahedra, but leaves open the status of undeclared additional facets. This note classifies **all four-vertex facets that use multiple leaves**, after removing at most two extreme horizontal labels from each leaf. It improves the usefulness of that architecture both for genuine independence obstructions and for future constructive approaches. It does not classify facets entirely inside one leaf.

## 1. Statement and hypotheses

Use fixed pairwise distinct circular centers \(t_i\) and the inscribed trigonometric moment curve \(C(t)\) of the companion lemma, with fixed positive r_1,r_2 and at least three centers. At each center use any finite set of distinct horizontal labels b, offsets Y,Z in the two tangent directions, and rational sphere-chart points with the second-order expansion
\[
 P_{ib}(\varepsilon)=C_i+\varepsilon b C'_i+
 \varepsilon^2\bigl(b^2 C''_i/2+Y_{ib}W_{1i}+Z_{ib}W_{2i}\bigr)+O(\varepsilon^3).
\]
The assertion is unchanged by arbitrary subsequent sphere perturbations o(epsilon²), for example small enough generic perturbations to make every five points affinely independent. All the asymptotics concern the fixed finite bank as epsilon tends to zero.

At each ordered center pair (i,j) consider the **actual limiting score bank**
\[
 S_{ib}^{ij}=b^2-A_{ib}s_{ij}+B_{ib}(s_{ij}^2-\theta_0)
\]
from the companion lemma, with \(s_{ij}=\cot((t_j-t_i)/2)\). Assume for every such bank that no three of its lifted points (b,S_{ib}^{ij}) are collinear. This holds after a generic sufficiently small perturbation of the coefficient bank without losing any originally strict lower-edge inequalities. (For each triple, the determinant is a nonzero polynomial in its coefficients, or at s=0 and theta_0=0 fixed strict convexity already; in this lemma theta_0>0, so one coefficient perturbation is enough even at s=0.) One can choose theta_0 so small that both the signs of all originally nonzero triple residuals and the desired strict lower edges agree with the intended unshifted score banks.

Remove from each leaf its smallest and largest horizontal label (if a leaf has <=2 labels, remove all). Let Q be the full convex hull of all sphere sites **before** that removal; we consider its induced facet hypergraph on the remaining vertices, not the facets of a new hull after removing vertices.

**Theorem.** For sufficiently small positive epsilon, every four-vertex facet of Q using more than one leaf and no removed extreme vertex has precisely two contacts in each of two leaves. Such a four-set is a facet if and only if the two pairs are strict lower edges in the two actual limiting banks S_{ib}^{ij}, S_{jb}^{ji}. Moreover, every facet of multiplicity pattern 2+1+1 or 1+1+1+1 uses only extreme labels at each singleton leaf, and every facet of pattern 3+1 uses an extreme label at its singleton leaf. Consequently the induced full facet hypergraph on the nonextreme labels is exactly the prescribed reciprocal 2+2 hypergraph **plus** a disjoint union of possible all-one-leaf tetrahedral facets. There are no other cross-leaf facets. This characterization remains valid for the stated o(epsilon²) general-position perturbations.

## 2. Proof by normalized supporting-plane limits

Proceed by contradiction along a sequence epsilon→0 with a fixed candidate four-set type, possible because all finitely many candidate four-sets have fixed labels. Orient the affine supporting functional L_epsilon(P)=c_epsilon+n_epsilon dot P so it is nonnegative on all vertices and zero at its four contacts. Normalize the concatenated coefficients (c_epsilon,n_epsilon) to Euclidean norm one. Along a subsequence they converge to a nonzero affine functional L_0. Its restriction
\[
 f(t)=L_0(C(t))
\]
is a trigonometric polynomial of degree at most two. It is not identically zero since 1,cos t,sin t,cos 2t,sin 2t are linearly independent and r_1,r_2 are positive. Therefore on the circular domain it has at most four roots, counted with multiplicities (multiply by exp(2it) to obtain a nonzero polynomial of degree at most four in exp(it)).

Every contacted leaf contributes a root at its center. If it contributes at least two distinct horizontal labels a,b, subtract their contact equations and divide by epsilon(b-a). The sphere-cloud expansion and the o(epsilon²) perturbation give
\[
 n_0\cdot C'_i=f'(t_i)=0 .
\]
Thus its root has multiplicity at least two.

Conversely at a singleton leaf i with selected label b, if f'(t_i) is nonzero, b must be an extreme label. Indeed for any other label x in that leaf,
\[
 \frac{L_\varepsilon(P_{ix})-L_\varepsilon(P_{ib})}{\varepsilon}
 \longrightarrow (x-b)f'(t_i).
\]
Since every other vertex has nonnegative support value and the contact value is zero, all these limits are nonnegative. If f'>0 this forces b to be the smallest label, and if f'<0 the largest.

For four distinct leaf contacts, there are already four distinct roots, hence all simple. For pattern 2+1+1 one double and two other roots exhaust degree four, so the singleton roots are simple. This proves the extreme-label assertion in both cases.

For pattern 3+1, suppose the singleton label is not extreme. Then by the previous argument its root is double, as is the root of the triple-contact leaf. Both double roots force f to be proportional to the unique double-support polynomial F_{ij} computed in the companion lemma. The proportionality constant is positive: a third distinct center exists, and F_{ij} is strictly positive at it, while f at that center is the limit of nonnegative supporting values. (The constant cannot vanish, since L_0 is nonzero and its restriction is nonzero.) Subtract the affine interpolant of any two of the three contact equations in the horizontal label within the triple-contact leaf and divide the third residual by epsilon². As before the constant and linear terms cancel, and the limiting residual is proportional, by a nonzero constant, to the second-order bank residual of the third label relative to the two others. It is zero (all three contacts), contradicting noncollinearity in the actual bank S_{ib}^{ij}. Thus the singleton must be extreme.

For pattern 2+2, both roots double again determine the same positive multiple of F_{ij}. Within each contacted leaf, divide the affine-interpolated residual of any other label by epsilon². Its limiting sign is precisely the lower-edge comparison of the actual limiting score bank. Because all actual supporting values are nonnegative, these limits are nonnegative; noncollinearity makes every such comparison strictly positive. Hence each contact pair is a strict lower edge. The reverse implication is the constructive strict-facet realization in c6-relative-circular-kinetic (using the actual scores), with finite simultaneous control and stability under o(epsilon²) perturbations.

Every other cross-leaf partition of four is already covered. All-one-leaf faces remain outside the assertion. The compactness contradiction establishes a common sufficiently small epsilon threshold for the finite family of candidate sets; the argument works unchanged if the perturbations depend on epsilon and are o(epsilon²). Taking them generic ensures all full hull facets are tetrahedra, while preserving the strict reciprocal facets. This proves the theorem.

## 3. Implications and limitations

Previously established large independent sets for **designated** reciprocal hypergraphs need not survive arbitrary extra facets of a geometric realization. For this specific circular-cloud construction, after excluding two vertices per leaf the only remaining extra facets are now known to be all-one-leaf. Thus any independent sets in the reciprocal hypergraph can be further restricted independently inside each leaf to avoid those local facets, without surprise cross-leaf constraints. For example if a leaf's local facet hypergraph has a uniformly bounded weak chromatic number and the reciprocal argument produced a large independent subset there, restrict further to its largest local color class. This yields an actual constant-factor bound on the full convex hull's independence for such specialized banks, not merely a bound on its designated subhypergraph.

On the other hand, the all-one-leaf facets can potentially encode nontrivial internal geometry and might aid recursive constructions; their classification or optimization is a separate open question. We do not deduce a global polynomial saving or a universal limitation for arbitrary inscribed four-polytopes.

The exact controls enumerate every candidate 4-subset in small rational circular-cloud configurations, classify genuine strict supporting quadruples by multiplicity, and independently compare the full 2+2 facet inventory to the lower-edge products. The checker rejects any nonextreme singleton cross-leaf contact and tests all actual-bank triple residuals for noncollinearity, giving a finite audit independent of the normalization proof.
