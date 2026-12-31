# Genuine two-dimensional logarithmic saving for a separated rare-pair macrofamily

## Theorem (physical, fixed sample size; deliberately local)

Let Γ be a C³ positively curved closed planar oval which is not an ellipse, and let μ have density bounded above and below by positive constants relative to arclength on Γ. Matrices Q are unrestricted SPD shapes up to positive scale, and the affine linear and radius terms can be chosen separately for each request. A request is a selected pair of actual sample points; a shape serves it only if an ellipse of that shape contains exactly the two selected points strictly and excludes all other sample points strictly.

There exist fixed disjoint separated arclength arcs I,J, interior anchor subarcs I₀,J₀ of positive length, and fixed three-subcell guarding rules with the following property. In an iid sample of n points on the ENTIRE Γ, put M=ceil(n^(6/5)), h=1/M and partition I,J into full h-cells. A cell is active only when it contains exactly one point in each of three disjoint fixed-fraction subcells (left guard, very narrow center, right guard) and no point elsewhere in that cell. The center point is its actual representative. Let K_n be the minimum physical palette needed to cover every pair of active representatives from I₀ and J₀ (the two guards and every point outside these arcs remain outsiders). Then

    E K_n ≤ C M (log log M)^2/log M = o(M).

In particular K_n=o(M) in probability, while the request family has Θ(M) members with probability tending to one. It also satisfies the physical lower K_n≥c M log log M/log M with probability tending to one, by the sharper sublevel-degree argument recalled in §7 below. Thus this is a real two-dimensional logarithmic benefit on a generic nonconic macropair family, not merely a relaxed strip-cover toy or a deterministic n-dependent oval. The small remaining log-log gap is open. The theorem does NOT cover all sample pairs, all guard scales, degenerate macropairs or all analytic nonconics' total palette.

The proof provides fixed-size iid and Poisson versions at the same order. It uses an integrated high-factorial-moment reweighting of actual physical selectors; importantly, no independence across different shapes is presumed.

## 1. A genuine physical pencil with nonparallel root motions

Use the chord form from c4_positive_curvature_oval_power_final/proof.md §§5–6. In trace-one matrix coordinates, F_Q(p,q)=tr(Q L(p,q)) is linear in Q and C² in the separated arclength pair coordinates. In chord coordinates e,n, L=s eeᵀ+enᵀ+neᵀ, so F=s Q_11+2Q_12. At a pair (p*,q*) both the first determinant det(L,L_p,L_q) and the same-coordinate second determinants are nonzero by the nonellipse rank lemma. Retain a larger rectangle on which these ranks persist.

The actual interior sufficiency theorem c4_physical_interior_strips_and_conic_patch_final/proof.md §1 gives fixed a,c>0 for separated arcs. In the moving chord frame, for Q_11∈[a,2a] and

    -c min(a,g_(q,+)+g_(p,-)) < F_Q
       < c min(a,g_(p,+)+g_(q,-)),

Q is positive definite and a strict pair selector with respect to the entire stock. Here g are actual nearest arclength neighbor gaps. The theorem is based on the exact pair equal-boundary D_Q criterion; no approximation of outsiders or assumption of independent ellipse centers is involved.

At (p*,q*) choose an interior point Q* of the F=0 physical segment with a<Q_11<2a and with F_p,F_q≠0. Indeed the affine F=0 line segment spans the two-dimensional linear plane L^⊥. Neither F_p nor F_q can vanish on that whole segment, since neither L_p nor L_q is proportional to L. Each excludes at most one point. In fixed trace-one affine coordinates (t,u), choose the u-axis transverse to F=0 (its traceless directional coefficient has nonzero inner product with L) and the t-axis along it. On a sufficiently small fixed closed rectangle Ω around Q* and sufficiently small pair arcs I^+,J^+, all Q are SPD, all their moving-frame Q_11 lie in (a,2a), and

    |F_u|, |F_p|, |F_q| ≥ c₁>0

throughout Ω×I^+×J^+ with constant signs and bounded C² norms. Reduce Ω and the pair arcs freely. By the implicit function theorem (with a positive margin in the q coordinate), for p in a small arc I, all Q in Ω have a unique zero q=g_Q(p) in the interior of a fixed arc J⊂J^+; the graph has bounded derivative, with |g'_Q| bounded away from zero. This can be arranged by choosing J first, then Ω and I small. For anchors e=(p_i,q_j) in smaller subarcs I₀,J₀ around p*,q*, the F_e=0 line

    Q_e(t)=(t,ℓ_e(t)), t∈T

