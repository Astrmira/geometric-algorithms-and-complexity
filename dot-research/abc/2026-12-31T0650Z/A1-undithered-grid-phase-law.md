# A1: undithered deterministic physical-query grid quantization — rational resonance, irrational averaging, and tie-only phase spikes

## 1. Model
Work in quantizer coordinates (apply its fixed orthogonal frame to the original Euclidean sites/query). Let a finite fixed affine comparison arrangement partition R^d into open chambers, with feature labels fixed on chambers and on relatively open facets, including deterministic tie handling. This covers an entire exact path, terminal, or any feature of a terminating deterministic search from fixed start. A facet's tie feature need not match either incident open-chamber feature. Let X have a full-density positive-definite Gaussian f. The deterministic grid quantizer with spacing σ>0 and fixed or varying phase τ∈R^d / Z^d is
                  Q_{σ,τ}(X)=σ(round(X/σ+τ)−τ).
Each center c_k=σ(k−τ) owns the cube c_k+σ C, C=[−1/2,1/2]^d, up to null cell boundaries.
Write L(σ,τ)=Pr[feature(X)≠feature(Q(X))].
This is query-only rounding, not subtractive dither: its error is deterministic and depends on X. The earlier A1 dither risk/lattice notes do not furnish its phase law.

For each open codimension-one comparison facet F on plane H={x:n·x=b}, n unit, let labels of its two open sides be ℓ_−,ℓ_+, and tie label on F be ℓ_0. Define a_F=1[ℓ_−≠ℓ_+] and η_F=(1[ℓ_−≠ℓ_0]+1[ℓ_+≠ℓ_0])/2. Put U uniform on C and
w_n(s)=Pr[n·U>|s|], s∈R.
This is an even continuous compactly supported function, supported in |s|≤||n||_1/2, including w_n(0)=1/2 since n≠0 and the projection has no atom. Define the true facet cell kernel
A_F(s)=a_F w_n(s) if s≠0, and A_F(0)=η_F.
This treats inactive open-side facets too: their contribution is zero except potentially a spike at an exactly tied quantizer center.

## 2. The phase-law theorem
Classify each normal **relative to the quantizer axes**. If n is proportional to a nonzero integer vector, choose its primitive integer representative m with n=m/||m|| (read sign consistently with b). Set
ρ_F(σ,τ)=m·τ+||m|| b/σ mod 1,
v_m(t)=Pr[m·U>|t|],
C_F(ρ)= [a_F∑_{j∈Z} v_m(j−ρ) + 1[ρ∈Z](η_F−a_F/2)] / ||m||.       (1)
The sum is finite for each phase (compact support). Otherwise call the normal irrational; set
                  C_F= a_F E|n·U|.                                (2)

**Theorem.** With surface weight S_F=∫_F f dS,
L(σ,τ)=σ∑_{rational F} S_F C_F(ρ_F(σ,τ))
       +σ∑_{irrational F} S_F C_F +o(σ).
The remainder is uniform in τ (even a σ-dependent arbitrary shift) for this fixed finite arrangement and Gaussian base. Individual rational contributions have O(σ²) error, and if all normals rational the total remainder improves to O(σ²). For each fixed irrational direction the leading constant is exactly the dithered value, with no uniform rate asserted across varying directions or near resonances. Averaging (1) over uniform phase ρ mod1 gives a_F E|n·U| since the isolated tie spike has zero measure and the integral of the tail-sum is the ordinary integral of v_m. Thus deterministic rational quantization can be highly phase-sensitive even when its dither average agrees.

## 3. Exact reduction to single-facet lattice sums
Project a center c_k onto H at p_k, and put s_k=(n·c_k−b)/σ=n·(k−τ)−b/σ. In a cube meeting just one comparison hyperplane, if s_k≠0 the center is in one open side; the fraction of cube points across to the other side is w_n(s_k) by symmetry. If s_k=0, half the cube is on each side and its true label is ℓ_0, giving exactly η_F. If both side labels agree, crossing alone causes no change.

