# Sharp dimension of all topological generally neighborly embeddings: a convex-face proof

## Main theorem (full continuous category)
Fix positive integers r,k. Let U be a nonempty open subset of R^k, and let f:U→R^P be a topological embedding, with no differentiability, rectifiability, or Lipschitz hypothesis. Suppose that for each finite configuration size n, the set of configurations whose images are the vertex sets of r-neighborly polytopes is dense (in particular, it may contain an open dense set). Precisely, each nonempty subset of at most r vertices is the vertex set of a face. Then
   P ≥ 2r+k−1.
The matching upper bound is attained by the usual polynomial moment embedding.

Thus the lower bound together with the known upper answers Leroux–Rademacher Problem 4.3 and Conjecture 4.5 in their full topological-embedding sense, not merely in the algebraic, analytic, smooth, or locally Lipschitz categories. The manifold formulation Problem 4.7 is equivalent by their Proposition 4.8; the proof itself is local and gives this formulation directly. This is a candidate solution submitted for independent mathematical audit. It does not assert external peer review or settle the weaker positive-density version for arbitrary continuous embeddings.

The primary formulation: Brett Leroux and Luis Rademacher, Algebraic k-Sets and Generally Neighborly Embeddings, Discrete Comput. Geom. (2021), DOI 10.1007/s00454-021-00340-1, https://www.math.ucdavis.edu/~lrademac/algebraicksets.pdf. See Definition 2.12 (PDF p6, rendered lines 246–252) for neighborly finite vertex sets; Definitions 4.1–4.2 (PDF p12, lines 606–615) for topological embedding and the open dense configuration hypothesis at every n; Problem 4.3, Theorem 4.4 and Conjecture 4.5 (PDF p13, lines 626–655) for the minimum ambient dimension and target equality; Definition 4.6, Problem 4.7 and Proposition 4.8 (PDF p14, lines 667–685) for the manifold equivalence. Their parameters (k,d,p) correspond to our (r,k,P). Their conclusion §5 (PDF p24, lines 1098–1101) also proposes analytic and smooth special cases. The proof below uses none of the paper's unproved geometric claims.

## Lemma 1. A continuously embedded cube has positive intrinsic Hausdorff measure.

If C is a closed k-dimensional cube and f:C→R^P is continuous and injective, let X=f(C). Then H^k(X)>0.

Proof. Rescale C to [0,1]^k. For each i, let X_i^− and X_i^+ be the images of the opposite faces x_i=0 and x_i=1. They are disjoint compact sets by injectivity and therefore have distance δ_i>0. Define
   g_i(x)=dist(x,X_i^−)/(dist(x,X_i^−)+dist(x,X_i^+)).
The denominator is at least δ_i by the triangle inequality; both distances are 1-Lipschitz. For any x,y∈X, using 0≤a/(a+b)≤1 and comparing numerators and sums shows that |g_i(x)−g_i(y)|≤3||x−y||/δ_i. Thus g=(g_i) is Lipschitz on X and takes values in [0,1]^k.

It maps X onto the cube. Indeed h=g∘f:C→C has coordinate h_i=0 on the lower i-th face and h_i=1 on the upper. For any y∈(0,1)^k apply Brouwer's fixed-point theorem to the continuous map x↦clamp(x+y−h(x)), with componentwise clamping to [0,1]. At a fixed point no coordinate can be 0, because then h_i=0 and y_i>0 forces its new coordinate positive. Nor can it be 1, because then h_i=1 and y_i<1 force its new coordinate below 1. Hence every fixed coordinate is interior and h(x)=y. The full closed cube follows from compactness.

Since Lipschitz maps satisfy H^k(g(X))≤Lip(g)^k H^k(X), and H^k([0,1]^k)>0, the conclusion follows. No regularity of f beyond continuity and injectivity has been used. In particular k≤P for such an embedding.

## Lemma 2. Convex normal-cone strata have a Hausdorff dimension bound.

