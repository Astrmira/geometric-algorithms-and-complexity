# Exact recognition of fixed uniform-translation resampling oracles on actual affine image profiles: menu periods, maximal allowable subspace and balanced cosets

2026-12-27. C4. Stronger acquisition theorem beyond the previous local-readout independence/full-reset Gaussian oracle. On a TRUE affine image-profile code with actual finite forbidden menus, compute each event's real translation stabilizer, then the maximal global direction subspace whose translation preserves EVERY nonneighbor's event membership on every input. Uniform translation along this maximal subspace is an exact resampling oracle iff the bad-event density is constant on its local image cosets. If maximal subspace fails this balance test, NO smaller subspace of allowable translations can be such an oracle. This is a complete recognition theorem ONLY for fixed uniform subspace translations acting on all inputs and strong all-input R2, not for arbitrary Harvey–Vondrak oracles (or weaker input-restricted preservation). Strict actual coupled D4 source: each vertex has a 60-of-64 local image menu sharing two GLOBAL profile bits, trivial local menu period, hence previous full-readout independence fails on any sparse dependency graph, but incident-edge translation balances every shared-global coset at bad density1/16. Exact actual source counts and nonuniform preimage backfill. No generic favorable LLL conditions or solver.

## 1. True affine image-profile code and actual local bad sets

Use a complete true image-menu semantic chart as in the preceding affine-profile LLL proof. Independent actual local domain blocks yield exact local image maps with their true attainable menus, and all global constraints among the profiles are an actual affine system. Parameterize the affine hull/code by independent binary coordinates z in V, with true local profile readouts

b_i(z)=a_i+L_i z.

Each actual reachable local profile affine space is C_i=a_i+I_i with I_i=im L_i. Let G_i⊂C_i be the TRUE good set (intersection of the true local image menu with this reachable affine space), and B_i=C_i minus G_i the true bad set. Event E_i is {z:b_i(z) lies in B_i}. Thus under uniform z each reachable local profile value equally likely, p_i=|B_i|/|C_i|. If G_i empty, real profile feasibility impossible; if B_i empty, omit event. We assume nontrivial events otherwise. Local menu counts and membership must be computed exactly or supplied with verified actual witness tables. The eventual found profile backfills each local block using exact preimage witnesses and all original physical constraints.

The uniform law on V is only a law on actual GLOBAL image profiles, not on raw material words. We look for an efficient resampling model preserving its global affine equations. Prior theorem gave sufficient condition U_i∩span(non-neighbor U_j)=0 to obtain full local reset, where U_i=row span L_i. This new characterization can work when that condition fails.

## 2. Actual local translation periods for nonneighbor preservation

For each local reachable profile space define its actual TRANSLATION PERIOD subgroup

T_i={h in I_i : G_i+h=G_i}.

Equivalently B_i+h=B_i since translations permute C_i. This genuinely concerns the REACHABLE subset menu, not a period of an enlarged artificial table. It is a binary linear subspace (identity translation and closure under addition; in F2 inverses are self). Compute mechanically when actual menu table available: choose an actual good point b0, every stabilizing translation is b+b0 for some b in G_i, enumerate these candidates and test full set equality; take the actual basis of successes. Or use the bad set instead if smaller. Empty/full cases already handled. Complexity polynomial in explicit reachable menu descriptions/enumeration; no generic small local dimension. If local set only supplied by an implicit huge oracle, no claim this enumeration is cheap.

Event membership then depends only on local quotient C_i/T_i. This can lower effective readout rank, but even if T_i=0 useful resampling may exist.

Fix an undirected proposed dependency graph on the active actual events. For event i, consider a resampling rule that adds a UNIFORMLY random vector from a FIXED binary subspace W≤V to the current global free-coordinate word z, on EVERY input. Thus its support translation does not depend on z. This is the exact class whose recognition we study; we do not claim necessity for general state-dependent resampling oracles.

The strong pointwise nonneighbor condition R2 requires: for every input z and every nonneighbor j, if z is good for j then the resampled z+w remains good for j, with probability one. Because uniform on finite W assigns positive probability to EVERY w∈W, this is equivalent to

