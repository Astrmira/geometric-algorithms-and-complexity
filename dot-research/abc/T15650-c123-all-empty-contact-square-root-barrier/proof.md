# Square-root richness obstruction for ALL actual empty-sphere contact-retarget ranges

## Statement

Let P be N distinct points in ordinary R³. An empty-sphere contact parent means the full label set E=P∩∂B for an ordinary ball B with no P in its open interior. Deduplicate identical parent sets (different witnesses with same E do not produce additional possible subtraces on E). For h>=3, let E_h be any selected finite family of distinct h-rich contact parents, each |E|>=h. Define I=sum_E |E|.

For h²>2N,
    I <= 8N / (1-2N/h²).                                             (1)
In particular for h>=2√N, I<=16N. Constants can be sharpened but are not needed.

Fix k≥h and consider every actual open/closed ordinary-ball trace T=B'∩P with |T|>=k and T contained in some empty contact parent E, whether or not B' was obtained as a small perturbation of the parent witness. There exists a strong hitting set in P of size O(N/k) uniformly for k≥(√2+delta)√N, for any fixed delta>0. In particular at k≈N^(2/3), the entire contact-retarget architecture is linear-net, even with noncyclic contact parents and arbitrary overlapping family, and irrespective of same-stock order mixing. This does not claim any bound for an arbitrary ball trace not contained in an empty-sphere parent.

## 1. Lift geometry and degree-square estimate

Use x -> L(x)=(x,||x||²) in R⁴. For any parent witness power q(x)=||x||²-2c·x+||c||²-r²≥0 on P, its zero set on lifted P is an exposed face of K=conv L(P). Every lifted P point is a vertex (its own tangent supporting plane has strict gap to all other points). No three distinct lifted points are collinear: on a line joining two lifted points the strict convexity of ||x||² at any interior point rules out third lifted point; if three x have same projection impossible since L is injective.

Classify parents:
- cyclic: all their labels lie on one geometric circle. This includes every contact parent with affine dimension <=2 and at least three points, since a sphere intersects its contact plane in a circle and no three sphere points can be collinear. Each cyclic parent contains ≥3 points; its entire circle is determined uniquely by any three. Distinct cyclic parents with the same circle would have exactly the same label set (all P points on that circle are on each witness sphere), so after deduplication their circles differ. Two distinct circles have at most two common points. Let M_c be number of cyclic parents, I_c their total size, d_c(p) their degree at label p.
Then
   sum_p d_c(p)^2 <= I_c + 2M_c(M_c-1) <= I_c+2I_c²/h²,
and by Cauchy
   I_c²/N <= sum_p d_c(p)².
If I_c>0 and h²>2N, divide I_c to obtain I_c<=N/(1-2N/h²). Zero I_c trivial.

- noncyclic: labels contain four affinely independent original 3D points, equivalently their exposed face has dimension three (the lift restricted to sphere is affine). If K has full dimension four, each noncyclic parent is thus a facet of K. For two distinct such facets F,G, their intersection is a face of dimension <=2. If they share at least three vertices, no three lifted points collinear implies dim intersection=2, hence a ridge. Each ridge of a convex full 4-polytope belongs to exactly two facets. For one F with s vertices, its 3D polytope graph has at most 3s-6 edges; every 2-face is a polygon, and sum of vertex incidences over all those 2-faces equals twice number of graph edges, <=6s. Therefore
   sum_{G != F, |F∩G|>=3} |F∩G| <= 6|F|.
No dependence on N, M, or facet shape; counts the actual common vertices, not simply number of neighboring facets. For the remaining ordered pairs of facets, overlap at most two. Consequently with M_s noncyclic facets and total I_s, label degree d_s(p),
   sum_p d_s(p)^2
    = I_s + sum_{F!=G}|F∩G|
    <= 7 I_s + 2M_s(M_s-1)
    <= 7 I_s + 2I_s²/h².
Apply Cauchy as above, giving I_s<=7N/(1-2N/h²).

If K has affine dimension <4, a noncyclic contact face still has dimension3. Thus necessarily dim K=3 and the entire K is that face; there can be only one distinct noncyclic parent set, all N labels, and I_s<=N. This includes whole-stock cospherical case. If dim K<3 no noncyclic contacts. The same inequality holds without any general-position assumption.

Sum the two independent estimates to prove (1). Mixed cyclic–noncyclic incidences do not need bounding. In particular the denominator positive as soon as h²>2N.

## 2. Uniform strong-net consequence

For fixed k, discard parent sets with |E|<k, since no k-heavy contained trace can live in them. The remaining all have min size k. For each parent E on its actual sphere ∂B(c,r), any ordinary-ball power q'(x)=||x||²-2c'·x+||c'||²-r'² restricts to
    q'(x) = 2(c-c')·x + r²-||c||²+||c'||²-r'²
on that sphere. Thus the restriction of any actual ball trace to E is exactly an affine halfspace trace (allow all/empty, strict or nonstrict). This is true irrespective of whether B' is tangent, close to parent, or chosen by an unrelated process.

