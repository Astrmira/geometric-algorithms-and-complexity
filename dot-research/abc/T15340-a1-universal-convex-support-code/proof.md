# A1: full uniform exterior convex-support shared-code theorem via economic convex coverings

## Resolution of Conjecture U

This proves both simultaneous storage orders of the previously frozen Conjecture U, including its strong uniform version over convex bodies K_h that may change with scale. The new ingredient beyond the adaptive wet-region entropy theorem is a dimension-preserving strongly convex graph lift and the established economic convex covering theorem of Arya–da Fonseca–Mount.

Fix b≥2,q≥1,k, positive inradius r, diameter bound R, density bounds, and fixed 0<d_min≤d_max. Let K⊂R^b be any compact full-dimensional convex body in those bounds (possibly depending on h), residuals iid with common Lebesgue density between the stated constants, and known projected q-dimensional h-grid positions in a fixed cube and fixed projected query center as in prior A1 results. All exterior queries v=x+d n are permitted, x∈∂K, unit supporting n, d∈[d_min,d_max]. The normal squared excess is
            ξ_v(e)=||e−x||²+2d n·(x−e).
Set p=(q+b+1)/2, B=h^(q/p), D=B^(-(b+1)/2).

There is one shared independent finite residual-vector code, identical across labels and independent of query, with alphabet O(B^(-(b−1)/2)), Shannon entropy O(B (log D)^(1+1/p)), and a uniform bounded expected number of exact individual residual reads for exact ordered top-k on every fixed exterior query. Both orders are simultaneous, and sharp in the worst case by the preceding smooth spherical-support common-code lower (any fixed admissible uniform sphere/ball example). This does not assert a sharp lower on every individual K or an expected supremum over adaptively chosen queries. It does not include interior queries, shrinking exterior displacement, arbitrary correlations/joint metadata, production latency, or computational efficiency of constructing/evaluating general convex body/density wet membership. The code resources here are alphabet and per-label entropy in the established model; shared codebook representatives and code construction are distinct.

