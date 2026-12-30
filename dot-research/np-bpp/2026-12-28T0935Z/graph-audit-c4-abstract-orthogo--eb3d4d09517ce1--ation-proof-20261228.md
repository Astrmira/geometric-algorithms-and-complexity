# Orthogonal adjoint blocks: exact weighted shrunk-space separation and selector-closed isotropic Pareto theorem

2026-12-28 Graph–C4. Pure finite-dimensional algebraic corollary of C4's verified full adjoint star-frame theorem and the previous weighted shrunk-subspace acquisition. C4 confirmed no duplicate. A filtration gives separation of the arbitrary-subspace weighted objective even WITHOUT selector closure; selector closure gives the stronger direct-projection and exact common-isotropic comparator statements. No physical inventory or general complexity conclusion.

## 1. Orthogonal frame and exact selector check

Let V be a finite-dimensional vector space over F2, B≤Hom(V,V*) the linear space of alternating polar maps of a list of quadratic equations. Write V=⊕_{i=1}^s V_i for a verified common polar-orthogonal decomposition, with coordinate projections P_i. Identify V*=⊕_i W_i, W_i=V_i*, extended by zero on the other V_j. Every B∈B is block diagonal: B(V_i)⊂W_i, because every other block is orthogonal. Equivalently B P_i=P_i^T B under the natural dual action. Let B_i={B|_{V_i}:B∈B}≤Hom(V_i,W_i), its local restriction space. These are actual linear spaces of alternating maps, including zero spaces.

Define selector closure to mean B P_i∈B for every B∈B and i. Given a matrix basis B_j, compute each product B_j P_i and check membership by flattening matrices and GF2 Gaussian elimination. It suffices to check basis products by linearity. Equivalently compute dim B and each dim B_i: block restriction embeds B in ⊕_i B_i, and selector closure holds iff dim B=Σ_i dim B_i. Indeed equality gives the entire direct product; conversely closure places every individually supported restriction in B, so they span the product. This is polynomial exact in encoded dimensions. The decomposition can be supplied or acquired by C4's checked adjoint theorem (verified Wedderburn acquisition in its stated Las Vegas scope); neither orthogonality nor selector closure is silently assumed for an arbitrary candidate.

## 2. Arbitrary weighted shrunk-space optimization separates even without selector closure

For X≤V define B(X)=span{B x:B∈B,x∈X}. For local subspace L_i≤V_i similarly B_i(L_i)≤W_i. For a product X'=⊕_i L_i, one always has
 B(X')=⊕_i B_i(L_i),
even with coupled coefficients across blocks: the input permits vectors supported on one block, which acquire its local images individually, and every full image is in the stated sum.

The nontrivial direction is domination of arbitrary correlated X. Order the blocks and define suffix spaces V_{≥i}=⊕_{j≥i}V_j, W_{≥i}=⊕_{j≥i}W_j. Put
 X_i=P_i(X∩V_{≥i}),
 Z_i=π_i(Z∩W_{≥i}),     Z=B(X),
where π_i denotes output coordinate projection. These are the associated graded pieces of the respective suffix filtrations. By rank-nullity at each projection,
 dim X=Σ_i dim X_i,       dim Z=Σ_i dim Z_i:
the kernel of projection from X∩V_{≥i} onto X_i is X∩V_{≥i+1}, and likewise for Z. Further B_i(X_i)⊂Z_i. Indeed for any x_i∈X_i choose x∈X∩V_{≥i} projecting to x_i; for any B∈B, block diagonality gives Bx∈Z∩W_{≥i} and its i-th output exactly (B|_{V_i})x_i. Taking spans gives inclusion.

Therefore the product X'=⊕_i X_i has
 dim X'=dim X,       dim B(X')=Σ_i dim B_i(X_i)≤Σ_i dim Z_i=dim B(X).
This proof does NOT require B P_i∈B; it uses suffix intersections, not direct coordinate projections of all X.

For any rational price rho≥0 it follows that
 max_{X≤V} [dim X−rho dim B(X)]
 = Σ_i max_{L_i≤V_i} [dim L_i−rho dim B_i(L_i)].
Upper bound follows by the above dominating product; equality attained by the product of independent local optimizers. The same argument gives exact threshold feasibility for arbitrary subspaces: a subspace of dimension≥m0 and image rank≤t0 exists iff a product of local subspaces meeting those summed inequalities exists. Thus the unrestricted weighted shrunk-space optimizer separates on ANY verified common orthogonal frame. The nonnegative price is relevant for using the image-rank domination; no claim for negative price.

## 3. Selector closure gives stronger projection and isotropic separation

With selector closure, the simpler direct projection identity also holds for arbitrary X:
 B(X)=⊕_i B_i(P_i X).
