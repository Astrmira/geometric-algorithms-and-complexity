# Sharp finite-angle refinement: plane degree within one of strict packing near λ=1

## Result
In the same external λ-sink model as the uniform plane packing theorem, define k=λ⁻¹∈(0,1), ρ=(1+k)/2, α=acos ρ. For every λ>1 with α≤π/8,
    Pack_{S¹}(α) ≤ D₂(λ) ≤ Pack_{S¹}(α)+1 .
The result applies uniformly to arbitrary finite planar stocks, including nonextreme target sites, origin-boundary hulls, and grazing. The general additive bound for all λ>1 remains valid. Whether the finite +1 can be removed is not established here.

## Exact weighted failure length
Use a greedy failure interval, with radial and normal spans A,T. Retain the two-side determinant derivation in the main proof for A,T<π/2, now observing strict inequalities because both first/last nonzero chain edges have positive support distance (when origin is boundary, the through-origin face or incident origin edges were discarded). In the notation there, b=normal−radial angle at the target, c=cos b>√δ, s=sin b, K₀=(1−sqrt(1−δ/c²))/2, and
    sin a_l sin t_l > K₀ c cos(b+a_l−t_l),
    sin a_r sin t_r > K₀ c cos(b−a_r+t_r).
Let x=a+t and y=a−t on each side. The left inequality becomes
    cos x < (1−2K₀c²) cos y + 2K₀cs sin y = k cos(y−φ),
where ((1−2K₀c²)²+(2K₀cs)²)=1−δ=k² exactly, and φ is the argument of the pair (1−2K₀c²,2K₀cs). Its first coordinate is strictly positive since K₀≤1/2 and c²≤1 (equality would require δ=1, excluded). Thus |φ|<π/2. The right side has cos x<k cos(y+φ). Write z_l=y_l−φ, z_r=y_r+φ; both |z|<π. Since x∈[0,π), these give
    x_l> f(z_l), x_r>f(z_r),    f(z)=acos(k cos z).

## Exact global tangent inequality
For all z∈[−π,π],
    (2+k) f(z)−k z ≥ (3+k) α .
Proof: f is even, so minimizing the left expression reduces to nonnegative z. On [0,π/2], f''=k(1−k²) cos z/(1−k² cos² z)^(3/2)≥0. At z₀=α/2, cos(3α/2)=k cos(α/2) (because k=2cos α−1), hence f(z₀)=3α/2. Also sin(3α/2)/sin(α/2)=1+2cos α=2+k, so f'(z₀)=k/(2+k), exactly the asserted tangent slope. On [π/2,π], f is concave, so after subtracting a linear function the minimum occurs at an endpoint. The value at π/2 already obeys the inequality. At π the difference from the desired right-hand side is
    G(k)=2π−(2+k)acos k−(3+k)acos((1+k)/2).
G(0)=0 and for k∈[0,1),
    G'(k) = −acos k−acos ρ+(2+k)/sqrt(1−k²)+(3+k)/(2sqrt(1−ρ²))
          ≥ −π/2−π/3+2+√3 >0 .
Thus G(k)≥0, completing the global tangent proof without any small-grazing exclusion.

Now use a+(1+k)t=((2+k)x−k y)/2. Sum the left/right inequalities and the tangent bound. The y shifts φ cancel exactly:
    A+(1+k)T > (3+k)α.
This also holds for every larger failure interval having A≥π/2 or T≥π/2 when α≤π/8: its left side is at least π/2, while (3+k)α<4α≤π/2. Thus all failure intervals obey the same strict weighted budget charge, not only the near-extremal ones.

## Count and boundary
Total radial and normal charges remain ΣA≤4π, ΣT≤2π. For the m failure arcs,
    m(3+k)α < Σ(A+(1+k)T) ≤ (3+k)2π
when m>0. Consequently m<2π/α, so m≤ceil(2π/α)−1=Pack. For origin interior the initial vertex is repeated at the final endpoint; deduplicating it gives at most m+1 selected distinct neighbors, not m+2. No-failure cases have at most one distinct selected vertex for the loop rule; any failure-free chain count also trivially obeys the result.
For origin boundary, radial variation of the nonzero chain is at most π, hence ΣA≤2π, so
    m < (2+k)2π/((3+k)α).
Since α≤π/8 implies 2π/α≥16 and 3+k<4, this is at least four below the original packing scale: m<2π/α−4. Even counting both endpoints separately gives at most Pack neighbors. Dimension-one stocks have at most two. The lower bound is the strict equal-radius packing already proved.

The finite upper gap is at most one for all λ in the specified interval. Equality of the local tangent bound for left and right would require x_l=x_r=3α/2 and z_l=z_r=α/2 (b controls shifts). The exact open-disk failure ensures strictness; no numerical optimization is used in the proof. This strengthens but does not replace the independent near-extremal shape rigidity theorem.
