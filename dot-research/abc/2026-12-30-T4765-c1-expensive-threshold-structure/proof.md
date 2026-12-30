# Expensive free-3D thresholds force a large bank of true shallow, locally near-circular ball traces

This is a bridge from the new global cone-budget C2 structure to the actual C1 simultaneous-window problem. It applies to any original finite stock in R³ without metric precision limits. It is a necessary condition on every genuinely costly threshold, not a proof that such near-circular banks are impossible across all scales.

## 1. Statement

Fix constants 0<alpha<beta<1, gamma>0, and 0<epsilon<rho≤1/2. There exist constants B>1, delta>0, c>0, C and N0 depending only on these constants with the following property. For N≥N0, any distinct N-stock P⊂R³ and integer r∈[N^alpha,N^beta], put R=N/r. Suppose

    tau_r(P) ≥ gamma R ln R

for ordinary open balls. Then there is a bank of at least (1/2)R^(1+c) distinct actual ball traces F in this **same stock** with

    r≤|F|<B r,       |F∩F'|<delta r for distinct bank traces.

Let eta=R^(−c/8), and choose one actual ball for each trace. For every bank trace F, after losing at most epsilon r labels, its genuine original labels lie simultaneously

* within C eta times diam(F) of some real plane H;
* at true inward distance at most C eta times diam(F) from the actual boundary sphere of that row's chosen ball;
* within C sqrt(eta) times diam(F) of the **actual cutting circle**, namely that sphere intersected with H, if nonempty; in the disjoint-plane case they are within the same-sized cluster about the center's projection on H.

Moreover this conclusion localizes to every cell in the 27 adjacent dyadic grids used in the global cone-budget theorem: whenever F has at least rho r original labels in that cell, all but epsilon r of its local hits satisfy the same relative plane and cutting-circle/point conditions with cell side L in place of diam(F). The physical sphere-depth bound in such a cell is C sqrt(eta)L in general, and C eta L if the actual sphere radius≥a fixed positive fraction of L (constant depending on that fraction). The whole-row conclusion already has the linear depth bound independent of radius because a containing cell can be chosen at L≤6 diam(F).

The constants may be small and the thickness power is not uniform in gamma or epsilon. The statement is meaningful throughout the fixed polynomial window; no conclusion is made here about the small-r critical band or a fixed nonvanishing deletion substantially larger than epsilon r.

## 2. An expensive threshold needs polynomially many small-overlap representatives

Standard strong ε-net bounds for balls (VC dimension bounded by five, using their homogeneous paraboloid lift) give an upper C0 (R/B)(1+ln(R/B)) to hit all traces of size at least Br, with the obvious interpretation if Br>N. Choose B sufficiently large depending on gamma. For large R their contribution is at most (gamma/2)R ln R. The net cost of the band

    r≤|F|<Br

is therefore at least (gamma/2)R ln R, since the union of nets for that band and all larger traces hits everything at threshold r.

Choose a maximal family of distinct band traces F_i with pairwise intersections <delta r, where delta is a small fixed number, to be chosen below depending only on rho,epsilon. Let M be its cardinality. Every band trace overlaps some representative in at least delta r actual labels. We prove the following elementary packing-to-net inequality:

    tau_band ≤ C_{delta,B} R(1+ln_+(M/R)).                 (1)

For each representative F_i, the family of intersections of band traces with F_i has the same bounded VC dimension. A constant-sized strong net in F_i hits every such intersection of size ≥delta r, since |F_i|<Br and delta/B is fixed. Draw s global independent uniform labels with replacement. Conditional on m_i of those draws landing in F_i, they are uniform draws in F_i. A fixed-positive-fraction VC epsilon-net failure probability is at most C exp(−c0 m_i) for constants depending on delta/B and the VC dimension. To recall the elementary bound: adjoin an independent same-size ghost sample; a missed heavy set has probability at least 1/2 of containing at least half its expected ghost points for sufficiently large sample size. Conditional on the doubled sample, a trace with that many points has probability at most 2^(−Omega(m_i)) to lie entirely in the ghost group; there are at most polynomially many restricted traces by the VC growth bound. Absorb the polynomial and all small sample sizes into C. This proves the displayed exponential bound and also the existence of the constant-sized local repairs.

