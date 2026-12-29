# A2 closed for the v5 distinct-port construction: exact turn-aware fractional price

## Result
This resolves the specific simultaneous integer/fractional-price question for the monograph's port expansion P* (with a sufficiently small generic rotation/scale/perturbation, as already allowed in main). The correct affine-plus-graph-statistic formula is different from the initially suggested I0+c_turn+LP(P) in general. It does not resolve the separate same-site-count perturbation or forbidden-crossing variants.

Notation from main paper/geometric-transversals/chapters/19-hardness.tex and 19-distinct.tex:
- G=(V,E) is the simple connected cubic planar graph underlying the geometric stock P, n=|V|, B0 the original integer/fractional baseline, LP(P)=B0-n/2.
- P* is the 3–5 point strict general-position expansion, I0 the total prescribed internal base price (cycle sizes except price 2 for the special triangle), c_turn the number of C cores (turns).
- E_C is the set of original edges whose wire has AT LEAST ONE C core, E_0=E\E_C, H=(V,E_0).
- For each vertex v, put b_v=max(0,(deg_H(v)-1)/2), so b_v is 0,1/2,or 1.
- Let mu_b(H) be the maximum fractional b-matching value: maximize sum x_e over e in E_0, x_e>=0, sum incident x_e<=b_v.

Then the exact fractional optimum is
  LP(P*) = I0+B0+c_turn - |E_C|/2 - sum_v b_v + mu_b(H).          (T)
The main integer theorem stays OPT(P*)=I0+B0+c_turn-alpha(G). Formula (T) is an explicit small graph statistic determined solely by the drawing's turn-edge set, in addition to the main baseline constants. No new complexity reduction is claimed.

In particular:
- If E_C is empty, then H=G, b_v=1 and mu_b=n/2 (uniform edge weight 1/3), so LP(P*)=I0+B0+c_turn-n/2.
- If every original edge has a turn, H has no edges, and LP(P*)=I0+B0+c_turn-3n/4, which is n/4 smaller than the previous proposed simple expression. The same drawing method can arrange this case by inserting a four-bend rectangular dogleg on every otherwise straight original edge within its own corridor after sufficiently increasing the global constant grid scaling; all centers, nonincident pieces and bounding margins can retain the required separations. No alteration to the original graph is needed; the extra turns are counted in the actual c_turn and wire parity adjustment.
- For every drawing, the simpler bounds improve to
  I0+B0+c_turn-n/2-|E_C|/6 <= LP(P*) <= I0+B0+c_turn-n/2.
Both extremes above illustrate this correction. The exact formula has quarter-integral objective values, with no claim about minimum denominator of a realizing port-level flow.

## 1. Prior rigorous pieces
The preceding package A2-fractional-distinct-ports.md/-cluster-replay.js/-cluster-data.json/-turn-replay.py/-turn-data.json supplies:
1. Every one of the 24 internal profile shapes, under ALL 356 strict total orders refining its original distance preorder, has fractional price exactly its main I0 contribution; exact rational primary/dual and Boolean checks. Thus no fractional deficiency is hidden inside nonexceptional clusters. In the exceptional triangle the two short edges 01,12 are mandatory; the optional 02 weight z is extra.
2. In any fractional P* cover, transferring an old retained row to the chosen actual source port and representative target port as in main yields at least unit external weight from strict original improving clusters. Every original mandatory edge has at least one intercluster unit (choose special source-port-specific base units at the turn). Old residual rows contain no mandatory candidate, so allocating base cost M preserves all residual row credit. External copies can be aggregated, charged full/half to original parts, and distinguished totals used without assuming Boolean values.
3. The rigorous special-turn local lower bound including z is
   charge_C+z >= 19-(d0+d1)/2,                                 (C)
   where charge_C excludes base mandatory units and distinguished ports, and d0,d1 are their total weights. It holds without requiring these aggregate totals <=1.

For clarity, (C) also follows directly from the main two D_i lists. Their transferred weighted row sums each have total demand 18 and distinguished loads at most d_i. For all charged nonport columns define u_i as unused weighted column cost in D_i (nonnegative by main column capacities). Then charge_C>=18-d_i+u_i. At the special s=(-200,200), the old mandatory base edges leave port0 to (-135,235) and port2 to (-235,135); row41 must be paid at port1. If z=x02, each of the two additional external target rows from ports0 and2 described in main requires at least 1-z external edge weight, because its own short internal edge and its own obligatory neighbor fail strictly. The two sets of external copies are disjoint by source port; any usable opposite obligatory copy is surplus beyond its base unit at the other port. These copies have full local cost (their other original endpoints lie within maximum norm 461, in the same C part if live). They receive no row41 credit, and the main D0,D1 positive lists at their other endpoint are disjoint, with load at most one. Therefore u0+u1>=2(1-z). Average the two inequalities and add z to obtain (C). The earlier exact 87x574 relaxed-C dual certificate of total 19 with loads (1/2,1/2) independently verifies the same bound.

