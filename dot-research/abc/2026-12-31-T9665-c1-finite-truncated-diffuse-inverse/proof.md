# Finite strong-net inverse: empirical doubling plus subcritical diffuseness forces linear cost

This is a deterministic finite-stock application of the convex-boundary porosity mechanism in packet 104, with finite-depth truncation of geometric diffuseness. It does not assert that arbitrary rational low-bit stocks have these properties. It gives a sufficient **finite structural guarantee** and its contrapositive for expensive actual free 3D ball stocks, not just a fixed-law statement.

## 1. Statement

Let P be a finite stock of N distinct points in R^d, d≥2, scaled to diameter one (the trivial one-point case is immediate). Use its normalized counting measure \(\mu=\frac1N\sum_{x\in P}\delta_x\). Suppose:
1. There is a fixed empirical doubling constant D such that for every actual point x∈P and radius r>0,
\[
 |P\cap B(x,2r)|\le D\,|P\cap B(x,r)|.
 \tag{1}
\]
2. For fixed β>0 and an integer cutoff M≥1, every x∈P, every 0<r≤1 with \(|P\cap B(x,r)|\ge M\), and every affine hyperplane L, there exists an actual \(y\in P\cap B(x,r)\) at distance ≥βr from L:
\[
 \operatorname{dist}(y,L)\ge\beta r.
 \tag{2}
\]
This is **truncated hyperplane diffuseness**; no diffusion is demanded at singleton scales or at counts below M.

Then there are constants C₀,C₁ depending only on d,D,β such that for every integer k∈[1,N] with k≥C₀ M,
\[
 \tau_k(P)\le C_1 N/k .
 \tag{3}
\]
Every τ here is for the *entire* family of unrestricted genuine ambient open balls, with net points actual labels. No coordinate bit restriction and no radius/center palette. For all k (including below C₀M) the same stock has the upper \(C(1+M)N/k\) by the trivial net P in the latter case.

The lower \(\tau_k(P)\ge c_D N/k\) actually follows from (1) alone, so (3) gives matching Θ(R) order above the specified subcritical diffuseness cutoff. In d=3 in particular a sequence with τ_k/(N/k)→∞, e.g. critical \(k\asymp\ln N\) and τ_k=Ω(N), cannot have uniformly bounded D, fixed β and a truncated diffuseness cutoff M=o(k) satisfying (2). At least one of these concrete local regularity properties must fail. This is a new structural restriction on possible free C1/C2 hard banks, not a proof that the restriction excludes every short-bit bank.

## 2. A finite-depth relative porosity lemma

Packet 104 proved that a locally uniformly hyperplane-diffuse set cannot lie in the boundary of a closed convex body: blow up at a boundary point, obtain a locally diffuse limit on the tangent closed convex cone, then blow up at a point outside the cone's lineality. The new cone's lineality gains the old lineality and the line in this point's direction. A finite iteration forces a hyperplane, impossible for a locally diffuse set. Its compactness proof then gave uniform relative porosity for convex boundaries. We need the following finite-depth variant and give the exact modification.

**Lemma.** For every d,β>0 there exist δ₀,γ>0 such that the following holds. Given x∈S, scale r, suppose the β-diffuseness condition holds at every support point in the local ball B(x,r), on every subscale \(\rho\ge\delta_0 r\) whose test ball stays in B(x,r). Then for any closed convex C there is \(y\in S\cap B(x,r/2)\) with
\[
 \operatorname{dist}(y,\partial C)\ge \gamma r .
 \tag{4}
\]
It suffices that S be closed within the local region.

Proof. If not, choose counterexamples with δ₀=γ=1/n, normalize x=0,r=1, and take a Hausdorff limit of the local support truncations. Every fixed positive sufficiently small test radius is eventually ≥1/n, so the limit support is locally uniformly diffuse with at worst factor-two reduced β, by transferring witnesses just as in 104. All limit support points in B(0,1/2) are on the boundary of the local limiting convex set: distance functions of normalized convex sets have a subsequential locally uniform limit since their boundaries approach zero. A finite simplex inside any hypothetical interior region, approximated by convex-set points, excludes an interior limit of boundary points; see 104. Thus a locally diffuse support lies on a convex boundary, contrary to the tangent-cone lineality argument. This proves existence of uniform positive δ₀,γ without claiming numerical values.