The only geometric exception consists of cells meeting two or more comparison planes, including centers/projections lying on multiple planes or on a facet boundary. For sufficiently small σ, distinct parallel planes cannot both be near such a cell; all other exceptional cells lie in the simultaneous O(σ) residual slabs of two independent hyperplanes. Both the actual Gaussian mass of these cells and the total mass obtained by weighting their cube volumes by f(p_k) are O(σ²). To see this, all cells project within O(σ) in each of the two normal residuals, so compare to a Gaussian envelope exp(−c|x|²) on slightly enlarged slabs, whose two-dimensional marginal density is bounded. Finitely many pairs give the bound, uniformly in the grid shift.

For all remaining relevant cells, the projection p_k lies in a unique facet F and all nonincident signs coincide between p_k, center and any point of the cell. Replacing f(x) in that cell by f(p_k) changes its contribution by at most O(σ) times its volume times a Gaussian-polynomial envelope at p_k (uniform gradient estimate for O(σ) shifts). The total cell-volume weight of this envelope over all centers within O(σ) of a plane is O(σ): cubes are disjoint and comparing the envelope at p_k to a Gaussian envelope on the cube gives integral over a width-O(σ) tube. Thus density replacement error is O(σ²). These estimates are unchanged for zero-offset centers, unbounded faces, or inactive facets. We obtain
 L(σ,τ)=σ^d ∑_F∑_{k:p_k∈F} f(p_k) A_F(s_k)+O(σ²).              (3)

## 4. Rational normal: resonant phase and uniform error
The primitive integer vector m makes m·Z^d=Z. For each integer layer j=m·k, its integer points form one translate of the tangential lattice Λ={k∈Z^d:m·k=0}, spanning n^⊥, of covolume ||m||. To verify the covolume, choose integer k_* with m·k_*=1 (primitive Bezout). A basis of Λ together with k_* is a Z^d basis, full volume one. Its normal altitude is |n·k_*|=1/||m||, so the tangential base volume is ||m||. Dimension one is the trivial zero-dimensional tangential lattice with primitive |m|=1.

Projection p_k of one j-layer onto H is some translate of σΛ in H. Uniformly in that translation, its Riemann sum satisfies
 σ^{d−1}∑_{k:m·k=j,p_k∈F} f(p_k)
      = (1/||m||)∫_F f dS+O(σ).
Use fundamental parallelepipeds of diameter O(σ), the Gaussian gradient envelope on cells entirely inside/outside the polyhedral open facet, and O(σ) relative-boundary tube mass for cells meeting one of the finitely many lower-dimensional boundary hyperplanes in H. This proves the O(σ) error even on unbounded facets and for all lattice translations.

For this layer the scalar center offset in m units is j−m·τ−||m||b/σ. Only a fixed number O(1+||m||_1) of j contribute because A_F is compactly supported. Thus multiply (3) by the layer Riemann sum and substitute the scalar kernel. If ρ is an integer exactly one layer is tied, where value is η rather than a_F/2. This gives (1) with O(σ²) contribution, including discontinuous tie-phase spikes.

## 5. Irrational normal: Poisson averaging uniform in phase
Write P_T for orthogonal projection onto n^⊥, p0=b n, θ=τ+(b/σ)n and tangential function g(y)=f(p0+y)1[p0+y∈F]. Then the scaled sum in (3) is
 σ^{d−1}∑_{k∈Z^d} g(σ P_T(k−θ)) A_F(n·(k−θ)).
First consider nonnegative Schwartz g and Schwartz scalar a instead of A_F. Orthogonal-coordinate scaling followed by Poisson summation gives the exact identity
 σ^{d−1}∑_k g(σ P_T(k−θ)) a(n·(k−θ))
 = ∑_{l∈Z^d} exp(−2π i l·θ) ĝ(P_T l/σ) â(n·l),
