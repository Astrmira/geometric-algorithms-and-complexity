# A1: uniform adaptive ball-cap wet region and sharp worst-case common-code entropy for every convex support

## Theorems (genuinely uniform, alphabet conjecture remains open)

Fix b≥2,q≥1,k, inradius lower r>0, diameter upper R, positive lower/upper Lebesgue density bounds for a probability law on K, and d_min,d_max>0. Let K⊂R^b be any compact convex body satisfying these bounds, even varying with h. Residuals are iid with that density; known projected positions form the established q-dimensional h-grid in a fixed cube and the projected query center is fixed. All exterior normal query parameters are permitted:
       v=x+d n, x∈∂K, ||n||=1, n∈N_K(x), d_min≤d≤d_max.
Define the excess score
 ξ_v(e)=||e−v||²−d²=||e−x||²+2d n·(x−e)≥0,
 and C(v,s)={e∈K: ξ_v(e)≤s}, F_v(s)=P(C(v,s)).
The query parameter is (x,n,d); it is unique for an exterior v because metric projection onto K is unique. Set p=(q+b+1)/2, B=h^(q/p), D=B^(-(b+1)/2).

For any λ>0 with a=λh^q sufficiently small, define s_λ(v)>0 uniquely by
               s_λ(v)^(q/2) F_v(s_λ(v))=a.              (1)
Let the adaptive wet region W_λ be the union over ALL permitted v of C(v,s_λ(v)). We prove
                    P(W_λ)≤C a^(1/p),                   (2)
with a constant uniform over all such convex bodies, densities and queries, no smoothness, number-of-facets, curvature, active-face or fixed-K assumption. The order is sharp in the worst case even for a fixed Euclidean ball with all radius-d normal queries. This is a uniform adaptive ball-cap covering theorem, distinct from ordinary fixed-height floating-body layers.

Using (2), there exists one common finite measurable independent residual code per label, independent of query, with exact individual residual reads and a uniformly bounded expected read count for exact top-k on every fixed permitted query, and with
              Shannon entropy O(B (log D)^(1+1/p)).       (3)
The bound matches the earlier fixed smooth-ball common-code entropy lower, so it is sharp for this class in the worst case. This is the entropy half of Conjecture U, including its strong uniform varying-K version. The construction here may use O(B^(-b)) alphabet values; the conjectured much smaller alphabet O(B^(-(b−1)/2)) remains open, and this result does not claim algorithmic efficiency for evaluating the wet-set membership or production memory/latency. A sparse representation from previous A1 results can compress the one default code and rare exceptions in expected metadata; no new joint-code model.

## 1. Uniform cap geometry and variable thresholds

For all small s>0 and all queries,
        c s^b≤F_v(s)≤C s^((b+1)/2).                      (4)
Indeed ξ≥||e−x||² and ≥2d_min n·(x−e), so the cap lies inside radius √s from x and inward normal depth s/(2d_min); its volume is O(s^((b+1)/2)). For the lower use an inball B(c_K,r)⊂K, x fixed, and all e=x+t(y−x), y∈B(c_K,r), where t=c' s<1. Convexity keeps these actual points in K and bounded diameter gives ξ_v(e)≤R²t²+2d_max R t≤s for small fixed c'. Their volume is Θ(s^b). Multiply by density bounds. All constants depend only on stated fixed bounds.

There is also a universal upper dilation law for any v,s>0,L≥1:
                     F_v(L s)≤C_density L^b F_v(s).       (5)
The homothety about x sending e to x+(e−x)/L maps C(v,Ls) into C(v,s), since ξ is convex and ξ_v(x)=0. Volume scales by L^(-b); apply upper/lower density bounds. The reverse lower for shrinking half-scale follows from the same inequality. This argument does not require any stable local power exponent: narrow facets can change that exponent across scales.

The parameter space (x,n,d) is compact because the supporting relation n·(y−x)≤0 all y∈K is closed. F_v(s) is jointly continuous in v and positive s: ξ continuous and each level set of squared distance is contained in a sphere, hence Lebesgue null; dominated convergence applies. By (4) F_v(s)>0 for s>0. The product s^(q/2) F_v(s) is continuous strictly increasing from zero to infinity since q≥1 and F_v nondecreasing, tending to one for large s. Thus (1) has a unique positive solution and it is continuous in v (use monotonic brackets around each solution and joint continuity). The region W_λ is compact as a projection of the compact parameter × K set {ξ_v(e)≤s_λ(v)}; the common codec's membership condition is measurable.

For small a, (4) implies uniformly all s_λ(v) are small, with
            c a^(1/p)≤s_λ(v)≤C a^(1/(q/2+b)).            (6)
This converts variable noise laws into a common query-adapted threshold without assuming F_v has a single stable exponent.