As in 104, if this lemma is available at every relevant test ball of radius ρ, the disjoint-hole argument plus doubling gives
\[
 \mu(E_{\lambda\rho}\cap B(z,L))
 \le(1-c)\mu(E_{2\rho}\cap B(z,L+\rho)),
 \qquad E_h=\{p\in P:\operatorname{dist}(p,\partial C)\le h\},
 \tag{5}
\]
with λ=γ/4 and c>0. Here a maximal 2ρ-separated covering of the target by 3ρ-balls supplies disjoint holes B(y,γρ/4) lying inside the respective ρ-balls, outside E_{\lambdaρ} and inside E_{2ρ} of the expanded region. Each hole has counting mass at least a fixed fraction of its 3ρ covering ball's mass by (1); this follows by finitely many doublings about the hole's actual support center and the triangle inequality. The proof does not require atomlessness and retains actual grid-boundary labels. Iterating (5) from thickness h up to a fixed fraction of r gives a power layer estimate with exponent κ>0 as in 104, **provided the finite-depth porosity condition remains available at all used radii**. The next two sections ensure exactly that by adapting h to the mass budget.

## 3. Local counts at subscales, and the actual sheared envelope

Fix a band of real query radii \(\rho\in[r,2r)\), 0<r≤1; at the unbounded terminal band put r=1 and all queries \(\rho\ge1\). As in 104, partition into coarse grid cells of side r/K_d, with for each occupied cell Q a fixed enlarged grid block T_Q containing the whole trace of every band ball hitting Q (diameter <4r between any two of its points). At the terminal use a single block containing all P. Let
\[
 D_Q=B(x_Q,C_d r),\quad m_Q=\mu(D_Q)
\]
where x_Q is a chosen actual point of Q and C_d is enlarged to include all chart, strip and layer-iteration neighborhoods; at terminal m_Q=1. Exact-k balls hitting Q have whole trace in D_Q, so m_Q≥k/N. Write η=k/N and z=m_Q/η≥1.

