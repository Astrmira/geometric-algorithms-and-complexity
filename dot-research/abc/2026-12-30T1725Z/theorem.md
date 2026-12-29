# Full fixed-width zero-margin slab retention along sparse affine scale stocks via exact erosion

Fix 1<λ<3, E_s the centered ellipse with a_s=e^{(λ+1)s+c}, b_s=e^{(λ−1)s+c}. For any prescribed slab fraction 0<χ<1, set
     Δχ > log(1/sqrt(1−χ²))/(λ−1).
For every finite ordered parameter list s1<...<sm with successive gaps at least Δχ, there is one Minkowski chain of compact convex bodies V_i of nonempty interior with
     E_{s_i} ∩ {|x|≤χ a_{s_i}} ⊂ V_i ⊂ E_{s_i}.            (1)
These inclusions contain the entire genuine original ellipse arcs in that slab, not a positive-relative-margin subset. In fact every point of the open original ellipse in the closed slab lies in int V_i. The hypothesis is a minimum spacing on the prescribed scale list, not a finite overall span. This contrasts with the exact unrestricted continuous-path one-chain threshold χ²≤(λ−1)/2: sparsity permits arbitrarily close-to-tip fixed slabs.

More generally for a prescribed stock of parameters with at most M distinct entries in any half-open interval of length Δχ, every finite subset of its queries admits a choice of replacements satisfying (1) with Minkowski width≤M. The earlier general planar shape-width net theorem (simultaneous smooth strictification described below) then gives on either boundary convention:
   primal O(R log(2+M)/η), dual O(R M/η)
to service all original heavy incidences of which at least an η fraction occur in the respective geometric slab. The primal expression can be capped by the ordinary ellipse O(R log(2+R)) bound where applicable. In particular bounded local scale multiplicity gives linear zero-margin strong nets for these slab-heavy queries. This is a class theorem, not a result for arbitrary continuous densely populated scale stocks.

## 1. Exact interior tangent placement lemma

Normalize a previous ellipse of axes (a,b) to the unit disk U by the positive diagonal map diag(1/a,1/b). A later affine ellipse of axes (A,B) becomes an ellipse with relative axes
       L=A/a=e^{(λ+1)gap}, H=B/b=e^{(λ−1)gap},    L≥H.
Let Q=diag(1/L²,1/H²). At any boundary point p=(Lx0,Hy0), x0²+y0²=1 and |x0|≤χ, its Euclidean outward unit normal in this normalized drawing is n=Qp/||Qp||. Then
      ||Qp||≥|y0|/H≥sqrt(1−χ²)/H >1/H²=||Q||op,
where the strict inequality comes from the prescribed scale gap. For any z with ||z+n||≤1 (point of the unit disk centered −n), we have n·z≤−||z||²/2. Hence the exact ellipse power at p+z obeys
      (p+z)^T Q(p+z)−1
            =2(Qp)·z+z^TQz
            ≤ (−||Qp||+||Q||op)||z||² ≤0.
So the unit disk translated by p−n lies entirely inside the later normalized ellipse and touches it at p; it is strictly interior at every other point. This argument is exact, not an asymptotic contact/curvature approximation.

One more key fact: the previous unit-circle support point at the same normalized normal n is n itself, and lies in its own **strict smaller/core slab** if the later p has |x0|≤χ. Indeed
       n_x²=(x0/L)² / [(x0/L)²+(y0/H)²] < x0²
whenever 0<|x0|<1 and L>H. At x0=0 the condition is trivially strict since χ>0. Thus |n_x|<χ. In original coordinates the same normal correspondence follows from the common invertible normalization; no approximation of normals is used.

## 2. Recursive exact replacements

Set V1=E_{s1}. Given V_{i−1}, define its feasible translation erosion
         W_i= E_{s_i} ⊖ V_{i−1}
             ={t: V_{i−1}+t⊂E_{s_i}},
