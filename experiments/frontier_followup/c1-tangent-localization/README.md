# Arbitrary small perturbations of the tangent-line chart localize to disjoint columns

Use the full note-49 **site sample** P and coordinates of [the all-balls result](../c1-full-grid-all-balls/README.md), with Q=2^d, d≥2 and N=(d+3)Q/4. A column is an interior level i and an eligible u, at the common abscissa x=A_u+θ_i m_i. It carries all its angular sites. The two endpoint levels do not belong to columns. Call their sites and the first and last angular positions of each interior column special: O(Q) sites in total.

There is a radius ε(P)>0 such that for **every** positive integer w, replacing each site by w arbitrary distinct points within ε(P) gives a set P' of size n=wN satisfying, for all k≥Cw(d+1),

    τ_k(P') ≤ C' n/k + Σ_U τ_{ceil(k/8)}(U').                           (1)

The sum runs over the disjoint columns, U' denoting all replacements in U. Thresholds larger than the local population have cost zero. Constants C,C' are absolute. This uses arbitrary Euclidean balls on the **perturbed** data, with unrestricted centers and radii. All choices of k and w share the same perturbation tolerance; no lower estimate of that tolerance is asserted.

Consequences:

* The linear upper bound on the polynomial band survives arbitrary sufficiently small deformations (w=1) keeping each column individually planar or cospherical, with **no** consistency assumed between columns. The same applies with repetitions for k≥Cw(d+1). On a plane the tests are disks; on a sphere they are caps, equivalently 3D halfspace traces. Disk lifting and the linear strong-net bound for 3D halfspaces give O(|U'|/s) at threshold s in either case. This includes independent angular and radial rearrangements preserving each column's own plane.
* Even without these assumptions, a logarithmic excess beyond the linear cost must be paid by the internal column problems, not by interactions among columns. For w=1, k in the polynomial band, a lower bound τ_k(P')≥c(n/k)log(n/k) forces a positive fraction (depending on c) of total label mass in columns with τ_{ceil(k/8)}(U')≥c₁(|U'|/k)log(n/k), by the ordinary VC upper bound and (1). Those columns necessarily have |U'|/k≥(n/k)^δ for some δ(c)>0 by the same upper bound. If the full-log lower holds across the entire band, summing the mass fractions over dyadic k shows some **one** perturbed near-circle column must be this hard at Ω_c(log n) different thresholds. These need not be consecutive. This is a reduction for perturbations of the specific chart, not an upper bound for arbitrary near-circle samples.

## 1. Limiting tests and a uniform finite robustness lemma

Represent a ball by positive sign of a quadratic

    H(x,y)=e+a x+v·y−t(x²+||y||²),      y∈R²,

with t>0; normalize its five coefficients to Euclidean norm one. The compact closure allows t=0 (affine functions and nonzero constants). For all sufficiently small displacement tolerances, every such test on the displaced sample has a limiting normalized H with the following property: if the original site is strictly positive or strictly negative under H, then every displaced copy at that site has the corresponding strict sign under the actual test. Indeed for every normalized H with t≥0, continuity at the finitely many strictly signed sites gives an open coefficient neighborhood and a common positive displacement radius preserving those signs. Take the minimum radius in a finite subcover. This argument is independent of the number and arrangement of copies. Only sites on the limiting zero set are left ambiguous. Every strictly positive trace of H on P is a ball trace: a nonconstant affine test can be approximated by subtracting a tiny multiple of 1+x²+||y||² so equality is excluded; empty and full traces are trivial.

## 2. Boundary rigidity

Write T_i=θ_i²/(2R). Ignore the endpoint levels for this step.

**Mixed case v≠0 and (t,a)≠(0,0).** At any level the equation H=0 is

    t x²−a x + constant = T_i ||v|| cos(ψ−φ).

Split the x-axis into at most two monotone sides and the angular arc into at most two monotone parts. On each product the equality set is a partial matching with at most two pairs. To see this, suppose three abscissas x₁<x₂<x₃ occur. The gaps p=x₂−x₁, q=x₃−x₂ have ratio, larger over smaller, ≥ b/2: the leading separating digit of the triple splits it into two nonempty consecutive groups, so exactly one of the two gaps crosses the split. Each gap is between 0.99 and 1.01 times its own leading place value. Passing to absolute differences of t x²−a x on one monotone side retains ratio ≥ b/6. Indeed for the linear case the ratio is unchanged; otherwise reflect about the vertex if necessary so the three distances are D,D+p,D+p+q (interchange p,q after reflection). The squared gaps have ratio

    p(2D+p) / [q(2D+2p+q)],

which is ≥p/(3q) if p≥q and ≤p/q otherwise. But any two distinct angles on one monotone part have cosine gap ≥ h_d²/8: their separation Δ≥h_d, and the least possible cosine difference on such a part is 1−cos Δ≥2Δ²/π². The ratio of two cosine gaps is therefore ≤16/h_d², strictly less than b/6 for b=4096/h_d². This contradiction proves at most eight boundary sites per level even at a turning point (assign the endpoint to either side).

**Pure transverse v≠0 and t=a=0.** Use only three sentinel sites: the zero-angle site of level zero and the first and last angles on level d. Every interior angular position of an interior column projects strictly inside the triangle of these three transverse coordinates. Indeed write the final angle as β, and express T_i v(ψ) in the basis of the two final unit directions with positive coefficients

    A=T_i sin(β−ψ)/sin β,    B=T_i sin ψ/sin β.

Then A+B≤2T_i<T_d since the arc is short (β≤2/7). Also A≥T_i h_i/2>T_0 since the next angle is at least h_i away. The triangle in basis coordinates has vertices (T_0,0),(T_d,0),(0,T_d), so these strict inequalities suffice. Consequently any nonconstant transverse affine test vanishing at such a site is strictly positive at a sentinel. Only special contacts remain if no sentinel is positive.

**Axial case v=0.** A nonzero constant has no contact. A nonconstant affine test vanishes on at most one column. For t>0 the boundary condition is (x−c)²+T_i²=ρ², allowing at most one column on each side of c. Indeed distinct columns at levels i,l have

    |x−x'| ≥ (3/64−1/(b−1)) b^max(i,l) > T_i+T_l.

The leading separating place is at least max(i,l) (the own-level digit lies between 3/64 and 1/16 and all other digits are binary); T_i≤b^i/(512Λ). On the same half-axis two contacts would require the difference of the two squared horizontal distances to have absolute value ≥|x−x'|²>|T_i²−T_l²|. Hence there are at most two entire boundary columns in total, not two per level.

## 3. Combining the costs

Choose one copy of each site in a base net at threshold ceil(k/(4w)), and one copy of each sentinel. The base cost is O(n/k) by the cited full-chart theorem. A VC net on the displaced special sites alone at threshold ceil(k/4) costs O((wQ/k)log(2n/k))=O(n/k) since k≥w and log(2N)=O(d). For every column take an internal net at threshold ceil(k/8). If a heavy test avoids all chosen labels, strictly positive base sites account for <k/4 copies and special hits for <k/4. Mixed boundary contacts contribute at most 8dw<k/4 by choosing C large. The pure transverse case has no other boundary contacts, and axial contacts contribute <2k/8 by the column nets. This contradicts k hits. As usual k≤n is implicit; larger thresholds are trivial.
