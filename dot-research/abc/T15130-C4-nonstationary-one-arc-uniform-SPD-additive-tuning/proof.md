# Nonstationary equiaffine curvature gives uniform one-arc additive SPD threshold tuning

This resolves the nonstationary diagonal part of the preceding balanced-pair concentration theorem. It uses the second SPD shape degree of freedom, rather than trying to force the rank-one threshold into an additive model (which we recently disproved uniformly).

**Theorem A.** Let Γ be a C⁵ strictly convex closed curve with positive Euclidean curvature at p, and nonzero derivative K_s of equiaffine curvature at p. For each fixed k≥1 there is a neighborhood U of p with this property: any two distinct disjoint contiguous site groups of size at most k, with two immediate or virtual guards per group in U, admit a single fixed horizontal metric coefficient A>0 such that their one-parameter SPD cross-request windows have a complete endpoint order exactly identical to a physical additive half-neighbor model on reparameterized strictly ordered site arrays.

The choice of A may depend on all padded local sites; the neighborhood U is uniform over all such groups and **all** possible gap hierarchies, without any fixed-generic stock or aspect assumption. The window supports are strict against every outsider in the original full stock on Γ. Therefore each cross-core group has palette upper (m+2)(n+2)/5−1 for sizes m,n≥2, by the latest width-debt theorem, or the corresponding one-axis bound.

**Theorem B.** For a real-analytic positive-Euclidean-curvature oval Γ, define the closed exceptional relation
B_* = { (p,q): p≠q and balanced(p,q) }
       ∪ { (p,p): K_s(p)=0 }.
Here the off-diagonal balanced condition is det(q−p,T_aff(p)+T_aff(q))=0. If P_N are arbitrary stocks with weak empirical limit μ, then
limsup E(P_N)/N² ≤ 1/10 + (μ⊗μ)(B_*)/40.
For a nonellipse analytic Γ its affine curvature stationary points are a finite set. Hence if a stock sequence approaches the previous global upper 1/8, every weak subsequential limit is supported entirely on curvature-stationary points and is pairwise-balanced (in particular any support of ≥5 sites lies on a common tangent-matched nondegenerate conic). This sharpens the prior balanced-atom concentration obstruction. No exact global common coefficient C is claimed.

## 1. A fixed SPD interior A-slice and its symmetric four-node root

Use the affine coordinate normalization from the preceding local theorem,
y=f(t)=t²+κ t⁴+d t⁵+o(t⁵), d≠0,
with t increasing along the boundary. Since Γ is C⁵, this includes the derivative Taylor remainders through order 5; the normalized d is nonzero by K_s=10d in these affine coordinates. Choose a small compact positive interval I=[A_0,A_1], with D_A=1−κ A>0 throughout.

Fix A∈I and vary B in the metric Q=[[A,B],[B,1]], putting z=−2B. For local t close to zero the support values of z will be small, so Q is genuinely SPD uniformly, since A≥A_0>0.

For four distinct t values, denote the determinant with columns (1,t,f,G_Q), divided by their Vandermonde, by D_Q. Newton divided differences express this as a 2×2 determinant of order-two and order-three divided differences in the last two columns. It is affine linear in A,B. Let D_{x²},D_{xf},D_{f²} be those normalized determinants with indicated last column height. Then
D_Q=A D_{x²}−z D_{xf}+D_{f²},
D_{x²}=−f[3].
The exact zero threshold is
Z_A=(A D_{x²}+D_{f²})/D_{xf}.
By the C⁵ divided-difference integral formula these symmetric functions extend C² to arbitrary node collisions. For small nodes D_{xf} is strictly positive near its value 1 at the origin, so the threshold extends symmetrically C² jointly in the nodes, continuously over A∈I.

Writing S=t_1+...+t_4 and p2=Σ t_i², the second-order Taylor jet is
D_{x²}=−κ S−d h_2(t)+o_2,
D_{xf}=1+O_2(t²),  D_{f²}=S+o_2.
Here h_2=(S²+p2)/2, and o_2 denotes a function whose Taylor polynomial through order two is zero at the origin (with continuous second derivatives). These follow directly from f[2]=1+O(t²), f[3]=κ S+d h_2+o(t²), (xf)[3]=1+O(t²), (xf)[2]=h_1+O(t³), (f²)[3]=S+O(t³), (f²)[2]=h_2+O(t⁴). In the quotient for Z_A all higher products involving D_{xf}−1 contribute only beyond its second-order jet. Hence
Z_A=D_A S−d A(S²+p2)/2+o_2.                        (1)

