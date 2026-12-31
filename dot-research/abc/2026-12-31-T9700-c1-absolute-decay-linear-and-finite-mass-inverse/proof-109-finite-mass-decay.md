# Finite inverse from truncated absolute mass decay, without empirical doubling

This strengthens packet 106: one may replace its uniform empirical doubling plus truncated **geometric** diffuseness by a single truncated **mass** decay condition, and retain a linear true-ball strong-net upper above a fixed multiple of the mass cutoff. The proof combines the local semiconcave boundary compactness argument of 107 with the sharp mass-quantile shell averaging of 108, now including atomic counting quantile jumps. It concerns actual finite ordinary Euclidean ball stocks in dimension d≥2; no short-bit assumption or original-problem closure is asserted.

## 1. Statement and contrapositive

Let P be any N distinct points in R^d scaled to diameter at most one. Write μ for normalized counting measure. Suppose there are fixed A,α>0 and integer M≥1 such that for every x∈P, radius 0<r≤1, affine hyperplane H and 0<ε≤1,
\[
 |P\cap B(x,r)\cap H^{(\epsilon r)}|
       \le A\epsilon^\alpha |P\cap B(x,r)|+M.
 \tag{1}
\]
Equivalently the measure has absolute hyperplane slab decay with additive error \(\lambda=M/N\). For ε>1 the inequality holds after increasing A to at least one. It suffices to impose (1) on balls containing at least M labels (others obey it trivially). The cutoff permits exact finite atoms and coplanar coincidences up to the chosen additive budget.

**Theorem.** There are constants C₀≥2,C₁ depending only on d,A,α such that
\[
 \tau_k(P)\le C_1 N/k
 \qquad\text{for every integer } k\ge C_0 M,\ k\le N .
 \tag{2}
\]
For smaller k use the trivial \(\tau_k\le N\le C_0 M\,N/k\). Net points are actual labels; query centers and radii are completely unrestricted.

The contrapositive is a concrete finite spatial obstruction: a family with superlinear relative strong-net cost cannot obey (1) with fixed A,α and M=o(k). More sharply, for fixed A,α and large k in a sequence with \(\tau_k/(N/k)\to\infty\), choose \(M=\lfloor k/C_0\rfloor\) (≥1 eventually, or reduce by a harmless factor if needed). Some actual support-centered ball and affine slab must violate (1), in particular that slab contains more than M=Ω(k) labels even after subtracting the mass-decay term. This need not mean the stock is hard *because* of that slab (collinear data can be easy); it is a necessary concentration obstruction, not a characterization.

## 2. Compactness: truncated absolute decay excludes uniformly thin semiconcave layers at large test mass

Use the null lemma of 107 Sections 2–4. Recall the geometric content: any locally absolutely decaying true probability gives mass zero to the local C¹ inverse image of a convex boundary. The density-point blowup argument of 107 uses a subsequence of favorable local mass-doubling scales (which exists at almost every point by the general ambient bound on lower dimension), weak normalized limits inherit *true* local absolute decay, while tangent limits of convex boundaries lie on the boundary of a convex cone. The noncontainment of a locally hyperplane-diffuse set in that boundary was proved in 104 by tangent-cone lineality growth. Thus a uniform qualitative vanishing-strip estimate holds for Lipschitz semiconcave graphs after normalizing on a larger ball. Here we extend that compactness argument to finite normalized counting measures with an additive error that is small relative to the test mass.

Consider a family of uniformly Lipschitz graphs \(z=f(v)\) in a local projected rectangle, with uniform semiconcavity parameter b/r at characteristic scale r≤1. All graphs have the stated bounds on a fixed enlargement of the projected rectangle. For any desired small tolerance θ₀>0 there exist fixed \(\epsilon_0>0,K_0<\infty\), depending only on the decay constants, dimension and the graph Lipschitz/semiconcavity bounds, such that for an actual support center x and a local test ball \(B(x,\rho)\) with \(\rho\le c r\), \(4\rho\le1\), and whose enlarged projection stays inside the graph domain, the following implication holds:
\[
 \mu(B(x,2\rho))\ge K_0\lambda
 \ \Longrightarrow\
 \mu(\{|z-f(v)|\le\epsilon_0\rho\}\cap B(x,\rho))
        \le\theta_0\,\mu(B(x,2\rho)).
 \tag{3}
\]
It is uniform in every finite stock satisfying (1), its size and cutoff.