For any full-dimensional compact convex body K⊂R^p, let
   N_K(x)={u∈R^p : u·(y−x)≤0 for all y∈K}, x∈K,
and define dim N_K(x) as the dimension of its real linear span. For 1≤q≤p the set
   E_q={x∈K : dim N_K(x)≥q}
has H^{p−q+1}(E_q)=0. More strongly, it is contained in a countable union of subsets, each bi-Lipschitz under an orthogonal projection to a (p−q)-dimensional Euclidean subspace.

Proof. For x∈E_q choose q linearly independent unit normals u_1,…,u_q in N_K(x), possible by the span assumption and positive scaling. Approximate them by q independent rational vectors n_1,…,n_q. Write A for the matrix with rows n_i, W=span(n_i), and σ>0 for its least nonzero singular value. We can approximate closely enough to choose a positive rational η satisfying
   ||u_i−n_i||<η for every i,    √q η/σ < 1/2.
This follows from openness of row independence and continuity of the least positive singular value for full row rank. There are countably many such rational tuples (n_1,…,n_q,η).

For each tuple satisfying the displayed bound, let E(n,η) be the points of K whose normal cone meets every corresponding open η-ball. These classes cover E_q; a class may also contain additional points, which does not affect the bound. For x,y∈E(n,η), choose u_i∈N_K(x) and v_i∈N_K(y), each within η of n_i. By the defining inequalities,
   u_i·(y−x)≤0 and v_i·(y−x)≥0.
It follows that |n_i·(y−x)|≤η||y−x||. Thus
   σ||proj_W(y−x)||≤||A(y−x)||≤√q η||y−x||< ||y−x||/2.
Orthogonal projection to W^⊥ has distance at least (√3/2)||y−x|| between class members. Its inverse on its image is Lipschitz, while its image lies in R^{p−q}. Therefore H^{p−q+1}(E(n,η))=0, including the case p=q (a class has at most one point). Countable subadditivity of Hausdorff outer measure proves the lemma, without any measurability issue.

## Lemma 3. A finite-dimensional convex cone has only countably many facet-support hyperplanes.

Let F be a closed convex cone spanning a finite-dimensional Euclidean space L of dimension m≥2. Then the set of linear supporting hyperplanes H⊂L such that dim(F∩H)=m−1 is countable.

Proof. Full span gives nonempty interior relative to L (select a basis in F and use positive small coefficient perturbations). For any such H, the convex set F∩H spans H and has nonempty interior within H. Select a point p and a positive-radius relative open disk D⊂F∩H around p, and select q∈int_L F. Necessarily q is strictly on the inward side of H. There is an L-ball B around p so small that each y∈B on the strict inward side can be written as y=(1−t)b+tq with 0<t<1 and b∈D. Indeed t is the signed height of y divided by that of q relative to H, and b=(y−tq)/(1−t) tends to p as y tends to p. Such y is interior to F because q is interior and t>0. All y∈B∩H lie in D, while points on the outward side are outside F. Consequently B∩∂_L F=B∩H, a nonempty relatively open piece of the boundary lying in the relative interior of the facet.

The chosen pieces for distinct facet hyperplanes must be disjoint. If they shared a point, the intersection of their two L-balls would give a nonempty relative boundary neighborhood locally open in both H's, which is impossible for distinct hyperplanes. The boundary in a finite-dimensional space is second countable; it has at most countably many pairwise disjoint nonempty open subsets. Hence the facet hyperplanes are countable. This argument also applies when F is not pointed, and if it has no facets there is nothing to count.

## Main proof

### 1. Reduce to a full local affine span.

Among all nonempty open subsets of U choose one whose image under f has the smallest possible affine dimension p, an integer no larger than P. Every nonempty open subset of that patch has the same affine span. Shrink it to a connected bounded open ball V with closure contained in the selected parameter patch; this does not change p. Identify its affine span with R^p, and put M=f(V). Now M is bounded and every nonempty open parameter subpatch has affine span R^p. Equivalently, no nonzero affine linear function on R^p vanishes on such a subpatch of M.

