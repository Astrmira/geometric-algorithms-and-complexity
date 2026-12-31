# Arbitrary dimension: sharp 2d actual comparison certificates for full common-line sphere retargeting

This is an independent, all-dimensional strengthening of the full 3D line-direction retargeting theorem. The dimension-d statement is an exact geometric feasibility/obstruction theorem for a finite column of ordinary real balls; its sharpness is realized by ordinary spheres with integer stocks in every dimension d≥2. The C2 prescribed-table lower remains open; this result clarifies the genuine local degeneracy obstacles and does not equate them with a particular global incidence lower.

## 1. General upper theorem by successive actual geometric eliminations

Let d≥2, and let a finite physical stock P⊂R^d carry a finite column of actual open or closed balls with nonempty proper traces and with original centers c_s on one common line (the original collinearity is useful for perturbation interpretation but not necessary for the fixed-target certificate itself). Given any desired real nonzero common direction v, choose a coordinate j with v_j≠0 and normalize v_j=1. A line of that direction consists of points o+Δ+µ v, with Δ_j=0, common transverse offset Δ∈R^(d−1), and arbitrary real longitudinal µ. Each new ball center may choose its own µ_s and squared radius.

For every actual comparison i=(s,p,q), with p inside s, q outside s, define
   a_i=2π(q−p)∈R^(d−1),  b_i(v)=2v·(q−p),
   C_i=||q−o||²−||p−o||²,
where π drops coordinate j. Exact squared-distance expansion gives full feasibility iff
                      a_i·Δ+b_i(v) µ_s<C_i                   (1)
for all physical comparisons; if feasible each ball can take the true positive square radius between its maximal inside and minimal outside distance squares. No other restrictions are imposed on new µ_s, Δ, or radii.

Eliminate each scalar µ_s independently using its strict lower/upper bounds, exactly as in the 3D predecessor. Each eliminated inequality in Δ either is one direct comparison with b_i=0, or is a positive combination of two same-ball comparisons with opposite b_i(v) signs, whose combined longitudinal coefficient is zero. These eliminated inequalities are all necessary and sufficient for existence of all the µ_s once Δ is fixed.

The remaining strict linear system in Δ∈R^(d−1) is infeasible iff it admits a positive balance of at most d eliminated inequalities. This is the fixed-dimensional strict Farkas alternative: normalize nonnegative weights to sum one; a vertex of the balance polytope has positive support size at most d by the d equations (one normalization and d−1 transverse balances). Each eliminated row is from a single ball and contains up to two original comparisons, so after expansion there are **at most 2d actual original comparisons involving at most d original balls**, with positive weights w satisfying
             Σ_i w_i a_i=0,
             Σ_{i from s} w_i b_i(v)=0 for each involved s,
             Σ_i w_i C_i≤0.                                  (2)
Conversely (2) directly rules out (1) by taking the positive combination. This yields both a sharp-support candidate and the familiar line-transversal Helly upper of d original convex center cells for each fixed target direction, but with an explicit bounded number of actual point-pair comparisons from those cells.

If the original centers are c_s=o+λ_s v_t in the same normalization, define their original genuine gaps g_i=||q-c_s||²−||p-c_s||²>0. With
             G=Σ_i w_i g_i>0,  L_v=Σ_i λ_s w_i a_i,
the per-ball target balance gives
             G=Σ_i w_i C_i+L_v·(v−v_t)≤L_v·(v−v_t).
Thus the earlier 3D perturbation-gap certificate also generalizes exactly, with no approximation of any real ball sign.

## 2. Sharp actual geometric family in every dimension

Put k=d−1≥1, u=(1,...,1)∈R^k. Let normals n_i=e_i for i=1,...,k, n_d=−u, so Σ_i n_i=0. Choose h_i=i (i≤k), h_d=H=2d, and any integer longitudinal separation scale L≥100d². Use d local triples of actual integer physical points in R^k×R:
           p_i=(h_i u,L h_i),
           q_i^+=(h_i u+n_i,Lh_i+1),
           q_i^-=(h_i u+n_i,Lh_i−1).
They are all distinct, and there are 3d labels. Original sphere i has center p_i and squared radius 1/4. Its true trace is exactly the singleton {p_i}: its two local q's have squared distance ||n_i||²+1≥2, and other triples are longitudinally at least L−1 away. All original signs are strict, so the same result holds for open or closed balls. The d original centers lie on the one true line with direction
                         v_t=(u/L,1)
through o=0. Test the target vertical line direction v=(0,...,0,1); it is arbitrarily close to v_t as L→∞, with normalized chart difference exactly √k/L.