L_j(W) subset T_j   for all j outside Gamma(i)∪{i}.          (1)

To prove necessity, take any w∈W and any good reachable local profile b in G_j. By definition of C_j some actual global z maps to b. R2 for all inputs and positive probability of w requires b+L_j w still good. Thus G_j+L_j w lies in G_j, and equal cardinalities of finite translations give equality. Hence L_j w is a true period. Sufficiency immediate. This implication uses all-input R2 for this fixed translation oracle; if an oracle changed behavior outside currently bad i-states, or used state-dependent support, its possibilities could be broader. We explicitly do not rule those out.

Therefore the MAXIMAL allowable direction space for R2 in this class is

W0(i) = intersection_{j not in Gamma(i)∪{i}} L_j^(-1)(T_j) <= V.

Compute it by Gaussian on the actual quotient-readout maps to I_j/T_j. Every uniform translation oracle satisfying strong R2 has W⊂W0. Conversely every W contained therein preserves all nonneighbor event statuses pointwise. This part uses no statistical independence; nonneighbors may share global readouts so long as their bad/good menu periods allow translation.

## 3. Exact coset balance criterion for R1, no full local reset required

For any fixed W≤V, the random translation z->z+w, w uniform in W, produces uniform law WITHIN each coset of W, retaining the input's total mass of that coset. If input z is uniform conditional on E_i (bad event), output is uniform on all V exactly when every coset of W contains the same fraction p_i of points from E_i.

Proof directly: for any y in a coset C, output probability is |C∩E_i|/(|E_i| |W|), as the preimages under all translations are exactly the points of that coset, each selected with the same probability. This equals 1/|V| for every y iff |C∩E_i|/|W|=|E_i|/|V|=p_i for every coset.

Let H=L_i(W)≤I_i. The local image of a global W coset is one affine H-coset in C_i, with equally sized preimage fibers (the linear map on W has fixed kernel W∩ker L_i). Therefore its E_i fraction equals the fraction of actual bad positions in that local H-coset. Every actual local coset of H in C_i occurs as the image of some global coset (local reachability defined by C_i). Consequently R1 holds EXACTLY iff

|B_i intersect (b+H)| / |H| = |B_i|/|C_i|                 (2)

for EVERY local H-coset, where b ranges over representatives in C_i. This is a true integer-count test, implement by actual finite local menu and Gaussian quotient; multiply denominators for exact comparisons. It need not force H=I_i, nor merely a full reset modulo local menu period. For example a bad set which is the graph of a nonlinear function may have trivial periods but balanced density along one coordinate direction in each conditioned coset. Uniform translation along that direction deconditions without changing the other coordinates.

### 3.1 Maximal permissible subspace gives a complete recognition test in the stated class

For a fixed G_dep and event i, use W0 from Section2 and its local image H0=L_i(W0). Test the actual balance condition (2) for H0.

If it passes, translation by uniform w∈W0 satisfies R1 and the strong R2, hence is a genuine efficient resampling oracle (choose independent fair binary direction coordinates). If it fails, there is NO fixed uniform-subspace-translation rule for this event satisfying both tests: any W with R2 lies in W0, so H⊂H0; if every H-coset had constant bad density p_i then every H0-coset (disjoint union of equal-sized H-cosets) would have the same density, contrary to failed (2).

Hence the maximal allowable space is sufficient for deciding existence of a valid oracle IN THIS CLASS. There is no difficult search over its proper subspaces or need to assume full reset. We do not assert that failure excludes state-dependent, nonuniform, permutation, other transport or general HV resampling oracles, or weaker R2 restricted to currently bad states. It only excludes the specified uniform-translation/all-input preservation class. Likewise an input with no verified oracle is not original NO.

This method is polynomial in actual profile coefficient dimensions and reachable local menu table sizes. For dependency graph acquisition one may begin with a graph constructed from actual readout spans or other structure, then test these conditions; the complete graph always admits W0=V and balanced full local image, but may fail the LLL probability criterion. Removing neighbors shrinks W0 and may fail balance. It is possible to greedily attempt graph edge deletions while checking endpoints (finite polynomial rounds), but no guarantee of finding an optimal or favorable graph. For the strict control below we acquire a sparse graph from the actual common readout subspace and verify every balance identity.

