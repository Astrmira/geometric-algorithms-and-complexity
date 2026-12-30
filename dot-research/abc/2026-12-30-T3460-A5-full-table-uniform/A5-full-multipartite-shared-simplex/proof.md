# A5: full complete multipartite table in dimension independent of the number of groups, and a quantitative large-group obstruction

## Scope

Use the original equal-radius unit-vector angular strict relation u·v>1/2, obtained by inversion at the source. A full complete r-partite table, each of r≥2 groups having m≥2 labels, means all distinct cross-group pairs mutually serve and all distinct within-group pairs mutually miss. This section preserves the entire comparison table, rather than the much weaker optimizer-set preservation of A5-multipartite-optimizer-parity. Arbitrarily unequal radii do not help for a full symmetric table: mutual service implies dot of normalized vectors >1/2, mutual miss ≤1/2, exactly as in the preceding A5 proofs. We prove:

1. For every finite r, a full complete r-partite table with m labels per group has a genuine realization in dimension **2m−1**, independent of r, with strict offdiagonal service/nonservice margins. More generally dimension 1+s(m−1), integer s≥2, permits normalized angular margin Ω_{m,s}(r^{−2/(s−1)}) by a tensor parameter construction. This improves the naive r mutually orthogonal simplex realization's dimension 1+r(m−1) for mere sign preservation; it does not preserve that larger construction's optimal margin.
2. If a fixed dimension d can realize arbitrarily large numbers r of these groups (m fixed), necessarily
       d ≥ m+ceil(m/2).
   Quantitatively, if d<m+ceil(m/2) and d≥m, then
       r ≤ (1+20 m^(5/2))^(d m).
   If d<m, two sufficiently close groups are already impossible, and the same finite bound follows (indeed the old K_{m,m} lower bound gives d≥m for all r≥2). Thus uniform-in-r dimension is between m+ceil(m/2) and 2m−1; for m=2 and m=3 the exact uniform dimension is respectively 3 and 5. Here “uniform” means one dimension suffices for every finite r, not a single infinite stock with a positive common margin. Smaller finite r may require less dimension. The exact intermediate values for m≥4 remain open.
3. The exact maximum angular margin of the full table is still γ=1/(4m−2), regardless of r. Attaining this maximum requires exact minimum dimension 1+r(m−1). Thus the dimension needed merely to preserve signs and that required to preserve the optimal full-table margin have very different growth in r.

The construction and lower obstruction are for physical dot products, not unrestricted arbitrary dot-product dimension where norms vary without the strict shared-site normalization. Earlier main and A5 results give full K_{m,m} lower d≥m and its exact maximal-margin rank 2m−1. The present results handle unbounded numbers of equal-part groups and distinguish full table versus optimizer preservation.

## 1. Actual low-dimensional full-table tensor realization

Let h=m−1 and take a centered unit regular simplex u_1,...,u_m in R^h, so u_i·u_j=−1/(m−1) for i≠j. For example these are the explicit vectors sqrt(m/(m−1))(e_i−1/m*1) in the (m−1)-dimensional sum-zero subspace of R^m.

Pick r distinct unit parameter vectors z_g∈S^{s−1} all in a small fixed spherical patch (so pairwise dots positive). Put
    δ=min_{g≠h}(1−z_g·z_h)>0 (and δ≤1 in the patch),
    t0=(m+1)/(2m),  ε=(m−1)δ/(4m²),  t=t0−ε.
In R^{1+s(m−1)}, with common axis w perpendicular to the tensor space R^s⊗R^{m−1}, take the physical unit vectors
    a_{g,i}=sqrt(t) w + sqrt(1−t) (z_g ⊗ u_i).
They are distinct (their exact signs already exclude duplicate cross labels, and tensor coordinates also give distinctness). The three types of comparisons are:
    same group, i≠j: t−(1−t)/(m−1);
    distinct groups, i≠j: t−(1−t)(z_g·z_h)/(m−1);
    distinct groups, i=j: t+(1−t)(z_g·z_h).