Define the positive-order-preserving scalar transform near zero
Φ_A(z)=z/D_A−γ_A(z/D_A)²,   γ_A=−d A/(2D_A).
Its derivative near zero is positive uniformly in A. Composing (1) yields the exact form
H_A(t):=Φ_A(Z_A(t))=S+γ_A p2+R_A(t),                (2)
where R_A is symmetric C², its first and second derivative jets vanish at 0, and its Hessian norm can be made arbitrarily small uniformly in A by shrinking the node neighborhood. Also γ_A is strictly monotone on I, with derivative −d/(2D_A²)≠0. Thus the interval of available coefficients γ has a fixed nonzero length.

## 2. A uniform symmetric remainder comparison lemma

This lemma eliminates all minimum-gap hypotheses. Let R be symmetric C² of four scalar nodes in a small common interval [−δ,δ], with ∇R(0)=0 and each Hessian entry bounded by ε. Consider two four-node tuples x,y formed by adjacent-pair guard nodes from two fixed disjoint ordered site groups, all nodes of the first group preceding all nodes of the second. Within each pair of adjacent nodes, changing the group index moves both of those coordinates in the same direction. Write ΔS=Σ(y_i−x_i), Δp2=Σ(y_i²−x_i²).

**Claim.** There is an absolute constant M such that
|R(y)−R(x)|≤M ε (|Δp2|+δ|ΔS|)                     (3)
for every such comparison. Moreover if the two grid endpoint labels differ, (ΔS,Δp2)≠(0,0).

If all increments have the same sign, their sum of absolute values is |ΔS|. The gradient bound |∂_i R|≤4εδ yields (3) immediately.

Otherwise exchange x,y if needed so first-group increments p_i≥0 and second-group decrement magnitudes q_j≥0. Put P=Σ p_i, Q=Σ q_j. On the linear path t(s)=x+s(y−x), the first-group nodes remain strictly smaller than all second-group nodes because that is true at both endpoints. Couple min(P,Q) of the positive and negative increment mass by nonnegative coefficients w_ij with row and column sums matching the corresponding masses up to one side's excess. For example if P≥Q>0 take w_ij=p_i q_j/P, leaving excess P−Q on the first group; if Q≥P interchange. The unmatched total mass is |ΔS|=|P−Q|.

Let
D=∫_0^1 Σ_{ij} w_ij[t_{b_j}(s)−t_{a_i}(s)] ds≥0.
The paired contribution to Δp2/2 is exactly −D, while the absolute unmatched contribution is at most δ |ΔS|. Hence
D≤|Δp2|/2+δ |ΔS|.

By symmetry, swapping entries i,j of a tuple turns ∂_i R into ∂_j R. The Hessian entry bound therefore gives
|∂_i R(t)−∂_j R(t)|≤2ε |t_i−t_j|,
using the gradient difference along that two-coordinate swap. The matched derivative contribution along our path has absolute integral at most 2ε D. The unmatched contribution is at most 4εδ|ΔS|. Combining gives (3), for example with M=6. If both ΔS and Δp2 are zero but the grid labels differ, the same-sign case is impossible. In the opposite-sign case P=Q>0, D must be strictly positive since the two groups are disjoint and ordered at every path point, giving Δp2=−2D<0, contradiction. This proves both claims. In particular, (3) remains strong even when all involved gaps are far smaller than the overall neighborhood diameter; the symmetry compares gradient differences on the actual displacement mass, not via a crude additive error depending only on δ.

## 3. Uniformly tune the exact grid order