Proof. Otherwise choose counterexamples with ε_n↓0 and K_n↑∞. Translate/rescale each test ball by ρ_n to the unit ball and normalize its measure on the radius-2 ball. Its additive error in (1) becomes \(\lambda_n/\mu_n(B(x_n,2\rho_n))\le1/K_n\to0\). The test-radius restrictions in the original inequality remain valid for all balls compactly contained in the normalized radius-2 domain. The weak-limit transfer from 107 Section 2 therefore applies verbatim except for this vanishing additive error: approximate a support center of the limit by support centers of the normalized measures, enlarge the test radius by a vanishing amount, use Portmanteau and continuity radii, and let the additive term go to zero. The limit inherits **true** local absolute decay on the interior normalized radius-2 ball. No decay or doubling of the original finite measure below its cutoff is presumed.

The normalized graphs have a common Lipschitz bound and a common semiconcavity bound bρ_n/r_n≤b on the fixed projected test rectangle and its interior margin. Positive strip mass inside the normalized unit ball bounds their vertical offsets there and hence on that rectangle. Take a uniformly converging subsequence by Arzelà–Ascoli; the limit graph is still semiconcave, being a concave graph after subtraction of a fixed smooth quadratic. By weak convergence and the uniform graph convergence the limit measure gives mass at least θ₀ to the graph in the closed unit ball: for any positive strip width the near-limit graphs eventually lie in that closed strip, then use Portmanteau and send width to zero. That contradicts the null lemma (the graph is the local C¹ inverse image of a convex hypograph boundary). This proves (3). In particular no asserted atomlessness or sphere-nullity of the *original finite stock* is part of this argument.

## 3. Quantitative layer bound with an additive fine-cell error

For \(E_h=\{p\in P:|p_z-f(p_v)|\le h\}\) in the enlarged graph chart, start with thickness \(h=\epsilon\rho\) where ε is a fixed sufficiently small multiple of ε₀ from (3). Take a maximal ρ-separated subset of \(E_{\epsilon\rho}\cap B(z,L)\). Its actual support centers x_i cover this target by their 2ρ-balls. The 4ρ-balls have fixed bounded overlap in R^d by ordinary packing, and their support points lie in \(E_{C_L\rho}\cap B(z,L+4\rho)\) for fixed C_L, by the original Lipschitz graph estimate. Choose θ₀ small enough that after this 4ρ-overlap factor the high-mass part contributes at most half of that enlarged layer mass.

For any x_i with \(\mu(B(x_i,4\rho))\ge K_0\lambda\), use (3) at test radius 2ρ with strip width ερ (which is within ε₀ times that radius). For the remaining centers, pay at most \(K_0\lambda\) per 2ρ-ball. The number of such centers is at most \(C(r/\rho)^d\) while all regions are in the fixed O(r) enlarged chart (ambient packing of ρ-separated points). Thus the local mass iteration obeys
\[
 \mu(E_{\epsilon\rho}\cap B(z,L))
 \le \tfrac12\,\mu(E_{C_L\rho}\cap B(z,L+4\rho))
                      +C'\lambda (r/\rho)^d .
 \tag{4}
\]
For intermediate radii at most a fixed small multiple of r, all source test radii are ≤1 and all their enlarged projections remain in the graph domain: use the same enlarged sphere chart and constant-size margin from 107, choose the top scale sufficiently small compared to r, and note that the sum of geometric expansions is O(r). This choice is purely dimensional/graph-dependent.

Iterate (4) on thickness, with \(h_i=(C_L/\epsilon)^i h\), enlarged region radius increasing by 4h_i/ε, until the next thickness scale is a fixed small multiple of r. The last region is contained in one fixed O(r) encompassing ball D, of counting mass m; include this fixed enclosure in the local-block definition below. The contraction factor 1/2 supplies an exponent κ>0 for the first term. The additive terms sum to at most a constant times \(\lambda(r/h)^d\), since the size parameter h_i grows geometrically and the terms are weighted by 2^(−i). For h comparable to r the bound follows by the trivial mass≤m. Thus including a fixed O(h) edge enlargement (increase constants),
\[
 \mu(E_{C h}\cap Q^*)\le
        C'[m(h/r)^\kappa+\lambda (r/h)^d],
 \quad 0<h\le r.
 \tag{5}
\]
Here Q^* is the local chart with its required enlargement; all source chart/projection and block-margin conventions are those of 107. This is uniform for atomistic counting measures: fine cells may contain repeated coplanar labels, and their allowable additive mass is explicitly charged. Unlike an untruncated relative porosity claim, (5) does not require every small local ball to have large mass.

