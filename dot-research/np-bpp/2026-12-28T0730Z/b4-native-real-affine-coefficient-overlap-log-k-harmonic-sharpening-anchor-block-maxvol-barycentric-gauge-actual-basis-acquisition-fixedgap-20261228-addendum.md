# Real-affine coefficient overlap: size-local harmonic rounding and verified actual anchor gauges

2026-12-28. Pure finite mathematical addendum. The parent proof is
`b4-native-actual-real-affine-coefficient-overlap-weighted-column-graph-spreading-metric-LP-deterministic-harmonic-block-partition-acquisition-local-interval-legal-D16HLP-fixedgap-loggirth-connector-20261228-proof.md`.
Only its radius range and a separate basis-acquisition step are improved here. No general favorable metric value, small block, exact-rank cover, or complexity inclusion is claimed. All controls are fixed analytical/synthetic positive cubic inventories, not saved-stock retuning. Exact rational arithmetic throughout.

## 1. A size-local harmonic factor

Let d actual free Boolean coordinate axes parameterize a verified real solution chart x=a+Ny of actual ternary exact-one row equations (a true solution must have free coordinates in {0,1}). Let w_uv≥0 be its real coefficient-overlap graph weights. For a readout i with absolute coefficient mass M_i>0 and incidence multiplicity d_i, the contribution of distinct coordinates u,v is d_i |N_iu N_iv|/M_i. Constants contribute nothing. The prior proof establishes for any partition, with readout primary block of maximum absolute mass, the cancellation-payment bound

D ≤ 2∑_r β_r ≤ 2∑_i d_i τ_i ≤ 4 Cut,

where τ_i is mass outside its primary block, β_r is the actual row error bound with both local tolerance and omitted-coordinate half-width equal to τ_i/2, and D is the legal parity-defect count after exact physical backfill and the proved legal trim. This applies if each block's local interval constraints have a Boolean solution; a true exact solution implies local feasibility. All physical incidences count with actual multiplicity. For d=0 directly check the scalar chart; assume d≥1 below.

Use the same spreading semimetric LP, with 0≤ρ_uv≤1, symmetric, diagonal zero, triangle inequalities, and

∑_v (1−ρ_uv) ≤ k (all u).

Let Λ=∑_{u<v}w_uvρ_uv for its exact rational optimum, or the value of any certified feasible semimetric. The integral partition comparator with maximum size k is feasible by ρ_uv=0 for same block and 1 otherwise. For any fixed c>1 use radius R uniform in [0,1−1/c], and an independent uniform permutation of every coordinate as centers. Process every center in that order, including centers already assigned. Assign all currently unassigned vertices in its closed radius ball to its new block, skipping empty blocks. Each vertex is assigned at latest by its own center, even when R=0. Each ball has at most ck vertices because each member contributes at least 1/c to the center's spreading constraint. No lower radius cutoff is needed.

Fix an edge uv. For center z put a_z=min(ρ_zu,ρ_zv), b_z=max(ρ_zu,ρ_zv), so b_z−a_z≤ρ_uv. For fixed radius, the first center in A_R={z:a_z≤R} determines the cut: it cuts uv exactly if R<b_z. Hence conditional cut probability is ∑_{z∈A_R}1[R<b_z]/|A_R|. Order centers by nondecreasing a_z, breaking ties consistently. Only those with a_z≤1−1/c can contribute. This is the union of the two radius-(1−1/c) balls, with size M≤min(d,2ck). For the j-th such center, |A_R|≥j whenever a_z≤R. Integrating over R gives

Pr[cut uv] ≤ (c/(c−1)) ρ_uv H_M.

Indeed each integration interval has length at most b_z−a_z, and the radius interval length is (c−1)/c. Thus the expected cut is at most (c/(c−1)) H_min(d,floor(2ck)) Λ. No independence across edges is needed. In particular choose c=2:

