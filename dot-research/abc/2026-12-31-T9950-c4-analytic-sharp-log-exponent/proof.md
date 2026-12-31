# Global analytic nonconic palette upper at the sharp 1/5 logarithmic exponent (up to log-log loss)

## Theorem

Let Γ be any fixed real-analytic regular strictly positive-curvature planar **nonelliptic** oval and μ a fixed iid law comparable to arclength. In the original actual unrestricted-SPD strict pair-palette model, for M=ceil(n^(6/5)),

    E[E(P_n)] ≤ C M [(log log M)^3/log M]^(1/5).           (1)

Together with c4_scale_optimized_log_lower_final/proof.md this gives the sharp logarithmic *exponent* 1/5, up to a log-log loss:

    E[E(P_n)] = n^(6/5) (log n)^(-1/5+o(1)),
    log(E(P_n)/n^(6/5))/log log n → -1/5  in probability.

The probability assertion follows from the high-probability lower and Markov applied at any log^(ε) multiplier of (1). This is a GLOBAL upper for ALL actual pair requests (not the earlier single-macrofamily, fixed-scale result). It does not assert an exact leading coefficient, remove the log-log loss, or state the same sharp log exponent for moments u>1 (the earlier all-positive-moment leading little-o remains valid). It is not uniform over a varying family of curves. The C∞ arbitrary-slow counterexample is compatible because this proof uses analyticity quantitatively.

New ingredients versus the earlier local moment cover: safe sign-asymmetric strips across all guard types, the shape-space density 1/λ_min(Q) to neutralize shrinking safe strips near small chords, normalization (D)_d/λ^(d−1) so total expected weight is a global incidence mass, low-λ anchor removal by mass transport rather than per-anchor root sweep, and global small common-edge counts from the locally invertible projective chord map. We give fixed-size iid probability details and the exact physical covering mechanism.

## 1. Analytic continuation of L and a polynomial rank sublevel bound

Use Euclidean arclength s on the analytic oval, which is analytic locally by nonvanishing analytic speed and analytic inverse. For a noncoincident pair s,t let c=x(t)−x(s), e=c/|c|, n_c=Je, and

    S = (T_s·c)/(T_s·Jc) + (T_t·c)/(T_t·Jc),
    L=S eeᵀ+e n_cᵀ+n_c eᵀ,     F_Q=tr(Q L).

