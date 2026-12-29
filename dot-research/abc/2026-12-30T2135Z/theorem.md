# Complex valency gives uniform critical-curvature linear nets on relatively holomorphically thick algebraic graph laws

This is a new sufficient criterion independent of coefficient conditioning and real third-derivative Lipschitz constants. It combines the source critical-curvature balanced-secant argument with a complex-analytic valency theorem. In particular it applies to shrinking parameter intervals where the real Lipschitz constant of g'' may diverge.

Fix d≥1 and 0<λ<3, m=6−2λ²/3. On any compact real interval I of length L>0, L≤1, assume a real C^{1,1} graph g satisfies |g'|≤λ and |g''|≤m almost everywhere, and is contained in a nonzero complex polynomial relation of total degree at most d. Suppose the graph germ extends as a single-valued holomorphic graph on the disk about the midpoint of I of radius (1/2+κ)L, for some fixed κ>0. Then both strong net costs for translated ellipses from this shape law are O_{d,λ,κ}(R), uniformly in all defining coefficients, L, the graph's real third derivatives, and the original stocks.

No extension is asserted if the disk touches a genuine branch point or pole. The explicit positive-pole nodal examples violate this hypothesis, as shown in Section 6.

## 1. Bounded complex valency of the actual curvature defect

Let P(s,y) be one complex irreducible factor vanishing on the holomorphic graph. Such a factor exists because the product of the composed holomorphic factors vanishes identically on a connected disk; holomorphic functions form an integral domain. It has positive y-degree (a nonzero polynomial depending only on s cannot vanish identically on this graph). P_y composed with the graph does not vanish identically, because otherwise the irreducible P and its strictly lower-degree nonzero derivative P_y have infinitely many common points, contrary to Bézout.

On the dense open set where P_y≠0, implicit differentiation gives
   g'=−P_s/P_y,
   g''=−(P_ss P_y²−2P_sy P_s P_y+P_yy P_s²)/P_y³.
The actual monograph defect h=6−(2/3)g'^2−g'' is therefore
   h=N/P_y³, 
   N=6P_y³−(2/3)P_s²P_y+P_ss P_y²−2P_sy P_sP_y+P_yy P_s².   (1)
The degree of N and of N−w P_y³ is at most 3(d−1). The polynomial identity hP_y³=N holds on the whole graph by analytic continuation, including any removable zeros of P_y along that holomorphic branch.

If h is constant, its nonnegative real values already give balanced secants (including the identically-zero convention). Otherwise, for every w∈C, the polynomial N−wP_y³ does not share the factor P: sharing would make h≡w on the dense open graph set and then on the full disk. Since P is irreducible, there is no common component. Bézout bounds the number of distinct common affine points by
   p=3d(d−1).
Every distinct s preimage of h(s)=w gives a distinct affine point (s,g(s)), so h is p-valent on the disk. The quoted valency theorem below is formulated for the number of solutions. Even if counted with multiplicity, the same bound follows: if a value had more than p total multiplicities in finitely many interior neighborhoods, a sufficiently close generic regular value would have more than p distinct solutions there by Rouché's theorem and isolation of critical points, contradiction. For d=1 the graph is affine, h is constant; take p=1 harmlessly.

## 2. From complex valency to nonnegative real middle mass

Use Biernacki's coefficient bound as stated in D. Batenkov and Y. Yomdin, *Taylor Domination, Difference Equations, and Bautin Ideals*, arXiv:1411.7629v1 (2014), Theorem 2.1, https://arxiv.org/pdf/1411.7629, with the original Biernacki 1936 result cited there. Specifically a p-valent function analytic on the unit disk, a(z)=∑a_j z^j, satisfies
   |a_k| ≤ C_p k^{2p} max_{1≤j≤p}|a_j|   (k>p),
with C_p depending only on p.

Here is the needed self-contained consequence of this classical estimate. Fix r<1. Among p-valent analytic functions a on the unit disk that are real and nonnegative on [−r,r], the ratio
   ∫_{−r/2}^{r/2} a(x)dx / ∫_{−r}^{r} a(x)dx
has a positive lower bound depending only on (p,r), whenever the denominator is positive; constants have ratio 1/2. To prove it, if a sequence of ratios tended to zero, normalize each Taylor sequence by max_{0≤j≤p}|a_j|>0 (positivity of this scale follows from the coefficient bound for nonzero a). The coefficients through p are bounded by one, at least one has modulus one, and the remaining coefficients have the fixed polynomial majorant above. After a subsequence, all coefficients converge, including a fixed modulus-one coefficient from the first p+1. The series converge uniformly on every smaller disk, by the summable polynomial majorant times powers of its radius. The limit is analytic, nonzero, and real nonnegative on [−r,r]. Its middle integral is strictly positive: otherwise nonnegativity and continuity imply that the function vanishes on the middle interval, and the analytic identity theorem implies it is zero. The full integrals converge to a finite positive integral. This contradicts the ratios tending to zero. Thus the lower bound is uniform; neither the value scale nor derivative conditioning of a occurs.