The unconditional probability of local failure is therefore at most

    C E[exp(−c0 m_i)]≤C exp(−c1 s/R),

because |F_i|/N≥1/R. If the global sample misses any band trace, choose a representative overlapping it by ≥delta r; that local sample fails the local net test. Repair every failed representative by its constant-sized local net. The global sample plus repairs then hits every band trace. Taking s=O(R(1+ln_+(M/R))) makes the expected number of failed representatives O(R), proving (1).

Comparison with the large band cost shows for large R that

    M ≥ R^(1+c)

for some c=c(gamma,B,delta)>0 (reduce c if necessary to be below one). All the representative traces are genuine actual ball traces, each of size in the desired band, with the required small intersection. Their total number is at most a fixed polynomial in N by the ball VC growth bound.

## 3. Thin the original stock (not the query family) to polylogarithmic row sizes

Choose

    delta ≤ min(rho,epsilon,1)/100,
    μ=C_s ln N,    p=μ/r,

where C_s is a sufficiently large fixed constant. Since r≥N^alpha, we have p<1 for large N. Independently retain each original label with probability p, obtaining a substock P' of size n'.

By elementary binomial tail bounds and a union bound over all the polynomially many representative rows and row pairs, there is probability tending to one for these simultaneous events:

* n'≤2μ R;
* μ/2≤|F_i∩P'|≤2B μ for every representative;
* |F_i∩F_j∩P'|≤s0=ceil(2delta μ) for every distinct pair.

Indeed the first mean is μR, row means lie between μ and Bμ, pair-overlap means are at most delta μ. Each required deviation has probability polynomially small in N with arbitrarily large exponent upon increasing C_s. This includes row pairs with zero or tiny overlap by comparison with a binomial of mean delta μ. In the stated parameter range all sampled rows have >5s0 hits, are distinct after restriction, and satisfy the exact low row-overlap hypothesis.