## 2. Minty normal-bundle covering and local cap containment

For each contact pair (x,n) define the outer parallel map Φ(x,n)=x+n. It is on ∂(K+B_unit), since its support in direction n is h_K(n)+1. Supporting inequalities give
    (x−x')·(n−n')≥0,
so
    ||x−x'||²+||n−n'||²≤||Φ(x,n)−Φ(x',n')||².             (7)
Also
       0≤ n'·(x'−x) ≤ (n'−n)·(x'−x)
                                ≤||n'−n|| ||x'−x||.      (8)

The outer parallel boundary admits an η-cover of size O(η^(-(b−1))) for 0<η<1, uniformly in K. Here is an elementary proof avoiding any curvature assumption. Translate the inball center to zero. The outer parallel body L=K+B_unit contains a fixed-radius centered ball and lies in a fixed-radius ball. Its gauge g is positive and Lipschitz on the unit sphere, since it is subadditive and g(z)≤||z||/inradius(L); also g≥1/outradius(L). The radial parametrization θ↦θ/g(θ) of ∂L is therefore Lipschitz with a uniform constant. Take a standard spherical η-net (e.g. packing by disjoint spherical balls using their Θ(η^(b−1)) area). This covers ∂L with the asserted order. Restricting to any subset of contact pairs, assign each to the covering ball it falls in and pick a representative from that subset in each nonempty ball; distances in Φ are at most twice the cover radius, hence by (7) contact-pair components are also within that radius. If multiple d occur, choose a representative query with that contact pair and any d belonging to the specified subset, so no additional d-net is required.

Fix s>0 small. If two query contact pairs satisfy ||x−x'||,||n−n'||≤c√s and d,d' are in the fixed displacement interval, then
                      C(v,s)⊂C(v',C_0 s).               (9)
Indeed e∈C(v,s) implies ||e−x||≤√s and n·(x−e)≤s/(2d_min). Thus ||e−x'||²≤(1+c)²s. By (8),
 n'·(x'−e)=n·(x−e)+(n'−n)·(x−e)+n'·(x'−x)
      ≤ s/(2d_min)+c s+c²s.
Multiply by 2d_max and add the quadratic term. All constants are fixed. Importantly (9) compares nearby **query contact pairs**, not a residual's possibly unrelated nearest-boundary normal. It remains valid at nonsmooth corners.

## 3. Proof of adaptive wet-layer bound

Put s_min=c a^(1/p) from (6); every query has s_λ(v)≥s_min. Divide queries into dyadic threshold classes a_j=2^j s_min, j≥0, consisting of s_λ(v)∈[a_j,2a_j). For small a, only classes with a_j<small fixed constant occur, by (6). For each class cover query contact pairs in Φ-space at radius √a_j. Choose one actual query representative v' from this class for each nonempty cover cell; their number O(a_j^(-(b−1)/2)). For any query v in that cell, (7) and (9) entail
        C(v,s_λ(v)) ⊂ C(v',C_1 s_λ(v')),
because both scales lie between a_j and 2a_j. By (5), (1), and representative threshold≥a_j, the latter cap's probability is
        ≤C F_v'(s_λ(v'))=C a s_λ(v')^(-q/2)≤C a a_j^(-q/2).
Using the union bound in this dyadic class and summing the geometric series,
 P(W_λ)≤ C ∑_j a a_j^(-(q+b−1)/2)
       ≤ C a s_min^(-(q+b−1)/2)
       = C a^(1/p).
This proves (2) for arbitrary bounded-aspect convex K, with no separability or finite number of face types. It uses the volume-adapted threshold (1); taking a universal worst-corner score height for all rays would give a much weaker bound.

Sharpness: for K a Euclidean ball and fixed d, F_v(s)≍s^((b+1)/2) uniformly by rotational symmetry and the previous smooth cap theorem, so s_λ≍a^(1/p). Every residual within boundary depth c s_λ has its aligned radial query with ξ=2d t+t²≤s_λ. Thus the entire thin spherical shell of probability Θ(a^(1/p)) lies in W_λ. Lower/upper density can be fixed uniform on the ball.

## 4. Uniform exact-read codec via rare wet membership

Number of projected labels N≍h^(-q), fixed cube. Let λ=L_0 log N with L_0 a sufficiently large fixed constant and h small. All residuals e outside W_λ share ONE default code. Residuals e∈W_λ receive a grid code for the full vector e, with Euclidean cell radius η=cB and grid center u. Since K has bounded diameter, there are O(B^(-b)) cells; the cell relation ensures for every query
       | ||e−v||²−||u−v||² |≤C B.
This Lipschitz bound uses fixed displacement and diameter, and center distance≤cB. Use certified excess lower
      L_v=max(0,||u−v||²−d²−C B) for a grid code,
      L_v=s_λ(v) for the global default.
Both are valid. For grid-coded residuals actual excess ξ≤L_v+2C B. For default, being outside the entire W_λ ensures ξ>s_λ(v) for every permitted v. No query-dependent re-encoding.

Now fix a query and write B_v=s_1(v), D_v=1/F_v(B_v)=B_v^(q/2)/h^q by (1). By (6), B_v≥cB and B_v tends uniformly to zero. Thus true excess of any grid-coded label is ≤L_v+C'B_v. Add projected squared distance and divide score by B_v. Let S_k be kth actual normalized score, and C_t the number of actual labels with normalized score≤t.

For 1≤t and tB_v in a sufficiently small fixed local range, the number of projected labels in radius √(tB_v) is at most C D_v t^(q/2); within radius √(tB_v/2) there are at least c D_v t^(q/2) (fixed projected center and cube, including its boundary if intersected, using inscribed grid cubes). The lower estimate is valid for small enough h uniformly because √B_v/h→∞ uniformly (B_v≥cB and q/p<2). For t≥2, each inner label's probability of actual score≤t B_v is at least F_v(tB_v/2)≥F_v(B_v)=1/D_v. The upper dilation (5) bounds corresponding outer probability by C t^b/D_v. Hence
     c t^(q/2)≤E C_t≤C t^(q/2+b)  (t≥2 within local range).
Independent labels give E C_t²≤(E C_t)²+E C_t. A Chernoff estimate (E e^{-C_t} ≤exp(−(1−e⁻¹)E C_t)) gives
               P(S_k>t)≤exp(k−c t^(q/2)).                 (10)
Beyond the fixed local cutoff, evaluate (10) at t=s_0/B_v; (6) gives N P(S_k>s_0/B_v)=o(1) uniformly, since 1/B_v grows polynomially in 1/h.

In the lower-order exact scan, any grid-coded read has normalized ACTUAL score≤S_k+C', so its total count has bounded expectation: on dyadic shells 2^j≤S_k<2^{j+1}, bound by C_{2^{j+1}+C'} and apply Cauchy–Schwarz with its polynomial second moment and (10); the sum converges. If the upper shell crosses the local range, one may bound the remaining count by N times the exponentially small probability of reaching half the local cutoff. This argument is independent of the varying effective noise exponent. It does not assume the kth distribution has a fixed power-law tail beyond (4),(5).