## 2. New genuine geometric upper states for the C part
The mixed-port corner values d=(0,1),(1,0) in (C) are 37/2. Unlike the earlier relaxed local LP primals, the new companion named-marginal certificates achieve this price in the actual strict geometry, with both possible signs of the small common rotation (needed since reflected templates see the opposite rotation). Other corners d=(0,0),(1,1) have prices 19 and 18 using the original certified P0/P1 local states plus the complete internal cycle (02 at the special triangle). Convex interpolation of these four corners gives
  C_upper(d0,d1)=19-(d0+d1)/2 for every d0,d1 in [0,1].
The internal base I0(C) remains separately charged. Here an upper state is a collection of actual internal edge weights and external per-original-edge endpoint port marginals, NOT merely a column inventory.

### Exact independent replay of the four mixed states
Companion -C-mixed-data.json contains named support variables and rational weights (no optimization indices). -C-mixed-replay.py reconstructs the original main C core of 31 live station clusters, profiles (30 of size four, one triangle), and mandatory edge set using the pinned repository definitions. It uses exact Fraction/integer arithmetic only and needs no solver. The original candidate-state search used a larger sparse local LP, strict original comparisons, lexicographic small-angle projection signs, and exact verification. One reflected mixed state required one added far-direction cut, without changing cost. The final replay does not depend on that optimizer, candidate matrix or cut history.

For EACH rotation sign and each mixed-port corner, the replay independently verifies:
- all named variables have weights in (0,1], all original-edge totals <=1, every mandatory original edge total exactly 1, and no new nonport edge reaches an outside live part;
- both endpoint port marginals agree in total on every original edge internal to the core (35 such pairs at d01, 37 at d10);
- actual full/half external charges plus internal weight minus base internal and mandatory price =37/2 (core base I0=122, 60 mandatory original edges with summed local charge 59);
- every strict internal target row (366 per state);
- every near external original target direction within maximum-norm 900 (41,723 source-port rows per state), using ONLY strict original distance improvement for intercluster edges and actual first-order strict improvement for internal edges. This suffices simultaneously for all ports of the target cluster and all endpoint port choices at each external neighbor cluster;
- every open cell of every far boundary side (1,180 cells at d01, 1,186 at d10), weighted coverage at least one using the selected support only;
- 2,428 / 2,436 exact root-order sign certificates respectively, robust for all sufficiently small nonzero angles of the chosen sign.

Total over the four mixed states: 166,892 near rows, 1,464 internal rows, 4,732 far cells, 9,728 root-order checks, 144 shared totals, 240 mandatory checks. All pass. This is an actual geometric sufficient cover, not the lower relaxation.

### Why the far-direction replay is a geometric upper proof
For each source port p, selected internal edge to q helps the target direction z if dot(R_angle(q-p),z)>0. Selected external neighbor u helps boundary direction z if 2(u-s) dot z>||u-s||². On one side of the square, use its free coordinate to split at all roots of these affine expressions. In each open interval, both sets of helping edges are constant, and the exact replay verifies total weight >=1.

The external roots are independent of angle; internal roots cannot cross each other unless underlying direction vectors are parallel (then roots coincide structurally), and the replay checks that each internal sign at every external root and corner has no zero for ANY angle parameter 0<t<=1/N of its indicated sign. Concretely the rotation numerator acts on the internal difference d as (N²-1)d ±2N J d at t=1/N. For rational fixed side points clear their denominator; the sign at 0<t<=1/N is governed by A(1-t²)±2tB. Exact integer comparisons |A|(N²-1)>2N|B| for A≠0, and B≠0 for A=0, keep root order constant over that one-sided interval. The same choice of small interval preserves all near-direction lexicographic signs.