## 4. Algorithmic LLL with the actually verified translation oracles

Use the same primary Harvey–Vondrak theorem as the prior profile solver: Nicholas J. A. Harvey and Jan Vondrak, *An Algorithmic Proof of the Lovasz Local Lemma via Resampling Oracles*, https://arxiv.org/abs/1504.02044, primary PDF https://arxiv.org/pdf/1504.02044, R1/R2 Section1.1.1 and Theorem1.2/Algorithm1. With efficient sampling of uniform V, efficient actual local event tests, genuine fixed graph resampling oracles as above, and measured inequalities

p_i <= x_i product_{j in Gamma(i)}(1-x_j),  0<x_i<1,

their MaximalSetResample algorithm has expected oracle-call bound polynomial in the displayed LLL parameters (in particular O((sum x/(1-x))(sum log(1/(1-x))))). Use their round-based algorithm rather than assuming an arbitrary single-event witness-tree bound outside the standard variable model. The exact all-input preservation and conditioned-law reset (2) meet the required conditions, even when local coordinates are shared and ordinary dependency might not be identifiable by their full readout spans.

On success the actual global image profile lies in each true local menu and satisfies all affine profile constraints by construction. Independently reconstruct each local preimage using its actual image-count or exact table witness, then backfill all original semantic/group/physical constraints and verify. This is exact with polynomial expected oracle operations when the measured bound is polynomial. A polynomial cap/Markov repetitions give verified success probability under such a bound; failures UNKNOWN unless a complete other solver proves otherwise. No favorable generic LLL assertion.

## 5. Strict shared-global-bit true menu with trivial periods and genuine partial balance

Start with the previous real six-bit quadratic fifteen-state menu map, denoting its local selector d rather than a:

z_0=d,
z_1=x1 y1+x2 y2+d c,
z_2=x1 y2,
z_3=x2 y1.

Its image is all binary four-bit profiles except (0,1,1,1): for d=0 the prior three-bit product map misses only111, and for d=1 the toggle by c fills all eight final-three values. Now introduce TWO additional independent local scalar bits a,b and define the actual new image profile

(a,b,z_0,z_1+ab,z_2,z_3),                                  (3)

as a degree-two map on eight independent block bits. For each fixed a,b its reachable true menu misses exactly one four-bit z pattern, namely

z_0=0, z_1=1+ab, z_2=z_3=1.                               (4)

All other z values have a genuine local preimage by the verified prior map and this actual shift. The total image is 60 of 64 six-bit states. Its affine hull is full F2^6 (cardinality >32 precludes any proper binary affine subspace). It is truly nonaffine. Membership/counts can be mechanically computed on the actual fixed small input block (256 possibilities or exact quadratic image Walsh).

The translation period of its bad set is TRIVIAL. Any period in the six readouts must have zero changes in z0,z2,z3 because these coordinates are fixed on all four bad profiles. Write changes in a,b as u,v and in z1 as w. Preserving (4) for all a,b requires

(a+u)(b+v)+ab = u b+v a+uv = w    for all a,b.

This forces u=v=0 and then w=0. Thus no constant or affine line period hides the bad-event global mode dependence. Nevertheless the density of bad points is exactly 1/16 on EACH fixed-(a,b) four-z-bit coset. This is the crucial partial balance beyond translation periods/full independence.

## 6. Actual globally shared coupled profile code and strict oracle separation

Take a simple four-regular toroidal square grid G on m=t^2 vertices, t>=3, with a separate real block (3) at every vertex. Enforce by actual affine profile constraints that all local a,b output bits agree globally (two common bits). Equate the four z output ports along the corresponding actual graph edges (one bit per edge). Section7 gives actual D4 central equations and physical source encoding for these constraints. Each local menu has full affine hull, so the actual affine profile model is:

two independent global a,b bits,
one independent edge bit per graph edge (number 2m),
with the indicated local readouts.

Thus global affine dimension 2+2m. Each local reachable profile space full six-bit cube. Bad event probability 4/64=1/16 under the actual uniform profile law. These events genuinely depend on both global common coordinates (nonlinear ab in missing pattern), and no local event period removes that dependence.