Any default read requires actual kth≥s_λ(v) (normalized comparison before projected term). The true count with score below s_λ(v) has mean≥c(s_λ(v)^(q/2)/h^q) F_v(s_λ(v)/2)≥c' λ, by (5) and (1), using an inscribed projected half-radius. True scores continuous so ties at this threshold have probability zero. Therefore P(default read possible)≤exp(k−c'' λ); total default reads≤N on this event and their expectation is o(1) by choice of L_0. The scan returns exactly the true ordered top-k on all inputs, with uniform bounded expected reads on each fixed query. These are individual residual reads, not physical byte or latency guarantees.

## 5. Entropy and scope

By (2), π=P(e∈W_λ)=O((λ h^q)^(1/p))=O(B (log N)^(1/p)). The code alphabet ≤1+C B^(-b) and one common default has probability 1−π. Thus
       H(code)≤H₂(π)+π log₂(C B^(-b))
                  =O(B (log D)^(1+1/p)),
since log N and log D differ only by a fixed constant factor. This is the claimed uniform entropy bound. The smooth spherical support lower from the preceding common-code theorem applies to arbitrary measurable shared fibers and exact individual reads; hence it proves sharp worst-case order under these same fixed bounds (choose the fixed admissible sphere/density). No universal lower for each extremely irregular convex K is claimed here.

The definition of W_λ uses density and all allowed query caps and can be computationally expensive; the result is an existence/construction description in the same oracle-information model, not an efficient general black-box encoder, production index, or adaptive-query expected supremum. The alphabet bound here is deliberately weaker than Conjecture U: its sharp O(B^(-(b−1)/2)) alphabet for arbitrary convex bodies remains open. The entropy half is now a theorem. Fine isotropic cells make that distinction essential. The earlier fixed polytope and smooth theorems retain their sharper alphabet within their own scopes.

## 6. Independent exact controls

Native controls check actual rational contact geometry for nonsmooth polytope and smooth circle/sphere sample caps, cap containment with nearby query pairs and homothety with rational scales. A second finite test assigns a shared default via a finite selected-query cap union and verifies all score lowers, exact scans and grid bounds; it is a correctness geometry control not empirical proof of the adaptive asymptotic union estimate. The proof of (2) itself is the dyadic normal-bundle covering argument above.