and set V_i=V_{i−1}+W_i. The erosion is compact convex when nonempty, being the bounded intersection of translates of the target body. It is nonempty by any tangent placement at a core point from the lemma: previous V_{i−1}⊂previous ellipse, which fits tangentially after translation. Thus the Minkowski sum V_i is compact convex of nonempty interior, is contained in E_{s_i}, and has V_{i−1} as summand by definition.

To prove the lower inclusion, take any boundary point p on the later slab, in the normalized drawing from Section 1. Since its unit normal n is within the previous strict core, the inductive hypothesis says n belongs to the normalized previous V_{i−1}; that body is contained in the unit disk, so its supporting point there is indeed n. Its translate by p−n lies inside the later ellipse and contains p. The translation therefore belongs to the corresponding erosion W_i, and p belongs to V_i. Thus every actual original ellipse boundary point in the slab is retained. The slab is the convex hull of these upper/lower arcs, including the two vertical chord endpoints, so convexity gives the whole lower inclusion (1). Induction completes the chain.

For open membership, the points strictly inside E_{s_i} and with |x|<χ a_{s_i} are obviously inside V_i. At a cut chord |x|=χ a_{s_i}, every interior chord point is also interior of V_i: at a retained endpoint p of that chord, the translated previous V_{i−1} contains a nearby point on the previous original unit-circle arc with larger horizontal coordinate (or smaller on the left), because the support normal n has its previous horizontal coordinate *strictly* within ±χ, and the entire nearby circle arc is retained. Its translate then supplies a point of V_i beyond the cut. The convex hull of this point with the retained cut chord and the slab on the other side gives a two-sided neighborhood around every interior point of that chord (use slightly adjusted chord positions in the convex combinations). If i=1 this is immediate since V1=E1. This proves the open endpoint claim without increasing the replacements outside the originals.

## 3. Prescribed stocks with bounded local scale multiplicity

Sort distinct scale values of any finite stock. Connect two by a conflict edge when their distance is <Δχ. Every set of conflicting predecessor scales of one new scale belongs to a half-open Δχ-window together with that new scale, so has size≤M−1 (a sliding endpoint can avoid equality for the finite list). Greedy coloring in increasing order therefore uses at most M colors. Within each color all consecutive gaps are≥Δχ. Apply the preceding chain construction to each color. The resulting shapes (allowing all translations) have Minkowski chain-cover width≤M. Duplicated actual scales share the same replacement shape.

For any original queried ellipse containing ≥N/R points of which η fraction are in its slab, its V replacement contains ≥ηN/R points and is contained in the original; open membership transfers via the preceding interior argument. A strong net for the finite replacement witness family at threshold η/R supplies original hits. The dual statement similarly counts inner slab incidences of each original input object at test points and uses the same replacements. The general width net bound O((R/η) log(2+M)) primal, O((R/η)M) dual applies. Its published-in-project proof was originally written for smooth positive-curvature representatives; arbitrary compact convex finite chains extend by strictifying their finite open or closed incidence table with a common small centered homothetic expansion (closed) or shrink (open), then **simultaneous** angle support convolution with a common nonnegative smooth mollifier plus a common tiny positive disk. These operations preserve summand comparisons within each finite chain and preserve all strict finite signs when sufficiently small. The smoothed chain proof may therefore be applied to the same incidence table. This handles boundary coincidences of the erosion replacements as well. For infinitely many source parameters choose only the finite witness family for the finite primal stock, and for a dual finite stock take one witness per jointly realized (ordinary original trace, retained-slab trace) pair if needed. No compactness across infinitely many shapes is required.

## 4. Exact control

The companion replay constructs actual later ellipses with rational relative axes L,H on the affine λ=2 law (L=H³), and rational retained-core boundary points p. Their inward tangent unit-disk translations have coordinates in a real quadratic field, checked without floating point. Hundreds of physical translated unit-disk boundary tests are evaluated exactly, and the previous angle/core support inclusion is cross-checked in rational squared coordinates. These controls are of the actual tangent placement used in the recursion, not abstract support-only signs.