Use the known linear strong epsilon-net theorem for halfspaces in R³: for a finite set of s distinct actual points and integer threshold k<=s, one can select O(s/k) original points hitting every halfspace containing >=k of them. Matoušek–Seidel–Welzl, "How to net a lot with little: small epsilon-nets for disks and halfspaces," SoCG 1990; see primary Har-Peled et al., "Epsilon-Nets for Halfspaces Revisited", arXiv:1410.3154, Theorem 2.1 (https://arxiv.org/abs/1410.3154, author PDF https://www.cs.tau.ac.il/~michas/enet.pdf). Some formulations use general position; this transfers to an arbitrary finite stock: finitely many halfspace traces are representable with all label signs strict by shifting the hyperplane slightly (toward included side for open, opposite for closed; if constant/all/empty use far-away nonconstant plane). Choose one strict separator per trace and perturb all stock labels slightly so all chosen strict signs survive and labels become generic. A strong net on the perturbed corresponding labels hits every original trace. Thus degeneracy and halfspace endpoint conventions cause no issue. Even if theorem threshold written >epsilon*s, use epsilon=k/(2s), preserving O(s/k).

Take such a halfspace net H_E for each retained parent E, all selected from its actual labels. Their union has size at most C I_k/k, where I_k is total of k-rich distinct parents. Every actual ball trace T contained in one parent and of size>=k equals its intersection with that parent and is hit by H_E. By (1), when k²>2N,
   |union H_E| <= C' (N/k)/(1-2N/k²).
For k≥(√2+delta)√N, denominator bounded below by a positive delta-dependent constant. For k≥2√N use fixed absolute constant. Since integer k∼N^(2/3) satisfies 2√N for all sufficiently large N, the original same-stock full polynomial window cannot have Ω((N/k)ln(N/k)) lower throughout if restricted to this retarget family. In fact the same statement holds pointwise for every k above threshold on any stock, but different k may choose different nets, which is exactly the relevant strong-net question. No assumption of independent orders. A finite bank need not be given explicitly: possible exposed contact faces of a finite hull are finite, and cyclic contacts are determined by triples.

## 3. Complementary all-threshold incidence estimate (published input)

There is also a useful ordinary sphere-incidence theorem that applies automatically to noncyclic parents without any generic sphere-pair assumptions. Suppose three distinct ordinary spheres share a nondegenerate geometric circle C, even if C∩P is empty. Their centers lie on the perpendicular line through the circle center; for all three powers the constants vary affinely with the signed center coordinate:
 choosing coordinates C={(x,y,0):x²+y²=a²}, center=(0,0,t), radius²=a²+t², q_t(x,y,z)=x²+y²+z²-2tz-a².
The middle t gives a strict convex combination q_mid=lambda q_low+(1-lambda)q_high. Since all three powers are nonnegative at every stock point, any middle contact has q_low=q_high=0. Their common zero set is C, contradicting noncyclicity of middle. Thus any three distinct noncyclic-empty spheres have at most two common points globally: pairwise sphere intersections are empty, point, or circle; a third sphere not containing that circle intersects it at most two points. Furthermore any three points of R³ lie on at most two of these noncyclic parent spheres, because if noncollinear they determine their unique circle in their affine plane, and if collinear no sphere can contain all three. Each noncyclic contact set also determines its sphere uniquely (four noncoplanar points). So this is the precise hypothesis of Zahl, "An improved bound on the number of point-surface incidences in three dimensions," arXiv:1104.4987v4, PDF p1 Theorem 2 (https://arxiv.org/pdf/1104.4987):
   I_s = O((N M_s)^(3/4)+N+M_s).
This is an existing general incidence bound; the observation is that the contact convexity enforces its global no-three-common-circle hypothesis, not merely a lack of rich common-circle labels. For h>=4, use M_s<=I_s/h and absorb linear M_s when h sufficiently large; either I_s=O(N) or I_s^(1/4)<=O(N^(3/4)/h^(3/4)), so I_s=O(N+N³/h³). For bounded h≥4, uniqueness through triples with multiplicity at most two bounds I_s=O(N³), so same expression with enlarged constant. This all-h bound is complementary, not stronger than (1) in the large h regime. Packet330's separate cyclic-contact result gives I_c=O_epsilon(N+N^(3+7epsilon)/h^6) for h>=3. No new incidence-theorem priority claimed.

## 4. Scope

Primary new consequence is the full contact-retarget family with h beyond square-root, using the exact positive overlap budget of actual convex 4D facets and a two-moment inequality. The overlap estimate is an earlier ingredient from packet327, not a new claim by itself. This result does not rule out a rich exact-contact parent bank at h≈logN, does not establish any unrestricted linear strong-net conjecture for balls in R³, and does not settle C2's short-bit construction question. For general ball traces, most or all of the labels may lie strictly inside a ball and there may be no empty parent enclosing the whole trace on its boundary; the argument then cannot be used. The proof uses no numerical conditioning or coordinate-size assumptions.
