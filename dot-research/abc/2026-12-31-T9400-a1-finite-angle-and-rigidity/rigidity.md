# Shape rigidity of near-maximal planar ANN witness degree

## Statement
Under the uniform planar external λ-sink model, let δ=1−λ⁻², C=2π√2, and d(W) be the minimum number of outgoing neighbors at one source, for finite inverted stock W. Let K=conv({0}∪W) and let r_max=max_{x∈K}||x||. For an arbitrary sequence with δ→0 and
    d(W) ≥ (1−η) C/√δ,   η≥0, η→0,
the origin eventually belongs to the interior of K, and K/r_max converges in Hausdorff distance to the closed unit disk centered at the origin. More quantitatively, for sufficiently small η+√δ there is an absolute constant C₁ such that the radial function r_K satisfies
    log(r_max/r_min) ≤ C₁ √(η+√δ).
Thus near-extremal worst-degree stocks must have asymptotically round inversion hulls, even when the stock size, shape, and radial scales all change with δ. This is a necessary shape condition, not a sufficient extremality characterization: dense round shells can require far fewer neighbors than the critical finite packing.

## Input: proven planar greedy failure inequalities
Use the constructive greedy rule and notation from the uniform plane packing theorem. Each failure interval has radial span A_i and normal span T_i, with ΣA_i≤4π, ΣT_i≤2π (each radial edge charged at most twice and each interior normal turn at most once). The additive-gap supplement proves, for every failure interval (including large ones),
    1 ≤ √(A_i T_i)/√δ + (2/π)(A_i+T_i).
Let m be the number of failures; d(W)≤m+2. Hence m√δ≥(1−η)C−2√δ. Set e=Cη+14√δ.

## Stability of both budgets
Define S=Σ√(A_iT_i). The individual inequalities and total budgets give
    C−e ≤ m√δ−12√δ ≤ S ≤ sqrt((ΣA_i)(ΣT_i)) ≤ C.
If the origin lies on the boundary, the nonzero chain spans radial angle at most π (all rays in one supporting halfplane), so ΣA_i≤2π and S≤2π<C. Dimension at most one has d(W)≤2. Thus for small e the origin is interior. Unfold the cyclic true extreme vertices starting at any nonzero vertex, with repeated endpoint V_N=V_0.

Write A_bar=ΣA_i, T_bar=ΣT_i. Since S²≤A_bar T_bar, A_bar≤4π, T_bar≤2π, the lower bound on S implies
    4π−A_bar = O(e),   2π−T_bar = O(e).
Also the Cauchy deficit is quantitative:
    Σ(√A_i−√(2T_i))² = A_bar+2T_bar−2√2 S ≤ 2√2 e.
Cauchy again, applied to difference of squares, yields
    E=Σ|A_i−2T_i| ≤ √(2√2 e)√(16π)=O(√e).
The per-arc inequalities bound the sum of negative deviations of √(A_iT_i) from √δ by 12√δ. Therefore the sum of positive deviations is at most
    S−m√δ+12√δ ≤ e.
In particular max_i√(A_iT_i)≤√δ+e=O(e). Since the maximum of two nonnegative numbers is bounded by their absolute difference plus their geometric mean, apply this to A_i and 2T_i: max_i(A_i+T_i)=O(√e). These estimates do not assume smoothness, general position or lower bounds on individual angles.

## Nearly matching radial and normal angles along the entire hull
Let α_k denote consistently unwrapped radial angles of V_k, k=0..N, α_N=α_0+2π; let θ_k be unwrapped outward edge normal angles of edge V_k V_{k+1}, k=0..N−1. Define radial edge increments r_k=α_{k+1}−α_k≥0, Σr_k=2π, and outer normal turns t_k=θ_k−θ_{k−1}≥0 for 1≤k<N, with t_0=θ_0+2π−θ_{N−1}≥0, Σt_k=2π.