runs through the interior of Ω on a common fixed positive-length compact interval T. Choose the smaller anchor arcs so the line has a uniform transverse margin; its slopes and all constants are uniform. Write V_e=dQ_e/dt, a nonzero traceless fixed matrix direction bounded in norm. Q_e(t),V_e span L(p_i,q_j)^⊥ because their traces are 1 and 0 and both are orthogonal to this L.

Put g_{e,t}=g_{Q_e(t)} and A_{e,t}(p)=tr(V_e L(p,g_{e,t}(p))). At the anchor p_i, g_{e,t}(p_i)=q_j and A=0. Its p derivative there is

    (V_e·L_p)(Q_e·L_q)-(V_e·L_q)(Q_e·L_p)
    --------------------------------------------------
                        Q_e·L_q .

The numerator never vanishes: L_p,L_q have independent restrictions to L^⊥ by the first rank, and Q_e,V_e are a basis of that plane. Uniform compactness or first choosing at (p*,q*) then shrinking the arcs gives a fixed positive lower bound on its absolute value for all anchors and t∈T. The derivative is continuous also off the anchor. Shrinking I and the anchor arcs further makes it have fixed sign and magnitude ≥c₂ on all of I, uniformly for e,t. In particular

    |A_{e,t}(p)|≥c₂ |p−p_i|,     ∂_t g_{e,t}(p)=−A_{e,t}(p)/F_q.

The same compact choices allow a helper subarc I₁⊂I of fixed positive length separated from I₀; choose I₀ narrower than I and I₁ away on either side. Thus on I₁ the root motion with t has uniform fixed sign and magnitude between positive constants. All roots stay away from the boundary of J. This is the transverse sweep property used below. It does not hold for conics.

## 2. Actual active guards and a bounded-degree physical incidence graph

Partition I,J into h-arclength cells, using their centers p_i,q_j. Take left/right guard subcells at fixed positions (e.g. within the first and last eighths) and a middle subcell of sufficiently small fixed halfwidth κh. Choose exactly one point in each and no further point anywhere in the cell. In an active cell both actual adjacent gaps of its middle point are bounded below by c_g h and above by h; these are truly the nearest adjacent sample points because the left and right guards are inside the same cell. Choose a tiny fixed w>0 and then κ>0 so that

    |F_Q(p_i,q_j)|≤w h

implies |F_Q(actual middle points)|<c c_g h (use the uniform first derivative upper bounds, and take w+2Cκ<c c_g). For all large M this meets the strict interior physical condition in §1, for BOTH opposite gap inequalities. No restriction is imposed on any other outsider. Thus a shape with this deterministic center-strip incidence serves the corresponding actual active request.

For each Q∈Ω define the deterministic bipartite graph E_Q on the full cell index sets by the displayed strip threshold. There are O(M) vertices per side, and |E_Q|≤CM with degrees ≤Δ uniformly: each first derivative is bounded from zero, so the eligible centers in either coordinate lie in a single interval of length O(h). Write B_v for the active indicator, D_Q for the number of edges with both ends active, and use a reference Poisson model of intensity nμ. Each active probability p_v in this model is between c M^-1/2 and C M^-1/2, since the three subcell means are Θ(nh), the rest mean O(nh), and (nh)^3=Θ(M^-1/2). All cells are independent in this reference model. Define the deterministic normalizer

    λ_Q=Σ_{uv∈E_Q} p_u p_v.

It is always bounded above. We will restrict to Ω'= {Q∈Ω: λ_Q≥λ₀}, with a fixed λ₀>0 chosen next. All integrals in shape coordinates use ordinary two-dimensional Lebesgue measure; these step-graph functions are measurable.

For each anchor pair e=(p_i,q_j) whose cells lie fully in I₀,J₀, define the narrow strip S_e by t∈T, |u−ℓ_e(t)|≤η h, where η is a sufficiently small fixed positive constant. For all large M it is inside Ω and inside the edge-incidence region of e (by uniform bounds on F_u). We claim

    |S_e∩Ω'|≥c₃ h      uniformly for every anchor e.           (1)

To prove it, consider the Θ(M) cells centered in I₁. For each such helper p, as t runs through T, g_{e,t}(p) runs monotonically through a q-interval of length at least a positive constant, with speed between two fixed positive constants and with positive margin inside J. Thus a positive constant amount of t-measure has the root within εh of a q-grid center for any fixed small ε>0: the swept interval contains Θ(M) whole h cells and the union of their εh central windows has length Θ(1), with time at least that length divided by the speed upper bound. Take ε,η small enough that for these times that helper edge exists for ALL u with |u−ℓ_e(t)|≤η h, using the uniform bounds on F_q,F_u. Integrating graph edge count across S_e and summing helpers gives ∫_{S_e}|E_Q|dQ≥c M h. Since |S_e|=2η h|T| and |E_Q|≤CM, a positive fraction of the strip must satisfy |E_Q|≥c' M (choose c' strictly below half the integral average lower bound). On that fraction λ_Q≥c' M (c M^-1/2)^2≥λ₀ for an appropriate fixed λ₀. This proves (1), with no grid equidistribution assumption: the transverse root sweep is what supplies the measure.