As in the base theorem, the homogeneous shape normalization is trace Q=1, and L is independent of simultaneously reversing e,n_c. This L actually extends real analytically across the diagonal, although each individual slope ratio has a pole. Write t=s+d, c=d C(s,d) with C analytic and C(s,0)=T_s. The denominators T_s·Jc and T_t·Jc are d² α(s,d), d² β(s,d), where α(s,0)=−κ(s)/2, β(s,0)=κ(s)/2 (differentiate C(s,d)=T_s+d T_s'/2+...). The numerators are d n₁(s,d), d n₂(s,d) with n_i(s,0)=1. Thus S=(n₁/α+n₂/β)/d has analytic removable singularity since its numerator vanishes at d=0. Also the products eeᵀ and e n_cᵀ are analytic expressions involving C,JC and |C|². This proves analytic continuation in diagonal charts, including the periodic diagonal. Away from it the tangent denominators never vanish by strict convexity. Consequently L and all its finitely many derivatives needed here are uniformly bounded on the full ordered parameter torus; moreover ||L|| is bounded below since in the moving chord frame its off-diagonal entry is 1 (also in the continuous limit).

The determinant D=det(L,L_s,L_t) (linear algebra in the three-dimensional symmetric-matrix space) extends analytically and is nonzero somewhere by the earlier nonellipse rank lemma. Therefore there exist C,α>0 such that for 0<δ<1,

    arclength-product measure{|D|<δ} ≤ C δ^α.              (2)

For completeness this quantitative analytic zero bound is elementary here. At every point some finite-order derivative of D is nonzero, since otherwise real-analytic continuation on the connected torus would make D identically zero. A derivative of the same order in some fixed direction is nonzero there and bounded away from zero on a small coordinate rectangle aligned in that direction. Finitely many such rectangles cover the compact torus. On a line segment in such rectangle with |f^(k)|≥c>0, the set |f|≤δ has length O(δ^(1/k)) for k≥1: if its measure is m>0 choose k+1 points of that set separated by at least m/(4(k+1)), by greedy deletion of shorter intervals; the k-th divided difference, equal to f^(k)(ξ)/k!, has magnitude at most C_k δ/m^k. For k=0 the set is empty for δ small. Integrate along lines, and take the smallest of the finitely many positive exponents. This proves (2) without a regular-zero-gradient assumption. The μ×μ bound follows by density comparability.

## 2. True signed interior strips with uniform weighted area

We recall the exact pair boundary selector criterion and endpoint expansion from the base theorem. In the chord frame with chosen endpoints (±L_chord/2,0), the upper/lower outsider scalar is

    D_Q(x,y)=−Q₂₂ y−2Q₁₂ x−Q₁₁(x²−L_chord²/4)/y.

Strict pair selection is equivalent to all its upper-side values being below all its lower-side values (or vacuous side). At each endpoint the baseline is B_e(Q), with difference B_p−B_q=L_chord F_Q. For an outsider assigned to its closer endpoint along the corresponding Γ arc, at arclength distance ℓ from that endpoint, the base estimates give |y|≥c L_chord ℓ and the error in D_Q= B_e−Q₂₂ y+error at most

    2|Q₁₂| ℓ + C Q₁₁ ℓ/L_chord.

The constants are uniform on the compact positively curved oval, no lower chord-length cutoff needed.

Since analytic continuation above bounds S uniformly, choose sufficiently small fixed a₀>0, write a_e=a₀ L_chord² for each endpoint pair, and in its chord frame set

    r=Q₁₁∈[a_e,2a_e],   Q₂₂=1−r,
    Q₁₂=(F−Sr)/2,   |F|≤a_e.

Then |Q₁₂|=O(a_e), λ_min(Q) is comparable to a_e (det comparable to a_e and trace one), Q₂₂≥1/2, and the error bound is at most |y|/4 for our one sufficiently small a₀: a_e(1+1/L_chord)≤C a₀ L_chord. Thus each upper/lower point has its baseline diminished/increased by at least |y|/4. Comparing against the four true adjacent arclength gaps gives the following sufficient condition with a fixed uniform c>0:

    −c min(a_e, g_(q,+)+g_(p,−)) < F
       < c min(a_e, g_(p,+)+g_(q,−)).                      (3)

Here ± refer to the two sides of the chord, and the absent-constraint cases only help (exact same proof as the separated interior strip theorem, with a_e instead of a fixed a). The PSD issue is resolved by positive λ_min. Importantly (3) needs a large gap only for the chosen sign of F; the opposite side may have arbitrarily tiny gaps. For the common CCW orientation and ordered chord p→q, both backward neighbor gaps contribute to the positive-F bound, and both forward gaps to the negative-F bound. This follows from T_p·Jc<0 and T_q·Jc>0 (positive curvature and support tangent orientation); reversing the ordered pair with its chord changes both labels consistently. Thus a large backward gap at either endpoint suffices for a positive-F interval, and a large forward gap at either for a negative one.

Fix a scale h, H=1/h, a rank/separation cutoff δ (later an inverse power of log n), and a pair of deterministic cell centers e=(p_i,q_j) satisfying shorter arclength separation≥δ and |D(e)|≥δ. Chord length comparable to separation gives a_e≥cδ². The range h in the proof will always be much smaller than any fixed power of δ. In the chord coordinates of these centers, define a shape incidence strip S_e with prescribed sign σ=+1 or −1 by

    r=Q₁₁∈[5 a_e/4,7 a_e/4],
    σ F_Q(e)∈[w h,2w h],
    |∂_p F_Q(e)|, |∂_q F_Q(e)| ≥ b₀ δ^4,               (4)

where fixed w>0 and b₀>0 will be small. Every such shape is SPD; r is comfortably internal to (3)'s interval and h≪a_e. Later actual medians within κ₀ h of these centers have their F error ≤C κ₀ h by uniform L derivative bound, so choose κ₀ much smaller than w. The chord and its t-coordinate r change by O(h/δ), and a_actual changes by O(h), both negligible relative to a_e≥cδ². Hence the actual matrix stays in [a_actual,2a_actual]. If the designated signed guard gap at the actual endpoint is ≥h/8, choose w sufficiently small for (3); the perturbed F interval remains strictly on its prescribed side and magnitude less than c h/8. The other inequality holds automatically since it is on the opposite side of zero. Therefore (4) serves the actual pair with every actual outsider tested, including additional points outside its guard cells.

The derivative cutoff in (4) loses only a fixed small fraction of strip area. To prove it, first put F=0 and let

    Q_e(r)=Q₀+r V_e

be the affine center line in trace-one shape space. Here Q₀=n_c n_cᵀ and V_e is the traceless direction corresponding to Q₁₁'=1, Q₁₂'=−S/2. All norms are bounded, |V_e|≥c and |Q₀×V_e|≥c (trace direction supplies uniform independence). They span L(e)^⊥. Since |D(e)|≥δ and L,L_p,L_q bounded, the projections of L_p and L_q onto L(e)^⊥ each have norm≥cδ. Evaluate either along the two endpoints of the range r∈[5a_e/4,7a_e/4]; these two trace-one matrices span L(e)^⊥ with minimum basis singular value ≥c a_e (their vector area ≥c a_e and their norms bounded). Thus the maximum absolute value of each affine evaluation F_p or F_q on this range is at least c a_e δ≥c' δ³. An affine scalar function with max magnitude m on an interval has set |f|<m/100 of length at most a small fixed fraction of the interval: if that set is nonempty then its slope magnitude ≥(m−m/100)/length, and its sublevel width ≤(2m/100)/slope. Choose b₀ small so disallowing both evaluations below 2 b₀ δ⁴ leaves a constant fraction of r. Perturbing F from 0 to σ[w h,2w h] changes the derivative evaluations by O(h), much smaller than b₀ δ⁴. This proves the claimed area retention uniformly. No local root sweep or individual rank-rectangle partition is required.

Use ordinary two-dimensional Lebesgue measure dQ on the global trace-one affine plane, and define weighted measure on its SPD disk by

    dν(Q)=dQ/λ_min(Q).

On S_e, λ_min(Q) comparable to a_e and ordinary area comparable to a_e h (the chord-coordinate affine change (r,F)↔(Q₁₁,Q₁₂) has constant Jacobian). Therefore

    c h ≤ ν(S_e) ≤ C h                               (5)

uniformly for EVERY good separated anchor e (including short chord). The support of all these strips has λ_min≥cδ², so its total ν-mass is O(1+log(1/δ)): in trace-one disk coordinates λ_min proportional to radial distance from the boundary, integrate 1/(1−r). This logarithmic measure is what lets the small safe physical t-length a_e cancel rather than costing an inverse polynomial in δ.

## 3. Global graph with disjoint guard cells: all directions and large-gap types

At one tested scale take cell length b h for a sufficiently large fixed b, e.g. b=12, and a lattice of such cells in arclength on an unwrapped period, discarding partial cells at any seam. A fixed number of uniformly spaced shifts of this lattice ensures every arclength position is within κ₀ h/2 of a center of some shift (shift spacing≤κ₀ h). Use only full cells in a region assigned to that grid below.

A cell is active if it contains EXACTLY 3 original sample points, its median in parameter order lies within κ₀ h of its center, and, for a designated type if applicable, its backward or forward gap to its corresponding guard is ≥h/8. For an untyped cell require just the first two conditions. A large gap at a median cell is truly its adjacent sample gap, since both guards lie inside its full cell. Every allowed type has independent-Poisson reference probability between constants times (nh)^3 when nh→0: the upper follows from count 3; for lower place one point in each of three fixed-fraction subintervals (one central narrow, one on each side far enough for the designated gap) and no point elsewhere, using comparable density. Exact middle and type conditions need not be three fixed subcell events; the distribution of the three internal positions is the same conditional on cell count 3 in both Poisson and iid sampling.

For a given pair of grids on disjoint arclength regions, with opposite-side cell sets O(H) each, take one side designated large-forward or large-backward type and the other untyped (four type choices counting which side). Order edges from the first region to the second, and choose sign σ from the designated type as in §2. For eligible deterministic center pairs (separation and |D| cutoffs), define graph E_Q by Q∈S_e from (4), with this sign. If both cells are active, that actual cross pair is physically served by Q. Throughout this individual graph bank all full cells on both sides are disjoint, which will guarantee the independent-Poisson model. We do not need independence ACROSS different banks that eventually contribute to our union of palettes.

The degree of E_Q is ≤δ^-C uniformly over Q. Indeed for fixed one endpoint, consider the other parameter and eligible center points satisfying |F_Q|≤C h and derivative in that parameter ≥b₀δ⁴ in magnitude. Derivatives of F_Q are uniformly Lipschitz by analytic L. Partition that parameter circle into arcs of length cδ⁴ for a small constant c. If an arc contains an eligible center, its derivative throughout that arc has fixed sign and magnitude≥(b₀/2)δ⁴. Thus within that arc the eligible sublevel range has length O(h δ^-4), hence O(1+δ^-4) centers at grid spacing b h; there are O(δ^-4) arcs. This yields the asserted polynomial max degree, and total edges O(H δ^-C). It also applies to net-enlarged graphs with |F|≤C'h, derivative lower reduced by factor 2, any PSD Q. Vertex count O(H).

Set p=(nh)^3; actual reference probabilities p_v∈[c p,C p] may depend on center and type. Define

    λ_Q = Σ_{e=uv∈E_Q} p_u p_v.

The expected active edge count for each shape is λ_Q. Integrating with (5) and O(H²) candidate edges gives the key bound

    ∫ λ_Q dν = Σ_e p_u p_v ν(S_e) ≤ C H p².              (6)

Indeed h H²=H. This global incidence mass is bounded regardless of how many edges a particular Q has. We never use a uniform constant upper bound on λ_Q. At the scale ranges below both λ_Q (using max degree) and reciprocals of nontrivial cutoffs are powers of log M.

## 4. Mass transport discards low-incidence anchors; separated shapes share few potential edges

Choose η>0 inverse-polylogarithmic (specified later), and restrict shape weight to λ_Q≥η. Call a deterministic anchor e deficient if

    ν(S_e∩{λ≥η}) < c h/2,

where c is the uniform lower constant in (5). Then ν(S_e∩{λ<η})≥c h/2. Summing their activity-probability weights and using total ν-support bound gives

    Σ_(deficient e) p_u p_v
      ≤ (2/(c h)) ∫_(0<λ_Q<η) λ_Q dν
      ≤ C H η (1+log(1/δ)).                             (7)

This replaces the former per-anchor helper-root sweep: only a small expected number of active anchors can lose most of their strip into low-incidence shapes. For each nondeficient e put T_e=S_e∩{λ≥η}, thus ν(T_e)≥c h/2.

For Q,Q'∈S_e whose r_e chord coordinates differ by Δ=|r−r'|>0, we have

    Q−Q'=(r−r')V_e+O(h)

