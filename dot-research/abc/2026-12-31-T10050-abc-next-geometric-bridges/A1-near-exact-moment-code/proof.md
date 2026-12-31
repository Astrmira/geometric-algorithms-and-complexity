# Robust complete mandatory stocks from cubic moment curves and frameproof evaluation codes

## Statement

For every fixed Euclidean dimension d≥3, put m=floor(d/3), k=ceil(m/2). There exists c_d>0 such that, for all λ>1 sufficiently close to 1, one can construct a real finite stock in R^d with

    M ≥ c_d (λ−1)^(−k/4)

distinct sites and **every directed arc individually mandatory** for the exact external λ-sink condition. In particular the actual three-dimensional worst complete stock size grows at least c (λ−1)^(-1/4), unlike the planar maximum of four. This concerns the near-exact limit λ↓1 and is independent of the fixed-affine-nullity large-λ graphon law.

The construction is a robust Delaunay-neighborly stock: any site pair has an actual empty Euclidean sphere through it, but we prove more than adjacency, namely a uniform strict ratio gain with no other improving site. The exponent is only a lower bound; no matching upper or global optimality is asserted.

## A single cubic moment curve with uniform pair-empty margin

Let P(t)=(t,t²,t³) for 0≤t≤1, and F(t)=||P(t)||²=t²+t⁴+t⁶. For any a,b∈[0,1], use the cubic Hermite interpolating polynomial H_{a,b} for F at nodes a,b, both values and first derivatives. For a=b use the confluent Taylor cubic matching derivatives through order three. Repeated Rolle's theorem (the usual Hermite remainder) gives

    F(t)−H_{a,b}(t) = F''''(ξ)/4! ·(t−a)²(t−b)²
                    ≥ (t−a)²(t−b)²,

for t not equal to the interpolation nodes, because F''''(ξ)=24+360 ξ²≥24. At the nodes both sides vanish, and the confluent case is the ordinary Taylor remainder. All nodes remain in [0,1], so the derivative lower is valid uniformly.

The coefficients H(t)=h_0+h_1 t+h_2 t²+h_3 t³ are uniformly bounded independent of a,b, even as they coincide. Indeed write Newton's confluent form using F[a], F[a,a], F[a,a,b], F[a,a,b,b]; each divided difference of order j is bounded by max_[0,1]|F^(j)|/j!, proved by the mean-value theorem and continuous confluent limit. Since |a|,|b|≤1, expanding the degree≤3 Newton factors gives an absolute coefficient bound.

Choose actual sphere center z=(h_1,h_2,h_3)/2 and squared radius R²=||z||²+h_0. This is nonnegative because at a it equals ||P(a)−z||². The real power identity is

    ||P(t)−z||² − R² = F(t)−H_{a,b}(t).

Thus P(a),P(b) lie on an actual sphere of uniformly bounded radius, and any other coded parameter t has strict power margin at least the displayed quartic product. This is a real Euclidean moment-curve property, not a combinatorial Delaunay assertion.

Importantly the Hermite cubic fits into exactly three coordinate features. Two dimensions would not allow all coefficients in the same way.

## Product geometry and an explicit frameproof code

Use m independent cubic curves in orthogonal coordinate subspaces:

    p(t₁,...,t_m)=(P(t₁),...,P(t_m)) ∈ R^{3m}.

Fix a prime power q≥m and choose m distinct field elements in GF(q). Evaluate all polynomials of degree <k on these points. Encode the q field labels bijectively by levels {0,1/q,...,(q−1)/q}. There are exactly q^k distinct words, since k≤m. The code has the following pair-frameproof property: for any distinct words a,b,c, some coordinate j has c_j∉{a_j,b_j}. Otherwise c agrees with a or b at every one of the m positions, but since a,b,c come from distinct degree<k polynomials, it can agree with each in at most k−1 positions. This would force m≤2(k−1), contradicting k=ceil(m/2).

For an ordered site pair p(a),p(b), take the product center z and radius squared equal to the sums of their m coordinate Hermite centers/radii above. The squared power difference at any site p(c) is at least

    Δ_c := ||p(c)−z||²−||p(a)−z||²
      ≥ Σ_{j=1}^m (c_j−a_j)²(c_j−b_j)².

It is positive for every third word by the frameproof property. Both ordered endpoints lie on the sphere, and the radius R=||p(a)−z||=||p(b)−z||≤C_m uniformly in q,a,b.

## Uniform strictly private query ratio