## 3. Two shapes through the same anchor share few other possible edges

If Q,Q'∈S_e have t-separation δ=|t−t'|>0, then

    Q−Q'=(t−t')V_e+O(h).

For an edge (p,q) belonging to both E_Q,E_Q', |F_Q|,|F_Q'|≤wh. Uniform boundedness of L implies |tr(V_e L(p,q))|≤C h/δ. Also |F_(Q_e(t))(p,q)|≤Ch, so the actual root q₀=g_{e,t}(p) obeys |q−q₀|≤Ch by the q derivative lower bound. The C¹ bound for L and bounded |V_e| now imply |A_{e,t}(p)|≤C h/δ (absorb O(h) as δ is bounded above). By §1, |p−p_i|≤C h/δ. At most C(1+1/δ) p-centers satisfy this, each with O(1) eligible q-centers. Hence

    |E_Q∩E_Q'|≤C(1+1/δ).

In particular for δ≥M^-1/2 there are at most C M^1/2 common edges. Among two independent uniform shape points in S_e∩Ω', the measure proportion for δ<M^-1/2 is O(M^-1/2), because each transverse section has width ≤2ηh, and the strip subset has area ≥c₃h. These statements also hold after deleting all edges incident to either anchor cell.

## 4. A uniform high factorial moment lemma

Here all constants may depend on the fixed geometric rectangle and density, but not on M. Let G,H be deterministic bipartite graphs on the above cells, each max degree bounded by Δ and edge count O(M). Write D_G for their active-edge counts and λ_G for their sum of edge activity probabilities in the independent Poisson model. Suppose c≤λ_G,λ_H≤C. Take d=floor(ε₀ log M/log log M), for one sufficiently small fixed ε₀>0, and all large M so d≥2. For r=d or d−1, define (x)_r=x(x−1)...(x−r+1), zero for x<r. Under the independent Bernoulli model,

    E[(D_G)_r]/λ_G^r = 1+O(M^-α),                            (2)

and for |G∩H|≤C M^1/2,

    E[(D_G)_r(D_H)_r]/(λ_G^r λ_H^r) ≤ 1+O(M^-α).            (3)

Without the shared-edge restriction the latter expression is at most M^(1/16). One may use α=1/4 after selecting ε₀ small enough.

Here is the counting proof. Expand falling factorials over internally distinct ordered edges, two groups of r edges in the joint case (repetitions permitted across groups). Those whose full edge list is vertex-disjoint have exactly the weight product of the individual edge probabilities. In the single case their total is λ_G^r(1−O(r²/M)): sample r independent ordered edges with probabilities proportional to p_u p_v; any given edge weight ≤C/M relative to λ_G, and only O(1) edges share its vertices, so union bound for collisions gives O(r²/M). In the joint case the disjoint contribution is at most λ_G^r λ_H^r directly.