The first equals 1/2−δ/(4m). At t=t0 the second exceeds 1/2 by at least δ/(2m), and decreasing t by ε reduces it by at most m ε/(m−1)=δ/(4m); hence it is at least 1/2+δ/(4m). The third is at least t (parameter dots positive), and t≥1/2+δ/(4m) since δ≤1 and t0−1/2=1/(2m). Thus the entire table is realized with strict margin ≥δ/(4m). For s=2 the parameter space is a circle; arbitrarily many finite distinct parameters give the promised dimension 2m−1. For general s, rational stereographic grids in a fixed small chart give δ≥c_s r^{−2/(s−1)}: take distinct grid vectors in a box of side ceil(r^{1/(s−1)}), scale into fixed small box, and use the identity for stereographic unit directions
    1−z(x)·z(y)=2||x−y||² /[(1+||x||²)(1+||y||²)].
Hence the stated margin lower follows. Although the vectors are algebraic rather than necessarily rational (simplex scales), arbitrary close rational-unit approximations are available for each finite instance with no change of its strict signs; the actual vector formula already suffices.

## 2. Two groups approaching each other: exact rank obstruction

Assume a normalized full table and order the m labels within every group arbitrarily but consistently. Suppose two such ordered groups A=(a_i), B=(b_i) are close, ||a_i−b_i||≤ε for all i. Define d_i=a_i−b_i. None of these is zero: if a_i=b_i, any j≠i of A would be both a nonneighbor within A and a strict cross neighbor of b_i, impossible. Let e_i=d_i/||d_i||.

For every i≠j full strict comparisons give
    d_i·d_j = a_i·a_j+b_i·b_j−a_i·b_j−b_i·a_j <0.
Furthermore
    a_j·d_i<0,    b_j·d_i>0.
Indeed each expression is respectively the difference between a within nonedge and a strict cross edge, and between a strict cross edge and a within nonedge. Their difference d_j·d_i is negative; thus
    |a_j·e_i| < |d_j·d_i|/||d_i|| ≤||d_j|| ≤ε
for i≠j. For i=j, a_i·d_i=||d_i||²/2, so |a_i·e_i|≤ε/2. Every normalized difference is almost perpendicular to the entire first group's span.

Let G be the Gram matrix of A. For i≠j, a_i·a_j≤1/2 and a_i·b_j>1/2, so a_i·a_j>1/2−ε. Its diagonal is one. Relative to G0=(I+J)/2, the deviation on every row has absolute row sum at most (m−1)ε; the smallest eigenvalue is therefore ≥1/2−(m−1)ε (e.g. bound the symmetric matrix norm by maximum absolute row sum). With ε≤1/(4m), the group spans dimension m and ||G^−1||≤4. If d<m this closeness is already impossible.

For d≥m, let P be orthogonal projection to span A. By the exact Gram projection formula and the preceding bounds,
    ||P e_i||² = (A^T e_i)^T G^−1 (A^T e_i) ≤4m ε²,
where A here denotes the matrix of columns a_j. Consider orthogonal components q_i=(I−P)e_i. They have norm²≥1−4m ε²; for ε chosen small below, these are nonzero. Since e_i·e_j<0,
    q_i·q_j=e_i·e_j−(P e_i)·(P e_j) ≤4m ε²
for i≠j. Normalizing q_i gives m unit vectors in the perpendicular (d−m)-space with all offdiagonal dots ≤η0=4m ε²/(1−4m ε²). This is a quantitative version of the compactness mechanism: close groups force a near-nonpositive code normal to an asymptotically regular, full m-rank base group.

## 3. Quantitative nonpositive-code dimension and packing

For any m unit vectors with Gram H, each offdiagonal x lies in [−1,η0]. When η0≤1, we have x²≤−x+η0+η0²: for nonpositive x use x²≤−x, for positive x use x²+x≤η0²+η0. Since H positive semidefinite and sum of all entries≥0, sum offdiagonal entries≥−m. Therefore
    tr H² ≤2m +m(m−1)(η0+η0²),
and rank H≥ (tr H)²/tr H² ≥ m/[2+(m−1)(η0+η0²)] by eigenvalue Cauchy–Schwarz.