The generally r-neighborly finite hypothesis passes to V and to this actual affine span. Restriction of configurations to any relatively open product in V preserves density; for n≥r+1 a proper chosen r-vertex face of a neighborly finite stock has a strict exposing affine form (zero on those vertices, positive on every other vertex). Restricting to the actual affine span preserves the zero and positive values, hence gives a nonzero form. This is the only place we use the strong generic finite-face premise rather than assuming weak supports in the original larger ambient space.

Let K=cl conv M. Because M is bounded and spans R^p, K is a compact full-dimensional convex body. Work in the (p+1)-dimensional vector space E of affine linear forms on R^p, with its usual Euclidean coefficient norm, and let
   C={a∈E : a(x)≥0 for every x∈K}.
This is a closed convex cone of full dimension p+1: the constant function 1 has an open coefficient neighborhood positive on the bounded K. It is pointed since a and −a both in C imply a vanishes on M, which spans R^p. For any finite S⊂M put
   C_S={a∈C : a(s)=0 for all s∈S}.
This is a closed convex cone and a face of C, since each condition is the zero set of a nonnegative linear evaluation functional. Dimensions below are dimensions of real linear spans.

### 2. Every at-most-r-point zero face is nonzero.

For a fixed r distinct points of M and any additional finite stock of points in M (include at least one outsider if needed), approximate the entire labeled configuration by the dense finite neighborly configurations in V. Choose strict exposing affine forms for the selected r points in the reduced R^p, normalize them to coefficient norm 1, and pass to a convergent subsequence on the compact unit sphere. The limit is a nonzero affine form, zero at the fixed r points and nonnegative on the additional finite stock. These closed subsets of the coefficient unit sphere have the finite-intersection property over all additional finite stocks; compactness gives a common form nonnegative on all M, hence on K. Thus C_S is nonzero for every |S|=r. If |S|<r, pad S with distinct points in M, which is infinite because k≥1 and f is injective. The resulting nonzero cone is contained in C_S, so this also proves the conclusion for every |S|≤r.

### 3. The first point removes at least k+1 dimensions.

Lemma 1 applied to a closed k-cube contained in V gives H^k(M)>0 and p≥k. At any x∈M, there is a linear isomorphism
   N_K(x) → C_{ {x} },    u ↦ (y↦−u·(y−x)).
Indeed any affine form vanishing at x has exactly this shape and is nonnegative on K precisely for an outward normal. Accordingly, dim C_{ {x} }=dim N_K(x).

Take q=p−k+1, with 1≤q≤p as k≥1. If every x∈M had dim C_{ {x} }≥q, then Lemma 2 would imply H^k(M)=0, contrary to Lemma 1. Some x_1∈M therefore has
   dim C_{ {x_1} }≤q−1=p−k.
The initial cone dimension p+1 has dropped by at least k+1.

### 4. Every nonzero remaining zero face can be reduced by two dimensions (or to zero).

Suppose selected S⊂M and F=C_S is nonzero. Let L=span F and m=dim L.

If m=1, choose a nonzero form in F. It is nonnegative on M and not identically zero there, so at some x∈M its value is strictly positive. The restriction of evaluation at x is then nonzero on the line L, and F∩ker eval_x={0}.

If m≥2, consider the continuous map M→L*, x↦e_x, where e_x is evaluation restricted to L. Some e_x is nonzero: otherwise every form in L would vanish on M. Choose a connected nonempty open parameter ball W⊂V on which e_{f(u)} stays nonzero; continuity permits taking a fixed coordinate bounded away from zero. The projective map
   W → RP(L*),   u ↦ [e_{f(u)}]