## 4. Actual sphere-band union with fine scale chosen from the mass ratio

Fix k≥C₀M, \(\eta=k/N\), R=1/η. Every k-heavy finite true ball trace can be replaced by an ordinary ball trace of exactly k labels contained in the original: first shrink preserving the included labels and making exterior signs strict, perturb the center avoiding pair-distance ties while retaining all strict signs, then shrink at this center to separate the k-th and (k+1)-st distances if needed. This uses distinctness of P, not any mass continuity. It is sufficient to hit all exact-k traces.

Partition the exact-k queries by radius bands [r,2r), with dyadic r=2^(−j), j≥1, plus a terminal band of all radii≥1. Take the same translated coarse chart lattice and fixed enlargement blocks used in 107/108: each occupied coarse cell Q has a fixed enlarged grid block T_Q containing every query trace of its band that hits Q, by the <4r distance between its member points. Use the deterministic **lattice-centered** encompassing ball \(D_Q=B(\xi_Q,C_d r)\) large enough for all local charts, strip cells and layer expansions in (5). Write \(m_Q=\mu(D_Q)\), \(z=m_Q/\eta\). If an exact-k ball hits Q then all those labels belong to D_Q, so z≥1. At terminal take r=1 and a single fixed encompassing block containing all P, m=1.

In each local chart and signed coordinate orientation, the lower physical sphere sheets are true graphs (104/107) with Hessian ≤C/r. Their infimum f is the common Lipschitz semiconcave envelope. With fine grid scale h, the geometric atlas chooses one actual member ball near the lower envelope at each projected h-cell point. Its members cover all but an O(h) vertical strip around f. There are \(O((r/h)^{d-1})\) actual representatives and residual grid cells in the block (the number of charts/orientations is fixed); if a member contains a whole chart choose it and skip the envelope there. The true aggregate counting mass of the residual cells is bounded by (5), because they are contained in the fixed enlarged layer. Sphere radii are unrestricted above r; gradient and Hessian estimates are uniform. These are actual physical ball union statements.

Choose
\[
 h=r z^{-1/(2d)}.
\]
Each chosen original exact-k ball has mass η, and the atlas selects at most \(C z^{(d-1)/(2d)}\le C\sqrt z\) such balls. The strip bound is
\[
 C[m_Qz^{-\kappa/(2d)}+\lambda \sqrt z].
\]
Since \(\lambda=M/N\le\eta\), the additive term ≤\(\eta\sqrt z=m_Q z^{-1/2}\). Thus for the union U_Q of all exact-k band-ball traces hitting Q,
\[
 \mu(U_Q)\le C m_Q z^{-\omega},
 \qquad \omega=\min\{1/2,\kappa/(2d)\}>0.
 \tag{6}
\]
Also μ(U_Q)≤m_Q by containment. The ordinary finite VC strong-net theorem on its actual labels, at threshold k, yields cost
\[
 C R m_Q\,z^{-\omega}(1+\ln z),
 \tag{7}
\]
which may be taken zero if no exact-k member exists. The same reasoning applies to the unbounded terminal band, since the atlas needs only the lower query radius r=1 and the support remains in the fixed block.

## 5. Approximate reverse doubling and quantile-shell averaging with atomic jumps

From (1), applying a hyperplane through the support center and choosing a fixed \(\epsilon_1>0\) with \(A\epsilon_1^\alpha\le1/4\), one obtains
\[
 \mu(B(x,\epsilon_1 r))\le \tfrac14\mu(B(x,r))+\lambda,
 \quad x\in P,\ 0<r\le1 .
 \tag{8}
\]
Choose a fixed dyadic integer factor \(L_1\) with \(1/L_1\le\epsilon_1\), and \(L=2L_1^2\). We adapt the exact mass-shell argument of 108 **without** assuming sphere-nullity of μ.