**D ≤ 8 H_min(d,4k) Λ**, with blocks of size at most 2k. This improves 16H_d without requiring smaller LP value or new source assumptions.

The deterministic implementation is exact. All radius-center membership vectors are constant on each open interval between input distances in [0,1−1/c]. List nonempty intervals and evaluate the above finite edge-contribution expression for their rational midpoints. The weighted average is the integrated expectation, so select the best. Endpoint measure zero does not affect this conclusion. At that radius, fix the center permutation sequentially using conditional expectations. Edge endpoints both assigned have final known status; exactly one assigned implies irreversible cut; neither assigned means its first covering future center is uniformly random among remaining eligible centers, since any used covering center would already have assigned an endpoint. For each possible next center recompute this rational expectation and take the smallest. The candidate average equals the previous expectation, so no increase. This is polynomial arithmetic with polynomial bit sizes: each probability has integer denominator ≤d, sums over polynomially many input rationals and such denominators. Local enumeration O(2^{2k}) and actual legal trim are unchanged. P for k=O(log input), QP for k=O(log² input), under measured LP/payment hypotheses only.

## 2. A mechanically acquired basis from actual anchor blocks

The graph value depends on the actual free basis. This is useful but also requires caution: an ill-conditioned basis of actual readouts can make a genuinely weak interaction look large.

Let V* be the full real dual of the verified real affine chart after safe fixed pins. Use rational homogeneous normals n_i in it; offsets remain the original affine offsets and do not enter the gauge. Suppose a mechanically selected bank H of actual nonzero material normals spans V*. Compute its linear matroid direct-sum components exactly (a Gaussian basis and fundamental support unions suffice). Require the verified decomposition V*=⊕_B W_B, W_B=span(H_B), with d_B=dim W_B≤k. No hidden partition is used. If the condition fails, reject this bank. The statement below works for any verified actual anchor bank and its direct-sum splitting, whether or not it comes from a threshold sweep. All actual readouts n_i, including those outside H, decompose uniquely as sum n_iB.

For each block define the intrinsic absolute-convex gauge

γ_B(v)=min{∑_{h∈H_B}|α_h| : ∑ α_h h=v}.

It is a rational LP with variables split into nonnegative positive/negative parts; H_B spans W_B, so finite. It is zero exactly at zero. Choose a basis from actual H_B. Repeatedly swap an anchor into coordinate position j if the magnitude of its j-th existing basis coefficient exceeds 2. This multiplies the absolute basis determinant by more than 2, by multilinearity. It preserves independence and uses only actual material coordinates. In an exact rational reference representation for W_B, scale the finitely many anchors with a common positive denominator, to integral vectors; determinants of independent subsets are nonzero integers. Their upper bound by Hadamard is 2^{poly(input)}. Thus at most polynomially many swaps, all tested by exact Gaussian elimination. Termination yields every anchor's coefficient on every basis coordinate at most 2 in magnitude. This is the standard elementary approximate max-volume / barycentric-spanner argument; no new general basis algorithm is claimed.

The union of these bases spans exactly the full chart dual. Use the corresponding actual affine material values as free Boolean coordinates, with new affine offsets computed by the exact invertible map; no arbitrary continuous-coordinate Boolean assumption. Given n_iB, the coefficient vector in this basis satisfies

γ_B(n_iB) ≤ ||coeff_B(n_iB)||_1 ≤ 2 d_B γ_B(n_iB).

Left inequality uses the basis representation in the gauge LP; right uses any optimal anchor representation and the componentwise ≤2 bound. Choose each readout i's primary block B_i of largest γ_B(n_iB) (constants choose arbitrarily). Define the actual incidence-weighted cross-gauge mass

Γ(H)=∑_i d_i ∑_{B≠B_i} γ_B(n_iB).

The actual absolute coefficient mass outside B_i is at most 2k times its cross-gauge mass. Consequently the original equal-tolerance approximation and actual row-cancellation argument yield

