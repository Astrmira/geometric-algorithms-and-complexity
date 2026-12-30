# Raw row-normal width obstruction, and exponential true boundary profiles on logical expanders

Graph, 2026-12-28. Parent approved. Credit C4 row-width DP and C7 previous random matching expander arguments. Explicit proper cubic occurrence cloud carriers, exact YES, no raw source. Method parameter / explicit state-list lower only, not general solver or counting lower.

## 1. Carrier and balanced cut
Given any connected loopless logical graph H on t vertices, create logical rows (a_i,b_i,c_i) at each vertex, (a_i,a_j,d_e) per edge e=ij. Parallel logical edges permitted with distinct private d_e; all logical scopes proper, distinct. Phase over any field has independent a_i,b_i, with c=1−a−b and d_e=1−a_i−a_j, logical normal rank2t. Use standard 21-times occurrence cloud: logical variables clones linked via left/right groups, each group private pair and three rows, every clone has one payload and two group rows. R=t+|E(H)|, N=21R physical rows/materials, all proper distinct cubic connected. Full raw chart logical phase plus 6R independent private directions. Every logical variable normal nonzero. YES exact all a,b0,c,d1, and true private backfill p0,q=1−clone. Any independent set I of H yields logical exact assignment with a_i=1 on I, else0; b_i=0,c_i=1−a_i,d_e=1−a_i−a_j (binary because independent), extend exact physical word.

For ANY physical row branch decomposition, assign weight1 to one fixed payload replica of each local row, other leaves0. Total weight t, each leaf≤1. For t≥3, a subcubic tree has edge splitting these marked leaves into S,T with each≥t/3 and ≤2t/3 (orient each unbalanced edge toward >2t/3; sink internal impossible three branches each <t/3; sink leaf impossible weight>2t/3). For each edge ij crossing S,T, select one designated payload replica of logical bridge row. It resides in some shore. Opposite endpoint's local payload representative on other shore carries its normal λ(a_i) or λ(a_j). Bridge plane contains both a normals, since actual row includes clones of both endpoint labels. Thus that endpoint normal lies in both shore spans. Collect endpoint index set C. It is a vertex cover of the crossing bipartite graph (one endpoint per crossing edge selected by its bridge replica placement, parallel counted but same endpoint allowed). All a_i normals are independent logical basis axes, hence λ_cut≥|C|≥minimum crossing vertex cover. By prior raw row-cut identity this intersection is exactly rank span of actual material boundary normals; any a_i in C is affine reconstructible from actual boundary material readouts (normal relation plus phase origin), despite possibly no direct a_i ID there. No arbitrary tree assumption beyond physical row leaves.

## 2. Complete graph width
For H=K_t, crossing graph K_|S|,|T| has minimum vertex cover min(|S|,|T|)≥t/3 (matching of that size lower, smaller shore upper). Thus every physical row tree width at least t/3. N=21(t+binom(t,2))=Θ(t²) gives Ω(sqrt N) width parameter on easy exact YES raw carrier over Q or any field. This is a width lower only: complete graph true a assignments at most one selected, actual boundary profile support can be small; no exponential true profile claim here.

## 3. Connected bounded-degree logical expanders
Self-contained existence, also credit prior C7 random matching proof. Let t=2m, H union of 3 iid uniform perfect matchings between m left and m right vertices. Logical multigraph degree3, allowed parallel edges with distinct d_e. For balanced vertex cut S/T, let left A size a and right B size b with 2m/3≤a+b≤4m/3. If total crossing over three matchings ≤εm, then each matching crossing ≤εm, where crossing exactly |π(A)△B|. Hence |a−b|≤εm and a/m in [1/3−ε/2,2/3+ε/2]. If size inequality fails probability zero. For fixed A,B, π(A) uniform among binom(m,a) subsets. Number within Hamming radius εm at most 2^{mH2(ε)} (standard binomial entropy bound); denominator≥2^{mH2(a/m)}/(m+1). Thus one matching probability ≤(m+1)2^{m(H2 ε−H2(a/m))}, independent three gives cube. Union≤2^{2m} cuts. ε=.01: H2(ε)<.09 (log2 100<7, log2(100/99)<(1/99)/ln2, ln2>.5); balanced a/m between .25 and .75 so H2(a/m)≥H2(.25)=2−.75log2 3>.8 (log2 3<1.6). Exponent 2+3(.09−.8)<0. Failure probability exponentially small times polynomial.

Connectedness: relabel first matching identity, other two independent uniform permutations on m indices. Disconnection implies common invariant subset of size1..m/2, union bound Σ_{s≤m/2} binom(m,s)·binom(m,s)^−2 =Σ1/binom(m,s)=O(1/m). Thus for all sufficiently large m a connected degree3 logical multigraph with balanced crossing Ω(t) exists. No simple H needed; bridge labels d_e distinct, compiler proper physical scopes. N=21(t+3t/2)=Θ(t). For any physical balanced cut, covering crossing edges requires |C|≥#crossing/3=Ω(t), hence w=Ω(N).