Greedy failure indices are 0=i_0<i_1<...<i_m<N, final safe endpoint i_{m+1}=N. For failure a (0≤a<m) its committed chord is [i_a,i_{a+1}], first failing arc [i_a,i_{a+1}+1]. Exact charge identities are
    R_a=Σ_{k=i_a}^{i_{a+1}−1}r_k,   A_a=R_a+r_{i_{a+1}},
    T_a=Σ_{k=i_a+1}^{i_{a+1}}t_k.
Write R_tail=Σ_{k=i_m}^{N−1}r_k and U=Σ_{k∉{i_1,...,i_m}}r_k. Then
    ΣA_a = (2π−R_tail)+(2π−U),
so R_tail+U=O(e). Thus radial angle on every edge other than the outgoing edge of a committed vertex has small total mass (and r_0 belongs to U). Every radial edge increment is O(√e): it is bounded by some R_a≤A_a or by R_tail. Every normal turn is also O(√e): charged turns lie in some T_a, while uncharged turns have total mass 2π−ΣT_a=O(e).

For any j≤m, observe the telescoping identity
    Σ_{a<j}(A_a−2R_a)
      = Σ_{a<j}(r_{i_{a+1}}−R_a)
      = r_{i_j}−r_0−Σ_{a<j}(R_a−r_{i_a}).
The last sum contains only edges whose index is not among i_1,...,i_m, and is at most U. Thus this prefix expression is uniformly O(√e). Using the global absolute-error bound E,
    |Σ_{a<j}(T_a−R_a)| = O(√e)
uniformly in j (combine 2T_a−A_a and A_a−2R_a). The left side is exactly |(θ_{i_j}−α_{i_j})−(θ_0−α_0)|. All intermediate vertices between consecutive committed ones have both angle variations at most A_a,T_a=O(√e); the final tail has total residual radial and normal variations O(e). It follows that
    sup_{0≤k<N}|(θ_k−α_k)−(θ_0−α_0)|=O(√e).
Here θ and α are real unwrapped lifts. In particular choose initial θ_0−α_0∈(−π/2,π/2), valid because 0 is interior and the supporting value on edge0 is strictly positive.

## The constant offset vanishes and radius is nearly constant
Choose a farthest hull vertex V_h, ||V_h||=r_max. Its radial unit direction strictly exposes it: any other distinct point x∈K has u·x≤||x||≤r_max, with equality only x=V_h. Thus α_h is in its normal cone between incoming and outgoing normals, modulo 2π. Both are separated by t_h=O(√e), so θ_h−α_h is O(√e) modulo 2π. The global previous estimate and initial offset lift in (−π/2,π/2) force that multiple of 2π to be zero for small e. Therefore sup_k|θ_k−α_k|=O(√e). Every radial angle α between α_k and α_{k+1} differs from α_k by r_k=O(√e), giving sup over edge interiors |θ_k−α|=O(√e).

On the angular interval of edge k with positive support distance h_k (its actual outer normal θ_k), the radial function is r(α)=h_k/cos(θ_k−α), continuous across vertices. Its log derivative on each interval is −tan(θ_k−α), uniformly O(√e). Integrating along total angular length 2π,
    log(r_max/r_min) ≤ O(√e) = O(√(η+√δ)).
The normalized hull therefore contains the disk of radius exp(−O(√e)) and is contained in the unit disk. This establishes the stated Hausdorff convergence.

## Further exact structural consequence and scope
The same proof also gives typical failure scales: Σ|√(A_iT_i)−√δ|=O(e), Σ|A_i−2T_i|=O(√e), and m√δ→C. Consequently for each fixed tolerance ε>0 the fraction of failures outside |A_i/√δ−√2|≤ε or |T_i/√δ−1/√2|≤ε tends to zero. This follows from Markov on the two normalized absolute errors and solving the positive product/difference equations. It does not establish critical angular spacing for every actual hull vertex or exclude harmless interior points. Inversion hull rigidity does not assert that the entire original stock lies near one circle; interior inverted points can be arbitrarily small and irrelevant. All claims are plane-specific and analytic consequences of the proven global budget theorem; the existing rational replay verifies the underlying exact charge identities. A separate smooth-shape extremality conjecture in dimensions ≥3 is not resolved by this.