Fix a support label x, mass ratio bucket v≥0 (only z≥1 matters), put \(p=2^v/R=2^v\eta\) with p≤1, and let
\[
 a=a(x,p)=\inf\{r>0:\mu(B(x,r))\ge p\}.
\]
Because p≥η and k≥C₀M≥2, p>1/N, so a>0 on the distinct stock. The function may jump at a, so we use only \(\mu(B(x,2a))\ge p\), valid by monotonicity and the definition of infimum (every radius strictly greater than a has mass at least p). If La≤1, apply (8) twice at radii \(2 L_1 a\) and \(2L_1^2 a\). Since p≥η≥C₀λ and C₀≥4 may be chosen, these two applications give first a mass≥\(4(p-\lambda)\ge3p\) and then ≥\(4(3p-\lambda)\ge 11p\ge4p\). Thus
\[
 La\le1 \Longrightarrow \mu(B(x,La))\ge4p .
 \tag{9}
\]
If 4p>1 this merely forces the alternative La>1.

At each dyadic radius-band scale r randomly shift its coarse lattice uniformly in a fundamental cell; all D_Q center locations are fixed geometric lattice points given the shift, not adaptive support witnesses. Consider incidences x∈D_Q with \(p\le m_Q<2p\). Such a containing D_Q is inside \(B(x,2C_d r)\), hence r≥a/(2C_d). If La≤1, (9) implies x is within La of the boundary of D_Q, because otherwise the actual **open** \(B(x,La)\) is contained in D_Q even at the equality case and m_Q≥4p contradicts m_Q<2p. If La>1 then r>a/(2C_d) >1/(2C_dL), so there are only a fixed number of dyadic r≤1.

In the former case, uniform lattice shift gives expected number of such incidences at given scale r at most \(C_d\min(1,La/r)\) by counting **all** lattice centers in the inner shell of radius C_dr and thickness La, not only occupied/selected ones. Sum over dyadic \(r\ge a/(2C_d)\), as in 108, giving uniform O(1) per x and mass bucket. In the latter case bounded overlap per scale and the fixed number of scales give the same conclusion. The bound is independent of p,x,N,k and remains valid if upper dyadic ranges have been cut off. This argument uses only approximate reverse doubling at masses ≥p≫λ and a strictly-larger-than-first-radius quantile (2a); it never treats atomic jumps as continuous.

Let \(W(z)=\mathbf1_{z\ge1} z^{-\omega}(1+\ln z)\). Its dyadic upper envelopes for v≥0 are summable. Since \(m_Q=\int\mathbf1_{D_Q}(x)d\mu(x)\), Tonelli and the uniform incidence expectation imply
\[
 \mathbb E\sum_{r,Q}m_Q W(Rm_Q)\le C_{d,A,\alpha}.
 \tag{10}
\]
Here the coarse shifts may be chosen independently but this is unnecessary, only their uniform marginals are used. The terminal one block adds a bounded value \(W(R)\). Choose a deterministic set of shifts attaining a sum no larger than a fixed constant multiple of (10). No actual probability statement about the original stock P or its locations is assumed; this is an existence averaging argument on auxiliary shifted grids. All member-radius geometries and their traces are unchanged by the choice of shifts.

## 6. Conclusion

Take the local actual-label strong nets (7) for the exact-k family of every occupied band cell where z≥1. At the terminal use the analogous one-block net for radii≥1. The number of possibly active physical bands is finite for k≥2 on a distinct stock (any ball containing two labels has radius at least half the minimum pair separation), though the uniform sum (10) also allows the whole infinite dyadic inventory with inactive zero costs. Every exact-k trace hits some assigned occupied cell and all of its labels are in that block, so the union of these nets hits every actual exact-k ball. Its cardinality is at most \(CR\sum m_Q W(z_Q)\le C'R\) by (10). It hits every original k-heavy ball by the exact subtrace reduction. This proves (2) for C₀ large enough (in particular k≥4M and k≥2), with constants uniform across all N,k and finite data coordinates.

Thus a positive full-log finite hard bank needs a genuine truncated **mass** concentration anomaly near an affine hyperplane, after allowing any fixed absolute-decay exponent/constant and a subcritical additive count. This is not an equivalence: a mass collapse can be benign (any planar stock has simple disk nets, for instance). The theorem does not exclude arbitrary short-bit stocks, and it does not make an assumption on their unknown doubling. It supplies a stronger checkable geometric mechanism than merely observing concentrated individual query directions. The conjectural scenery atomicity budget and stationary self-affine principle remain independent discovery-track statements, not consequences of this finite upper.