and Q is O(h) from Q_e(r). Any common graph edge e' has |F_Q(e')|,|F_Q'(e')|≤C h. Therefore |tr(V_e L(e'))|≤C h/Δ and |tr(Q_e(r)L(e'))|≤C h. Since V_e,Q_e(r) uniformly span L(e)^⊥ with basis singular values bounded below (trace-one/traceless and uniformly bounded norms), the normalized direction

    G(p,q)=L(p,q)/||L(p,q)||

of this common edge lies within C h/Δ of either G(e) or −G(e). This uses |L| uniformly bounded below and above.

On the good pair domain |D|≥δ the spherical map G has 2D derivative area |D|/||L||³≥cδ, derivative norm bounded, hence min singular value ≥c'δ. Its derivative is uniformly Lipschitz. Cover this good ordered-pair set by O(δ^-C) small rectangles of radius c''δ centered at good points (e.g. choose a sufficiently fine square mesh and a representative in each intersecting square). In each rectangle, project G onto the tangent plane at its center; on that rectangle the derivative is within cδ/2 of its invertible derivative at the center by the Lipschitz bound. Integrating the derivative along any segment in the rectangle shows the projected map is lower bi-Lipschitz with constant cδ/2: subtract the center linear map and bound the error by (cδ/2) times segment length. Thus in each rectangle the preimage of a ball of radius R in G-space has diameter ≤C R/δ. The number of pair-grid centers in such preimage is at most C(1+R/(δ h))². Summing over the polynomially many rectangles and both signs proves

    |E_Q∩E_Q'| ≤ C δ^-C (1+1/Δ)^2.