D ≤ 2∑_i d_i τ_i ≤ 4k Γ(H).

Proof uses actual local solution of all primary-block interval conditions with tolerance τ_i/2. A true exact word lies in every interval menu and hence witnesses each local subproblem. Local search O(2^k), real-affine extension from actual free bits, integer row error certificate, physical backfill and legal trim are exactly the mother proof. A failed local interval subproblem rules out a true exact word, if the chart is verified necessary; a large Γ or large actual D is UNKNOWN for the fixed-gap promise. If Γ is small enough, returned legal D can be checked against the promised threshold. The anchor gauge is an acquired certificate, not a promise that an arbitrary chart admits a favorable H. One-dimensional anchors can instead choose the exact largest-magnitude anchor and improve 2d_B to 1.

## 3. Fixed exact controls and strict basis sensitivity

The earlier fixed connector carrier has u blocks of m=3 Boolean clique vertices and u−1 pair connectors, with one private auxiliary per pair. Its true source rows are (x_i,x_j,z_ij), z_ij=1−x_i−x_j, and the ordinary 21× clone/cloud completion gives proper cubic physical inventories. For u=2,4,10, use the mean of cyclically shifted size-3 integral partition metrics; these are certified feasible metrics, not asserted optimal. Exact midpoint integration, conditional order selection, local allzero core state and actual physical row verification are replayed in the sibling JS/results. k=3 in all three.

u | d | Λ | integrated expected cut | selected actual cut | physical N | legal D
2 | 6 | 11/2 | 93/10 | 3/2 | 147 | 3
4 | 12 | 25/2 | 201/10 | 9/2 | 315 | 9
10 | 30 | 67/2 | 105/2 | 27/2 | 819 | 27

The harmonic factors are H_6=49/20, H_12=86021/27720, H_12 respectively. The u=2 selected-radius result is independently checked across all 720 center permutations, mean 69/10. Actual W=48,102,264 respectively, and all nonexact physical rows are count-zero. This is a fixed constructive control; the bound 8HΛ is conservative.

For basis sensitivity import the actual positive six-row-per-stage factor-three attenuation carrier from the existing factor3 note. Before target-safe pins, its real chart has central x and t=(1−x)/3^h, and m cross rows (t,y_j,z_j) with z_j=1−y_j−t. The central real homogeneous direction has actual anchors x and t. The other blocks have actual y_j,z_j projections (one axis each); use the fixed central/individual-leaf splitting. Let α=3^{-h}. If t is the actual central basis variable, an individual cross z_j has coefficients (−1,−1), total mass 2, off-primary mass 1 and coefficient-graph weight 1/2 per unit incidence. Replacing t with x gives (α,−1), total mass 1+α, off-primary mass α and coefficient-graph weight α/(1+α)=1/(3^h+1). The swap has determinant gain 3^h; it is exactly accepted by the above algorithm. A rank-one maximum-magnitude central anchor x realizes intrinsic cross-gauge α on z_j, irrespective of how that direction was originally parameterized. Multiplicities only scale both weights. The ratio (3^h+1)/2 is unbounded even for this fixed singleton block partition. Examples h=2,3,6: gain 9,27,729; cut 1/10,1/28,1/730 versus 1/2. These are exact coefficients on the previously proved actual carrier, not newly optimized raw inventories or a comparison against the globally best partition. The strict conclusion is basis sensitivity and its mechanical fix under verified anchor coverage, not a solver lower bound or generic small gauge.

## Scope

The improved radius factor depends logarithmically on the permitted block size rather than the whole chart. Intrinsic gauges compare different bases in a verified direct-sum anchor bank, and mechanically replace any bad basis by a bounded-coefficient actual basis. Neither provides the missing assertion that a favorable bank or metric exists on every high-girth YES input. The source near-word promise remains conditional on measured payment and local interval feasibility; in particular an exact NO result on a near-NO instance is not a fixed-gap NO certificate.