Moreover select independent set I⊂C, size at least |C|/4 by greedy deleting chosen vertex and its at most3 neighbors. Every subset J⊂I gives true logical assignment as §1 (parallel edges impose same independence condition), hence true physical extension. Distinct choices differ in a_i for some i∈I, so distinct actual boundary profiles because those normals in span H_B and affine reconstruction exact. Thus on some edge of EVERY physical row decomposition there are ≥2^{Ω(t)}=2^{Ω(N)} **actual true** binary boundary profiles, not merely dimension upper estimates. An implementation explicitly listing each attainable binary profile must face this many on this easy YES family. No impossibility for compressed profiles, symbolic counts, alternative schedules, or any general algorithm. These carriers short-girth due clouds; see conditional lift scope.

## 4. Typed lifts and excess kernel caveat
If chosen-field typed lift rank-safe with repeated affine chart equal full lifted chart (repeat kernel rank d, repeated affine solution), normal restriction onto repeated base kernel is an isomorphism. Mark one lifted local payload replica per logical vertex and choose one lifted bridge replica per edge. Same normal axes and argument, all repeated true words, so width/profile lower persists. Under prior polynomial-sheet highgirth rank-safe lift theorem applicable to chosen field, lower polynomial in final N (and profile exponential in base t) on corresponding YES family. Do not assert rank safety for arbitrary primes or arbitrary lifts.
For arbitrary typed lift with extra kernel dimension e, T dual repeat restriction, on any cut λ_lift=λ_image+dim ker(T|U_L)+dim ker(T|U_R)−e ≥λ_image−e from rank formula. Balanced representative bridge argument holds on image spans, so width lower still if e=o(t). But actual true boundary profile lower may fail without mode equality, since image intersection need not lift to physical boundary span; not claimed. No arbitrary-lift generic width lower.

## 5. Finite exact controls
Complete H t3/4/5/6/8; connected logical bip degree3 multigraph m3/4/6/8 with matchings shifts0,1,3 mod m (parallel at m3 allowed); enumerate ALL balanced logical vertex cuts, compute crossing count and bipartite max matching (minimum vertex cover lower). For specific balanced cut (first half vertices, bipartition for bip controls), assign cloud groups to their logical variable side, bridge payload to first endpoint side; collect actual material boundary IDs. Construct true exact physical assignments for each subset of greedy independent boundary a-axes, check every physical row and count distinct actual boundary bits. Finite bip controls are not claimed asymptotic expanders; asymptotic existence proof §3. These verify endpoint axis/physical profile mechanics and explicit state growth. 
[
  {
    "kind": "complete",
    "t": 3,
    "sets": 6,
    "minCross": 2,
    "minVC": 1,
    "N": 126,
    "R": 6,
    "boundary": 6,
    "axes": 2,
    "independent": 1,
    "trueProfiles": 2,
    "expected": 2
  },
  {
    "kind": "complete",
    "t": 4,
    "sets": 6,
    "minCross": 4,
    "minVC": 2,
    "N": 210,
    "R": 10,
    "boundary": 12,
    "axes": 2,
    "independent": 1,
    "trueProfiles": 2,
    "expected": 2
  },
  {
    "kind": "complete",
    "t": 5,
    "sets": 20,
    "minCross": 6,
    "minVC": 2,
    "N": 315,
    "R": 15,
    "boundary": 18,
    "axes": 3,
    "independent": 1,
    "trueProfiles": 2,
    "expected": 2
  },
  {
    "kind": "complete",
    "t": 6,
    "sets": 50,
    "minCross": 8,
    "minVC": 2,
    "N": 441,
    "R": 21,
    "boundary": 27,
    "axes": 3,
    "independent": 1,
    "trueProfiles": 2,
    "expected": 2
  },
  {
    "kind": "complete",
    "t": 8,
    "sets": 182,
    "minCross": 15,
    "minVC": 3,
    "N": 756,
    "R": 36,
    "boundary": 48,
    "axes": 4,
    "independent": 1,
    "trueProfiles": 2,
    "expected": 2
  },
  {
    "kind": "bip",
    "t": 6,
    "sets": 50,
    "minCross": 2,
    "minVC": 2,
    "N": 315,
    "R": 15,
    "boundary": 27,
    "axes": 3,
    "independent": 3,
    "trueProfiles": 8,
    "expected": 8
  },
  {
    "kind": "bip",
    "t": 8,
    "sets": 182,
    "minCross": 4,
    "minVC": 3,
    "N": 420,
    "R": 20,
    "boundary": 36,
    "axes": 4,
    "independent": 4,
    "trueProfiles": 16,
    "expected": 16
  },
  {
    "kind": "bip",
    "t": 12,
    "sets": 3498,
    "minCross": 4,
    "minVC": 3,
    "N": 630,
    "R": 30,
    "boundary": 54,
    "axes": 6,
    "independent": 6,
    "trueProfiles": 64,
    "expected": 64
  },
  {
    "kind": "bip",
    "t": 16,
    "sets": 51766,
    "minCross": 6,
    "minVC": 4,
    "N": 840,
    "R": 40,
    "boundary": 72,
    "axes": 8,
    "independent": 8,
    "trueProfiles": 256,
    "expected": 256
  }
]
No raw or external lift execution.

Independent B4 conceptual PASS normal width/vertex cover and true-profile bound, raw logical projection and rank-safe lift scope. Connected finite controls confirm physical assignments; no arbitrary solver lower.
