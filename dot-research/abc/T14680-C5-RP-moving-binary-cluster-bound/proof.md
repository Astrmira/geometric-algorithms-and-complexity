# Real-projective strict neighborliness: moving binary clusters give new strong partial bounds for Vassiliev's second conjecture

## Theorem and exact scope

Let k=2^a be a power of two, k≥2, and 2≤r≤k. Denote α=α₂(r) (binary popcount) and Q=(k−1)(r−α). An arbitrary continuous topological embedding of RP^k into R^P that is strictly r-neighborly satisfies
   P ≥ r(k+1)+Q+J(k,α),                                 (1)
where
   J(k,1)=k−1,
   J(k,2)=2k−2,
   J(k,α)=2k−1 for α≥3 odd,
   J(k,α)=2k−α for α≥4 even.
In particular every r with one or two nonzero binary bits has
   P≥2kr.                                                (2)

Vassiliev's separate RP^k conjectural lower bound is
   P≥r(k+1)+kr−r(r+1)/2.
Here kr−r(r+1)/2 = r(k−1)−r(r−1)/2. Thus (1) proves this lower bound, without smoothness or stability, whenever α≤2, or when α≥3 odd and
   (α−2)(k−1)−1 ≤ r(r−1)/2,
or when α≥4 even and
   (α−2)k ≤ r(r−1)/2.
The case r=1 also has the conjectured lower P≥2k as explained below. The general remaining RP^k parameter range is not proved here. This is not a counterexample to the remaining conjecture or an exact characterization of which parameters are possible.

Primary: Vassiliev 1998, On r-Neighbourly Submanifolds in R^N, TMNA 11:273–281, author PDF https://arxiv.org/pdf/1407.7240, p2 Theorem 2 and following conjecture. The conjecture removes the C² stability hypothesis. The separately established Euclidean first half is in T14635. The present proof does NOT use the apparent nonvanishing error in that paper's §4.3, which is audited in that preceding packet's RP-Prop3-audit.md.

## 1. General compact-manifold weighted configuration obstruction

For any smooth compact k-manifold M and arbitrary strict r-neighborly continuous topological embedding f, the weighted unordered configuration manifold
   W=(Conf_r(M)×int Δ^{r−1})/S_r
has dimension m=r(k+1)−1 and injects continuously into the boundary of the convex hull of f(M). Strict supports for ≤r points follow by summing two padded strict r-forms, and imply the affine independence and uniqueness of atom/weight combinations exactly as in T14635/full-proof.md. When r≥2 every singleton is omitted from the image of W. After boundary sphere homeomorphism and projection from an omitted point we get a continuous injection J:W→R^{p−1}, where p≤P is the actual affine span dimension.

The same topological projective tangent obstruction applies on this general parameter manifold. Give M a Riemannian metric, and W the quotient product tangent metric. At a unit tangent vector v of W, use a positive continuous permutation-invariant ε smaller than one quarter of the pairwise site separation, site exponential injectivity radii (use a positive global injectivity radius on compact M), and all weights. Perturb each original point via exp_{x_i}(±εδx_i), and its weight by ±εδt_i. The two weighted unordered configurations remain distinct because all site neighborhoods are disjoint and exponential is injective within each small tangent ball. Their normalized image difference under J gives an odd map S(TW)→S^{p−2}, descending to projective tangent bundle and pulling back the tautological line. If u=w₁ of that tautological line, u^{p−1}=0. The standard projective bundle relation gives a nonzero u^{m−1+i} whenever dual Stiefel–Whitney class bar w_i(TW)≠0. Therefore
   P≥p≥r(k+1)+i                                        (3)
for every such i. This uses no smoothness of f itself.

For M=RP^k let γ be its tautological real line. Over the unordered distinct-site configuration space X=Conf_r(M)/S_r let η be the rank-r bundle that is the abstract direct sum of the selected physical tautological lines (the permutation and line signs are included; no assertion that they are linearly independent in the ambient R^{k+1}). The uniform weight section X→W is a deformation retract. The projective tangent identity
   TRP^k|_{l} ⊕ Hom(l,l) ≅ Hom(l,R^{k+1})
and the direct sum over sites, together with the permutation weight tangent plus one trivial line, yield
   TW ⊕ R ≅ (k+1)η
after pullback to W, using metric identification of dual lines. Thus the problem is to exhibit nonzero degree-i pieces of w(η)^{−(k+1)} on suitable actual configuration parameter spaces.

All cohomology below is over F₂, and all fiber integrations use the mod-two fundamental class.

## 2. Compact binary clustered fibers and a self-contained top class

