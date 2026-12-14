# Near-circle columns: a necessary tangent resonance for adversarial normal jitter

Use one actual column of m labels in the coordinates of [the localization lemma](../c1-tangent-localization/README.md), translated and scaled to its nominal unit circle. Actual directions v_j=(cos ψ_j,sin ψ_j) lie in a short arc of length at most one, in distinct order with minimum angular gap ≥σ, 0<σ≤1. This holds with σ=h_d/2 for sufficiently tiny arbitrary tangential perturbations of the full chart. Let t_j=tan(ψ_j/2), choosing the angular origin inside the arc.

## 1. Arbitrary displacements on a fixed-format family of normal curves

For each direction t the permitted spatial positions are

    (z(t,u), r(t,u) v(t)),    −ε≤u≤ε.

The pair γ_t=(z,r) is a bounded-format semialgebraic function of (t,u), C² in u at the listed directions. This means the graph has a description with bounded numbers and degrees of polynomial sign conditions in fixed dimension, uniformly across the list. Its coefficients and the chosen u_j can be arbitrary reals; the function can depend on the sample. Assume on each listed fibre

    ||γ_t(0)−(0,1)||≤ε,     γ'_t(0)=(s_t,d_t) unit,      ||γ''_t||≤B,

where B≥1. Take ε≤1/(2048 B). The actual site is any one point per fibre. Define a concentration count, with the constant made explicit below,

    δ=4096 B ε/σ²,     M=sup_{||w||=1} #{ j : |w·(s_{t_j},d_{t_j})|≤δ }.

At every threshold k one has

    τ_k ≤ C_format (m/k) [1+log log(4m)+log(1+M/k)].                      (1)

In particular, for k>4 max(2,M) there is no cost from the last term. A polynomial-band full logarithm requires a projective tangent bin with M/k polynomially large in m/k, not just a few nearly parallel tangents. The condition is necessary for this representation and choice of ε, not sufficient. It is vacuous if δ is large. There is no requirement on the bit sizes of the displacements.

**Example.** Take nominally anchored straight normal lines with unit tangents (sin ψ,cos ψ). Every cone in the definition of M with δ<σ/4 contains at most one site by angular separation. The displacements can be chosen independently, arbitrarily and adversarially on the lines. These are not generally constrained to a common plane or sphere. More generally for any semialgebraic unit tangent field having bounded finite fibres in projective direction, on a given finite list one may take ε sufficiently small compared with the distinct projective tangent gaps to achieve M bounded by the fibre multiplicity. The bound also permits varying fields, arbitrary bounded second derivatives, and offsets about the nominal positions as above.

## 2. Why two-sided cuts require the same tangent

Fix a ball with center (a,b), where b is transverse, radius ρ. Use the power

    H_t(u)=(z−a)²+r²−2r b·v(t)+||b||²−ρ².

Call a fibre difficult if this power takes both negative and nonnegative values and has a derivative zero somewhere on the parameter interval. Full and empty fibres are not difficult. Every other nonconstant-sign fibre is cut by a single prefix or suffix. On every fibre ||γ'_t||≤2, |z|≤3ε, |r−1|≤3ε, and ||γ'_t(u)−(s_t,d_t)||≤Bε. Write D=1+|a|+||b||. On every difficult fibre evaluating at a zero and at a derivative zero, not necessarily the same point, gives

    |a²+1+||b||²−ρ²−2 b·v(t)| ≤ 16 ε D,
    |−a s_t+(1−b·v(t))d_t| ≤ 16 B ε D.                                  (2)

Indeed the first difference is bounded by 9ε²+6ε|a|+6ε+9ε²+6ε||b||. For the second replace γ' by its value at zero in (z−a)z'+(r−b·v)r', costing at most 2DBε, and then use |z|+|r−1|≤6ε.

Suppose at least three fibres are difficult. Either b=0, or two of the three are on the same monotone branch of the cosine projected along b. Their projections differ by at least ||b||(1−cos σ)≥||b||σ²/8. Subtracting the two power inequalities gives

    ||b||≤128 ε D/σ².

For δ<1 this implies D≤2(1+|a|). Substituting in (2) gives

    |−a s_t+d_t| / √(1+a²) ≤ δ

on **every** difficult fibre, using (1+|a|)/√(1+a²)≤√2. Thus the same axial center fixes all the exceptional projective tangents. This part of the argument used no algebraic restriction; it also applies to independent C² curves without any ordering assumption on their coefficients.

## 3. From necessary resonance to a net

For the nondifficult part use one group ordered by t for each of the following types: full fibres, fibres with strictly increasing H on the parameter interval and no derivative zero, and the decreasing analogue. In the increasing group the membership test is a prefix in u for each fixed t and its endpoint has bounded semialgebraic format; likewise for suffixes. The classifications themselves are bounded-format predicates by fixed-dimensional real quantifier elimination (the real quantifiers just range over the same fibre interval). Only listed t need have well-defined C² fibres. Equivalently one may use full, proper-prefix and proper-suffix sign sets directly without derivative conditions. For two tests, each exclusive direction can occur only where their sections have the corresponding strict nesting. These parameter sets are disjoint semialgebraic subsets of a line with boundedly many components (include the condition of single-valued fibres), so the exclusive alternation is bounded. Thus all balls with at least k/2 nondifficult hits can be pierced for O_format((m/k)(1+log log(4m))) by the one-sided packing rule [126 §1](../../../notes/126_tree_exclusive_packing.md), as in [one-axis §2](../c1-one-axis-free/README.md).

For δ<1/2, the projective bin in (2) has angular radius α=arcsin δ. Partition the projective circle of length π into ceil(π/α) equal half-open intervals. Each has at most M labels and every bin of radius α meets at most six intervals. Thus for k≥6, any ball with at least k/2 difficult hits has at least k/12 hits in one interval. Use ordinary VC nets on each interval's actual points at threshold ceil(k/12), summing to O((m/k)(1+log(1+M/k))). If δ≥1/2 the projective circle is covered by at most six bins giving M≥m/6, so the same estimate follows directly by VC nets. When k<6 take all sites. This proves (1).

## 4. A repeated tangent case requiring no cone condition

Even if all tangents are radial, let **z be a bounded-degree algebraic function of the actual angle** with r arbitrary in [1−ε,1+ε]. More precisely F(t,z)=0 for a nonzero polynomial of bounded degree; coefficients need not have controlled heights. Then for ε<σ²/64 there is an unconditional O_F((m/k)(1+log log(4m))) bound, constants depending only on degree. Split by ordered real root branch and set aside the bounded number of t with an identically vanishing fibre (one label per t). The radial derivative is 2(r−b·v). A derivative zero requires |1−b·v|≤ε, hence ||b||≥1−ε. On a monotone branch of the projected cosine two such indices would have gap ≥(1−ε)σ²/8>2ε. Thus there are at most two ambiguous positions on the entire list; use the previous prefix/suffix argument for the rest. This complements the cases of algebraic F(t,r) or F(z,r) proved via separated increments in [one-axis](../c1-one-axis-free/README.md).

For the whole tangent chart the localization lemma sums these costs for k≥C log(2N), using k/8 as local threshold. In particular any bounded-format column choices as above with uniformly subpolynomial 1+M/k (or the unconditional radial case) fail to force a full logarithm at polynomial thresholds. No conclusion is asserted for general adversarial displacements of two independent normal coordinates or for their higher-order resonances.
