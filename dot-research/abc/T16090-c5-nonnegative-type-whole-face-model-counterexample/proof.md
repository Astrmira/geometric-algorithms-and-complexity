# Arbitrarily high-dimensional failure of the natural whole-face VR simplicial model without negative type

Status: exact elementary counterexample family, internal audit passed. It refutes the stronger natural whole-face model outside negative type, NOT the weaker published question asking for existence of any same-vertex simplicial complex of that homotopy type.

## The theorem

For each m≥2 there is a genuine finite metric on 2m labels, p=2, whose strict and closed 2-Vietoris–Rips metric thickening at a suitable scale is contractible, but the maximal simplicial subcomplex wholly contained in its standard probability simplex sublevel is exactly the boundary of the m-dimensional crosspolytope, homotopy S^(m−1). Thus no natural extension of the negative-type full-good-face theorem to arbitrary finite metrics can hold; divergence occurs in arbitrarily high degree.

Partition labels into m disjoint pairs {a_i,b_i}. Set distance 0 on diagonal, √3 within each pair, 1 across different pairs. This is a metric: every nonzero length at least1 and maximum √3<2, so all distinct-point triangle inequalities strict. Put h any value
          1+1/(2m) < h < 3/2,
and choose scale R=√h. Both strict <R and closed ≤R versions have the stated behavior.

## Proof

Write pair weights x_i,y_i≥0, s_i=x_i+y_i, u_i=x_i−y_i. Then Σs_i=1 and |u_i|≤s_i. The exact squared 2-diameter Q is
          Q= Σ_i 6 x_i y_i + Σ_(i≠j) s_i s_j
           = 1 + (1/2)Σ_i s_i² − (3/2)Σ_i u_i².
At uniform probability w₀ (all weights 1/(2m)), s_i=1/m, u_i=0, giving Q₀=1+1/(2m). This is stationary under the trace/weight-sum constraint, and completing the square gives
          Q−Q₀=(1/2)Σ_i(s_i−1/m)²−(3/2)Σ_i u_i².
Along straight interpolation from uniform to any w, both deviation coordinates scale by t, so
          Q((1−t)w₀+t w)=Q₀+t²(Q(w)−Q₀).
Since Q₀<h, every such line segment from w in strict (or closed) sublevel to uniform stays in sublevel. Thus the actual probability-space metric thickening is star-shaped, contractible.

For the full-face subcomplex, any simplex containing both a_i and b_i has on its edge a uniform-pair probability with Q=3/2>h, so is NOT wholly contained. Conversely for simplex selecting at most one per pair, all off-diagonal distances among labels are1. Hence Q=1−Σw²≤1−1/m<1<h on that entire face (or smaller if fewer labels). The full-face subcomplex is therefore exactly the join of m two-point discrete sets, combinatorial boundary of the m-crosspolytope, homeomorphic S^(m−1). This is not contractible for any m≥2, establishing the discrepancy.

Negative type fails explicitly: choose signed vector summing to zero constant on each pair, positive on one pair and negative on another, zero elsewhere. In deviation coordinates u=0 and nonzero s deviations, quadratic part positive; thus D=d² is not conditionally negative definite. (Equivalently choose pair-uniform probabilities μ,ν on different pairs: Q(μ)=Q(ν)=3/2, their cross energy1, violating Q+Q'≤2A.)

The intrinsic p=2 Čech space itself is full weight simplex at these scales: average of center costs across uniformly sampled labels is Q₀ for every w because metric distance-square matrix has constant row sum; minimum ≤Q₀<h. This is an optional consistency check, not a claim of differing intrinsic Čech and VR.

## Exact external and earlier theorem boundary

Adams–Mémoli–Moy–Wang, AGT 24 (2024), arXiv:2109.15061 §9 Q8 asks whether each finite VR_p is homotopy equivalent to SOME subcomplex of complete simplex on original labels. Our contractible example can certainly be represented by some contractible subcomplex, so it does not refute that exact question. It instead rules out its particular natural maximal wholly-contained subcomplex proposal, which is the theorem for finite p-Čech in their Appendix A.3, and proved for negative-type p-VR in
 T16065 .
The universal negative-type intrinsic equivalence scope remains intact:
 T16080 .
No claim about arbitrary metric VR typology beyond this exact obstruction.