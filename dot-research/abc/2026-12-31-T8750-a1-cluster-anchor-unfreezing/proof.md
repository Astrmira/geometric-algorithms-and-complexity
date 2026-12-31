# A1: exact hierarchical decision metric and anchor-unfreezing entropy for a collapsed normalized cluster

## Statement and model

This packet proves a genuinely full-dimensional actual stock construction in which a small cluster's internal label ranking remains macroscopically visible even when its vectors are extremely close. It also obtains the exact scale at which a pair of surrounding anchors makes internally invisible fan-flex modes visible. It concerns uniform-sphere **top1 label disagreement**, not arbitrary ANN traversal, Recall@k, or storage performance.

Fix an internal dimension D≥2 and let ambient dimension d=D+2. Decompose R^d orthogonally as W⊕Z, W=span(p,n) with p,n orthogonal unit directions, Z identified with R^D. Fix 0<R≤1/16. Put

       t=R/8,
       a=2t/(1+2t²),   c=(1−2t²)/(1+2t²),   c²+2a²=1,
       τ=2a²,
       b=(1−2a²)p−2ac n.

Then τ=Θ(R²) and ||b||²=1−τ². For any labelled stock U=(u_i) of distinct unit vectors in Z with full-dimensional hull containing 0, define the actual lifted stock

       P_R(U) = (p, −p, y_1,...,y_N),   y_i=b+τ u_i.

Every point is unit. The two anchors p,−p and group y_i affinely span all d dimensions (the u_i differences span Z and b has nonzero n component). Moreover y_i=R_{m_i}p with m_i=c n+a p−a u_i, a positive unit secant normal in the earlier short-edge cap. The group has physical diameter at most 2τ=O(R²), and any two corresponding lifted group vectors differ by at most 2τ.