with the usual Fourier convention (phase sign irrelevant to the limit). Irrationality means P_T l≠0 for every nonzero integer l; hence each nonzero term tends to zero as σ↓0. Uniformly σ≤1, the absolute product is bounded by a summable const (1+|l|)^−N for any N>d, using rapid decay in both orthogonal coordinates. Dominated convergence of this series gives uniformity over arbitrary θ, in particular the moving b/σ phase. Only l=0 survives, giving (∫g)(∫a).

For the actual polyhedral-facet g, use nonnegative Schwartz lower/upper sandwiches with integral difference arbitrarily small. For example smooth the finitely many inequalities defining the relatively open facet by inner/outer smooth cutoff ramps, then multiply by the Gaussian tangential density; boundaries have measure zero and derivatives bounded, giving Schwartz envelopes and dominated convergence in L1. Likewise a_F w_n is compact and continuous, and the single point tie alteration can be sandwiched by smooth nonnegative functions with arbitrarily small extra/lost integral, using a small bump and lower cutoff near zero. For an inactive facet with only spike, the lower is zero and the upper is a shrinking bump. These sandwiches hold pointwise, so the nonnegative lattice sums squeeze to the same uniform limit. The tie point has zero integral. Finally ∫ w_n(s)ds=E|n·U| by symmetry/tail integration, proving (2).

This argument also explains why there is no uniform speed across all irrational normals: an arbitrarily close rational direction can make an integer frequency almost resonant. For any fixed irrational n the conclusion and uniform phase convergence are valid.

## 6. Explicit phase oscillation in actual navigation
For axis normal m=(1,0), v_m(t)=(1/2−|t|)_+, so ordinary active coefficient C(ρ)=1/2−dist(ρ,Z) (between 0 and 1/2). At boundary-aligned half-phase it is zero; at center-aligned phase it is 1/2, and dither average 1/4. For diagonal m=(1,1), tail is (1−|t|)²/2 on |t|≤1, so C(ρ)=[(1−ρ)²+ρ²]/(2√2), 0≤ρ≤1, with range [1/(4√2),1/(2√2)] and dither average 1/(3√2).

**True planar two-decision path.** Take s=(0,0), a=(2,0), b=(2,2), path s-a-b, fixed start s, strict improvement. All database-target rows navigable (length 2 edges versus 2√2 endpoints). Terminal is s for x≤1, a for x>1,y≤1, b for both >1; at equality strict descent stops or retains the current site. Use independent standard Gaussian base coordinates and phase τ=0. At σ=1/(k+1/2), k positive integer, both thresholds x=1,y=1 are quantizer cell faces; all true comparisons are preserved up to null boundaries, so L=0 exactly. At σ=1/k they are grid centers: threshold sign after rounding is positive only above 1+σ/2. The exact terminal disagreement probability is
L(σ,0)=[Φ(1+σ/2)−Φ(1)] [1+Pr(X_1>1+σ/2)].
This follows from disjoint events x∈(1,1+σ/2] (any y), and x>1+σ/2 with y∈(1,1+σ/2]. Therefore L/σ→φ(1)(1+Pr(X_1>1))/2 >0 along the integer subsequence, while identically zero along the half-integer one. This is an actual two-dimensional greedy path, not an independent per-comparison error calculation. Exact Gaussian interval replay brackets the positive limit around 0.14018032563.

Rotate the whole same strict graph by the fixed irrational-axis rotation with cos θ=1/√3, sin θ=√(2/3). Keep the unrotated quantizer grid and isotropic base Gaussian. Geometry and the two Gaussian facet weights are unchanged; both normals now irrational, with larger absolute unit coordinate sqrt(2/3). For both, E|n·U|=7 sqrt(2/3)/24 by the square-box formula. Consequently the leading deterministic ratio for this rotated path converges uniformly in grid phase to this projection moment times φ(1)(1+Pr(X_1>1)), about 0.066766441345. The irrational theorem applies to the true two-decision arrangement including its inactive half-line; this is not an assumption of fresh noise at each comparison.