For m₀=2^a₀ define L_{m₀}(R^k) as follows. In a complete rooted binary tree with m₀ leaves, attach a unit vector u_v∈S^{k−1} to each of its m₀−1 internal nodes. Fix positive displacement lengths by depth, each less than 1/4 the preceding length. The point at a leaf is the sum of the signed displacements along the root-to-leaf path, with opposite signs for the two children. Distinct leaves give distinct points: the displacement at their first divergent node has magnitude twice its depth length, while all deeper offsets in both paths sum to strictly less than this. The tree automorphism group G (independent iterated interchanges of children) acts on the internal-node directions by permutation and reversal when children are exchanged, and permutes the leaf points accordingly. Its order is 2^{m₀−1}. It acts freely because a highest nontrivial interchange fixes its node and negates that unit direction. Hence the quotient
   L_{m₀}(R^k)=(S^{k−1})^{m₀−1}/G
is a compact smooth manifold of dimension Q_{m₀}=(k−1)(m₀−1), with an O(k)-equivariant map to unordered distinct m₀-point configurations. The classification of its pulled-back permutation bundle ξ is the associated leaf-permutation representation, since the ordered leaf placement is G-equivariant. For m₀=1 use a point at the tangent origin.

The rank-(m₀−1) sum-zero subbundle ξ̃, with ξ=R⊕ξ̃, has top Stiefel–Whitney class satisfying
   ∫_{L_{m₀}} w_{m₀−1}(ξ)^{k−1}=1.                   (4)
Here is a direct proof independent of the earlier characteristic-number assertion. For each internal node v, let b_v be the reduced leaf vector constant +1 on its first child leaves, −1 on its second child leaves, and zero elsewhere. These m₀−1 vectors are an orthogonal basis of the sum-zero real representation. Child interchanges negate the basis vector at the node and permute/negate the descendants in the same way as the direction variables. For j=1,…,k−1 the equivariant formula s_j=∑_v (u_v)_j b_v descends to a section of ξ̃. Their joint zero set for ξ̃^{⊕(k−1)} consists exactly of the choices u_v=±e_k. There are 2^{m₀−1} ordered choices, all in one orbit because the free action preserves them and has that size. The derivative of the first k−1 coordinate projection at each ±e_k is an isomorphism on the sphere tangent, and the b_v form a basis. Thus the single quotient zero is transverse. The mod-two Euler number, equal to the left side by Whitney multiplication in top degree, is one. The m₀=1 case is immediate.

This is the binary-cluster geometry used in Vassiliev's earlier Euclidean Theorem 1 (§4.2), now with an explicit fiber class proof, and will be made to MOVE over projective anchors.

## 3. Move the clusters over projective anchors

At an anchor x∈RP^k, use the same binary cluster in its tangent space T_xRP^k and exponentiate into a sufficiently small normal ball. Displacement lengths can be chosen uniformly by compactness, so the points are physically distinct projective lines. All are near enough to the anchor that orthogonal projection of their tautological line onto the anchor line is a linear isomorphism. This identification is continuous and equivariant under all leaf permutations. Consequently over the cluster bundle, the abstract sum of its projective site lines is
   η_{m₀} ≅ γ_anchor ⊗ ξ_{m₀}.                         (5)
The cluster fiber bundles are associated to the O(k) frame bundles of the respective anchor tangent spaces, since the construction is O(k)-equivariant. If several blocks are placed at the same anchor, choose different root displacement radii with disjoint annuli, and each block's subsequent radii small enough to stay in its own annulus. This is again uniform and equivariant. A singleton block remains at the anchor itself; binary decomposition uses at most one singleton overall. If two anchors are used, choose distinct orthogonal lines in R^{k+1}; their distance is π/2, and the local normal balls of radius less than π/8 are disjoint. Thus every parameter yields an actual configuration of exactly the chosen number of distinct projective lines. Injectivity of the whole parameter map is not needed for its cohomological pullback.

We need one standard Euclidean configuration-space nilpotence fact: for d a power of two, the canonical permutation bundle ξ on unordered configurations of any finite number of distinct points in R^d satisfies w(ξ)^d=1. This is explicitly Vassiliev's Proposition 2(2), arXiv p5 lines 284–294, citing Nguyen Huu Viet Hung, The mod 2 equivariant cohomology algebras of configuration spaces, Pacific J. Math. 143 (1990), 251–286. We do not use that article's disputed projective Proposition 3.

Use the classical Whitney smooth embedding theorem RP^k→R^{2k}. Since k is a power of two, so is 2k; every actual projective cluster configuration induces a Euclidean distinct configuration in R^{2k}, preserving the permutation bundle. By naturality w(ξ_{m₀})^{2k}=1 on our parameter space. Write x=w₁(γ_anchor); x^{k+1}=0, hence x^{2k}=0. The splitting principle and Frobenius in mod-two cohomology applied to (5) give
   w(η_{m₀})^{2k}
      = ∏_j (1+x^{2k}+y_j^{2k})
      = w(ξ_{m₀})^{2k}
      = 1,
where y_j are formal degree-one Stiefel–Whitney roots. Therefore the inverse class of (k+1)η_{m₀} is exactly
   w(η_{m₀})^{−(k+1)}=w(η_{m₀})^{k−1}.               (6)

## 4. Exact fiber integration on a binary block