For the other lists partition their s≤2d labeled occurrences into connected components of the union edge graph (identical edges in the two groups belong to the same component). A component with v distinct vertices is connected by edges of a fixed graph of bounded degree (G∪H); enumerate its first edge in O(M) ways, and then a connected order of its remaining distinct edges, each meeting the partial graph with at most 2s vertices and O(s) available incident edges. The choices of partition, connected ordering, edge-group memberships and identical-edge occurrence assignments cost at most (Cs)^(C's) in total, for absolute fixed exponent and constant depending on Δ. Thus c' components with total v' distinct vertices give at most M^c' (Cs)^(C's) lists and each has probability at most C^v' M^(-v'/2). If any component has >=3 vertices, v'≥2c'+1, giving aggregate M^-1/2 (Cs)^(C's). Otherwise all components contain exactly two vertices. In the single case all are distinct edges and then the list is vertex-disjoint. In the joint case a nondisjoint list must repeat an identical edge across the two groups, and the first edge choice for one such component can be restricted to G∩H. The bound improves to (|G∩H|/M)(Cs)^(C's) instead of (Cs)^(C's). This proves (2)–(3), since division by λ_G^r λ_H^r costs at most c^(-2d) and all combinatorial factors, including summation over components and their vertex counts, can be bounded by M^(1/16) by choosing ε₀ sufficiently small. With arbitrary common edges the same counting gives an upper bound M^(1/16) by reducing ε₀ again to absorb the leading constants. All errors are uniform.

We need the same estimates for the actual fixed-size iid n sample, not only Poisson. For k distinct cells the iid joint activity probability is exactly its independent Poisson product times

    (n)_(3k)/n^(3k) · (1-v)^(n-3k) exp(nv),                 (4)

where v is the total μ mass of these full cells. This follows from the multinomial event of one sample in each of 3k subcells, none in the remaining cell union and all n−3k others outside. For k≤4d+2, v=O(k/M), and the logarithm of the factor in (4) is O(k²/n+k²/M+n k²/M²), by the sums of log(1-j/n) and log(1-v)=-v+O(v²). It is uniformly O(M^-1/2) for large M since n=Θ(M^(5/6)). Thus the factorial-moment sums, with nonnegative terms, have the same relative error uniformly. This also holds for moments of graphs after removing the anchor endpoints, conditional on both anchor cells being active: apply (4) with the two anchor cells included and divide by the two-cell activity ratio. The remaining reference product is exactly the independent model. In particular the conditional moments satisfy (2)–(3) with the same stated errors whenever the relevant endpoint-deleted reference normalizers lie in [c,C]. No monotonicity of the exact-three guard activity and no conditioning on a Poisson total of potentially inadequate probability has been assumed.

## 5. Integrated high-multiplicity weight gives large coverage of almost every active anchor

On Ω' let w_Q=(D_Q)_d/λ_Q^d, zero outside Ω', and total W=∫_Ω' w_Q dQ. From (2) and (4), E W≤C (fixed area). Everything here uses the actual sampled active indicators; Poisson λ_Q is just a deterministic weight normalization.

For anchor e, remove from E_Q all edges incident to either of its two cells and call the remaining count D_{Q,e}; λ_{Q,e}=λ_Q−O(1/M) because each of the O(1) removed edge probabilities is O(1/M). In particular the lower bound on Ω' persists, and replacing λ_{Q,e}^r by λ_Q^r makes only relative O(d/M) error. Conditional on both anchor cells active, define

    Z_e = (1/|S_e∩Ω'|) ∫_(S_e∩Ω') (D_{Q,e})_(d-1)/λ_Q^(d-1) dQ.

By (1), (2), (4), conditional E Z_e=1+O(M^-α). Apply the joint moment estimate to the integrated second moment. By §3 the far t-pairs have common edges O(M^1/2) and give upper bound 1+O(M^-α); near t-pairs occupy O(M^-1/2) fraction and have joint upper bound M^(1/16) (or twice that under the harmless iid correction). Thus conditional variance Var(Z_e)=O(M^-α), after reducing α slightly if necessary (α=1/4 works with all margins above). Chebyshev gives

    Pr(Z_e<1/2 | e active)≤C M^-α.

Call an active anchor good if Z_e≥1/2. On its whole strip S_e, e is an active actual edge and D_Q≥1+D_{Q,e}, so (D_Q)_d≥d (D_{Q,e})_(d-1): count all ordered d-tuples containing that anchor edge and d−1 other distinct endpoint-deleted edges. Since λ_Q≤C,

    ∫_(S_e∩Ω') w_Q dQ ≥ (d/C) |S_e∩Ω'| Z_e ≥ c₄ h d      (5)

for a good anchor. The expected number of bad active anchors is O(M^(1−α)): there are O(M²) candidate anchors, each active with probability O(M^-1) by (4), then conditional bad probability O(M^-α). A bad active anchor can be covered by a single actual shape on S_e, by §2. This is why no global high-probability simultaneous regularity assertion on all anchors is needed.

## 6. Rounding, uniform maximum coverage, and actual upper

For a realized stock, the nonnegative weight measure w_Q dQ/(c₄ h d) is a fractional cover of every good active anchor by (5) and the true physical incidence of §2. It has cost at most W/(c₄ h d). It can be interpreted as a finite weighted set cover without approximation: there are finitely many distinct traces of the graphs E_Q on the good anchors, with measurable parameter sets. Group the weights by these traces, and for each positive weight choose one Q realizing that trace. All these shapes are actual valid SPD matrices and each served request has an actual strict ellipse.

If every available trace has size ≤B, greedy integral set cover costs at most H_B times any feasible fractional cover, where H_B≤1+log B. For completeness, charge each of the k newly covered requests at a greedy step 1/k, so total charges equal number of chosen sets. For any fixed trace with j remaining requests just before a step, greedy k≥j; summing its per-request charges in covering order gives ≤H_B. Multiply by the fractional weights and use fractional coverage ≥1 of each demand to bound total charges by H_B times total fractional weight.

We show that B can be taken C_K log M/log log M outside probability O(M^-K) for any fixed K. Cover the fixed rectangle Ω with an O(h)-net of O(M²) matrix points IN Ω. For Q near a net point every E_Q edge belongs to that net graph with an enlarged fixed threshold C h by linear boundedness of L, and both degrees stay uniformly bounded by the first derivative bound. Color each such deterministic bipartite graph greedily into ≤2Δ+1 matchings (each edge forbids at most 2Δ−2 prior colors; enlarge Δ for the new threshold). Within a matching its edge-activity events use distinct cells. Under the reference model their total probability sum is O(1), hence a count≥s has probability ≤C^s/s! by union bounding the s-tuples. Under fixed-size sampling the same bound up to factor 2 follows from (4) for s=ceil(C'_K log M/log log M); its ratio estimate continues to hold for any fixed C'_K, as all k=O(log M/log log M). Choosing C'_K sufficiently large makes this upper O(M^(-K-3)), by s!≥(s/e)^s. Union bound over graph matchings and O(M²) net points proves the asserted uniform maximum D_Q. No concentration across shapes is used.

On this maximum-good event, cover good active anchors by greedy rounding with at most

    C (1+log log M) W/(h d)

shapes and bad active anchors individually. On the maximum-bad event use one actual shape per anchor, at deterministic cost O(M²). Since E W=O(1), bad-anchor expectation O(M^(1−α)), and maximum-bad probability O(M^-K) with K>3, the expected number of shapes constructed is at most

    C M (1+log log M)/d + O(M^(1−α)) + O(M^(2−K))
         ≤ C' M (log log M)^2/log M.

In particular the minimum physical palette is at most this in expectation, and K_n/M→0 in probability by Markov. The same proof without (4) gives the independent Poisson version.

## 7. Number of requests and actual lower on this exact local family

The lower argument is from c4_nonellipse_oval_loglog_lower_final/proof.md: it uses the three determinant ranks on a sufficiently small larger rectangle to bound the enlarged strip graph for EVERY trace-one PSD shape, not just Ω. Its deterministic degree tail and two-stage exposure only require independent active probabilities O(M^-1/2), while all active representatives have both actual neighbor gaps ≤h. They therefore apply without change to the present more restrictive three-subcell actives and to the smaller positive-length anchor arcs chosen within that rank rectangle. For explicit fixed-size transfer, in the reference Poisson(nμ) stock each anchor arc has Θ(√M) active cells with failure exp(-c√M) by Bernoulli Chernoff, since its means are uniformly comparable. Every pair of anchor cells active gives a distinct actual demand. For each trace-one PSD net matrix the prior degree-tail proof bounds active edge number by C_K log M/log log M with failure O(M^-K), with arbitrarily large fixed K; union bound over O(M²) net points and enlarge constants. The actual necessary strip for any SPD selector follows from the small true gaps, and survives replacing endpoints and shapes by net centers. Conditioning this high-probability Poisson conclusion on the total sample count exactly n preserves probability tending to one: the denominator Pr(Poisson(n)=n) is Θ(n^-1/2) by Stirling, while the failure is exponentially small or arbitrarily inverse-polynomial. Conditional distribution is exactly iid μ. Thus the demand count is Θ(M) with high probability and every shape serves O(log M/log log M) of them, giving K_n≥c M log log M/log M.

This lower uses all physical SPD shapes including arbitrarily eccentric ones; the upper uses only a fixed compact interior SPD rectangle. Their difference from conic behavior is therefore genuine physical shape dimension, not an imposed shape restriction. The log-saving upper is for this specified rare macrofamily. In particular the full oval palette cannot yet claim o(n^(6/5)), and an oval with an exact open elliptic arc actually has Θ(n^(6/5)) total palette by the prior conic-patch theorem. Extending the local method over analytic nonconic ovals globally will require treating rank-degenerate loci, variable gap scales, small chords and capacity loss; the theorem here does none of that.

Dependencies: c4_positive_curvature_oval_power_final/proof.md (physical equal-boundary criterion, geometry and ranks); c4_physical_interior_strips_and_conic_patch_final/proof.md (actual uniform interior sufficient strips); c4_nonellipse_oval_loglog_lower_final/proof.md (actual all-SPD lower on the anchor family). All probability and fractional-cover upper steps are proved in this packet, including fixed-size iid sampling.