Prior result used: Sunil Arya, Guilherme D. da Fonseca, David M. Mount, “Economical Convex Coverings and Applications,” SODA 2023, arXiv:2303.08349v1, Theorem 1 in arXiv HTML (https://arxiv.org/html/2303.08349v1), Theorem 1.1 in the SODA PDF (https://cse.hkust.edu.hk/faculty/arya/pub/soda23.pdf), primary text checked 2027-01-01. In dimension b, after translating the convex body's centroid to the origin, for 0<ε≤1/16 and fixed expansion factor c≥2, a convex body L has a cover by O_b(ε^(-(b−1)/2)) centrally symmetric convex bodies C, such that each c-dilate about its own center lies in (1+ε)L. We use c=2 and fixed dimension. The cited theorem supplies existence, not the exact original ANN score or code result; the authors' randomized construction has different complexity and is not claimed here. Translating back, if diam L is uniformly bounded, 2C lies within L+O(ε)B_unit irrespective of the actual centroid. We use this form only.

The adaptive wet-region theorem proved previously in a separate packet is also used: define s_λ(v) by s^(q/2) F_v(s)=λ h^q, F_v(s)=P(ξ_v≤s). For λ=L_0 log N, N≈h^(-q), the compact region W=∪_v{ξ_v≤s_λ(v)} has π=P(W)=O(B(log D)^(1/p)); all s_λ(v) tend uniformly to zero. Its cap dilation, score-count tail and second moment estimates are as established there. The present novelty is the sharp small common alphabet; no reinterpretation of a previous loose alphabet bound.

## 1. Fixed finite radial graph charts, uniformly for arbitrary K

Translate an inball center of K to the origin, so rB_unit⊂K⊂R B_unit. Use a fixed finite net A of unit directions of Euclidean mesh r/(4R), with an arbitrary deterministic tie order. For each nonzero residual e, choose a∈A with ||a−e/||e||||≤r/(4R). Then
              e=z+u a, z∈a^⊥, ||z||≤r/4, 0≤u≤R.        (1)
The last sign follows from the small angle; use any chart for zero, which is not wet for all sufficiently small h because all exterior query support slacks there are at least r. Net size depends only on dimension and fixed aspect bounds.

For each chart a, project K to a^⊥; the projection D contains the radius-r ball. Its upper graph
                 f(z)=max {u: z+u a∈K}
is a concave function. On the fixed smaller disk D_0={||z||≤r/2} it is bounded in absolute value by R and has uniform Lipschitz constant O(R/r). This follows by restricting to any line through two points of D_0, extending at least r/2 beyond either endpoint inside D, then bounding secant slopes by concavity and the range 2R. In particular f is continuous there and actual boundary p(z)=z+f(z)a lies in K. For chart-assigned e, write
                         t=f(z)−u≥0.                    (2)
It is a vertical depth, not necessarily Euclidean nearest-boundary distance.

For a query supporting normal n write n_a=n·a, n_T=P_{a^⊥}n. Let κ=r/(4R)>0. If n_a<κ, for every e assigned this chart,
       n·e=n_T·z+n_a u≤r/4+κR=r/2,
using u≥0, regardless of a negative n_a. But the inball requires n·x≥r for every true query contact x. Hence
             ξ_v(e)≥2d_min n·(x−e)≥d_min r.             (3)
Such a query is uniformly far in excess score from this entire chart. If n_a≥κ, then
             n·(x−e)=n·(x−p(z))+n_a t≥κ t,              (4)
because p(z)∈K and n supports K. Both contributions are nonnegative.

Every wet e∈W has some query v with ξ≤s_λ(v)→0 uniformly. For sufficiently small h, (3) excludes n_a<κ; then (4) forces t≤s_λ(v)/(2d_min κ)=o(1) uniformly across K. Thus all explicit wet residuals in all charts lie in uniformly shallow vertical layers, without needing smoothness or nearest-boundary normal. This resolves the earlier cross-normal mismatch obstruction: use a radial chart with a uniform positive n_a for every potentially competitive query.

## 2. Strongly convex graph lift in the SAME ambient dimension

In each chart let g(z)=−f(z)+||z||² on D_0, convex and satisfying for every z,z'∈D_0
 (g(z)+g(z'))/2 ≥ g((z+z')/2)+||z−z'||²/4.
It is uniformly Lipschitz there. Form the b-dimensional truncated epigraph
               L={ (z,y): z∈D_0, g(z)≤y≤H },
where H is a fixed constant greater by one than a uniform upper bound for g. This is a compact full-dimensional convex body of uniformly bounded diameter. It need not be strongly convex as a body, and no curvature condition on f is assumed. The lift has dimension (b−1)+1=b, not b+1.

For ε∈(0,1/16], apply the cited covering theorem with c=2 to L. Write C for any cover cell, c=(z_c,y_c) for its own center; 2C=c+2(C−c) lies in a δ-neighborhood of L, δ≤diam(L) ε, after undoing centroid translation. We prove two uniform facts about graph points U=(z,g(z))∈C.

### 2.1 Graph points share a small horizontal diameter

Both c and 2U−c are in 2C. Choose P_0=(a_0,b_0), P_1=(a_1,b_1) in L within δ of those two points, respectively. Their midpoint P_bar has distance≤δ from U, so its height b_bar≤g(z)+δ and its horizontal component a_bar differs from z by≤δ. By strong convexity and b_i≥g(a_i),
       g(z)+δ ≥ b_bar ≥ g(a_bar)+||a_0−a_1||²/4
                        ≥ g(z)−Lip(g)δ+||a_0−a_1||²/4.
Hence ||a_0−a_1||²≤Cδ. The horizontal part of 2U−2c is within 2δ of a_1−a_0, so
                        ||z−z_c||²≤C ε.                 (5)
This argument only uses g on D_0; the approximate points in L ensure domains are valid even if c or 2U−c themselves are slightly outside D_0. It works for lower graph points at any chart location assigned to C. For any two such graph points their actual boundary lifts p(z),p(z') have ||p(z)−p(z')||²≤C ε via (5) and Lipschitz f.

### 2.2 All query support slacks are simultaneously comparable inside the cell

Let a query v=x+d n with n_a≥κ. Define the affine functional on the (z,y)-space
 ℓ(z,y)=n·x−n_T·z+n_a y−n_a(2 z_c·z−||z_c||²).
On the lower graph y=g(z), its value is
              ℓ(z,g(z))= n·(x−p(z))+n_a||z−z_c||²≥0.    (6)
For y above this graph, ℓ is nondecreasing since n_a≥0. Thus ℓ≥0 on all L. Its gradient norm is uniformly bounded (unit n; z_c bounded because c∈2C lies within δ of uniformly bounded L). Hence ℓ≥−Mε on 2C.

For U,U' lower graph points in C, the expanded point 2U−c is in 2C and by symmetry 2c−U' is in C⊂2C. Applying ℓ to these two points gives 2ℓ(U)−ℓ(c)≥−Mε and 2ℓ(c)−ℓ(U')≥−Mε. Therefore
                      ℓ(U')≤4ℓ(U)+3M ε.                 (7)
Use (5),(6) to conclude
              n·(x−p(z')) ≤ 4 n·(x−p(z))+C ε.           (8)
All such query normals satisfy this simultaneously; no individual facet slopes or residual projection normal are stored. The strong-convexity term was intentionally added so that both quadratic Euclidean differences and arbitrary support slacks are controlled by a dimension-b cover. A direct normal-bundle or uniform surface cover would not give (8).

## 3. Shared wet-residual encoding, bounded alphabet

All residuals outside W receive one common default. For e∈W encode its chosen chart a and one dyadic depth bin:
          bin 0: 0≤t≤B, scale ε=B;
          bin j≥1: 2^(j−1) B<t≤2^j B, scale ε=2^j B.
For small h all nonempty wet bins have ε≤1/16 by Section 1. Preselect a covering of L at each such scale as in Section 2. Encode the first cell (fixed finite order) containing the lifted graph point U=(z,g(z)). It exists by the cover. Each fiber is measurable because chart choices, depths, W and closed cover cells are measurable. Empty codes discarded. For each nonempty code fix one representative residual e_* in that fiber, recorded once in the shared codebook; existence does not require a positive-mass singleton. Code assignment does not depend on query or other residuals.

Chart count fixed. At scale ε=2^j B, cell count O(ε^(-(b−1)/2)). Sum over all nonempty bins:
       1+C ∑_{j≥0}(2^j B)^(-(b−1)/2)
                             =O(B^(-(b−1)/2)),           (9)
since b≥2. There is no extra log factor from the number of depth bins, even for arbitrary infinitely stratified boundary. This is the desired common alphabet. The entropy from rare wet membership obeys
       H≤H₂(π)+π log₂(alphabet−1)
                           =O(B (log D)^(1+1/p)),        (10)
as before. It is the same actual W, not a larger union of graph cover cells; only e∈W gets explicit codes.

## 4. True excess comparability for every explicit code, valid score lower

Let e=p(z)−t a and e'=p(z')−t' a have the same explicit code. They share cell and scale ε. By the depth bin, t,t'≤ε and
                         ε≤2t+B.                         (11)
For a near query n_a≥κ, by (4) ξ_v(e)≥2d_min κ t, so ε≤C ξ_v(e)+B.

From (5) and Lipschitz f, ||p(z)−p(z')||²≤C ε; because |t−t'|≤ε and small ε, ||e−e'||²≤C ε. Thus
                ||e'−x||²≤2||e−x||²+C ε.
The linear support excess satisfies by (8)
 n·(x−e')=n·(x−p(z'))+n_a t'
              ≤4 n·(x−p(z))+C ε+t'
              ≤4 n·(x−e)+C' ε.
Combining in ξ_v and using (11) proves uniformly for every pair in that code and all near queries
                     ξ_v(e')≤M ξ_v(e)+M B               (12)
with fixed M≥1 (interchanging e,e' also gives the reverse comparison). This is not merely a statement about nearest normals; (12) holds simultaneously for arbitrary near query supports in the chart. It addresses the first-order cross-normal term absent in normal-matched cover arguments.

Now for a query v and a code in chart a use the following certified excess lower:
  - if n_a≥κ, use L_v=max(0, ξ_v(e_*)/M−B);
  - if n_a<κ, use L_v=d_min r (from (3));
  - for the common default, use L_v=s_λ(v).
All valid. For the first case (12) gives actual ξ_v(e)≤M ξ_v(e_*)+MB≤M² L_v+(M²+M)B (if max clipped use ξ_v(e_*)≤MB; otherwise equality for that lower). Thus every competitive near code has true score comparable to its lower up to constant times B. Representative evaluation is a single exact shared codebook score, not an exact per-label residual read. Default membership may be expensive to construct; no computational efficiency claim beyond model.

## 5. Exact-read expectation and sharpness

Apply lower-order score scan with known projected distances plus these valid excess lowers. It returns exact ordered top-k. As in the wet-region packet normalize by B_v=s_1(v) which satisfies B_v≥cB; actual kth S_k has local tail exp(k−c t^(q/2)) and true-score count C_t has polynomial second moment, uniformly for all K_h. Every near-code read has true normalized score≤C(S_k+1) by (12); Cauchy–Schwarz on dyadic S_k shells yields bounded expectation exactly as before. Far-code read requires actual kth excess≥d_min r, whose probability is exponentially small in a positive power of 1/h uniformly, so at most N such reads in that rare event are negligible. Default reads require actual kth≥s_λ(v), whose probability≤exp(k−c λ) is o(1/N) with sufficiently large L_0, as already proved. Thus total expected exact individual reads is bounded uniformly per fixed query and K_h. The codebook alphabet (9) and entropy (10) hold simultaneously with this guarantee.

The fixed smooth sphere/ball shared-code theorem provides lower Ω(B^(-(b−1)/2)) alphabet and Ω(B(log D)^(1+1/p)) per-label entropy for arbitrary measurable independent common codes with the same bounded expected exact-read requirement. Hence these resource orders are the sharp worst-case values for exterior convex supports in the bounded-aspect model. They do not say every K individually must attain those lower orders for every supported query subset; the upper here serves ALL exterior queries. The earlier separate polytope and smooth theorems are useful constructive subclass derivations; the general theorem is uniform and depends on the established cover result for existence.

The previous historical Conjecture U has now been resolved in both alphabet and entropy halves. The prior economical covering theorem itself is not new and no external open problem about that theorem is claimed solved here.

## 6. Native controls

The verifier uses actual rational concave piecewise-linear charts and synthetic centrally symmetric cells whose two-dilates are certified in an additive relaxation of the exact truncated epigraph by convex vertex tests. It checks the strong-convexity small horizontal diameter, affine support inequalities including cross-normal queries, true representative comparability and exact score lower/scan identities with multiple depth bins. These controls independently verify the transfer algebra, not a replacement for the cited continuous economical cover existence theorem.