In any actual Gaussian affine coordinate basis, the six-dimensional local readout span U_i consists of the common two-dimensional global subspace C plus the four incident edge normals, independent. Therefore for the sparse actual grid neighbor graph, every nonempty nonneighbor family contains the two common global forms, and the earlier full-readout-reset independence hypothesis U_i∩span(nonneighbor U_j)=0 FAILS. In the growing grid each vertex has nonneighbors. Since T_i=0, local period quotient does not remove this failure. A graph made complete to allow full reset would have unbounded dependency degree and lose a fixed p=1/16 elementary LLL guarantee. Thus there is a real method distinction.

However for grid nonneighbors, W0 of Section2 keeps the common global a,b unchanged and every nonneighbor's actual edge readouts unchanged. It certainly includes the directions varying the four edges incident to i, because their other endpoints are actual neighbors of i. Its local image at i is EXACTLY the four z directions holding a,b fixed: global bits cannot vary (already needed by the nonneighbors), and all four edge bits can vary. It may permit further changes on edges elsewhere touching only neighbors; those do not alter this local image or the balance proof. By (4), each coset of this local H0 (one fixed a,b value) has exactly one bad of sixteen points. Hence the maximal balance condition (2) PASSES with p_i=1/16. Thus uniform translation by W0 is a verified resampling oracle despite neither full local independence nor a nontrivial local period. It need not reset or change the shared globals at all.

This sparse dependency graph is mechanically acquired on this family without hidden global bit names: compute intersection C=intersection_i U_i of actual readout spans. It is exactly the two global coordinate space because no actual edge is incident to all vertices. Quotient each U_i by C; their pairwise intersections are nonzero exactly when the two vertices share an edge (independent edge forms). Use this quotient-intersection graph as candidate, then VERIFY local period/maximum W0/coset balances in the actual affine code. This is only a candidate acquisition approach on arbitrary inputs—never infer the condition solely from a common span. On the actual family it finds exactly the degree-four graph and all checks pass after arbitrary Gaussian affine coordinate mixing.

Numerical LLL as before: x_i=1/5 gives x_i(1-x_i)^4=256/3125>1/16. Thus polynomial expected true profile acquisition and exact preimage backfill. The global affine profile dimension linear and every local menu genuinely nonaffine. Unlike the earlier independent-profile example, the naive all-readout dependency is complete because every vertex reads a,b; this shows why the actual coset balance test matters. Uniform rejection of entire profiles still has exponentially small success on large grids: conditional on any fixed a,b, vertices in an independent set ≥m/5 see disjoint independent edge bits, each fail prob1/16, so probability avoiding all <=(15/16)^(m/5), uniformly in a,b. Resampling with balanced partial oracle circumvents that true measured rarity. No arbitrary runtime lower bound.

## 7. Actual coherent D4 source realizing the shared profile chart

Use fixed eight-element D4 with elementary binary quotient and center {1,r^2}, true commutator of distinct quotient axes giving r^(2 product). The following supplies a verified semantic group layout and proper degree-bounded OR3 physical source, not merely an abstract six-bit menu.

At each vertex take ten generator groups:
* eight free axis-bit generators X1,X2 (rotation), Y1,Y2 (reflection), D (rotation), C (reflection), A (rotation), B (reflection). Their quotient scalar bits are precisely x1,x2,y1,y2,d,c,a,b. Each has four-element actual axis unary domain and independent center bit.
* two unit-quotient generators U (reflection axis fixed quotient1) and V (rotation axis fixed quotient1), each genuine size-two domain with center bit free.

For all ten generators make true inverse groups by ten inverse multiplications with ten actual identity-pinned results. For the four X_i,Y_j pairs and five additional pairs D,C; D,U; A,B; A,U; V,B, create three actual forward commutator multiplications each (generator product then multiply by its two stored inverses). There are nine pair products with 27 fresh intermediates. Their resulting central exponent bits are the four x_i y_j, d c, d, a b, a, b. Thus port z1+a b (second z-type output of (3)) is the product of the four appropriate central commutators x1y1,x2y2,dc,ab, requiring three additional forward multiplications with fresh outputs. Ports z0=d,z2=x1y2,z3=x2y1 and the separate a,b ports are direct commutator outputs. All true center results independent of the freely chosen generator center bits. Every group product is genuine ordered D4 multiplication with actual verified truth table.