For an actual target outside the square, take its direction's point z at the square boundary. At an open cell, all helping external inequalities remain strict along the farther ray; at an external-root endpoint, use either adjacent cell, whose inequalities are at least nonnegative margin at z and become strict along the farther ray because ||u-s||²>0. Actual target directions avoid internal projection roots by choosing the common generic rotation as in main; if an internal root and an external root coincide, the replay rejects it (none occur). This proves all far target rows, not just the finite near matrix. Because all used profiles recur only up to quarter rotation/reflection, the positive and negative sign inventories cover every transformed C core. Choose a sufficiently small rotation within the intersection of the original main interval and the newly certified one-sided interval, avoiding all finitely many target projection coincidences. Original proof's rational-grid argument still applies: extra one-sided bounds are fixed template constants, and all actual strict comparisons have inverse-polynomial margin for the chosen rational rotation. Then sufficiently small eta and final perturbation preserve all comparisons used here (including strict internal profile comparisons). Every support original neighbor lies within max distance 2172 of its source core station, so the local template correspondence used by main covers it.

### Simultaneous physical endpoint coupling
For each original edge e=su with total w_e<=1, port marginal A_p at one end and B_q at the other end have the same total. Set actual edge weight A_p B_q/w_e (zero if w_e=0). Every actual weight is <=1, and every marginal is preserved. Every upper state in the old proof and in the new C certificates uses only *strict original* improvements on its external edges, so all edges with the prescribed source-port marginal descend toward the corresponding target cluster regardless of endpoint choice. Thus the coupled undirected edge weights realize the local cover exactly. Convex mixtures of states preserve w_e<=1 and all coverage. Nonlive sites use their old mandatory-only port assignments and complete internal cycles; any extra edge toward them can be assigned arbitrary endpoint ports since it need not help their already-covered rows. New mixed C states use all mandatory totals exactly one and have no extra nonport links to an outside live part, so no cost or compatibility is hidden at joins.

## 3. Exact wire costs
Use the original formal path representation, with every ordinary site one position and every intermediate A/B/C core a block of 2c positions; increase c_C from 18 to 19 exactly as in the original integer proof. The updated total positions per wire remain odd, m_e=2k_e+1, and the new baseline is B'_0=B0+c_turn. For a wire with two end distinguished totals a,b, including all distinguished edge costs and all ordinary/intermediate-core charges (extra z at each C included), its exact fractional minimum is:
- e in E_0 (no turn):
      W_e(a,b)=k_e+1+(a+b-1)_+.
- e in E_C (one or more turns):
      W_e(a,b)=k_e+1/2+(a+b)/2.
Both statements include all a,b in [0,1]; the lower inequalities hold for arbitrary nonnegative a,b.

For the straight/no-turn lower and upper use main's two alternate marking inequalities and binary end-state wire covers, then average four end states with marginals a,b and probability max(0,a+b-1) of both ends one. This gives exact cost by the same local state assignment and endpoint coupling argument. Additional A/B mixed ports use P0 with extra assigned port if necessary, as in main.

For wire with turns, use half of each alternate position marking. Ordinary local charge is >=1-d_left-d_right, A/B charge is >=c-(d_left+d_right)/2, and C uses the EXACT (C). Each internal distinguished edge is subtracted once and paid once; each wire end is subtracted by half and paid once. The result is the stated turned-wire lower. For a matching upper, split the formal wire at the C blocks. On any segment of formal ordinary/A-B positions running from a fixed end a (or b) to a C boundary, choose consecutive edge weights alternating a,1-a,... (reverse orientation from b). Between two C boundaries choose all edge weights 1/2. Every retained ordinary position has adjacent edge weights summing to one, so is realized by averaging its two certified consecutive-neighbor states. Each A/B block has even length 2c, so has equal two boundary weights d and its internal abstract path price c-d, achieved by averaging its two actual certified core states. At every C cut the two endpoint values are arbitrary in [0,1]; use the exact geometric four-corner interpolation in Section 2. The resulting wire price attains the half-marking lower: each segment with l formal positions pays l/2 plus half the fixed vertex-end weight if it has one, and each C contributes its constant 19 minus the split half-port charges. All distinguished and external port marginals are coupled as above.

## 4. Optimize only the original cubic graph
For each vertex let z_v be the minimum of its three incident distinguished totals. Its core charge is at least 23-z_v by the old certified inequalities. Both wire cost functions are nondecreasing in their end arguments, so replacing all three end arguments at v by z_v only weakens the lower sum. Conversely for any chosen z_v in [0,1], at that vertex we can average its two original certified states to assign exactly those three equal port weights and obtain its exact core price. Wire and vertex state assignments couple independently on every original edge as above.

Thus LP(P*) is exactly I0+B0+c_turn plus the following minimization:
  min_{z in [0,1]^V} [
     -sum_v z_v
     +sum_{uv in E_0}(z_u+z_v-1)_+
     +sum_{uv in E_C} (-1/2+(z_u+z_v)/2)
  ].
