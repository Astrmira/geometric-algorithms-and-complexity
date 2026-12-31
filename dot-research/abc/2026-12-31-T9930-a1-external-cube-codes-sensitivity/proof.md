# A1: exact external λ-sink degree exponent for the central cube-corner stock

This is a result about the original external λ-sink condition, not the rank-contraction variant.

## Model and theorem

Take source 0 and target/neighbor stock Y_d={−1,+1}^d/√d in R^d. All targets sit at unit radius; inversion x↦x/||x||² leaves them unchanged. For a fixed λ>1, a chosen set S⊂Y_d is admissible if every real external query q with ||q||>λ min_{x∈Y_d}||q−x|| has some selected y strictly closer than the source, ||q−y||<||q||. Let D_d^{cube}(λ) be the minimum |S|. Then

**lim_{d→∞} (log₂ D_d^{cube}(λ))/d = 1−H((1−1/λ)/4)**,

where H is binary entropy. If n=2^d corner candidates, the degree is n^{1−H((1−1/λ)/4)+o(1)}. This is only the sharp exponent of this natural stock and central source; it is not the unrestricted spherical-code extremal D_d(λ), not a polynomial-factor estimate, and not a result for general high-dimensional ANN implementations. λ is fixed here.

## Exact all-query support condition for any unit-radius target stock

Put δ=1−λ^{-2}∈(0,1), and for unit direction u define h=h_Y(u)=max_{y∈Y}u·y. For q=r u with r>0, the source distance is r and the nearest target squared distance is r²+1−2rh. The query is bad exactly when

δr²−2hr+1<0.

There are any bad radii iff h>√δ (if h≤0 no positive roots; if 0<h≤√δ the quadratic is never negative). When h>√δ the bad radii form the open interval between
r_- = 1/(h+√(h²−δ)) and r_+=(h+√(h²−δ))/δ.
The strict improvement condition over the source is 2r h_S(u)>1, where h_S=max_{y∈S}u·y. Because r>r_- on every bad radius, the exact admissibility condition is

h_S(u) ≥ φ(h_Y(u)) := [h_Y(u)+√(h_Y(u)²−δ)]/2

for every unit u with h_Y(u)>√δ. Equality is sufficient, since r_- itself is not bad and strict improvement holds for all r>r_-; if the inequality fails, choose r sufficiently close above r_- so 2r h_S≤1 and still bad. Directions h≤√δ impose no requirement, including equality/tangent. This is true for arbitrary finite unit-radius targets, not requiring Y to cover the sphere.

## Lower: actual corner-direction queries force a Hamming covering

For Y_d, h_Y(u)=||u||_1/√d≤1. At any cube corner direction u=x∈Y_d we have h=1. The support test becomes h_S(u)≥κ=(1+λ^{-1})/2. For cube corners, u·y=1−2 dist_H(u,y)/d, so every corner must have a selected neighbor in the Hamming ball of radius at most

ρ d,  ρ=(1−κ)/2=(1−λ^{-1})/4.

This is an exact necessary condition, derived from the true bad radial interval (not only a query coinciding with a stored point). Each selected corner covers at most sum_{j≤floor(ρd)} C(d,j) of the 2^d required directions. For fixed λ this volume has rate H(ρ), since 0<ρ<1/4. Counting gives liminf degree exponent≥1−H(ρ).

## Upper: stronger centered support approximation has the same exponent

It suffices to choose S satisfying globally

h_S(u) ≥ κ h_Y(u) for every u.

Indeed for h>√δ, φ(h)/h=(1+√(1−δ/h²))/2 is increasing on this interval and ≤(1+√(1−δ))/2=κ, since h≤1. Geometrically the sufficient condition is that conv(S) contain the centered homothetic cube κ conv(Y_d), by support inclusion. The exact sink condition is weaker and has restricted active directions; we prove an upper for this stronger condition because it matches the lower exponent.

For every nonzero u choose the sign corner x aligning all nonzero coordinate signs with u, and arbitrary signs at zeros. Put weights a_i=|u_i|, W=sum_i a_i>0. If a selected corner differs from x in coordinate set F, its score relative to the maximum is h_Y(u)−2 sum_{i∈F}a_i/√d. The sufficient support condition holds exactly when some chosen corner has weighted mismatch sum ≤ρ W.

Fix any ε∈(0,ρ) and choose f=floor((ρ−ε)d). Among uniformly random f-subsets F the expected weighted mismatch is (f/d)W≤(ρ−ε)W, regardless of the arbitrary unequal nonnegative weights. Markov's inequality implies a fraction at least ε/ρ of these f-subsets have mismatch≤ρ W. Each distinct mismatch set gives a distinct cube corner. Therefore a uniformly random cube corner satisfies this direction's weighted support demand with probability at least

(ε/ρ) · C(d,f)/2^d.

No assumption is made on the query weights or their signs, and zero coordinates are allowed. Every such weighted support demand is a finite affine closed halfspace trace of Y_d. The number of distinct traces over all directions is at most 2^{O(d²)}, by the ordinary hyperplane arrangement count in d+1 affine-threshold parameter dimensions; ties can be made strict by a sufficiently small shift of the threshold without changing any incidence. Sample O(d²) times the reciprocal of the above uniform hit probability, union bound over all demand traces, and deduplicate. Some selected set hits every support demand simultaneously. Its exponential rate is ≤1−H(ρ−ε); let ε↓0. Together with the lower, this proves the theorem. It is an existential covering proof, not a claim of efficient exact construction in dimension d growing with log n.

## Interpretation

The lower uses exact cube corners and actual external λ-sink queries; all unequal real directions are accounted for by the upper. The resulting rate also matches the centered-cube support approximation exponent on this stock. As λ→∞ after the fixed-λ limit, the expression tends to 1−H(1/4)≈0.188722; as λ↓1 it tends to one. This example illustrates concrete high-dimensional storage constraints even in the original approximate external-sink condition, contrasting with the different rank-progress requirements previously analyzed. It does not settle, or purport to improve, the general d-dimensional spherical-code packing extremal law; high-dimensional spherical codes other than the cube may force larger degrees.