## 7. Literal tie-only spike with no open-chamber feature loss
Take five sites s=(0,3), a=(−1,1), b=(1,1), c=(−1/2,0), d=(1/2,0). Graph: the last four form a clique, s has edges only to a,b. All ordered database-target rows are strictly served: clique uses direct edges, s→c/d moves to a or b strictly closer, c/d→s moves to a/b strictly closer, and all other rows direct. This is independently verified exactly.
Start at s, choose a over b for a tie, and d over c for a tie, always require strict distance improvement. Define feature B only for exact path (s,a,d), A otherwise. For x<0, any improving d at a is worse than c, so cannot have this path; for x>0, s cannot choose a over closer b. At x=0, s→a iff y<7/4, and c,d strictly improve at a iff y<7/8. When the latter holds they tie and d is selected; its other clique neighbors are no closer, so strict search stops. Thus B occurs exactly on x=0,y<7/8. Both open adjacent feature sides are A; B only on the tie facet. Under the continuous base and any continuous dither, B has probability zero. Under deterministic phase τ_x=0 the grid has a whole tied center column, and for independent standard Gaussian coordinates
L(σ,τ)=Pr(|X_1|<σ/2)·Pr(Q_{σ,τ_y}(X_2)<7/8)
       =σ φ(0) Φ(7/8)+o(σ).
For τ_x=1/2 no center has x=0 and L=0 identically. This is a genuine nonzero order-σ tie spike on an otherwise inactive feature facet, impossible under the adjacent-chamber continuous-noise model. An analogous general formula must retain η_F rather than arbitrarily choose a chamber label at exact centers.

## 8. Independent exact controls and files
- Rational phase kernels: 36 primitive planar integer normal banks and 26 phases per bank. Compute the tail by exact weighted-uniform truncated-power CDF, independently clip the physical unit square by m·u≥|j−ρ| and calculate polygon area. 18876 exact tail agreement checks, with explicit axis and diagonal extremal phases. 
- Literal first planar path: enumerate exact rational grid-center cells along both dimensions over a fixed rectangle [-2,3]², split them by threshold, combine actual terminal labels. 16 integer/half-phase banks, 1942 one-dimensional cells, exact mismatch area (σ/2)(7−σ/2) at integer spacing vs zero half-phase. Separately bracket the actual Gaussian probability formula through rigorous interval integration of exp Taylor, Machin π, square root and exponential bounds for seven integer k up to 1000, as well as the irrational rotated leading limit.
- Irrational strip control: in the quadratic field Q(√2), enumerate actual lattice offsets k+√2 j−ρ at four phases, N=100,1000,10000; use the exact piecewise-linear/quadratic tail for m=(1,√2)·U and exact integer square root for j√2 floor. 12 banks, 310800 actual offsets, 3 exact ties; the per-j average is rigorously enclosed near its uniform target 7√2/24 with respective errors <1/50,1/300,1/3000. Per unit tangential length divide by √3. This is an independent arithmetic strip control; general Gaussian-fragment convergence follows from Poisson proof, not from finite statistics.
- Literal tie-only navigation: 20 actual ordered-database strict rows, 3201 exact rational physical queries checking the path event iff x=0,y<7/8, 100492 actual rounded grid centers in 16 zero/half-phase banks, exact uniform-box mismatch area agreeing with full tied-column formula. The independent path routine uses the stated priority only among strictly improving tied neighbors.
All replay decisions on geometry, arithmetic phase and inequalities are exact or rigorous rational/interval. No arbitrary fixed-direction uniform numeric convergence rate is assumed.

Files: A1-undithered-grid-phase-law-replay.js and -data.json (phase kernels, first path cells and irrational strips), A1-undithered-grid-Gaussian-replay.js and -data.json (Gaussian interval formula), A1-undithered-tie-only-path-replay.js and -data.json (tie spike actual path).