The lower sum initially permits z>=0 with values >1, because aggregate edges in an arbitrary physical fractional solution may exceed one. This does not diminish the minimum: decreasing any z_v>1 down to 1 strictly decreases this objective, as each incident no-turn positive-part term stays in its linear regime until 1, and cubicity gives net slope deg_C(v)/2-1+deg_H(v)=(1+deg_H(v))/2>0. The upper construction has all z<=1 and realizes every such choice.

Extract the constant -|E_C|/2. The coefficient of z_v is deg_C(v)/2-1 = (1-deg_H(v))/2. Isolated H vertices have positive coefficient and no other terms, so set their z to zero. The remaining minimum is
  min [-sum_v b_v z_v+sum_{uv in E_0}(z_u+z_v-1)_+].
Its negative is the dual maximum of the fractional b-edge-cover minimization: choose nonnegative weights y_e<=1 on E_0 with sum incident y_e>=b_v, minimizing sum y_e. The dual permits z>=0 with no a priori upper bound, but truncating z_v>1 to 1 cannot worsen its value because b_v<=1 and every positive-demand vertex has an incident edge whose penalty decreases by at least the decrease in b_v z_v. Isolated zero-demand vertices can be set zero. Hence the dual indeed equals the stated maximum over z in [0,1]. Feasibility is obvious at b_v<=1 (all edges y=1 when needed), so finite LP duality applies.

For any fractional b-edge-cover y, allocate at each endpoint v exactly total b_v among its incident edge capacities y_e (separately on each side). The edgewise minimum of the allocations at its two endpoints is a feasible fractional b-matching x. Since the edgewise maximum of the two allocations is at most y_e,
  sum y_e >= sum_v b_v - sum x_e >= sum_v b_v - mu_b.
Conversely take a maximum feasible b-matching x and assign each leftover endpoint demand to any incident edge, distributing if desired. On each edge add the MAXIMUM of the two assigned leftover portions to x_e; this is <=1 because each endpoint's total budget b_v<=1. It covers all demands with cost <=sum_v b_v-mu_b. Thus fractional b-edge-cover minimum equals sum_v b_v-mu_b, yielding (T).

An alternative exact way to determine mu_b is to double H into two copies, direct each original adjacency left-to-right in both orientations, with capacities b_v from a supersource to each left vertex and from each right vertex to supersink. A feasible matching gives two equal opposite directed flows, and any such flow symmetrizes to a feasible matching with half its value. Therefore mu_b is half the doubled bipartite max-flow value; multiplying b by two gives integer capacities, so mu_b is quarter-integral.

Finally compare the old simple LP value: z_v=1/2 for all v gives the upper I0+B0+c_turn-n/2. The old weighted alternate wire lower 2/3 first +1/3 second is k_e+2/3+(a+b)/3; for a turned wire our exact lower differs from it by -1/6+(a+b)/6>=-1/6, giving the stated sharper lower with |E_C| rather than c_turn.

## 5. Additional independent abstract replay
Companion -formula-replay.js/-formula-data.json checks 5,000 finite wire states (200 varied abstract wire constructions, including multiple turn blocks, endpoints on quarter grid) via independent dynamic programming and the two exact wire formulas. It also checks 832 turned-edge subset banks on K4, triangular prism and cube, evaluating the z-minimum by 2,058,048 half-integral assignments and comparing against an exact integer-scaled doubled bipartite max-flow. The half-integral enumeration is sufficient for this abstract check: vertices of the piecewise linear partition are determined by z_i=0 or1 and edge equations z_u+z_v=1. In each connected equation component, a bound anchors integer values; an odd cycle anchors all 1/2; an unanchored bipartite component would have a free parameter and hence cannot be a vertex. The mathematical formula (T) is proved for arbitrary cubic original assembly, not inferred from these small tests.

## 6. Deliverable status and remaining limits
The C mixed replay is standalone, no floating solver, with exact named weights/source coordinates. The formula replay is standalone. The preceding A2-fractional-distinct-ports package includes original-size cluster and relaxed turn lower certificates; its earlier 1/6 gap is superseded by formula (T). The mathematically closed statement concerns the main port-expansion platform and original positive half-charge proof, using its permitted sufficiently small generic choices. It does not settle the question of preserving the original LP on the same point count, nor add a noncrossing or arbitrary-surface conclusion. Existing integer formula remains unchanged.

Main exact source pins are in the preceding A2 package. The mixed replay loads paper/geometric-transversals/checks/verify_planar_assembly.py and experiments/geometry_20261224/certificates/candidate_profiles.json from the repository root; its numerical search is not required for verification.