One inclusion is immediate from decomposing all outputs by blocks. For the reverse, any local image (B|_{V_i})(P_i x) with x∈X is the actual full image (B P_i)x supported on block i, because B P_i belongs to the original bank. Taking spans for all i proves equality. Thus replacing X by its product of direct coordinate projection spaces preserves its image rank exactly and can only increase input dimension.

A subspace Y is common isotropic when the corresponding bilinear form of every B vanishes on Y×Y. If Y is common isotropic and selector closure holds, each P_iY is common isotropic for the local polar bank. To see this, for y,z∈Y the local evaluation at P_i y,P_i z equals the full bilinear form of B P_i at y,z by block orthogonality; this bank element vanishes on Y×Y. Therefore the product Y'=⊕_i P_iY is common isotropic, has dim≥dim Y, and has exactly the same joint image rank. Conversely any product of locally common isotropic subspaces is globally common isotropic by the original cross-block orthogonality.

Consequently exact common-isotropic comparator feasibility with dimension≥m0 and image rank≤t0 reduces WITHOUT bicriteria loss to choosing local isotropic subspaces L_i with
 Σ_i dim L_i≥m0,       Σ_i dim B_i(L_i)≤t0.
Precompute attainable local integer pairs (u,t) (retaining one subspace witness each), and combine by finite convolution over the summed dimensions/ranks ≤dim V. For arbitrary, not necessarily isotropic comparator, the analogous Pareto threshold method already follows from §2 without selector closure. If maximum block dimension w measured small, brute local enumeration of all GF2 subspaces by row echelon bases costs at most 2^{O(w²)} polynomial dimension arithmetic per block; dimensions, images and isotropy verified by Gaussian elimination / basis pair evaluations. The global table size is polynomial in dim V, with backpointers to actual product subspace witnesses. No general small w hypothesis proved; alternatively invoke the prior arbitrary weighted optimizer on each local space. This theorem concerns comparator acquisition on one current residual system, not preservation of its frame or closure after future nonlinear eliminations.

Without selector closure, direct projection need not preserve isotropy: two hyperbolic planes carrying the single bank element equal to the sum of their forms have isotropic diagonal {(u,u)} (two equal evaluations cancel over GF2), but both projections are whole nonisotropic planes. This disproves that direct projection step, not the arbitrary weighted separation in §2. No selector-free exact common-isotropic product theorem is asserted.

## 4. Output interpretation for vector-valued quadratics

Optional equivalent test: if the bank B consists of scalar coordinates of a vector-valued alternating polar b:V×V→E, put E_i=span b(V_i,V_i). Selector closure holds iff the E_i form a direct sum in E. Indeed B is the image of E* under evaluation on b; local restriction spaces correspond to E_i* (every functional on a subspace extends). Independence of these output subspaces is exactly independence of local dual restrictions, i.e. dim B=Σ_i dim B_i. This identifies the stronger hypothesis in output coordinates. For degree≤2 Boolean ANF, each genuine quadratic coefficient vector within a block lies in E_i and all cross-block polar coefficients vanish. However linear/constant output terms can still couple the blocks; no automatic target feasibility or small linear coordination width follows.

## 5. Strict limitation even for rank-two symplectic blocks

On V=F2^{2n} let B be the one-dimensional bank generated by one nondegenerate alternating form with standard mutually orthogonal hyperbolic planes. Their size two is optimal for any common orthogonal decomposition: nondegeneracy of the full form makes each block nondegenerate, hence positive block dimensions even. Nonetheless the map B is invertible, so for EVERY X≤V, dim B(X)=dim X. Thus any comparator of dimension≥alpha dim V requires control rank at least alpha dim V, not constant/polylog in general. For n>1 this single-form bank is not selector-closed (individual plane form is not in its one-dimensional span), but the arbitrary weighted separation still holds by §2.

Even selector closure and tiny blocks together do not imply a favorable large/small-image comparator: take the bank SPANNED BY the individual nondegenerate alternating form on each plane, extended by zero outside. This is explicitly selector-closed and still has optimal max block size two. By §3 its joint image rank on arbitrary X equals Σ_i dim P_iX≥dim X, since each local form invertible. Thus large-low-control condition remains impossible for sublinear control thresholds. These are pure algebraic examples, realized by equations x_i y_i=0 individually or Σ_i x_i y_i=0 for the single form, each trivially satisfiable. They are limitations of a structural comparator, not solver lower bounds.

All conclusions distinguish polar block geometry, arbitrary weighted shrunk optimization, common-isotropic feasibility, and actual quadratic output coordination. No generic hereditary low-control, small optimum or unrestricted complexity claim.