In particular if Δ≥H^-1/3 the common-edge count is ≤δ^-C H^(2/3). For two independent points from normalized ν|_(T_e), the Δ<H^-1/3 proportion is at most C δ^-2 H^-1/3: the ν-density of each r-section of S_e is O(h/a_e), and ν(T_e)≥c h/2, so its normalized r-marginal density is O(1/a_e)≤Cδ^-2. These assertions remain true after deleting edges incident to the two anchor cells. They are a global two-shape overlap bound; in particular we do not restrict common edges to a small macrorectangle about the anchor.

## 5. Scale ranges and fixed-size factorial moment lemma

Throughout the main scales let M=ceil(n^(6/5)), A between 1 and a power of log M, and h between 1/(AM) and A/M (dyadic rounding by a constant is harmless), H=1/h. Let δ and η be fixed inverse powers of log M. Thus H is polynomial in n up to polylogs, log H∼log M, all δ^-C and η^-1 are fixed powers of log M, and

    p=(nh)^3 = H^(-1/2) B_h^(5/2),   B_h=h M,

where fixed ceiling constants are harmless; B_h is between reciprocal powers and powers of log M. In particular p is H^-1/2 times a polylog factor up or down. Every graph above has Δ, λ upper, 1/λ on λ≥η, and inverse p-rescaled constants bounded by fixed powers of log M.