is continuous. It cannot be constant: since m≥2, a fixed line of covectors has a nonzero annihilator a∈L, and constancy would imply a(f(u))=0 for all u∈W, contradicting the minimal local affine-span choice. Its image is connected and has at least two points, so it is uncountable (for example, a continuous distance function from one of the points takes an entire nontrivial real interval on that image).

Every e_x is nonnegative on F. If e_x≠0 and dim(F∩ker e_x)=m−1, then ker e_x is a facet-support hyperplane of F relative to L. These hyperplanes are countable by Lemma 3; each determines just one line in L*. Consequently among the uncountably many projective evaluations from W one has a line not defining any such facet. Choose its corresponding x. The face F∩ker e_x then lies in a proper hyperplane but has strictly smaller span dimension than m−1, hence dimension at most m−2. This face is exactly C_{S∪{x}}.

In both cases x does not belong to S: evaluation at every s∈S vanishes identically on F and thus on L, whereas we have selected e_x≠0. This is a valid new point, and the claimed decrease can be repeated.

### 5. Count the total dimension decrease.

Assume for contradiction p≤k+2r−2. Step 3 after the first point yields face dimension at most p−k≤2r−2. If this face is zero, step 2 already gives a contradiction. Otherwise, step 4 decreases the dimension by at least two whenever its dimension is at least two, and eliminates a one-dimensional face in one additional step. Thus at most r−1 further distinct points suffice to reach the zero cone. In all cases there are at most r distinct points of M whose common-zero face is zero. Step 2 says no such subset exists. Therefore p≥k+2r−1, and a fortiori P≥k+2r−1.

### 6. Matching upper bound.

For t∈R and z∈R^{k−1}, the map
   (t,z)↦(t,t²,…,t^{2r},z)
is a topological embedding into R^{2r+k−1} (indeed polynomial and an immersion). In configurations with pairwise distinct t coordinates, every selected subset T of size s≤r is exposed by the square polynomial ∏_{i∈T}(t−t_i)², an affine function of the displayed monomial coordinates. It vanishes precisely on the selected labels and is positive on the others. In particular every point is a vertex (choose s=1), and every such small subset is the exact face of the convex hull. Pairwise distinct t is open dense for each n. This reproduces the primary Theorem 4.4; we claim a new lower proof only.

Combining the lower and matching known upper gives the full exact formula p_g(r,k)=2r+k−1.

## Related consequence and boundaries

The proof actually establishes a structural lower bound for any bounded support M that locally spans its ambient space on every nonempty open subpatch, contains a continuously embedded k-cube of positive H^k, and has connected open parameter patches mapping continuously onto M; assuming weak r-support within the actual local span is enough there. The original generally-neighborly hypothesis guarantees these properties after local reduction. We do not silently transfer weak supports to a proper affine span; the strict finite-face hypothesis was used before weak compactness for precisely this reason.

Previous packets on analytic, C¹ and locally Lipschitz cases used tangent span increments. This proof instead uses no derivatives at any step: affine positive cones, a metric normal-cone dimension bound, the countability of facets, and connectedness of restricted projective evaluations replace tangents. The three former lower bounds are special cases. The earlier real-analytic positive-density bound is not superseded by this result, since a weaker positive-measure premise need not give all r-tuple weak supports.

For ordinary ball traces, the usual norm lift converts strict r-ball traces to affine faces only under the appropriate exact-trace and full generic face assumptions; no conclusion about a positive density of arbitrary continuous stocks or C5's free H(16,3) follows automatically. The present theorem resolves the external generally neighborly embedding dimension question, not the unrelated H16 finite safe-five question.

## Standard facts used

Brouwer fixed-point theorem; Lipschitz Hausdorff outer-measure estimate H^k(g(X))≤Lip(g)^k H^k(X); positivity of k-dimensional Hausdorff measure of the Euclidean unit cube; compactness; finite-dimensional convexity; countability of disjoint open sets in a second-countable space. All special convex normal-stratum and facet-counting claims needed here are proved above. No differentiability, stratification theorem, algebraic geometry, or experiment is needed.