Let π be the bundle projection forgetting one block's directions. Its compact fiber has dimension Q_{m₀}; other anchor/block factors may be treated as its base. Formally use the splitting principle to expand
   w(γ⊗ξ)^{k−1}
    = ∑_{j≥0} [w(ξ)^{k−1}]_j (1+x)^{m₀(k−1)−j}.     (7)
This follows by writing 1+x+y_i=(1+x)(1+y_i/(1+x)) and collecting degree j in the y roots. Since ξ has a trivial summand, w_j(ξ)=0 for j>m₀−1, so [w(ξ)^{k−1}]_j=0 for j>Q_{m₀}; its component of degree Q_{m₀} is exactly w_{m₀−1}(ξ)^{k−1}. For j<Q_{m₀}, the fiber integral of that component is in a negative cohomological degree and hence zero. For j=Q_{m₀}, its fiber integration is constant 1 by (4). Therefore the projection formula in (7) gives the entire exact identity
   π_*(w(η_{m₀})^{k−1})=(1+x)^{k−1}.                 (8)
The singleton block case is the same (fiber dimension zero). This identity is stronger than just identifying its top degree coefficient and avoids assuming the cohomology ring of a flag bundle is a tensor product.

Choose the distinct dyadic blocks of r, a total of α, and let a₁,…,a_h be a grouping of them among h anchors. Their product bundle over the anchor parameter manifold has total directions dimension Q=(k−1)(r−α). The pullback of η is the direct sum of all the block bundles. Apply Whitney multiplication to (6), and integrate all independent block fiber directions using (8) and the projection formula. We obtain
   π_* (bar w(TW) pulled back) = ∏_{i=1}^h (1+x_i)^{(k−1)a_i}.   (9)
In particular, a nonzero degree J of the right side certifies a nonzero degree Q+J of the actual class bar w(TW), and (3) gives P≥r(k+1)+Q+J.

## 5. Two anchor calculations that establish (1)

If α=1, take one anchor roaming freely in RP^k. The right side of (9) is (1+x)^{k−1}, whose degree k−1 component x^{k−1}≠0. Thus J=k−1 and P≥2kr.

For α≥2, take two ordered orthogonal projective anchor lines in the full R^{k+1}; let one host one dyadic block and the other host the remaining α−1 blocks. The space of anchors is the projective bundle P(γ_1^⊥) over RP^k (rank k complementary bundle in the trivial R^{k+1}). Its mod-two cohomology is a free module over F₂[x_1]/(x_1^{k+1}) with basis 1,x_2,…,x_2^{k−1}, and
   x_2^k+x_1 x_2^{k−1}+⋯+x_1^k=0.
This follows from w(γ_1^⊥)=1/(1+x_1) truncated at degree k. The right side of (9) is
   (1+x_1)^{k−1}(1+x_2)^{(k−1)(α−1)}.                (10)
Write t=α−1. Since r≤k, 1≤t<k. In the truncated ring with x_2^{k+1}=0 (x_2 is a tautological coordinate pulled back from RP^k), Lucas parity states the largest exponent j≤k of (1+x_2)^{(k−1)t} with nonzero coefficient is:
- j=k if t is positive even;
- j=k−t if t is odd.
Indeed (k−1)t=k(t−1)+(k−t), and k is a power of 2, so the k-bit is parity of t−1 and the lower bits are those of k−t. The highest term of the first factor in (10) is x_1^{k−1}. There is just one monomial with the sum of their highest degrees. If j≤k−1 it equals x_1^{k−1}x_2^j and is nonzero by the free projective bundle basis. If j=k, the relation reduces it to x_1^k x_2^{k−1} (all remaining terms vanish as x_1^{k+1}=0); this too is nonzero. Therefore J=k−1+j, giving J=2k−2 at α=2, J=2k−1 when α≥3 odd, and J=2k−α when α≥4 even. This proves (1), including the exact original-bound comparisons at the top of this note.

## 6. The r=1 edge of the RP conjecture

For r=1 and k≥2, strict exposure of each site makes f(RP^k) a subset of a sphere ∂K. It cannot be the entire sphere (a homeomorphism from RP^k to a sphere of the same dimension is impossible by, for example, mod-two cohomology or fundamental group). Hence there is a puncture outside its image, again giving a continuous injection into R^{p−1}. The odd tangent construction and bar w_{k−1}(TRP^k)=x^{k−1}≠0 give P≥2k, the conjectured Theorem 2 lower in this boundary case. For k=1 and r=1 elementary convex boundary dimension gives P≥2. We do not assert the stronger stable 1-neighborly equality in Vassiliev's separate Proposition 1 from this argument.

## Boundaries and further questions

The full RP half is still open in the remaining α≥3 and large-k parameter ranges stated above. The Euclidean half is already proved for every parameter by our separate general continuous strict-neighborly bound. The moving cluster method combines permutation symmetry and topology of the original projective manifold (as suggested in Vassiliev's closing remark), and replaces his problematic fixed orthogonal flag computation by actual clustered configurations and valid projective bundle Gysin identities. No claim of priority or peer review is made. This does not settle the exact Perles strict ambient minimum or the free finite C5 H(16,3) problem.