Take d=floor(ε₀ log M/log log M) for a sufficiently small fixed ε₀>0 depending on these polylog exponents. For a realized stock D_Q is the active-edge count. In the independent Poisson model of intensity nμ, for r=d or d−1 and λ_Q≥η,

    E[(D_Q)_r]/λ_Q^r = 1+O(H^-α₀),                      (8)

for an absolute fixed α₀>0 (one may take 1/8 here). For two graphs with shared edges O(polylog·H^(2/3)), the joint moment ratio for two such falling factorials is ≤1+O(H^-α₀); without that restriction the ratio is at most H^(1/32) by reducing ε₀ again. For clarity, the counting argument adapts the earlier local one as follows:

* Expand ordered distinct edge occurrences in each factorial group. Vertex-disjoint rows contribute their exact product weights. For the single graph that total equals λ_Q^r(1−O(polylog·r²/H)), since sampling weighted edges independently, the maximum edge weight divided by λ_Q is polylog/H and the number sharing a vertex is polylog. For joint moments the disjoint part is at most the product λ^r λ'^r.
* For the remaining rows partition the at most 2d edge occurrences into connected components of the union of edges, permitting duplicate edges across groups. Each component has O(H polylog) choices for its first edge, and subsequent distinct edges may be listed in a connected order, each touching a previous vertex, with at most polylog·(2d) choices. Partition/order/group/duplicate bookkeeping costs at most (polylog·C d)^(C'd). If there are c components on v distinct vertices, their H-scaling is H^c × H^(-v/2). Any component with ≥3 vertices has v≥2c+1, hence H^-1/2 penalty. Otherwise all components have two vertices, and a nondisjoint joint row must repeat an edge across groups: restrict first edge of one component to the common-edge inventory, gaining H^-1/3 times a polylog compared to H choices. In the unrestricted joint case no penalty is needed. Factors from p_v, graph degrees and λ normalization are all polylog to O(d)-powers, absorbable into (polylog·C d)^(C'd). Since log(polylog·d)=O(log log M), choose ε₀ small so this whole factor is at most H^(1/32). This proves the stated uniform error margins.

For actual iid fixed sample size n, any activity event here is exactly THREE sample points in each of k distinct full cells, with specified within-cell median/type condition. The conditional locations inside the cells given counts have the same product laws in iid and in independently Poissonized cell models. Hence for any k specified cells the ratio of their joint activity probability to the independent Poisson(nμ) product is exactly

    (n)_(3k)/n^(3k) · (1-v)^(n−3k) exp(nv),             (9)

