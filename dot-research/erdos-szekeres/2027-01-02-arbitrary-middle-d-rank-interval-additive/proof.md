# Arbitrary middle-cap d: nested angular rank intervals, d-column labels and uniform additive canonical bound

All-size results for actual planar general-position geometry. This extends the preceding middle-cap-two two-sided inversion theorem and common-(1,1,2) cell bound. Part I requires only the middle cap bound d, of any integer d>=1. Part II adds the two exterior cup bounds and the actual angular directional marker constraints. The general exact canonical count remains open; the additive upper is not an equality assertion.

## I. Full simultaneous rank intervals for one middle sector

Use distinct x order and thresholds l<h avoiding every edge slope. Let L, M, H denote x-increasing edges of slopes <l, strictly between l,h, and >h respectively. Assume every cap using only M edges has at most d edges. Here a cap has strictly decreasing successive slopes.

For each edge p<q define the base rank u_pq:
* 0 for H;
* d+1 for L;
* for M, the largest length of an actual M-only cap ending with edge pq (in [1,d]).

A base threshold u>=t is downward monotone as slope decreases at a fixed left endpoint: a smaller slope in M inherits the preceding M-cap witness, and a smaller slope in L already has rank d+1. This holds for each integer t.

Set
 v_ij = max({u_ij} union {u_gj: g<i, g,i,j is a cap}).
Then for every cap triple i<j<k, v_ij<=v_ik<=v_jk. Extending a witness of v_ij by the decreasing turn to k preserves its cap prefix comparison and the same-left monotonic base rank; a witness of v_ik also witnesses v_jk by the elementary four-point slope implication. For a cup triple, v_ik<=max(v_ij,v_jk): u_ik itself implies u_ij by smaller slope; otherwise a witness g<i with g,i,k cap gives g,i,j cap, and either g,j,k cap permits v_jk or the opposite turn and smaller slope gj permits u_gj, thus v_ij. These are the precise threshold implications proved for d=2 earlier, and their proof uses only downward same-left monotonicity, not d=2. More explicitly in the inherited cap case g,i,j and i,j,k are consecutively decreasing, so g,i,k and g,j,k are also decreasing; and in the second cap implication g,i,k cap and i,j,k cap imply g,j,k cap by writing chord slopes as positive weighted averages. For the cup case slope gi>ik>ij, then either slope gj>jk or gj<gk.

Define the bottleneck closure
 r^-_ij = max_{i=p_0<...<p_m=j} min_h v_{p_{h-1},p_h}.
At each threshold t, this is precisely the transitive closure of v>=t, hence transitive. Its complement is transitive too: a high path i->k either passes j, or a high edge p->s crosses j, and v_ps high implies v_pj or v_js high by the preceding cap/cup implications. Attach a path prefix or suffix to get r^-_ij high or r^-_jk high. Therefore reversing exactly the x-pairs with r^->t is a total order, for every t=0,...,d+1. The threshold relations are nested because they arise from the same integer ranks and the bottleneck maximum. This is a single sequence of compatible permutations; it does not require independent permutations chosen per triangle.

The extreme exterior ranks are preserved: no v-high positive-rank edge is H, and its directed L/M path has chord slope<h; v>=d+1 edges can only be L, and their paths have L chords. Thus r^-=0 for H, d+1 for L, and r^- in [1,d] for M.

If M edges ij,jk form a cap, then
  r^-_ij < u_jk <= r^-_jk.
Indeed let t=r^-_ij, and take a path of v>=t edges attaining it. Delete any consecutive cap middle vertex using v_pq<=v_ps, giving a cup path to j. Its final edge hj has slope at least slope ij, hence larger than slope jk and in M (v-high excludes H and slope ij excludes L). The inherited v-witness gj has g<=h, slope gj>=slope hj, and base rank >=t. It is M, so its actual M-cap witness can be extended by jk, obtaining at least t+1 M cap edges. Similarly without the jk extension, this argument gives
  r^-_ij <= alpha(j)
on every M edge, where alpha is the actual maximum M/L cap length ending there.

Mirror x->-x and reverse the x ordering (slopes change sign and the two exterior sectors swap). Compute the identical ranks r^{mirror}. For original x-pairs p<q set
  r^+_pq = d+1-r^{mirror}_{q,p}.