Write a candidate new common center line with transverse offset Δ∈R^k, so its center for sphere i is (Δ,µ_i). The inside point p_i and each local true outside q_i^± must satisfy the positive squared-distance gap. Expanding these two comparisons and adding them cancels µ_i, and necessitates
               n_i·Δ < h_i(n_i·u)+(||n_i||²+1)/2.           (3)
For i≤k this is Δ_i<i+1. The final sphere imposes
                    Σ_{i≤k} Δ_i > k H − d/2 .
Yet the first k give ΣΔ_i<k(k+1)/2+k. For d≥2,
      kH−d/2 −[k(k+1)/2+k]=(3/2)d²−3d+1≥1,
with H=2d. Thus no line of the true target direction admits all d physical sphere traces, however the new longitudinal center positions, common offset, and true radii are chosen.

## 3. Each proper ball subset is physically retargetable

If sphere d is omitted, choose Δ=0. Otherwise choose an omitted coordinate sphere j≤k and let Δ_j=kH, all other components zero. The relevant coordinate inequalities (3) are then strict wherever needed, and if sphere d is retained its sum inequality is strict as well. For every retained sphere i, choose µ_i=Lh_i. With this choice the plus and minus local original misses have equal positive new squared-distance gaps from their own inside point, precisely because their inequalities reduce to (3). This is a genuine new line of the desired vertical direction, not a collection of separately chosen center offsets.

For each retained sphere, its actual inside p_i is within lateral distance
                 ||Δ−h_i u||≤kH+H√k≤4d²
of the new center. Every label from another triple is longitudinally at least L−1>4d² away. Thus all these additional actual outside labels strictly exceed its inside squared distance regardless of lateral offset. Choose its new squared radius strictly between the actual inside distance square and the minimum actual outside distance square. This preserves its complete original singleton trace on the unchanged 3d real labels, not just its local two comparisons. Every maximal proper subset is feasible and hence so is every proper subset.

## 4. Sharp minimum and explicit positive certificate

Every actual comparison for any of the d original spheres has nonzero longitudinal coefficient b_i(v) because the singleton inside point p_i is at longitudinal level Lh_i, and each distinct outside point has a different level (other triple separation≥L−1, own q levels ±1). Any positive certificate of form (2) must involve all d spheres, since all proper subsets are feasible by §3. Per-ball longitudinal balance with a nonzero coefficient forces at least two distinct comparisons from each involved sphere. Thus any certificate needs at least 2d actual comparisons, and at least d original balls.

The matching physical certificate is explicit: for each i take precisely p_i versus q_i^+ and versus q_i^−, each with weight one. Per-ball b cancels ±2; Σa=4Σ_i n_i=0. Since o=0,
        Σ C =4 Σ_i h_i(n_i·u)+2 Σ_i(||n_i||²+1)
            =4[k(k+1)/2−kH]+2(3k+1) <0,
which is another form of the strict violation in (3). The original weighted gap is
                     G=2 Σ_i(||n_i||²+1)=6d−4>0,
and the angular lever vector is
                     L_v=4L Σ_i h_i n_i
                        =4L (1−H,2−H,...,k−H).
It verifies exactly G−ΣC=L_v·(v−v_t). For fixed d this is a genuinely Θ(1/L) critical original-gap-to-lever scale, at an arbitrarily small real direction displacement. Hence even when every proper ball subset remains retargetable, complete true signs can fail at an arbitrarily tiny near-parallel change. Neither fixed-λ limitations nor approximate geometry cause this obstruction.

The universal 2d upper and d-ball upper from §1 are simultaneously sharp for every dimension d≥2. For d=3 this gives a simple uniform nine-point sharp example complementing the independent seven-point example in the predecessor. We do not claim three times d is the minimal stock size, or that these singleton traces realize the unrelated full dyadic table. In particular choosing L large uses coordinate bits O(log L+log d); the tiny actual obstruction here is compatible with short precision at appropriate L, so it does not by itself prove the unrestricted C2 bit lower.

## 5. Exact independent replay

Run node check.js. The reference constructs actual integer-coordinate sphere columns in dimensions 2 through 16, using two explicit longitudinal scales in each dimension (the second 10^20 times the first). It checks every original sphere sign and every actual in/out longitudinal coefficient; it then replays the exact local positive certificate with the full true original gap and angular lever identities. For every maximal proper subset in each bank it physically constructs all the target-direction new centers, computes all actual inside and outside squared distances on the unchanged complete physical stock, and chooses a true midpoint squared radius. All retained actual memberships are verified exactly. This is not a small-angle numerical simulation; arbitrarily narrow directional differences in the family are kept rational exactly.
