# Exact spherical packing law for individually mandatory ANN neighbors in every dimension

## Statement
Let λ>1, k=λ⁻¹, δ=1−k², ρ=(1+k)/2, α=acosρ. For a finite Euclidean stock in dimension d, translate one source to the origin and invert every other site p_i to w_i=p_i/||p_i||². Call w_i individually mandatory if retaining all other neighbors still fails the true external λ-sink condition for some query. Then the maximum possible number of individually mandatory neighbors, over all finite stocks and sources, is exactly
    Pack_{S^{d−1}}(α),
where Pack means strict pairwise angular separation >α.
This is a theorem in every d (d=1 trivial with at most two occupied rays). For d≥2 it uses a spherical midpoint embedding of each private target/query witness. It is strictly a mandatory-substructure extremal: it does not say that a minimum collectively admissible set has only individually mandatory members, nor does it resolve higher-dimensional collective degree extremality P. In the plane the independent cyclic chord theorem resolves that stronger problem exactly.

## Mandatory private-query data
All other targets are covered by their own neighbor if retained; hence removing w_i can fail only for original target p_i. Choose q_i in its open Apollonius bad disk still satisfying every retained sink inequality 2q_i·w_j≤1, j≠i. Write r_i=w_i/||w_i||, u_i=q_i/||q_i||. By the exact bad-ray criterion, c_i=u_i·r_i>√δ and
    u_i·w_j ≤ 1/(2||q_i||) < ρ_i c_i ||w_i||  (j≠i),
    ρ_i=(1+sqrt(1−δ/c_i²))/2.
All inequalities on the right are strict because the disk is open. Let θ_i=½ acos c_i∈[0,π/4), Z_i=cosθ_i, H_i=sinθ_i. The normalized spherical midpoint of r_i,u_i is
    m_i=(r_i+u_i)/||r_i+u_i||.
It is defined since c_i>0. There exists a unit tangent a_i⊥m_i with r_i=Z_i m_i+H_i a_i, u_i=Z_i m_i−H_i a_i (if H_i=0 any tangent is allowed). The plan is to show any two distinct mandatory midpoints have angular separation >α.

## Dimension-free midpoint product inequality
Consider arbitrary two such pairs (r_i,u_i),(r_j,u_j), with c_i,c_j>0 and midpoint angle β∈[0,π/2]. Put C=cosβ, S=sinβ. Define
    A=Z_iZ_j, B=H_iH_j, P=H_iZ_j, Q=Z_iH_j,
so A≥B≥0, PQ=AB and A−B=cos(θ_i+θ_j), P+Q=sin(θ_i+θ_j).
Write p=u_i·r_j, q=u_j·r_i. We prove
    p q ≥ cos²(θ_i+θ_j)−sin²β .
For β=0, D=p=q=A−B(a_i·a_j)≥A−B, so immediate. For β>0 choose midpoint-plane tangent e_i with m_j=C m_i+S e_i and e_j=−S m_i+C e_i. Decompose a_i=x e_i+sqrt(1−x²)ξ and a_j=y e_j+sqrt(1−y²)η, where ξ,η perpendicular to the midpoint plane and unit if their coefficients are nonzero. In dimension two the perpendicular terms vanish. Let L=1−x², M=1−y² and h=ξ·η∈[−1,1] when relevant. Then
    a_i·a_j = xy C + sqrt(LM)h ,
    p=D−S(Px+Qy), q=D+S(Px+Qy),
    D=A C−B(a_i·a_j).
Set D₀=(A−B)C≥0 and J=a_i·a_j−C, so D=D₀−BJ.
If J≤0, D≥D₀ and |Px+Qy|≤P+Q, proving pq≥D₀²−S²(P+Q)² immediately.
If J>0, use 1−xy≥(L+M)/2≥sqrt(LM) to get
    J ≤ (1−C)sqrt(LM),
    (P+Q)²−(Px+Qy)²
      = P²L+Q²M+2PQ(1−xy)
      ≥ 4PQ sqrt(LM) = 4AB sqrt(LM).
Consequently
    pq−[D₀²−S²(P+Q)²]
      ≥ −2D₀ B J + 4AB S² sqrt(LM)
      ≥ AB sqrt(LM)[4S²−2 C(1−C)] ≥ 0 .
Here D₀≤AC, and 4(1−C²)≥2C(1−C) for 0≤C≤1. The square term B²J² was simply discarded, so the argument never assumes the sign of D in this branch. Finally D₀²−S²(P+Q)² = cos²(θ_i+θ_j)−sin²β, as required. This is a purely geometric product inequality in every dimension, with equality in the co-planar same-orientation tangent case.

## Private witnesses force strict midpoint separation
Suppose β≤α<π/3. Then
    cos²(θ_i+θ_j) ≥ cos(2θ_i)cos(2θ_j)=c_i c_j,
because the difference is sin²(θ_i−θ_j).
Also direct algebra gives
    c_i²(1−ρ_i²)
      = δ/4 + δ/[2(1+sqrt(1−δ/c_i²))]
      ≥ δ/4 + δ/[2(1+k)]
      = 1−ρ² = sin²α .
For any a,b∈[0,1], 1−ab≥sqrt((1−a²)(1−b²)) (difference of squares is (a−b)²). Thus
    c_i c_j(1−ρ_iρ_j) ≥ sin²α .
Combining with the midpoint product inequality yields
    p q ≥ c_i c_j−sin²β ≥ c_i c_j−sin²α ≥ ρ_iρ_j c_i c_j >0 .
We must also justify multiplying the private-witness cross inequalities; p,q need to be positive, not both negative. Since c_i,c_j>√δ,
    B/A=tanθ_i tanθ_j < (1−√δ)/(1+√δ) .
But C≥ρ=(1+k)/2≥1−δ/2>(1−√δ)/(1+√δ), the last inequality immediate after writing t=√δ∈(0,1): 2t/(1+t)>t²/2. Therefore D≥A C−B>0, so p+q=2D>0. Together with pq>0 this forces p>0,q>0.
Multiply the two strict private-witness conditions
    p||w_j|| < ρ_i c_i ||w_i||,
    q||w_i|| < ρ_j c_j ||w_j|| .
They give pq<ρ_iρ_j c_i c_j, a contradiction. Thus β>α for every pair of mandatory neighbors. Their midpoint set is a strict spherical packing, proving the upper bound.

## Lower bound and scope
Any strict spherical packing of unit vectors of size Pack_{S^{d−1}}(α) gives a real stock (inversion leaves unit vectors unchanged). For each i, use radial direction u_i=r_i; g_i=(1+k)/2=ρ and every other unit vector has strictly smaller projection. Hence its own query ray contains a point in the open bad disk that is still a sink against all other neighbors. Every packed vector is individually mandatory. The packing cardinality is finite and achievable in the strict sense by definition (as the maximum integer with a feasible packing); no closed spherical code threshold is silently substituted.
This proves equality. The map assigns one midpoint to one genuinely mandatory query, not an arbitrary component of a minimal collective certificate. Collective optimum can exceed the number of individually mandatory neighbors, so no higher-dimensional proof of P follows merely by counting these midpoints.