The mirror cap relation gives r^+ strictly increasing along each ordinary original M cap and r^+_pq >= d+1-beta(p), with beta the ordinary H/M cap length starting at p. The exterior ranks are again L=d+1,H=0.

### I.1 They bound one nonempty layer interval on every actual edge

We prove r^-_pq<=r^+_pq. The exterior cases are equality. If false on an M edge, take thresholds t and d+2-t with the original closed r^- >=t and mirrored closed r>=d+2-t (integers ensure some t between 2 and d; t=1 would require M rank d+1 and is impossible). For these fixed thresholds, argue as follows.

First, direct pre-closure v-membership in both relations is impossible. It would give an actual M-only cap of at least t edges ending with gq, with g<=p and slope gq>=slope pq, and an actual M-only cap of at least d+2-t edges starting with ph, h>=q and slope ph<=slope pq. Shear to make pq horizontal. Then g lies on/below it to the left of p, and h on/below it to the right of q. Consequently slope(ph)<=slope(gh)<=slope(gq), by the same elementary numerator/denominator comparison as in the d=2 proof. Edge gh is M. Retain the first t-1 edges of the selected t-edge cap ending at g (discard gq), connect g to h, then retain the final d+1-t edges of the selected (d+2-t)-edge cap starting at h (discard ph). The last edge into g has slope strictly greater than gq, and the first edge out of h has slope strictly smaller than ph. Hence the concatenation is an actual M-only cap of
  (t-1)+1+(d+1-t) = d+1
edges, impossible. If a witness is longer, take its final t edges or initial d+2-t edges as appropriate. All vertices are distinct by their x ranges (g<=p<q<=h); endpoint equalities g=p/h=q are allowed.

If closed threshold relations overlapped, choose an overlap of minimal x span. Either threshold's witnessing path with a middle point would put both subedges in that relation; complement transitivity of the opposite closure would put at least one shorter subedge in both. Thus any minimal overlap must consist of direct v-memberships in both, already ruled out.

This proves the two-sided rank interval. In particular all M cap edges strictly increase in EACH of the forward minimum and mirror maximum assignments. We do not assert that choosing any independent entry of each interval preserves a total order or all cap inequalities. For d>2 a cap's two individual rank intervals may overlap numerically; the simultaneous endpoint assignments are the guaranteed coherent constructions.

## II. d-coordinate injection with physical endpoint augmentations

Now suppose every two consecutive L edges and every two H edges turn cap (the two common exterior bounds one), and every anchor cup has at most A edges, A>=3. Let alpha and beta retain the longest M/L cap ending, H/M cap starting meanings. Suppose outer marker restrictions
  alpha(p)+1[incoming H exists]<=a,
  beta(p)+1[outgoing L exists]<=b
hold. Every L edge increments alpha, every H edge decreases beta strictly.

For a cap bound d, any M-only cup with starting alpha>=d can be prepended by one actual edge. Take the last edge of a longest alpha witness. If L, the slope is smaller than M; if M, that entire witness is M and exactly d edges, so decreasing into the next M edge would form a prohibited d+1 M cap. The terminal version with beta>=d is identical by reflection. The two extensions join even for a singleton (a decreasing M-M turn with the d-edge witness would violate the cap bound). A nonincreasing sequence of forward minimum ranks r^- along M edges is a real cup, because a local cap requires strictly increasing ranks by Part I.

This gives a simultaneous label vector on the ENTIRE stock. Let ell(p)=1[alpha(p)>=d], tau(p)=1[beta(p)>=d]. For t=d,d-1,...,1, let X_t(p) be the maximum ell(start)+length of an M-only path ending p with nonincreasing r^- ranks, all in {d,d-1,...,t}. Allow zero edges. Then
  ell(p)<=X_d(p)<=X_{d-1}(p)<=...<=X_1(p)<=A-tau(p).
The upper bound is the physical augmented cup just proved. For an M edge pq of rank t, any such path to p in levels >=t can append it while retaining nonincreasing rank, so X_t(q)>X_t(p). Therefore any M edge distinguishes the vectors.