For the two padded group arrays a_i,b_j, consider all grid threshold tuples (a_i,a_{i+1},b_j,b_{j+1}). For any two distinct labels we have a fixed nonzero pair (ΔS,Δp2). We want the sign of their actual H_A difference in (2) to equal that of
ΔS+γ_A Δp2.
There are only finitely many such label comparisons, fewer than ((k+1)²)². If Δp2≠0, the only possible cancellation ratio is −ΔS/Δp2. Since the available γ interval has fixed nonzero length, choose one coefficient in it simultaneously a normalized positive distance from all these finitely many ratios: exclude small neighborhoods around the finitely many bounded ratios, of total length less than half the available interval, while arbitrarily large absolute ratios automatically have |γ−r|/(1+|r|) bounded away from zero. Comparisons with Δp2=0 already have nonzero ΔS. In this way choose A∈I satisfying
|ΔS+γ_A Δp2|≥ c (|ΔS|+|Δp2|)
for every distinct grid-label comparison, for a constant c>0 depending only on k and the fixed γ interval, not the input stock or its gap ratios.

Shrink the local endpoint-and-guard neighborhood so M ε<c in (3) (take δ≤1). The actual H_A and the additive grid score have the same strict order on every distinct label. The latter score is exactly Σ φ_A(t_i) with scalar increasing reparameterization
φ_A(t)=t+γ_A t²;
its derivative stays positive on the small neighborhood uniformly in A. Thus we have exact grid endpoint order equality with a physical consecutive-neighbor additive interval model on the two reparameterized arrays. Every structural shared endpoint label stays equal.

## 4. Actual strict supports at this tuned SPD slice

It remains important to show these are true full-stock support windows, not just order of crossing guards. Because D_{xf}>0, the determinant for the first of two crossing diagonals is positive exactly when z<Z_A. The orientation sign is the same exact chord-ratio determinant calculation as in the previous one-arc theorem. The derivatives of Z_A at zero are D_A>0 by (1), hence it is strictly increasing in each node on the small neighborhood uniformly over I. For selected endpoints P<Q with their four disjoint immediate/virtual guards, the window
(Z_A(P^-,P,Q^-,Q), Z_A(P,P^+,Q,Q^+))
therefore satisfies every strict four-guard inequality, as in that theorem.

For completeness choose the neighborhood so that this local correction supports all actual sites, even far outsiders. In the exact ratio test, the quadratic graph height includes A t² plus the smaller 2B t f+f². With endpoints and guards at |t|≤δ and B=O(δ), f[2]=1+O(δ²), so all four ratios equal A+O(δ²), uniformly over all tiny gaps. Choose the free affine y coefficient c=−A+O(δ²) between their strict bounds. Fitting the remaining two endpoint zeros gives affine-in-x coefficient O(δ³) and constant O(δ⁴), by derivative bounds on A t²−A f(t)+2B t f(t)+f² plus the small c correction. The resulting actual F converges uniformly on compact coordinates to the tangent baseline
F_A^0(x,y)=A x²+y²−A y.
On the graph its fourth derivative at origin is 24(1−κ A)>0; choose a fixed larger graph interval W and the small A interval so this stays uniformly positive on W. Then for sufficiently small local endpoints/guards, the actual F also has positive fourth derivative throughout W (C⁴ continuity, small corrections), and has two roots bracketed by positive guards, so exactly the same four-root Rolle argument from the global rank-one theorem implies positivity everywhere in W outside those brackets. There are no actual outsider sites between selected endpoints and their designated immediate/virtual guards. Far outside W, y² has a fixed positive margin by strict convexity of Γ and its supporting tangent; choosing A_1 sufficiently small makes F_A^0 uniformly positive there for every A∈I, and the actual small corrections preserve it.

This proves true full-stock strict supports for the displayed windows in the fixed positive SPD slice, with no singular perturbation required. Their endpoint order exactly equals the additive transformed arrays from §3. Open interval hitting then gives the announced palette upper from the width-debt guillotine separator theorem. In particular it handles arbitrarily small asymmetric gaps, and it can repair the nonadditive near-rank-one corner mechanism proved previously.

## 5. Refined global exceptional relation and mass bound

The previous balanced tunability theorem treated all distinct nonbalanced center pairs. The new one-arc theorem treats a product neighborhood around (p,p) whenever K_s(p)≠0, uniformly over every fixed k. Thus the only center-pair exceptions needed in a compact product cover are the set B_* in the statement.