For each actual grid edge, pair its designated z port groups by one fresh central product and pin its result to identity, imposing equality of their true exponent bits. To enforce a and b common to all vertices, choose any actual graph spanning tree and for each tree edge impose analogous central product identity pins on the endpoint a ports and separately on the b ports. Number of actual equality-pin factors

E = 2m +2(m-1)=4m-2.

These are true affine equalities in image profile bits; no equality of private generator centers required. The tree is only for actual global consistency constraint encoding, not the event dependency graph. After exact local inverse/forward quotient/center elimination, eight generator quotient scalar bits per module remain free before image constraints, their unit bits fixed, and the only residual constraints among modules are exactly these true profile equalities (all commutator outputs quotient zero). This is a COMPLETE actual local map plus global affine chart, not a guessed menu. Generator centers (ten per module, including two fixed-quotient units) free and all other semantic group values determined by their true inputs. The source can be solved from its verified layout; no general blind raw OR3 parser claimed.

Counts per module: 10 generators +10 inverses +10 inverse identity results +27 commutator intermediates +3 aggregate intermediates =60 semantic group variables. Multiplication factors 10+27+3=40. Unary domains 8 axes of size4, 2 unit domains size2, 10 identity singleton pins. Each of E equality-pin factors adds one new group, one multiplication, one singleton pin. Thus global semantic groups g=60m+E, multiplication M=40m+E; axes8m, units2m, singleton10m+E.

For bounded occurrence create one actual onehot8 packet per factor occurrence, K=3M+20m+E=140m+4E, with K-g true consecutive equality clone links. Each packet one original factor and at most two equality links. Use the same verified proper OR3 truth encoding:
* onehot8 packet 41 Boolean variables/62 rows, each indicator occurrence15;
* true multiplication 448 actual forbidden-triple clauses, port-indicator occurrence56;
* equality 56 private helpers/112 clauses, indicator occurrence14;
* forbidden unary category unit encoded with all four sign choices on two fresh helpers: four forbidden for axis (8 helpers,16 rows), six for unit (12 helpers,24 rows), seven for singleton (14 helpers,28 rows).

Therefore exact physical counts

Boolean variables =97K-56g+8(8m)+12(2m)+14(10m+E)
                  =97K-56g+228m+14E,
OR3 rows =174K-112g+448M+16(8m)+24(2m)+28(10m+E)
         =174K-112g+448M+456m+28E.

Every indicator occurs at most 15+56+2*14=99 times, helpers at most4. Proper distinct signed rows, true exact packet/clone/factor/domain backfill as previously proved. The source is connected: within each module base X/Y products and d/c and a/b products meet the common z1 aggregate, unit commutator generators attach, all inverse/identity auxiliaries connected. Grid z-edge equality factors and common-global tree factors join modules. Actual physical graph contains the grid minor by contracting module branches and actual edge-factor paths. This is a fixed degree bounded genuine OR3 source, not exact5 or higher-girth. No universal parser or reduction claim. All oracle-generated feasible profiles reconstruct actual local groups and the real physical word.

## 8. Contribution and boundary

The key new theorem is the NECESSARY AND SUFFICIENT balance check for maximal allowable fixed uniform-translation oracles with strong all-input nonneighbor preservation, not just another product LLL example. It handles genuinely nonperiodic dependence on shared global profile coordinates without resampling them, provided conditional bad density balances on every actual allowed local coset. The strict complete source control verifies a case where the original full-local-span Gaussian reset test fails and local period removal cannot fix it, but the new balance test and genuine sparse LLL do. This is a true nonuniform semantic profile route, not a generic law on raw defect masks. There may be no suitable sparse graph or useful balanced menus on other inputs; failure does not rule out more general state-dependent/nonuniform oracles. No general NP inclusion, highgirth solver or universal favorable conditional structure.