For points with alpha,beta>=d, all d weakly ordered coordinates lie in {1,...,A-1}; their possible vectors number B0=C(A+d-2,d).
* Non-exceptional both-high points have d<=alpha<=a-1 and d<=beta<=b-1. At most one point has a prescribed vector and alpha,beta, because L/H strictly change alpha/beta and M changes its vector. This charges B0(a-d)(b-d) slots.
* Exception means alpha=a or beta=b. Every exceptional point has no incoming H and no outgoing L (marker and strict increment constraints), so every pair of exceptional points is M. The both-high exceptional subset therefore uses at most one point per vector: B0 more slots.
Thus the whole both-high subset has at most B0((a-d)(b-d)+1) points. This is an exact global label argument, not a separate sum of cap-cell capacities. It does not require discarding any corner point or choosing incompatible local colorings.

## III. Uniform additive bound for canonical common-(1,1,d) triples

Assume a,b>=d+1 and the genuine three-way canonical table has minor angular gaps A+a-2,A+b-2,a+b-2d. Thus K=A+a+b-d-2, chi<=K. Set x=a-d,y=b-d and
  B0=C(A+d-2,d), B1=C(A+d-2,d-1), B2=C(A+d-2,d-2),
where the binomial coefficient for a negative lower index is zero.

The canonical binary word lower count is
  W = B0(xy+1) + B1(x+y) + B2.
Indeed the two relative difference supports cover all K coordinates, have overlap A+d-2 and exclusive sizes x,y. A relative support S of weight w<=A and parity A must intersect each at least (w+A-2)/2. For w=A it uses zero exclusive coordinates (B2 choices), one exclusive coordinate (B1(x+y) choices), or one from each exclusive part (B0xy choices). At w=A-2 all coordinates are common (B0 choices). Lower weights are infeasible. The standard canonical word construction yields actual GP stocks of this size.

For the upper, partition by actual alpha,beta ranks:
* Interior d<=alpha<=a-1,d<=beta<=b-1: all pair edges within a cell are M; augment cups at both ends, so cup length<=A-2 and cap<=d. The elementary cup-cap theorem gives B0 per cell (equivalently Section II's labels).
* Fix beta in d,...,b-1 and merge all alpha<d. No H edge joins two points with equal beta. Every cap in this L/M-only group has length<=d-1, since its endpoint's alpha<d. Every cup can be extended by a terminal beta witness, since its last edge is L or M and beta>=d, so its length is<=A-1. Thus the group has at most B1 points. The mirror gives B1 for each fixed alpha in d,...,a-1 and beta<d. Altogether the interior and strips account for at most B0xy+B1(x+y).
* Remaining exception E is alpha=a or beta=b, all pairs M as above. Its total cup bound is A and cap bound d, giving at most C(A+d,d)=B0+2B1+B2.
* Remaining corner C is alpha,beta<d. Fix alpha in 0,...,d-1. No L edge connects that class. Any H/M cap in it has length<=d-1 because its starting beta<d; any cup has length<=A. Thus each of the d classes has at most C(A+d-1,d-1)=B1+B2 points. 

Combining proves the all-size estimate
  W <= maximum physical size <= W + (d+2)B1 + d B2.
For any fixed d, the additive gap is O_d(A^{d-1}), independent of a,b. The leading mixed and side polynomial terms in the canonical formula are therefore obtained with a uniform additive error. When d=1 main necklace already gives exact W; when d=2 the preceding dedicated corner proof sharpens the present estimate to W+3A+2. For d>=3 this is a new higher-middle-rank uniform result within the canonical problem. In none of these cases is a general equality assertion made for d>=2.

## IV. Controls and scope

The independent exact integer replay constructs actual canonical word stocks for d=1,...,4 and various A,a,b, and computes all physical angular and maximal-convex-size conditions. It checks all pair rank intervals, triple threshold consistency, strict cap ordering, endpoint rank bounds, physical d-coordinate injection, and the additive inequality. Further random GP exact integer stocks independently exercise a broad M-only bound, sometimes with a deliberately loose prescribed d, and the full common-(1,1,d) setting when their actual angular bounds meet its hypotheses.

The source builds on the cap-rank closure in main permutation.md and word construction in graft.md/band.md; the d-layer two-sided consistency, partial-sector endpoint ranks and uniform arbitrary-d canonical additive bound are the new consequences. The finite controls are reproducibility tests, not all-size proof. This packet is not a general proof of ES, not even a full exact closure of common-(1,1,d) for d>=2. The remaining obstacle is coupling the low-side/outer boundary missing capacities rather than summing independent bounds.