We check it is closed for an analytic oval. In oriented affine-arclength coordinates, let T=P_s, N=P_ss at p, so det(T,N)=1 and the affine curvature equation is P_sss=−K T. For q=P(s+h), Taylor expansion gives
q−p = hT+h² N/2−K h³ T/6−h⁴(K_s T+K N)/24
       +h⁵[(K²−K_ss)T−2K_s N]/120+O(h⁶),
T_p+T_q = 2T+hN−K h²T/2−h³(K_s T+K N)/6
           +h⁴[(K²−K_ss)T−2K_s N]/24+O(h⁵).
Taking determinants, the h² through h⁴ terms cancel, and the h⁵ coefficient is
                           −K_s(p)/120.
Thus at a nonstationary p, for sufficiently close distinct center pairs near (p,p), balance is impossible. The expansion is uniform on small compact affine-arclength neighborhoods, so the removed nonstationary diagonal points cannot be accumulation points of balanced off-diagonal pairs. Both the balanced offdiagonal part plus its stationary diagonal additions therefore give a closed exceptional set B_*.

For any fixed k, the complement of B_* consists of:
- distinct unbalanced pairs, admitting the previous two-arc tuning theorem;
- the nonstationary diagonal, admitting the present uniform one-arc tuning theorem.
Fix a small closed neighborhood of B_* and cover its compact complement by finitely many such tuned safe product patches, and also use the general rank-one monotone patches on the entire product. Partition any N-stock into consecutive k-site cores with virtual guards as before. O(1) geometrically wide cores can be discarded at O(Nk) cost, so with k held fixed the empirical representative-core measure has the same weak limit μ. Every outside-exception core pair can be covered at the additive width-debt rate (k+2)²/5−1, while exception pairs use the general monotone-grid rate (k+1)²/4. Apply the closed-neighborhood product-measure argument of the prior theorem, then N→∞, k→∞, and shrink the exception neighborhood to B_*. This gives
limsup E(P_N)/N² ≤ (1/10)(1−μ²(B_*))+(1/8)μ²(B_*)
exactly as stated.

If Γ is analytic nonellipse, K is not constant (by the affine-curvature ODE classification), so its analytic derivative has finitely many zeros. If an extremal sequence approaches the global 1/8 bound, any weak subsequential limit μ has μ²(B_*)=1. By closedness of B_* and positivity of neighborhoods of support points, its support lies pairwise in this exceptional relation. In particular (p,p)∈B_* for each support p, forcing p to be a stationary affine-curvature point. Hence the support is finite and every distinct support pair is balanced. The previous symmetric conic rigidity for a clique of ≥5 applies. This is a strictly stronger necessary concentration structure than arbitrary balanced atoms. It does not say the 1/8 coefficient is attainable or establish the exact global C.

## 6. Exact controls, including full repair of the rank-one four-corner example

The standalone rational checker constructs threshold lines using exact four-site affine interpolation variances on actual graph coordinates of f=t²+κt⁴+d t⁵. For each fixed A candidate it directly solves the linear B threshold, applies the scalar Φ_A transform and compares every distinct grid endpoint ordering to the exact additive φ_A(t) values. It then greedily hits the exact ordered windows and verifies each physical pair against all full-stock outsiders using one genuine SPD metric per common hit set.

Three literal stocks cover κ positive, zero, and negative, both signs of d, and drastically unequal local spacings. The first is precisely the earlier ten-site rank-one four-corner nonadditivity example. At A=1/100 this tuned slice has exact additive order and covers **all nine** cross requests with three common SPD metrics (the near-tangent rank-one window family had a 4-corner disjoint pack, hence at least four parameter hits). This is a complete repair of that local cross block, not just combining two requests. In aggregate the three cases compare 1,380 distinct endpoint pairs and verify 822 actual full-stock outsider inequalities, including the 72 from the ten-site case. No floating arithmetic occurs.

Dependencies: the global monotone rank-one upper, balanced pair tunability/concentration, rank-one corner obstruction, and width-debt separator upper. The new uniform diagonal theorem requires d≠0; stationary points remain the key unresolved concentration case for the sharper global coefficient. No claim of external priority.