For an arbitrary nontrivial subinterval J⊂I of length l, the disk centered at its midpoint of radius (1/2+κ)l lies inside the original disk, because the midpoint distance is at most (L−l)/2. Apply the preceding lemma to h on that disk after scaling to the unit disk, with r=1/(1+2κ). The actual critical budgets imply h≥0 on J, since h=(m−g'')+(2/3)(λ²−g'^2), including at endpoints by continuity. Thus every short subinterval J has at least an η(d,κ)>0 fraction of its actual deficit integral in its middle half.

## 3. Uniform linear nets by the existing balanced-secant geometry

The monograph variables A',E are positive and bounded above and away from zero by constants depending only on λ on a shape-normalized bin of length at most one. The shape secant is the A'-weighted mean of U, with −U'=E h. A uniform positive fraction of the defect drop in the central half of every interval therefore yields a uniform positive lower bound on both weights of endpoint U values in that mean: every central drop has bounded positive A'-mass on both sides. Use arbitrary balanced weights for a zero drop. This is exactly the hypothesis exploited by the private-alternation coloring and strong-net counting arguments of 05-shape-law.tex and 05-rates.tex. Their local constants use the normalized axes, slope and spatial graph bounds and the secant weights. The newly established weight fraction is uniform in (d,κ). This proves the asserted O_{d,λ,κ}(R) primal and dual bounds, in the original zero-margin shape-law model.

The same reasoning applies if the entire law is partitioned into k intervals with this relative complex thickness property; the combined upper bound is O_{d,λ,κ}(kR). For primal, union the per-interval strong nets on the same point stock. For dual, divide the labels into disjoint shape parts, and use absolute threshold N/(kR) in each part of size N_i, skipping parts with fewer labels than that threshold. Summing O(1+kRN_i/N) gives O(kR).

## 4. Shrinking normalized domains and smooth graph limits

A useful corollary permits L_i→0. Write the real graph interval as [s_i,s_i+L_i], and remove its left-end constant and tangent:
   g_i(s_i+L_i u)=g_i(s_i)+L_i g_i'(s_i)u+L_i² G_i(u),  0≤u≤1.
Then |G_i''|≤m and G_i(0)=G_i'(0)=0. Its transformed polynomial still has total degree at most d. Normalize polynomial coefficients and pass to a converging subsequence P_i→P_*, G_i→G_* in C¹ (the latter by the curvature bound). Suppose P_{*,y} is nonzero at every point on this limiting normalized graph, regardless of what its degree or factorization is away from the graph.

The complex implicit function theorem with polynomial coefficients as parameters supplies a unique holomorphic graph branch in a fixed disk around each real u, for all coefficients sufficiently close to the limit and branch values near G_*(u). The actual real graphs agree there by uniqueness and uniform C¹ convergence. A finite cover of the compact real interval, shrunk within these analytic charts, and an ordinary Lebesgue-number subdivision yield a bounded number of subintervals of [0,1] each admitting disks with the relative thickness in the theorem. Scaling back preserves the relative thickness. Thus this whole subsequence has a uniform linear strong-net bound, even when physical real g_i''' tends to infinity. A shrinking-domain counterexample of bounded algebraic degree must therefore approach an actual singular graph in the normalized coordinates (or fail the assumed compact limiting hypothesis); a smooth normalized graph limit cannot be responsible.

## 5. Quantitative complex-singularity decomposition

For an irreducible degree-d polynomial with positive y-degree, let Σ contain the finite complex zeros of its leading coefficient as a polynomial in y and of the resultant Res_y(P,P_y). This resultant is not identically zero, by irreducibility and characteristic zero. The number of distinct such zeros is O(d²): the Sylvester determinant has size at most 2d−1 and entries of degree at most d in s. On every complex simply connected disk avoiding Σ, the polynomial roots define an unramified finite holomorphic covering (no collisions or escape to infinity), so the local real graph root extends uniquely across that disk.

If δ=dist(I,Σ)>0, subdivide I by dyadic intervals until each terminal interval J has dist(mid(J),Σ)≥2|J|. At a fixed dyadic depth every nonterminal center lies within 2|J| of some point of Σ; its grid spacing equals |J|, so only constantly many such centers per Σ point. Splitting stops once |J|≤δ/2. Hence there are O(1+|Σ|[1+log_+(L/δ)]) terminal intervals (one if Σ is empty), each with the desired thickness, e.g. κ=1/2. The two net costs are consequently
   O_{d,λ}( R [1+log_+(L/δ)] )
for δ>0, absorbing |Σ| into the fixed-degree constant. This auxiliary bound can be weaker than other monograph quantitative upper bounds. Its value is the coefficient-independent geometric formulation and the local thickness criterion. If real Σ lies on I but is irrelevant to the chosen branch, this simple Whitney bound is not applicable; the direct analytic-branch criterion still can be.

## 6. Actual nodal countercontrol to relative thickness

In the earlier irreducible nodal-limit pole family the quadratic equation's discriminant is
   Δ(s)=(s+ε)²+2m(s+ε)s²−4A,
where ε=e⁹, t=e⁸, A=e²⁸. Set H=s+ε. For small e, at H=e¹⁴ the discriminant is negative (the mixed term is of smaller order than A), while at H=2e¹⁴ it is strictly positive. Throughout this interval H<ε/3 and
   Δ'=2H+2m(H−ε)(3H−ε)>0.
Thus a simple real discriminant zero lies strictly between s=−ε+e¹⁴ and −ε+2e¹⁴, just left of the original graph. It belongs to the midpoint-radius-t disk of the actual interval [0,t], since ε/t=e→0. A holomorphic graph across that point would make Δ a square of a holomorphic function by its defining quadratic identity, impossible at a simple zero. Hence the analytic-thickness hypothesis is genuinely violated (and the earlier exact secant weight does collapse). This is not a hidden linearity theorem for that positive-pole sector, nor does it prove its actual net lower bound.

## 7. Independent exact controls and scope

The companion checker symbolically expands (1) for the generic cubic (degree six numerator, Bézout bound 18), verifies the actual implicit identity for a shrinking cubic law having g'''(0)=3δ/(8t), and checks its preimage equation. It also evaluates directed rational disk-separation tests for 954 exact dyadic Whitney segments with separations down to 2^(−64), and 16 exact simple-real-branch-point countercontrols for the genuine irreducible nodal family. The valency-to-mass implication is the stated analytic coefficient compactness proof, not a fit to those tests.