Let \(L_D=\max(1,\log_2D)\). For every support point x in any of the fixed O(r) enlarged neighborhoods of the block, doubling gives the elementary comparison
\[
 \mu(B(x,u))\ge c_D (u/r)^{L_D} m_Q,\qquad 0<u\le r .
 \tag{6}
\]
Indeed \(D_Q\subset B(x,C'_d r)\) by the bounded distances. Apply at most \(O_d(1)+\lceil\log_2(r/u)\rceil\) doublings to B(x,u). The use of L_D≥log₂D only weakens the resulting lower bound. Constants absorb the fixed-size neighborhood factors. The same comparison for local image balls under a uniformly controlled C¹ shear follows by its local inverse Lipschitz inclusions.

Choose the fine spatial scale
\[
 \theta=\min\{1/(2L_D),\,1/(2(d-1))\}>0,\qquad
 h=r z^{-\theta}.
 \tag{7}
\]
For any fixed c_*>0, all source support balls centered in that enlarged region and of radius \(u\ge c_* h\) (up to r) thus have counting mass at least
\[
 c'_D(c_*)m_Q(h/r)^{L_D}
 =c'_D(c_*)\eta z^{1-\theta L_D}
 \ge c'_D(c_*)\eta .
 \tag{8}
\]
The crucial constants c_*,c'_D may be very small but are fixed independently of m_Q,N,k,z.

Now use the actual sphere atlas as in 104. On any coarse chart and signed orientation, actual lower sphere sheets for queries of radius≥r are
\(f_B(v)=c_z-\sqrt{\rho^2-|v-c_v|^2}\)
on an enlarged projected rectangle, with gradient bounded dimensionally, Hessian ≤C_d/r, other sheet outside the chart. Their common lower envelope f is finite and semiconcave. Subtract the fixed quadratic \(b|v-v_Q|^2/(2r)\) to make a concave graph g; its closed hypograph on that rectangle is a true convex set. The ambient quadratic vertical shear \(\Phi(v,z)=(v,z-b|v-v_Q|^2/(2r))\) maps the envelope graph to the convex boundary. On all local regions used here the shear and inverse have uniformly bounded derivatives, and its Hessian is O_d(1/r). The image of any β-diffuse source ball at sufficiently small scale, when source diffuseness is available, is β'-diffuse at the desired image test scale by the affine derivative argument of 104: pull back the tested hyperplane by DΦ at the support point, choose a source witness on radius a fixed fraction of the image scale, and ensure the quadratic error O(u²/r) is at most half the affine witnessed distance. This holds at all image test scales≤c r with fixed c small depending on β,d. The corresponding required source test radii are bounded below by a fixed positive multiple of those image test radii, and at most 1.

Take δ₀,γ from Lemma 2 for this output constant β'. In the layer iteration from thickness h up to a fixed small multiple of r, each porosity test radius ρ is at least a fixed positive multiple of h, and all needed subscales are ≥δ₀ρ. The required source diffuseness radii, after the derivative pullback, are therefore ≥c_*h for a single fixed c_*>0 depending on d,β. All those source balls have at least \(N c'_D(c_*)\eta=c'_D(c_*) k\) actual labels by (8); their centers are in the enlarged neighborhoods. Choose C₀ sufficiently large that this is ≥M for every k≥C₀M. Their radii are ≤1 because the image tests were restricted to sufficiently small fixed multiples of r. Thus (2) is valid on **every required finite-depth porosity test**, in the source, and the shear argument transfers it to the image. No assertion of diffuseness at smaller scales is used. Local image doubling comparisons follow from the controlled shear and (1).

Consequently the layer iteration (5) is valid down to the chosen h, with the same uniform positive exponent κ>0. Transferring back the envelope strip, its true counting mass including fixed O(h) enlargement is at most
\[
 C m_Q (h/r)^\kappa .
 \tag{9}
\]
If h is comparable to r (or above the top available porosity scale), use simply containment in the fixed enlarged D_Q, so the same inequality holds after a constant adjustment. These constants, including C₀, depend only on d,D,β. This covers both open and clipped coarse chart edges, and arbitrarily large terminal ball centers/radii because the Hessian estimate requires only the lower r.

## 4. Actual small-trace union per block

As in the sphere atlas proof, for every projected fine h-cell in each chart orientation class select a genuine original member whose lower sheet height at that representative projected point is within h of the infimum. Any union point of the family not inside its selected member lies within O(h) of the shared envelope. In the fixed block, the number of chosen original balls (and residual strip grid cells) is at most \(C(r/h)^{d-1}\), because there are a fixed number of chart cubes and signed axes. If a genuine member contains a whole chart, select just it there. Every chosen member here is an actual **exact-k trace** ball, so has counting mass exactly η. From (7) we have \((r/h)^{d-1}=z^{\theta(d-1)}\le\sqrt z\); the strip mass obeys (9).

For the union U_Q of all actual exact-k band-ball traces hitting Q, this yields
\[
 \mu(U_Q)\le C[\eta\sqrt z+m_Q z^{-\theta\kappa}]
 \le C m_Q z^{-\omega},\qquad
 \omega=\min(1/2,\theta\kappa)>0 .
 \tag{10}
\]
Also \(\mu(U_Q)\le m_Q\) since all these traces are in T_Q⊂D_Q. The ordinary finite VC net theorem on actual labels in U_Q, at absolute threshold k, yields local cost at most
\[
 C Rm_Q z^{-\omega}(1+\ln z),\quad R=N/k,
 \tag{11}
\]
with zero needed if fewer than k labels. This net hits all exact-k band balls assigned to this Q; other Q blocks may overlap, which is handled by the sum upper bound.

For clarity any original k-heavy ball on the finite P may be reduced to a genuine ball whose trace is exactly k and a subset of its original trace: shrink a little preserving all inside labels and making outer equalities strict, perturb its center avoiding all pair-distance ties while keeping strict signs, then choose radius to include the first k distinct distances without including the next one. This is about actual trace inclusion, not an artificial replacement shape. Hence hitting all exact-k balls suffices. No continuous mass shrink across atoms is involved.

## 5. Reverse doubling only at relevant masses is enough for summation

Use the complete dyadic physical scale inventory r=2^(−j), j=1,2,... plus terminal r=1. All sufficiently fine bands have no exact-k query when k≥2 since points are distinct; alternatively the cost sum below already controls the active scales. At each band use the coarse blocks as above and overestimate using all occupied Q with \(z_Q=Rm_Q\ge1\).

Fix a support point x. Write \(M(x,r)=\mu(B(x,C_d r))\), \(Z(x,r)=R M(x,r)\). As in packet 104, for any x∈D_Q of the same scale, doubling gives
\[
 D^{-1}m_Q\le M(x,r)\le Dm_Q.
 \tag{12}
\]
The balls D_Q have dimensional bounded overlap at each fixed r because their centers are in distinct coarse cells of comparable mesh r/K_d. Thus integrating the weight in (11) over each D_Q reduces the sum over occupied blocks to the integral of comparable weights of Z(x,r) over scales. The weights in question are bounded by a constant on \(1/D\le Z\le1\), decay as \(C Z^{-\omega}(1+\ln Z)\) on ≥1, and vanish if \(Z<1/D\).

For every scale with \(M(x,r)\ge\eta/D\), the half-radius support ball \(B(x,C_dr/2)\) has mass≥η/D² by (1). Enlarge C₀ if necessary so its count is ≥M. If \(C_dr/2\le1\), apply the original truncated diffuseness to this ball against a hyperplane through x. This gives a support point distance at least βC_dr/2 from x within that half-radius ball. An appropriately smaller fixed-fraction ball about that point is disjoint from \(B(x,(\beta/4)C_dr)\), contained in B(x,C_dr), and has mass at least a fixed fraction of M(x,r) by doubling. Exactly as in 104 (6), this proves a fixed reverse doubling factor: for a fixed integer J₀ and θ₀<1,
\[
 M(x,2^{-J_0}r)\le\theta_0 M(x,r)
 \quad\text{whenever }Z(x,r)\ge1/D,\ C_dr/2\le1.
 \tag{13}
\]
Scales with \(C_dr/2>1\) contribute only a fixed finite number. In every residue class modulo J₀ of the dyadic indices the ratio Z decreases geometrically at all iterations until it first drops below 1/D, after which it cannot enter the active region again by monotonicity. Therefore each dyadic mass-ratio bucket [2^v,2^(v+1)) in the active region is visited at most a fixed constant number of times. The sum of weights over all these ratios is uniformly bounded by
\(C\sum_{v\ge0}2^{-\omega v}(1+v)\)
plus the fixed near-one and large-scale terms. Integrating over x in the normalized counting measure and using bounded overlap, (12), and (11) proves a total O(R) cost across all bands. This argument only used reverse doubling at counts at least a fixed multiple of M, not at smaller scales.

At the terminal radius≥1 use the entire support as one block with r=1 and m=1. Equation (11) gives cost \(C R R^{-\omega}(1+\ln R)\le CR\). The sphere atlas lower radius alone controlled the geometry, so unbounded query radii and centers are included. Union all the selected local actual-label nets. Via the exact-k trace reduction this proves (3).

## 6. Lower under empirical doubling alone

For k=1 the exact lower τ_1=N is immediate because every singleton label is an ordinary ball trace. For k≥2 each support point x has a positive k-th distance to the stock when ordered including itself. Choose an open ball radius r_x just larger than that distance but less than twice it, avoiding distance equalities. It contains at least k labels, while its half-radius ball has fewer than k. By (1) its count is at most Dk. These radii are bounded, and there is a positive minimum on the finite stock. The elementary 5r covering lemma selects disjoint member balls with their fivefold enlargements covering all labels. Each such enlargement has at most \(D^3 D k\) labels by doubling, so at least \(N/(D^4 k)\) disjoint k-heavy balls are selected. Any strong net must meet each disjoint actual ball at a different point. This proves the lower c_D N/k for all k (up to trivial large-ratio constants).

The theorem is a proof-track scoped deterministic obstruction. It does not give uniform empirical D or truncated β-diffuseness for arbitrary short-bit spatial banks. Failing these assumptions does not imply hardness: e.g. collinear data can be non-diffuse yet have linear nets. Its point is a genuine linear upper and a necessary breakdown of this measurable mass-scale geometry if free spatial C1/C2 achieves more than linear order.