where v is the total μ mass of the specified full cells. This follows from multinomial cell counts; the internal median/type factors cancel. For k=O(d), v=O(kh), log of ratio is O(k²/n+k²h+n k² h²)=O(H^-c) for some fixed c>1/8, uniformly over all main h. The same estimate applies to any specified polylogarithmic k (with some fixed degree) for the later maximum-coverage bound. Since factorial expansions are nonnegative sums of such joint activity events, (8) and joint upper bounds hold in actual iid sampling as well.

Likewise if the two anchor cells are conditioned active and all their incident edges removed, the remaining moment sums obey the same bounds: include the anchor cells in (9), divide by their own joint activity ratio, and in the Poisson reference model all remaining cell indicators are independent. Removing anchor edges changes λ by at most polylog·p², and while λ≥η this changes its powers up to d by relative O(H^-c') for c'>1/8. Thus the same λ normalization is valid for the endpoint-deleted conditional moments.

## 6. Weighted high multiplicities cover the nondeficient anchors at cost O(H² p² loglog/d)

For the realized stock on one graph bank, define the weight

    w_Q = (D_Q)_d / λ_Q^(d−1)  on {λ≥η}, zero otherwise,
    W = ∫ w_Q dν.

The one-power difference in denominator from the former local proof is central. By (6),(8),(9),

    E W ≤ C ∫ λ_Q dν ≤ C H p².                          (10)

For a nondeficient anchor e, condition on both its cells active and let D_(Q,e) count active edges after removing all edges incident to either cell. On T_e, set

    Z_e = (1/ν(T_e))∫_(T_e) (D_(Q,e))_(d−1)/λ_Q^(d−1) dν.

Its conditional expectation is 1+O(H^-α₀) by §5. Its second moment integrates the joint upper ratio. For separated r-coordinates Δ≥H^-1/3 use the polynomial shared-edge bound of §4 and §5; the near t pairs occupy O(δ^-2 H^-1/3) measure proportion and use the unrestricted H^(1/32) ratio. This gives conditional Var(Z_e)=O(H^-α₀), reducing α₀ slightly if necessary. In particular the chance Z_e<1/2 conditional on active e is O(H^-α₀). Call these bad realized anchors; their expected count is O(H² p² H^-α₀).

On the whole S_e for an active e we have D_Q≥1+D_(Q,e), hence (D_Q)_d≥d (D_(Q,e))_(d−1), counting ordered rows containing this edge. A good active e (nondeficient and Z_e≥1/2) therefore receives

    ∫_(T_e) w_Q dν ≥ d ν(T_e) Z_e ≥ c h d.              (11)

Every shape in T_e truly serves e. The nonnegative measure w_Q dν/(c h d) is thus a physical fractional set cover of all good active anchors, of total cost W/(c h d). Convert it to a finite cover LP by grouping shapes by their finitely many traces of good active requests, choosing one actual representative Q for every positive-weight trace class, exactly as in the local proof (all traces measurable).

Uniform maximum trace size is only a polylog in M except with arbitrarily small inverse-polynomial failure. Indeed O(H²) points form an O(h)-net of the compact trace-one PSD disk. Each edge of a Q bank remains in its net graph with enlarged fixed threshold |F|≤C h and derivative cutoff halved, by uniformly bounded L and L derivatives. Those net graph degrees are polylog by §3. Partition each net graph into at most 2Δ+1 matchings using greedy edge coloring. A matching's expected active count ≤C H p² times a polylog, itself polylog on the main scales. Its s distinct active edges use 2s different cells, so union bound in the independent reference model gives Pr(count≥s)≤(e mean/s)^s; fixed-size iid correction (9) is at most 2 also for s any fixed sufficiently large power of log M. Choose this power larger than the mean exponent by at least 2. Tail is then inverse-polynomial of any desired order; union bound over the O(H²) net graphs and polylog matchings completes the capacity bound. Every actual bank trace is no larger. The net is only for counting and never used as an approximate physical selector.

If max trace size B is polylog, greedy set cover costs at most H_B≤1+log B=O(log log M) times the fractional cover cost. This is the standard charging proof already given: each greedy step covering k new requests assigns charge 1/k each; the total charges on any one trace of size B are ≤H_B by order of coverage, and sum fractional weights over the traces. Therefore on this good maximum event, by (10) expected greedy cost for good anchors is ≤

    C (log log M)/(h d) · H p²
      = C H² p² (log log M)/d.

Cover deficient active anchors and bad realized anchors individually (every guarded pair has a strict selector). Their expected counts in fixed iid are ≤ constants times (7) and O(H² p² H^-α₀), by (9) for two anchors and the conditional bound. On exceptional failed maximum event use one shape per anchor at deterministic O(H²) cost; its expectation is arbitrarily small. Thus a SINGLE GRAPH BANK covers every actual active cross pair of the designated types and grids at expected cost

    C [ n⁶ h⁴ (log log M)/d
        + H η (1+log(1/δ)) + H² p² H^-α₀ + H^-2 ].       (12)

Here H² p²=n⁶h⁴ exactly with H=1/h and p=(nh)^3. All other constants in the MAIN term are fixed, not polynomial in δ. Polynomial dependences only entered choosing d's fixed small coefficient and the polylog max trace exponent, whose logarithm costs O(log log M). Both shape measure normalization and incidence mass (6) are essential to avoid paying one palette per shrinking rank rectangle.

## 7. Cover all actual requests using only O(loglog M) graph banks per scale

Choose

    A = [log M/(log log M)^3]^(1/5),
    δ=(log M)^(-B),   η=(log M)^(-B'),

for large fixed B,B' chosen below. Take main dyadic floor scales h∈[1/(C A M), C A/M], with fixed constant enlargement C to include endpoint dyadic rounding.

Let R(pair)=min(L_chord, sum of four true neighbor arclength gaps) from the base physical rank-one theorem. All coarse R≥A/M are covered by one global direction mesh O(1+M/A) actual SPD shapes (strict guaranteed intervals of length ≥cR ⇒ common rank-one direction grid, then small SPD perturbation for finitely many pairs). All fine R≤1/(AM) can be covered individually at expected cost O(n²/(A M)+M/A⁴): discard close-chord/short-arc pairs with expected O(n²/(AM)); for others the four small neighbor gaps require four DISTINCT witness outsiders in disjoint endpoint neighborhoods, giving via ordered iid index union bound O(n⁶/(AM)^4)=O(M/A⁴). This is the direct scale truncation argument of the prior global proof.

For remaining pair with dyadic floor h≤R<2h, discard all endpoint pairs with shorter arclength separation ≤C_b h, where C_b is large enough for chord comparability and radius-bh neighborhoods to be disjoint thereafter. Their expected count per scale is O(n² h), geometrically summing to O(n² A/M)=o(M/A). The remaining pairs have chord>2h, so their four gap sum is R<2h and at least one gap≥h/4.

Other discard classes, covered by one physical shape each, are bounded as follows.

* Rank/diagonal: if endpoint separation <2δ (but not the already discarded C_b h) or |D(actual pair)|<2δ, their parameter product region has measure O(δ+δ^α) by (2). They still require four distinct neighbor witnesses within 2h. Conditional on endpoints, independent iid witness union bound gives ≤C n⁴ h⁴ probability, hence expected count O(n⁶ h⁴(δ+δ^α)).
* Extra close outsider: if either endpoint has ≥3 other points within radius b h, the other has ≥2 within 2h, all five distinct and different from endpoints by the close separation exclusion. Expected count O(n⁷ h⁵). The type rule needs no tiny-gap discard; one large gap is enough.
* Block boundaries: partition the parameter circle into blocks of equal length between cδ and δ/4, thus O(1/δ) blocks, with the unwrap seam as one boundary. Discard pairs if either endpoint is within b h of any boundary. This parameter product region has measure O(h/δ), so expected count O(n⁶ h⁵/δ) by the same four witnesses.

All witness counts use true actual neighborhoods, not independent overlapping active events. Summing over main dyadic h geometrically, their expected counts are respectively O(M A⁴(δ+δ^α)), O(n A⁵), and O(A⁵/δ). Choose B large so δ+δ^α≤(log M)^-3. Since A^5=log M/(log log M)^3 these and the close-pair counts all become o(M/A). Also D is globally Lipschitz, so the non-discarded actual pair centers within κ₀h satisfy |D(center)|≥δ and separation≥δ for large n.

For each block give its distinct index a binary label using O(log(1/δ)) bits. At each bit, partition the blocks into the two regions with bit 0 and bit 1, and consider that one ordered bipartite graph bank family. Any two distinct blocks differ at some bit. Remaining pairs are in distinct blocks (separation≥2δ), and therefore in opposite regions of some such partition. Use for each region the constant finite lattice shifts of §3, restricting to full cells wholly within the constituent blocks. These two grids' cells are disjoint by definition, even when their shifts differ, and within each side the grid is disjoint. A non-discarded actual endpoint is >b h away from block boundaries, so on its chosen shift where it is within κ₀ h/2 of center, that full cell lies in its block. It contains both true neighboring guards at gaps≤2h by b large, and no other sample point by the extra outsider exclusion (the full cell lies within radius b h). Thus it is truly active, with that endpoint its median. Choose the type based on the gap≥h/4 at one of the two endpoints (its type cutoff h/8), and order according to the bit sides. The signed condition (3) then guarantees exactly the actual requested physical incidence of §2 for every serving shape. This places EVERY non-discarded actual request among the bank demands covered by (12).

The number of shifts and types per bit is a fixed constant because uniform analytic L derivative allowed constant κ₀,w, and there is no tiny-gap threshold shrink. Therefore graph banks per scale number O(log(1/δ))=O(log log M), rather than a power of δ^-1. Take union of all their actual palettes; overcount is harmless.

## 8. Finish the quantitative global upper

Sum the MAIN term of (12) over the O(log log M) banks per scale and dyadic h, using ∑ n⁶ h⁴≤C M A⁴. Since d=Θ(log M/log log M),

    total expected main cost
       ≤ C M A⁴ (log log M)^2 / d
       ≤ C M A⁴ (log log M)^3/log M
       = C M/A

by the choice of A. The deficient-anchor term in (12) summed over scales/banks is O(M A η (log log M)^2), since ∑H≤C M A; choose B' large, e.g. >4, so this is o(M/A). The random bad-anchor and tail-failure terms are negligible since H polynomial in n up to polylog, and even the largest H² p² is O(M A⁴). All these estimates are uniform across the deterministic grid shifts/bit groups at the tested n. The chosen δ,η,h ranges are fixed powers of log M (A bounded above and below by permitted polylogs), as required in the factorial lemma, and ε₀ may be selected once after B,B' and the finite derivative/graph exponents are fixed. The coarse/fine and all discard costs from §7 are at most O(M/A); the fine M/A⁴ is smaller. This proves exactly (1).

Combining the high-probability scale-optimized physical lower Ω(M/(log M)^(1/5)) with (1) proves the announced expected and probabilistic logarithmic exponent. This corrects the old conjecture at the original single rare scale: the true global crossover reflects h≈M^-1(log M)^(1/5), not h=M^-1. The upper still has a factor (log log M)^(3/5), from elementary factorial d choice, greedy fractional cover rounding and binary disjoint-cell banks. Eliminating that loss and the exact constant remain open; nothing here presumes independence between shapes, between graph banks, or between overlapping original guard windows in the global discard estimates.

Dependencies: c4_positive_curvature_oval_power_final/proof.md (exact physical pair criterion, chord/endpoint geometry, rank lemma, rank-one direction mesh); c4_physical_interior_strips_and_conic_patch_final/proof.md (interior strip idea, now uniform chord-dependent); c4_generic_macro_log_saving_final/proof.md (local factorial combinatorics and iid activity correction adapted with global weight); c4_global_analytic_little_o_final/proof.md (global scale and witness truncation adapted); c4_scale_optimized_log_lower_final/proof.md (matching logarithmic-exponent physical lower). The analytic diagonal cancellation, uniform weighted strip family, mass-transport deficit bound, projective common-edge estimate and global quantitative construction are established in this packet.