Choose ε=1/(10m²), so 4m ε²=1/(25m³) and η0<1/(4m²). Then η0≤1 and the rank lower bound is strictly greater than (m−1)/2 (indeed the denominator is <2+1/(2m)). Being integral, rank H≥ceil(m/2). Thus in any dimension d<m+ceil(m/2), no two ordered groups can be uniformly ε-close in every matched coordinate. Treat each ordered m-group as a point in R^{dm} of norm sqrt(m). Any two groups have total Euclidean separation >ε (because at least one corresponding label differs by >ε). Disjoint open balls of radius ε/2 around these group points fit in the ball of radius sqrt(m)+ε/2. Volume comparison gives
    r ≤ [1+2 sqrt(m)/ε]^(dm) = (1+20m^(5/2))^(dm).
The d<m case is also impossible for any such close pair by §2, and is in fact handled more sharply by the earlier K_{m,m} theorem. This proves the large-r lower bound with no need to exchange limits of strict comparisons or claim a single infinite stock. For m=2 the dimension bounds coincide at 3; for m=3 they coincide at 5. For m≥4 we leave the interval between the bounds explicitly unresolved.

The same mechanism can be viewed in the r→∞ limit: select two close groups, their base Gram converges to (I+J)/2 of rank m, and their normalized differences have pairwise nonpositive limiting dots and fall into that rank-m frame's perpendicular subspace. The near-nonpositive rank argument above avoids needing distinct limit differences or loss of strictness. It also explains why a merely strict-obtuse limit assertion (which would wrongly give m−1 normal dimensions) is not justified.

## 4. Contrast: exact full-table common margin needs all r simplex spaces at equality

For an actual normalized table with common angular margin γ, in each group let mean be w_g. The within-group bound gives
    ||w_g||² ≤ 1/2−γ+(1/2+γ)/m,
while every two distinct group means have dot ≥1/2+γ. Cauchy–Schwarz hence forces γ≤1/(4m−2). This extends the earlier two-group bound and does not depend on r.

If equality is attained, every group mean has the same norm squared 1/2+γ, and all means coincide at a nonzero w by equality in pairwise Cauchy–Schwarz. Every within-group offdiagonal dot and every between-group dot is equal to its respective bound because its average attains that bound. Each centered group {a_{g,i}−w} is therefore a regular simplex of rank m−1 in w^⊥, with every centered cross-group dot zero. The r simplex subspaces are mutually orthogonal and need total dimension r(m−1) in w^⊥. Thus d≥1+r(m−1). Conversely one common mean w with norm squared 1/2+1/(4m−2) and r separate orthogonal residual simplex spaces gives all these equalities exactly, proving attainable optimal margin and its minimum dimension.

The sign-only tensor construction in §1 deliberately shares residual directions across groups and pays a decaying margin. This establishes the qualitative distinction between an unrestricted number of signs and preservation of the optimum margin.

## 5. Replay and limitations

Run:
    node A5-full-multipartite-shared-simplex-replay.js
The code verifies exact dot products of concrete real tensor-site constructions (simplex explicitly defined above with rational Gram, and actual rational stereographic unit parameter vectors); all square-root scales are exact algebraic. It checks no assumed adjacency table: true tensor dot formula is evaluated for every pair at every group and actual strict margin bound, including exact equality margin of some service/miss pairs. Fifty banks vary m=3,4,5,7,11, r=3,5,9,17,29 and s=2,3, giving 3,780 actual unit points, 272,010 full physical offdiagonal comparisons, 5,910 parameter code comparisons, 11,970 exact tight margin comparisons. Another 254 integer m banks verify the quantitative near-nonpositive rank separation constants with 16,510 rejected small perpendicular dimensions; 330 maximal-margin identities check its exact simplex values. The lower bound is the analytic close-group and rank argument, not those finite bank checks.

The prior r=2 exact maximal margin proof is in A5-optimizer-preserving-dimension-margin. Main's A5 concerns prescribed incidence/price dimensional compression; our new quantitative full-table result extends that distinction. No optimal margin decay exponent for arbitrary full-table realizations at a fixed d is asserted (the rate from §1 is an achievable construction only). For m≥4 the exact uniform dimension remains between the two proved bounds.