Let A=||p(b)−p(a)||. For a third word c, call coordinates with c_j outside {a_j,b_j} escaped coordinates, and put

    U=||b−a||₂ (parameter norm),
    V= sqrt(Σ_{escaped j}|c_j−a_j|²).

Then U,V≥1/q. On [0,1] the cubic moment curve is bi-Lipschitz with lower constant 1 (first coordinate) and upper L₀=sqrt 14, from its derivative norm. Therefore A≥U and

    ||p(c)−p(a)|| ≤ L₀ (U+V).

The latter uses that on nonescaped coordinates c−a equals either 0 or b−a, and on escaped coordinates its norm is V. Every escaped coordinate has |c_j−b_j|≥1/q, so Δ_c≥V²/q². Hence for every actual third site

    Δ_c A / ||p(c)−p(a)||
      ≥ U V²/[L₀ q²(U+V)]
      ≥ 1/(2 L₀ q⁴).

For the last inequality if V≤U then U V²/(U+V)≥V²/2, and otherwise ≥U V/2; both ≥1/(2q²).

Now displace the actual sphere center toward b from a along their difference direction:

    t = 1/(8 L₀ A q⁴),      q_query = z + t (p(b)−p(a))/A.

This t is at most q⁻³/(8 L₀). For every c distinct from a,b the original squared distance difference obeys

    ||p(c)−q_query||²−||p(a)−q_query||²
      = Δ_c − 2 t (p(c)−p(a))·(p(b)−p(a))/A
      ≥ Δ_c − 2t||p(c)−p(a)|| ≥ Δ_c/2 >0.

For the target b, the original source-to-target squared-distance improvement is exactly 2 t A=1/(4 L₀ q⁴)>0. Its distance to the query is bounded by C_m+t≤C'_m. If it is zero, badness is automatic; otherwise

    ||p(a)−q_query||² / ||p(b)−q_query||²
      ≥ 1 + 1/(4 L₀ (C'_m)² q⁴).

Consequently choosing λ−1 sufficiently small compared with c_m q⁻⁴ (e.g. λ≤2 and 3(λ−1) below the final fraction) gives a true strict external λ-bad source and a strictly improving target, with all other physical sites farther than the source. This query works for every directed pair independently, so the entire code stock is completely mandatory.

Given slack ε=λ−1 small, choose q a power of 2 just below an appropriate constant times ε^(-1/4) (and q≥m). Such q is within a factor 2 of that scale; its field exists. Stock size q^k is then ≥c_d ε^(-k/4). Any unused ambient coordinates in R^d are zero. This proves the stated theorem without a new dimension for separating copies, no query distribution, and no purely abstract code geometry.


### Explicit polynomial and fully numerical margin constant

The Hermite polynomial can also be obtained by a direct identity, useful for exact replay. Set S=a+b, P_0=ab and

    f(t)=(t−a)²(t−b)² [1+t²+2St+3S²−2P_0].

The bracket is ≥1, since t²+2St+3S²−2P_0=(t+S)²+2(a²+ab+b²). The coefficients of f at degrees 6,5,4 are respectively 1,0,1 by direct expansion. Hence H=F−f is a cubic with the required double roots (or a quadruple repeated root), and equals the Hermite polynomial. On a,b∈[0,1], |h_j| for j=0,1,2,3 is bounded by 13,56,96,80 respectively by coefficient product bounds. Therefore each sphere radius² is ≤(56²+96²+80²)/4+13=4701<69², without divided-difference estimates.

One may replace L₀ by the convenient rational upper constant 4 in the shift formula. Then the source-to-target squared gain is exactly 1/(16q⁴), and the perturbed target distance is <70 sqrt m (the center displacement t<1). Thus the explicit sufficient value

    λ=1+1/(300000 m q⁴)

makes λ²−1≤3/(300000 m q⁴)<1/(78400 m q⁴), below the proved ratio gain. All comparisons remain strict and the queries can now be constructed in rational coordinates, as in the independent control.

## Scope

The use of a cubic Hermite polynomial is a positive real Delaunay power certificate even with repeated endpoint coordinates; the Reed–Solomon frameproof code removes exactly the possible unintended product corners where this certificate would vanish. The point is the combination of an algebraically exact empty sphere with a uniform quantitative private-query gain. This does not claim the lower-bound exponent k/4 sharp, nor existence of a fully arbitrary high-dimensional near-exact optimal packing stock. It is a separate explicit family at the opposite λ endpoint from the graphon law.
