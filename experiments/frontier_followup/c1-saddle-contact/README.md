# C1: stationary saddle contacts and a forbidden table at arbitrary scales

Take p=(x,y,xy) on [−1,1]². For a ball of center (a,b,c) and radius r write d=a²+b²+c²−r² and

    F=x²+y²+x²y²−2ax−2by−2cxy+d.

A hit means F<0. The [normal-contact residue](../c1-transverse-jets/README.md) motivates studying F=∇F=0. We classify those contacts and exclude a line-table design **at every aspect and spacing** in the resulting characteristic coordinates. The exclusion below needs no bit bound, approximation assumption or exact contact. This is not a full C1 upper bound.

## 1. Finite and infinite contacts

At a stationary zero (x,y) put λ=c−xy. Then

    a=x−λy,  b=y−λx,  r²=λ²(1+x²+y²).

Conversely these equations suffice. One half the Hessian has diagonal (1+y²,1+x²) and off-diagonal xy−λ. Put Δ=(1+x²)(1+y²)−(xy−λ)². Positive Δ gives a strict minimum; negative Δ gives an ordinary saddle. At Δ=0 the Hessian has rank one. To see all higher possibilities, complete the square:

    (1+y²)F = ((1+y²)x−a−cy)² + D(y),
    D(y) = (1+y²)(y²−2by+d)−(a+cy)².

Stationary zeros correspond bijectively to multiple real roots of D. The new first variable is a nonsingular coordinate. At Δ=0 the root is at least triple (the transformed Hessian has rank one), so it is either cubic with a cusp or fourth order with an isolated minimum. There are at most two stationary zeros.

If there are two distinct stationary zeros or a fourth-order one, necessarily D=(y²−by+h)². Comparing coefficients gives d=a²+h², ac=b(h−1), c²−a²=(h−1)²−b². Thus (c+ia)²=(h−1+ib)², so for a sign σ,

    a=σb,  c=σ(h−1),  F=(x+σ y−a)²+(xy−σ h)².

Conversely these parameters give the indicated contacts for b²−4h positive or zero respectively, restricted to those inside the patch. Even allowing arbitrary radii, centers on the two planes a=±b have O(1/ε) strong nets: on each plane use 3D halfspaces on (x+σ y,xy,x²+y²+x²y²), then take the union of the two nets (classical [3D halfspace bound](https://arxiv.org/abs/1410.3154)). In particular, approaching a double-contact sphere **by radius alone** cannot give the logarithmic gain. Centers merely close to these planes need not have the same traces.

A nonconstant tangent plane at infinity has restriction A x+B y+C xy+D. At a stationary zero C≠0 and the restriction equals C(x−x₀)(y−y₀) with x₀=−B/C, y₀=−A/C. This is an ordinary saddle, not a higher contact. The limiting plane family itself is a halfspace family in three dimensions.

## 2. One coordinate system for every Hessian at contact

Let U=asinh x, V=asinh y, s=U+V and t=U−V. Then

    4F_st = F_UU−F_VV = xF_x−yF_y,

because (1+x²)F_xx=(1+y²)F_yy. Thus F_st=0 at every stationary point, and both possible null directions of the parabolic Hessians become fixed coordinate axes. More strongly with φ=½ ln(cosh U cosh V) and G=e^(−φ) F,

    F_st = φ_t F_s + φ_s F_t,
    G_st = (φ_s φ_t−φ_st)G = (3/16)(tanh² U−tanh² V)G.         (1)

The mixed term is proportional to the value, **even away from contact**. This also holds for arbitrary linear combinations of 1,x,y,xy and squared norm.

## 3. No long matching, even with adversarial geometric spacings

There is an absolute k such that no ball has a k×k permutation matrix of hits on any Cartesian subgrid of the (s,t) chart. More precisely, one cannot find k distinct s_i and k distinct t_i with F(s_i,t_i)<0 and F(s_i,t_j)≥0 for all i≠j. Only the diagonal points need lie on the patch, provided the cross tests are interpreted by the full parametrization. All that matters is |s|,|t|≤2. Perturbing the radius for finitely many strict signs also covers closed balls.

Partition [−2,2]² into squares of side 2^(−16). It suffices to bound the number of selected diagonal points in one square. For two of them form their coordinate rectangle, and let M=max |G| there. By (1), **every** subrectangle has alternating corner sum in absolute value ≤e M with e=2^(−32), by integration. For the full rectangle the four signs alternate, so each corner has magnitude ≤e M, while M>0. From a fixed corner the two adjacent edges determine G everywhere to error e M by the same subrectangle identity (subtract the corner once). Thus at least one of those edges has supremum ≥M/3. Its opposite parallel edge has supremum ≥M/4: values at corresponding points differ by at most 3e M using the two endpoints on the perpendicular side. We have found a **single axis** for this pair such that at each diagonal anchor the corresponding edge has opposite endpoint value ≤4e times the edge sup in absolute value.

In coordinates R=exp(s/2), T=exp(t/2), x=(RT−1/(RT))/2, y=(R/T−T/R)/2. Therefore P=R⁴T⁴F is a polynomial of individual degrees at most eight. On each such edge P=R⁴T⁴ e^φ G; the positive factor varies by a ratio <2, since its log-derivative in either s or t is bounded by 3. The endpoint opposite each diagonal anchor now has |P|≤8e sup |P| on the edge.

For any univariate restriction at a diagonal anchor z₀ (in R or T), record its ≤8 complex roots sorted by distance to z₀, breaking ties arbitrarily. It is nonzero at z₀. If d' is the distance to the opposite endpoint, some recorded root must have distance in [d'/2,2d'] from z₀. Otherwise for each root the distance at every point of the segment is at most three times the endpoint distance, by the triangle inequality in the two cases. Multiplication would give sup |P|≤3⁸ times the endpoint magnitude, impossible since 8e·3⁸<1.

Order the diagonal anchors arbitrarily. Color each pair by the selected axis and the two root indices just found, listed in anchor order. There are at most 128 colors. In a monochromatic clique, all distances from the first anchor to later ones on that axis are within a factor four of each other, and likewise all distances from each anchor to its later anchors, or to its earlier anchors separately. To control both directions at once, take **two disjoint ordered halves** of this clique and let D be the distance from first to last. Every cross-half distance lies in [D/16,16D] by comparison first at the first anchor and then at the later endpoint. For any two points in the first half, their distance is thus ≥D/64 by comparison at the earlier of the two to the last anchor. All first-half points lie within 4D of the first. Hence there are at most 513 of them by line packing. A monochromatic clique of size 1028 is impossible. The finite Ramsey theorem bounds the count in one square, and there are absolutely boundedly many squares. No practical constant is claimed.

## 4. Consequences and limits

A long exact permutation, including a discrete diagonal with all its cross sites rejected, is impossible even when the rows and columns are separately reparametrized by arbitrary injections. Thus the complete line-picking grid mechanism of [75](../../../notes/75_strips_and_four_dimensional_scales.md) cannot be ported into these characteristic product coordinates simply by changing either axis independently. A partial grid with cross sites missing is **not** a complete certificate of this obstruction.

More generally choose a maximal matching of hits with cross rejections within any given positive roster. It has bounded size. Every other hit must have a positive cross with a chosen hit (including when a coordinate agrees). This constrains designs but is not by itself a hitting-set theorem: the cross may be unsampled or may depend on the query. The classification of limiting contacts likewise is not an automatic classification of nearby traces.
