# Elementary five-ninths binary rank floor on linear cubic actual inventories, and alias-free paid-rank-two boundary

2026-12-28 C7. Pure short addendum to the optimal weighted rank2 retained normal component theorem. Uses actual degree3 columns and actual linearity (distinct rows intersect in at most one material), e.g. incidence girth at least six. This is not claimed the sharp rank floor, nor a general solver lower or a bound for arbitrary alias-bearing charts. No new raw.

## 1. Actual row-basis private columns

Let A be the binary square incidence matrix of N actual distinct proper triple rows/materials, every material appears exactly three times. Assume LINEARITY: any two distinct original actual rows share at most one material. Set r=rank_GF2 A, choose r actual independent rows as a row basis. Every material column occurs in at least one basis row, since otherwise the entire row span would have its coordinate zero, contradicting degree3. Let n_j be number of columns with precisely j incidences in the basis, j=1,2,3. These are actual columns and actual incidence degrees, not a sparsified surrogate. Then

    n1+n2+n3=N,
    n1+2 n2+3 n3=3r,
    n1=2N+n3−3r.                                               (1)

Call a degree1-in-basis column private; its unique basis row is its owner. No basis row owns two private columns: any actual row containing one of these columns must choose that basis row's coefficient1 in its unique GF2 expansion, hence contain both. Each material has degree3, so at least one further actual row would share two with the owner, forbidden by linearity. Therefore n1<=r and the number of private-bearing basis rows is EXACTLY n1. From (1), preliminary 3r>=2N−n1>=2N−r gives r>=N/2.

## 2. No degree-two basis column joins two private-bearing rows

A stronger consequence of actual linearity and degree3 is this: no column of degree2 in the row basis can belong to two private-bearing basis rows u,v.

Suppose instead they have such column z and own distinct private columns x,y, respectively. Column x lies in exactly three distinct original actual rows. One is u, and the other two are nonbasis rows since x degree1 in the basis. Every one of those two nonbasis rows has basis-expansion coefficient at u equal1 (because its x coordinate1 and x is private to u). Neither can contain z: it would share x,z with distinct actual row u, forbidden. But z belongs to exactly u,v among basis rows. Its coordinate in either nonbasis row is the GF2 sum of their basis coefficients; z coordinate0 and u coefficient1 force v coefficient1. As y private to v, BOTH nonbasis rows containing x contain y. Those two distinct actual rows then share x and y, again forbidden. Contradiction.

Thus every degree2 basis incidence on a private-bearing basis row meets a nonprivate basis row at its other endpoint. This depends essentially on original degree3, delivering TWO distinct other rows, not degree2. No hidden assumption on actual normal aliasing or high-girth beyond linearity.

## 3. Exact capacity count and improved rank floor

Let a be the number of basis incidences of degree3-in-basis columns on private-bearing basis rows. Certainly 0<=a<=3n3, and n_j are as in (1). Each of the n1 private-bearing basis rows has one private column, hence exactly two remaining slots of degree2 or3 in basis. Its total degree2-column incidences across those rows equals 2n1−a. By §2 each must use a DISTINCT degree2 incidence on a nonprivate basis row (each degree2 column has just two endpoints). Nonprivate basis rows contain no degree1 column by definition. Their total degree2-column incidences exactly

    3(r−n1)−(3n3−a).

Consequently
    2n1−a <= 3(r−n1)−3n3+a,
    5n1 <= 3r−3n3+2a <= 3r+3n3.

Substitute (1):
    10N+5n3−15r <= 3r+3n3,
    18r >= 10N+2n3,
    r >= 5N/9+n3/9 >= 5N/9.                                   (2)

Every quantity directly counted from the chosen actual basis. This is elementary self-contained, not a claim of novelty/sharpness. No additional girth improvement asserted. General actual square cubic without linearity is outside proof because two rows might share a private pair.

## 4. Consequence for the new optimal paid objective rank-two surrogate

On the FULL affine odd GF2 chart x=1+h, h in ker A, dimension d=N−r<=4N/9 from (2). Use independent coordinates on h; actual material normals are coordinate evaluations restricted to this kernel. ALL offsets equal1 in this full chart, so for each distinct nonzero normal l its exact signed objective net weight w_l equals its actual material multiplicity (zero-normal materials give constant selected1). Do not infer these normals are nonzero/distinct merely from row linearity or girth; measure exact kernel/normal dictionary.

Any retained set whose full induced matroid components rank<=2 has cardinality at most floor(3d/2): each component singleton contributes one label/rank1, or complete triangle contributes three labels/rank2, ranks add and their sum<=d. This is basis-invariant. Therefore, if all N actual material normals are nonzero and distinct (alias-free full chart), each w_l=1, and even the EXACT optimal weighted linear matroid parity acquisition must pay

    p_min >= N−floor(3d/2) >= N/3.

The preliminary rank>=N/2 alone gave p_min>=N/4. This stronger calculation is a concrete METHOD boundary: the small-paid cap p<delta N/3 for fixed-gap near solver cannot hold on such alias-free measured charts for usual delta<=1. It is not a bound on actual defect D or on the refined actual output of that solver: omitted terms may still align favorably, and local-menu lower/upper improvements or other algorithms can succeed. It is no hardness lower. No existence of a high-girth alias-free family assumed.

More generally, let W_mass=sum_{l nonzero} w_l and list actual nonzero net weights descending w_(1)>=w_(2)>=...; on any verified affine odd chart of current dimension d, even with mixed offsets and canceling aliases, the necessary counting bound is

    p_min >= W_mass−sum_{i=1}^{min(|S|,floor(3d/2))} w_(i).

Here W_mass may be MUCH below N because of zero readouts/opposite-offset cancellations; large exact same-offset aliases can concentrate mass on few labels. The full-chart linearity rank bound concerns d before restrictions, with subsequent rank not increasing; changed dictionary must be recomputed. Exact-repeat lifted charts can have enormous aliases, so do not transfer alias-free paid lower to those without verification. This directs small-pay acquisition toward genuine safe aliasing/cancellation/quotient structure, not mere physical girth.