Apply the global cone-budget near-circle theorem and its true-plane/true-sphere-depth strengthening on P', with eta=R^(−c/8). That theorem removes at most

    O(n' eta^(−3)) = O(μ R^(1+3c/8)) = o(M)

rows and then gives the simultaneous relative cell structure for every remaining sampled row. Here μ=O(ln R) since r≤N^beta. In particular for large R at least M/2 rows survive. We must still justify lifting the geometric conclusion from the sample P' back to the original whole stock P; it is not automatic that uniformly thinning preserves an arbitrary query-dependent marker structure.

## 4. Uniform recovery of geometric concentration in the original traces

The 27 grids are fixed. Their compressed branching cells on the original P number O(N); all other cells with at least two stock labels descend to a branching cell of identical stock membership and no larger side. We may therefore take a further polynomial-count union bound over all pairs (representative F, original branching cell U). Whole-row statements can be handled by cells containing all hits of that row.

Choose C_s large enough to ensure two additional simultaneous events, also with probability tending to one:

(a) Whenever an original intersection F∩U has at least rho r labels, its sample contains at least rho μ/2 labels.

(b) For every such pair (or indeed every F,U) and every "bad" subset of F∩U defined by the union of the complements of a plane slab, an ordinary circle/line/point tube, and an upper bound on inward distance from the actual ball sphere, if that bad subset has at least epsilon r original labels then its sample contains at least epsilon μ/2.

We explain why (b), despite arbitrary real query-dependent parameters, has only polynomially many distinct tests on the given stock. Plane slabs and line/point tubes can be expressed by polynomial inequalities in p of bounded degree. For an arbitrary circle of center z, unit plane normal n and radius a≥0, distance to that circle has square

    ||p−z||²+a²−2a sqrt(||p−z||²−(n·(p−z))²).

For a distance threshold t, compare A=||p−z||²+a²−t² to the nonnegative radical. The distance is >t exactly when A>0 and A²>4a²(||p−z||²−(n·(p−z))²). Thus a Boolean combination of two polynomial inequalities of degree at most four in the physical coordinates suffices. True interior depth in a fixed actual row at threshold t is just membership in its smaller concentric sphere if t is less than the radius, otherwise the bad set is empty. Each family of bounded-degree polynomial inequalities induces only polynomially many label subsets on a finite stock: lift to its fixed number of monomial features and use the affine halfspace growth bound. Taking a bounded Boolean combination, and then intersecting with each fixed row and cell, keeps the total number polynomial in N. This includes all planes and circles produced after looking at the sample, all scales, and all arbitrary real parameters; no discretization of their coordinates or curvature is required.

Each fixed original bad set of size at least epsilon r has sample mean at least epsilon μ. The probability of dropping below epsilon μ/2 is at most exp(−epsilon μ/8). The same proof with rho applies to (a). A sufficiently large C_s absorbs all polynomial counting exponents, as well as the earlier row and row-pair events. Thus there is a single choice of P' meeting every needed event.

## 5. Transfer and actual full-stock bank

Fix such a P'. For a surviving representative F, every original branching cell U with ≥rho r of its hits has at least rho μ/2 sampled hits, exceeding 5s0. Hence the global multiscale theorem applies to that exact cell in the sample (if it is nonbranching there, descend to a sampled branching cell of the same sampled membership and no larger side). It gives all but at most 5s0 of those sampled hits within the stated plane slab, actual cutting-circle or point-cluster tube, and actual boundary depth bound at relative side L. All three properties hold on the **same** retained sampled subset by the accompanying true-sphere and plane-depth theorem.

Use the union of the complements of these three particular geometric tests as the original bad set inside F∩U. It has at most 5s0 sampled labels, which is less than epsilon μ/2 because delta was chosen small and μ is large. By event (b) its original bad size is necessarily <epsilon r. The claimed full-stock cell conclusion follows. For any original nonbranching cell with ≥rho r hits descend in the original compressed grid to one with identical original membership and no larger side, which extends this conclusion to every relevant cell.

For the entire row F choose any adjacent-grid cell containing all its actual original hits and with L≤6 diam(F). Descend if needed to a branching original cell. It is a relevant cell and provides the full-row plane and circle tube bounds with L replaced by O(diam(F)). Its actual row ball radius is at least diam(F)/2 and hence at least L/12. The strengthened full-cell physical depth theorem therefore gives the linear C eta L bound on the **true** inward depth already in the sample, which event (b) transfers to all but epsilon r original labels simultaneously with the other conditions. The radius and diameter used here belong to the original ball and original row, not merely the sampled hits. This proves all statements in Section 1.

All surviving actual full-stock rows keep their original size and pairwise intersection bounds, and number at least M/2≥(1/2)R^(1+c). The proof is existential at any one r. If a single stock is expensive throughout a polynomial window, apply the theorem separately to every r; the resulting near-circular banks may differ, but they all consist of actual ranges on that very same stock. No union of separate physical stocks is introduced.

## 6. Scope and replay

The theorem gives a geometric **necessary** condition for the full-log strong-net lower at each threshold, even in unrestricted point precision. It excludes obtaining such a lower solely from genuinely thick or widely noncircular full-scale representative traces: the residual near-circular bank is actually on the original stock and actual spheres, not only on a sampled surrogate. The small pair-overlap fraction is arbitrary fixed sufficiently small. A remaining task is to exploit the approximate circles and all local structures across different thresholds, or to construct a single stock that supplies them with the required high cost. The theorem does not turn approximate circles into exact incidences, or resolve the lacunary endpoint case.

The independent finite replay checks the key representative-repair and sampling-transfer operations on literal three-dimensional geometric ranges. On 12 actual rational points it enumerates 79 true size-banded ball traces, chooses six exact maximal overlap representatives, and finds exact local repair nets by exhaustive finite search. It enumerates all 4,096 global Bernoulli sample subsets and verifies that the sample plus those local repairs always covers every band trace; conditional repair-failure counts reconstruct the unconditional sample expectation exactly. It also forms 391 distinct actual geometric bad subsets using exact plane-slab, circle-tube and smaller concentric sphere predicates on the original rows, and verifies every binomial sample-count distribution by full enumeration. This controls the combinatorial repair lemma and uniform geometric bad-set sampling with actual geometry, not a claim that this tiny bank meets the asymptotic lower hypothesis. The proof above uses general VC tail estimates, exact geometric sign complexity, and the independently proved cone-budget theorems for its asymptotic conclusion.