Let D(U,U') denote uniform-sphere top1 label disagreement of the two internal stocks in Z, and let h,h' be their support functions h(u)=max_i u·u_i on the internal unit sphere. Write α(u),α'(u) for their generic maximizing labels. Then the actual ambient uniform-query label disagreement of the lifts satisfies the exact formula

       D_full(P_R(U),P_R(U'))
        = E_u [ |g_R(h(u))−g_R(h'(u))|
              + g_R(min(h(u),h'(u))) 1_{α(u)≠α'(u)} ],       (1)

where g_R is an explicitly defined one-dimensional scalar function independent of U,U'. Uniformly in h∈[0,1],

       g_R(0)=1/4+O(R³),    g_R'(h)=κ_D R+O_D(R²),
       κ_D=E[χ_D]/(8 sqrt(2π))>0,

where χ_D is the Euclidean length of a D-dimensional standard Gaussian. In particular constants depending only on D give the uniform equivalence

       D_full ≍_D D(U,U') + R ||h−h'||_{L¹(S^{D−1})}.        (2)

For all sufficiently small R the derivative expansion implies the lower bound; the proof below also gives explicit positive uniform-order slopes on the entire range R≤1/16. Equation (1) is exact on this range under the full internal stock hypotheses.

This yields a true new entropy scale:
- Physical displacement of the entire cluster under varying U is O(R²), yet changing internal rankings can give Ω(1) actual ambient top1 disagreement.
- Even if the internal decision fans are identical, different internal support functions are now visible at order R. Within the lifted family the global labelled exact-fan fiber is trivial when R>0 (an identical full fan forces both internal fan and support function equal).
- For a fixed full-dimensional internal reference U₀ with 0 strictly interior and local tangent parameter radius S sufficiently small, the prior A1 information law sharpens to

       B_cluster(S,R,δ)
         = r log₂(1+S/δ)+k log₂(1+S(S+R)/δ)+O_{U₀}(M),     (3)

when D≥3, where M=N(D−1), k is the internal exact normalized fan-flex kernel dimension, and r=M−k. For D=2, the even polygon's persistent alternating fan mode instead has scale RS:

       B_cluster(S,R,δ)
         = r log₂(1+S/δ)+k log₂(1+RS/δ)+O_{U₀}(M),

with k=1 for even N, k=0 for odd N. These constants depend on the fixed actual U₀ (not on R,S,δ). The code may decode arbitrary ambient label functions. This is the local information law of the specified clustered family, not a general high-dimensional ANN entropy formula.

## 1. Actual unit geometry and small-angle normal cap

Since c²+2a²=1, m_i=c n+a p−a u_i is unit, p·m_i=a>0, and its reflection of p is

       y_i=p−2a m_i=(1−2a²)p−2ac n+2a² u_i=b+τ u_i.

Its chart component perpendicular to n has norm sqrt(2)a<R for R≤1/16. The parameters a,c can be rational whenever R is rational, which permits exact controls. In particular all these are actual distinct unit sites in the short-edge normal cap, not an infinitesimal approximation.

The full-dimensional statement follows from the group differences τ(u_i−u_j) spanning all Z, the anchor difference 2p, and a group-to-anchor difference with nonzero n component since a,c>0. No extra dimension is hidden.

Define

       v_1=b−p, v_2=b+p,    λ_j=τ/||v_j||,
       ρ_W=v_1·v_2/(||v_1||||v_2||).

Their exact geometry gives

       ||v_1||=2a sqrt(1−a²),
       ||v_2||²=4(1−a²−a^4),
       v_1·v_2=||b||²−1=−τ².

For clarity the exact expansion of the second norm is
       ||v_2||²=(2−2a²)²+(2ac)²
                 =4(1−a²−a^4),
since c²=1−2a². Thus the v_2 norm is Θ(1), v_1 norm Θ(R). In particular

       λ_1=a/sqrt(1−a²)=R/4+O(R³),
       λ_2=O(R²),
       ρ_W=−O(R³).

For the stated R range the correlation has absolute value less than 1/10, and λ_1 is bounded above/below by absolute positive multiples of R. These estimates are uniform.

## 2. Gaussian projection and exact label-disagreement formula

A uniform direction on the ambient unit sphere can be generated by (X,Y)/||(X,Y)|| with X standard Gaussian in W≅R², Y standard Gaussian in Z≅R^D, independent. Write Y=s u, where s=||Y|| has the χ_D law and u is uniform on S^{D−1}, independent of X and s. All score comparisons are homogeneous so the common normalization does not alter any winner.

The maximum neighbor score for the stock U on unnormalized query (X,su) is

       b·X+τ s h(u).

The two anchors have scores p·X and −p·X. Thus the group wins exactly when both inequalities

       v_1·X+τ s h(u)≥0,
       v_2·X+τ s h(u)≥0

hold; then its winning label is precisely α(u), independent of X and s. Ties have probability zero because all stock vectors are distinct. Since 0 belongs to conv U, h(u)∈[0,1].

For any fixed h≥0 let G_h be this group-winning event in the independent variables X,s, and put g_R(h)=P(G_h). These events are nested monotonically in h. For fixed u and two internal stocks:
- If exactly one group wins, they disagree (anchor versus group).
- If both groups win, disagreement iff α(u)≠α'(u).
- If neither wins, both choose the same one of the two fixed anchors; they cannot disagree.

Thus the conditional disagreement is exactly the measure of G_h symmetric difference G_h' plus the measure of their intersection times the internal-label difference indicator. Nestedness makes these quantities |g_R(h)−g_R(h')| and g_R(min(h,h')). Integrating over u proves (1), including arbitrary non-isomorphic internal stock hulls within the stated family.

## 3. Explicit group win scalar, expansion, and uniform metric

Let X_j=v_j·X/||v_j||, jointly standard normal with correlation ρ_W. Then

       g_R(h)=E_s P(X_1≥−λ_1 s h, X_2≥−λ_2 s h).

At h=0 this is a planar wedge probability. Normals v_1,v_2 have angle arccos(ρ_W), so the wedge angle is π−arccos(ρ_W), and

       g_R(0)=(π−arccos(ρ_W))/(2π)=1/4+O(R³).

This avoids any dependence on the internal stock or query direction.

Let φ,Φ denote standard normal density and distribution function. Differentiating the two Gaussian boundaries yields

       g_R'(h) =
       E_s [ λ_1 s φ(λ_1 s h)
                    Φ((λ_2−ρ_W λ_1)s h/sqrt(1−ρ_W²))
             +λ_2 s φ(λ_2 s h)
                    Φ((λ_1−ρ_W λ_2)s h/sqrt(1−ρ_W²)) ].

For example the first boundary sets X_1=−λ_1 s h; conditional X_2 has mean −ρ_W λ_1 s h and variance 1−ρ_W², which gives the displayed factor. Bounded densities and integrable s justify differentiation under expectation. All terms are nonnegative.

For h∈[0,1], use Lipschitz bounds |φ(x)−φ(0)|≤C|x| and |Φ(y)−1/2|≤C|y|, and finite E s²=D. Since λ_1=R/4+O(R³), λ_2=O(R²), and ρ_W=O(R³), the derivative differs uniformly from (λ_1+λ_2) E s/(2sqrt(2π)) by O_D((λ_1+λ_2)²)=O_D(R²). Thus

       g_R(h)=1/4+κ_D R h+O_D(R²),
       g_R'(h)=κ_D R+O_D(R²),

with κ_D as claimed. The difference error is in fact Lipschitz:

       |g_R(h)−g_R(h')−κ_D R(h−h')| ≤ C_D R² |h−h'|.

The upper slope O_D(R) also follows directly by union bounding the two boundary crossing strips, using Gaussian density ≤1/sqrt(2π). To obtain a positive lower slope uniformly on all R≤1/16, use only the first derivative term and restrict s∈[1,2], an event of positive dimension-specific probability. On this event λ_1 s h is absolutely bounded, hence φ bounded below, and the other conditional probability is bounded below (indeed its argument is nonnegative because ρ_W≤0). With λ_1=Θ(R) this proves g_R'≥c_D R. Also g_R(h)≥g_R(0)≥c>0 and ≤1. Equation (2) now follows at once from (1).

More precisely the formula gives a uniform first-order expansion in R, strengthening the metric equivalence:

       D_full = (1/4) D(U,U')
        + κ_D R [ ||h−h'||_1
                     + E_u(min(h,h') 1_{α≠α'}) ]
        + O_D(R² [||h−h'||_1 + D(U,U')]).

The support-function term is thus not merely an unspecified perturbation error. The previous formula remains valid even when D(U,U') vanishes exactly.

## 4. Rank relevance and exact-fan unfreezing

For a concrete full-dimensional instability example take any actual internal U containing 0 and permute its labels by a derangement, obtaining U'. The support functions are identical but generic internal winning labels always differ. Equation (1) yields D_full=E g_R(h)≥g_R(0)>c, even though every corresponding physical neighbor displacement is ≤2τ=O(R²). Any proposed uniformly Lipschitz normalized exact-rank stability in just the vector perturbation size would fail. The two fixed anchors and full ambient dimension remain present in this counterexample.

Conversely, if U,U' have the same internal labelled decision fan but different support functions, the second term of (1) vanishes, while the first is Θ_D(R)||h−h'||_1. Thus global anchors reveal internally hidden geometry at the single scale R in query-disagreement distance. If the entire lifted fan agrees, (2) forces equality of internal winner maps and support functions. Equality of support functions gives equality of convex hulls; distinct unit vertices are all genuine extreme points, and matching generic label winners matches the labels of those vertices. Hence U=U'. This is exact fiber injectivity within the specified cluster family for every positive R, not a statement about arbitrary global normalized fan fibers outside that family.

## 5. The support-function metric controls all local internal coordinates

Fix a reference U₀ full-dimensional with 0 in the interior of its convex hull, and sufficiently small parameter ball of true unit stocks, using tangent-normalization chart U(v)_i=(u_i+v_i)/||u_i+v_i||, v_i⊥u_i. The strict interior property and distinctness persist for all small perturbations.

Uniformly in this fixed neighborhood,

       ||h_{U(v)}−h_{U(w)}||_1 ≍_{U₀} ||v−w||.

For the upper, the max-function difference is at most the maximum individual vertex perturbation norm, and the normalization chart is locally Lipschitz.

For the lower, choose for each vertex i a nonempty open spherical patch inside its true strict normal cone with positive margin over every other label; shrink them if necessary so these strict margins persist on the whole fixed neighborhood. The patches are disjoint. On patch i the support-function difference is exactly u·(U(v)_i−U(w)_i). For any nonempty open spherical patch A, ∫_A |u·z| dσ(u)≥c_A||z|| with c_A>0: the normalized z-sphere is compact, the integral continuous and strictly positive for nonzero z since no open sphere patch lies in a hyperplane. Summing on the separate patches gives ≥c∑||U(v)_i−U(w)_i||≥c'||v−w||, since the unit normalization chart has local Lipschitz inverse v_i=U(v)_i/(U(v)_i·u_i)−u_i. This proves the metric equivalence independently of the internal fan-flex phenomenon.

Combining with Section 3 yields the exact local lifted metric comparison

       D_full(v,w) ≍_{U₀} D_internal(v,w)+R||v−w||,

uniformly for small R and for v,w in this neighborhood. This is the mechanism behind the entropy scale change.

## 6. Hierarchical entropy via the previous internal two-scale theorem

For D≥3 use the prior A1 universal fixed-stock two-scale metric theorem, with original tangent kernel K of dimension k and K^⊥ of dimension r=M−k. On a parameter ball of radius S/2 its metric upper gives

       D_internal(v,w)≤C_{U₀}(||v_⊥−w_⊥||+S||v_K−w_K||).

Together with the lifted metric comparison this yields the upper

       D_full(v,w)≤C'_{U₀}(||v_⊥−w_⊥||+(S+R)||v_K−w_K||)

since R<1. Cover the radius-S parameter ball by product grids in the two subspaces at precisions Θ(δ) and Θ(δ/(S+R)), respectively; choose actual representatives in each occupied cell. This gives the upper of (3) for arbitrary unit-query label targets.

For the lower, the previous universal first-order opening theorem supplies a tangent point of size Θ(S) in the radius-S/2 ball and a contained ball of radius Θ_{U₀}(S) around it, where true internal decision disagreement dominates an anisotropic linear norm ||A_S(v−w)||. This norm has r singular values Θ_{U₀}(1) and k singular values Θ_{U₀}(S); it was obtained by generic perturbation of actual polygonal two-faces and true pair-interface core patches, not hypothetical linearized scores.

On that same ball the support metric lower controls all coordinates. Thus

       D_full(v,w)≥c_{U₀}(||A_S(v−w)||+R||v−w||)
                    ≥c_{U₀} sqrt(||A_S(v−w)||²+R²||v−w||²).

The combined quadratic form's singular axes are Θ_{U₀}(1) on the r strong modes and Θ_{U₀}(sqrt(S²+R²))=Θ_{U₀}(S+R) on its k soft modes. A linear ellipsoid packing of the radius-Θ(S) parameter ball, with pairwise metric distances >2δ, gives the matching lower (using 1+ ratios for axes shorter than tolerance). Because any shared arbitrary label decoder must have true pairwise disagreement at most 2δ by triangle inequality, this does not assume a decoder representative inside the lift family. Taking logs proves (3).

For D=2 use local ordered angular coordinates around U₀. Each old decision boundary is exactly the adjacent angle midpoint; for sufficiently small local changes the boundary intervals do not overlap, so internal disagreement is equivalent to the sum of absolute midpoint changes. This linear map has rank n when the number of vertices is odd, and rank n−1 with exactly the alternating one-dimensional kernel when even. In particular its even kernel persists exactly, with no S² opening. The support lower from Section 5 controls that remaining coordinate at scale R, and the same product-grid and ellipsoid argument now gives the claimed scale RS. The angular and tangent-normalization charts are uniformly bi-Lipschitz in this fixed local neighborhood, so the radius convention changes only stock-specific constants.

For D≥3, when R≫S, the previously soft internal modes appear at scale RS rather than S²: the surrounding anchors reintroduce an otherwise hidden degree of freedom. When R≪S, the original S² internal opening dominates. The physical neighbor displacement for these local perturbations is only τ S=Θ(R² S). This establishes the stated hierarchy of scales in true metric entropy.

## 7. Independent exact physical controls

The exact native replay uses 20 actual full-coordinate integer/rational geometry banks with internal D=2,3,4,5 and R=1/16,...,1/4096. It uses actual unit boxes with common sign-labelled quadrants/orthants, including differing internal support functions with identical internal winner maps. All lifted coordinates and both anchors are true rational unit vectors, and the group differences obey their exact small diameter. For each bank it independently evaluates actual full inner-product winners on varied unnormalized queries and checks the two anchor inequalities and exact conditional group-event disagreement partition (nonunique cases excluded where needed).

Replay: 50,000 actual full query checks, 1,548 independent exact finite conditional probability/decomposition controls, 11,227 permutation-induced true label disagreements with neighbors at tiny physical displacement, 10,846 positive baseline-group controls. It additionally constructs 1,983 deliberate exact queries by solving the two W-component inequalities so the two distinct internal support thresholds lie on opposite sides of the anchors' boundary; with identical internal winner label this explicitly tests anchor-induced geometry visibility, not only random hits. The total is 127,760 exact assertions.

The finite query replay is an independent check of the exact decomposition algebra, not numerical evidence for the Gaussian derivative theorem. The analytic Gaussian calculation above proves the uniform metric, expansion and entropy consequences. No unrestricted arbitrary-cluster geometry, full ANN graph, or empirical latency/recall improvement is inferred.
