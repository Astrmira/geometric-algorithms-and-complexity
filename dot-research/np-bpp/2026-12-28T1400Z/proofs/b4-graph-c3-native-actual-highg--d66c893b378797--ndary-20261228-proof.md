# High-girth method boundary for bounded-concrete-support robust Fourier transport certificates

Pure abstract native proper cubic Boolean incidence. This is a different limitation from the earlier separate-per-material anchor alias lower bound: it applies to DIRECT concrete term transport as well, but only one-stage certificates with fixed bounded actual material support of each concrete lift basis form and fixed bounded atom rank. The proof constructs approximately consistent local exact-one tree pseudo-moments and tests the full concrete residual against them. It shows the **max-row-charge** legal defect certificate is necessarily sublinear as incidence girth grows, even without aliases. This is not an allword defect lower for the input, nor a general solver/certificate-system lower; dense concrete XOR lifts, tracked affine pins, alternative uses of weighted syndrome charge and other methods are outside the proved boundary. No raw run.

## 1. Setting and precise claim

Let an actual positive proper square cubic incidence matrix A have N rows/materials, incidence bipartite graph 3-regular with girth g→∞. Use the full original odd chart, homogeneous h=1+x, Ah=0, no pre-pins. Actual legal words W=sum x_i<=N/3 have Qlin=(3W-N)/2<=0 and parity defect D=sum_r (Ah)_r. On every odd word Qlin equals true count-three Q3.

Consider the earlier exact indicator certificate and its direct concrete-coset transport robust proof:

    gamma Qlin|odd = beta + sum_j lambda_j I_j,
    gamma,beta,lambda_j >=0.

Each selected I_j is a genuine independent chart normal subspace phase indicator of rank <=h0 for a fixed constant h0. Its lifted indicator uses a concrete basis whose individual XOR forms each have support size <=s0 in the original N physical material bit coordinates, where s0 is a fixed constant independent of g,N. The lifts are globally genuine nonnegative phase predicates as in the previous theorem. Thus each concrete Fourier form in such a lift uses at most h0*s0 physical material IDs. Allow dense row-span witnesses when pairing equal projected normal terms; their lengths will be charged. All chart positions matched exactly, including virtual zero coefficients. Assume the direct transport residual expansion uses arbitrary mixtures of VERIFIED actual row-subset XOR witnesses for its equal-normal form differences, charging 2 transported mass per row in each witness. Let B_r be resulting physical row charges. No prior affine pin defects in this theorem. The robust lower certificate uses

    D >= beta / max_r B_r

when beta positive. We bound the number on the right (the certificate's asserted gap), NOT the true min D.

Normalize gamma=1 if beta>0: gamma=0 cannot have positive beta because independent chart nonempty and all pointwise indicators nonnegative. Divide beta, lambda, transport weights and B by gamma; the asserted ratio unchanged. All-one physical h=0 is an allowed reference for the full original odd chart. Using a different homogeneous reference merely twists concrete signs by known constants and can be rewritten with reference zero; actual row witnesses vanish on such reference. So take h0=0 without loss.

Write k=floor(g^(1/3)) and work for sufficiently large g with k>>h0*s0. We prove explicit uniform

    beta / max B_r = O_(h0,s0)(N/g^(1/3)) = o(N).          (1)

In particular a true fixed positive legal gap cannot be certified by this max-charge method in this bounded-concrete-support class at growing girth. Stronger unrestricted transport, tracked pin stages, or alternative uses of the weighted syndrome bound are not covered.

## 2. Local tree laws with exact stationary marginals

Assign a material vertex state x∈{0,1} with fixed marginal Pr(x=1)=1/3. Assign a row vertex a state uniformly chosen among its three actual incident material slots (the one intended selected material). The joint law on any incidence edge is obtained by taking the row choice uniform and setting the material bit to one iff its slot is chosen. Its two vertex marginals are the above; conditional transitions in the two directions agree with this edge law. Explicitly, given a material bit1 the row chooses that slot; given bit0 the row chooses one of its two other slots equiprobably. Given the row state the material is deterministic.

For any finite subtree of the incidence graph (allow truncated row neighborhoods, but keep each row's state space its full three actual slots), root it arbitrarily, sample root from its fixed marginal, then sample each child by the edge conditional law given its parent. Reversing root across an edge leaves the joint law unchanged because the two marginal-times-conditional probabilities agree with the same edge joint law. Thus independent of root, every vertex has its prescribed marginal, and any connected subtree's marginal is exactly this same local tree law (root inside it, sum out exterior branches). Every included incidence edge is consistent with its row state; any row with all three actual material neighbors included has exactly one selected material. On a forest use independent component laws.

Along a path from one material through a row to a DIFFERENT material, the two-edge transition matrix is

    x=1 -> x'=0 deterministically,
    x=0 -> x'=0 or1 equiprobably.

The total variation distance between its two conditional laws is 1/2, so its Dobrushin contraction coefficient is 1/2. Single incidence-edge transitions have coefficient at most one. Along any path of length ell between arbitrary material/row endpoint states, group consecutive material-to-material two-edge steps, leaving at most the first and last single edge. Composition contracts TV by at most

    tau(ell) = 2^(-max(0,floor((ell-2)/2))).

For any fixed start state its conditional endpoint law differs from the stationary endpoint marginal by at most this tau, because the stationary marginal is the mixture over the stationary start distribution of those conditional laws. This remains valid on paths that turn at a row: the two material neighbors are distinct because path simple. No claim of independent sibling materials within a row (they are dependent in this exact-one law).

## 3. Approximate consistency of small-support local pseudo-moments

Set k=floor(g^(1/3)), R=floor((g-1)/(8k)), L=floor(R/k), all positive for sufficiently large g. For any set S of at most k material vertices, let H_S be the INDUCED subgraph on the union of the full incidence-graph radius-R balls centered at S. Its connected components are trees. To check this carefully with induced edges: if two such balls meet or have an edge between them, their centers have distance <=2R+1 in the full graph. Any connected union component has a chain of at most |S|-1 such center steps between its centers. Fix one center in the component. Every vertex of that component lies at distance at most

    (k-1)(2R+1)+R <= 2kR+k <= (g-1)/4+k

from this center. For large g twice this radius plus one is strictly less than g. A ball of radius with 2 radius+1<g induces no cycle: breadth-first spanning tree plus any non-tree edge inside it would give a cycle of length at most 2 radius+1. Hence the entire component, contained in that induced tree ball, is acyclic. This handles unions linked by touching edges, not just overlapping balls. Assign independent tree laws of §2 to components of H_S, and call resulting distribution L_S.

We establish uniformly for every T⊆S, |S|<=k,

    TV( marginal_T L_S, marginal_T L_T ) <= delta_g,
    delta_g=2k(k+1) * tau(L),                          (2)

which tends to zero since L~g^(1/3)/8 and tau exponentially small in L. Here marginals concern the material states on T; row state variables used to define local laws.

First, H_T is a subgraph of H_S. Each connected component of H_T is a connected subtree of some H_S tree, so its individual marginal under L_S is EXACTLY its own local tree law by §2. The only possible discrepancy is correlation between different H_T components contained in the same larger tree. Centers t,t'∈T in distinct H_T components have graph distance >2R (indeed >2R+1 if an adjacent edge would connect the balls); their graph-radius-R balls otherwise intersect/connect. Their tree path distance in H_S is also >2R.

For each H_S component with at least two T material vertices, take the minimal connected subtree joining these marked vertices. Suppress every unmarked degree-two vertex to form a compressed tree, retaining all marked vertices and branch vertices. There are at most 2|T_component|-2 retained vertices and at most 2|T_component|-3 compressed edges: unmarked leaves absent by minimality, and branch count bounded by leaf count minus two. One marked vertex needs no edges. The marginal of the original tree law on the retained vertices factorizes as a tree law with transition kernels along the corresponding compressed paths (sum over their internal degree-two vertices); each retained node still stationary. Total compressed edges across components <=2k.

Cut every compressed edge whose path length is at least L. Any two marked T vertices in a remaining connected component have full tree-path length <2k L<=2R, because at most 2k compressed edges each length less than L (and if L=1 every nonempty edge cut). Therefore they belong to the SAME H_T component; a remaining component cannot contain marked vertices from different H_T components.

Instead of merely cutting, replace each cut edge's transition kernel by the stationary marginal of its child vertex independent of the parent. Root each original compressed tree once. The new joint law is product across remaining components (each cut child sampled independently with its stationary law). Replacing one such conditional kernel changes the ENTIRE joint retained-vertex distribution by at most tau(L), by coupling or hybrid: conditional TV uniformly bounded before sampling descendants, whose remaining transition rules identical. Doing this for all cut edges changes joint and hence T marginal by at most delta_1=2k tau(L). Call the modified T marginal R_T. As proved above each remaining component's marked vertices belong to only one H_T component, so R_T factors across the H_T components (possibly further within them).

Let P_T be original T marginal under L_S. Its marginal on each H_T component's marked vertices is exactly the corresponding L_T marginal by connected-subtree consistency. Product of these marginals is L_T's T law. Each corresponding R_T marginal differs by at most delta_1 by marginalization. For independent factors TV of products at most sum individual TVs (couple factors), so TV(R_T,marginal_T L_T)<=k delta_1. Triangle inequality gives (2). This proof does NOT assume genuine joint consistency of all local laws; it quantifies their small discrepancy. Empty T or a single marked vertex handled trivially.

For any concrete binary form u supported on at most k material indices define a real pseudo-moment

    m_u = E_{{L_supp(u)}} [ (-1)^(u.h) ],   h=1+x,
    m_0=1.

Assign these to characters and evaluate any polynomial supported on such concrete forms linearly; no assertion of a global law with these moments. By (2), for every larger S of at most k material vertices containing supp(u),

    | m_u - E_{L_S}[(-1)^(u.h)] | <= epsilon_g := 2 delta_g.        (3)

The factor two is usual expectation bound for sign-valued functions under TV. Every unary material mean m_(e_i)=-1/3, exactly, since stationary x1 probability1/3 and (-1)^h is +1 for x=1, -1 for x=0. Consequently E_m Qlin = N/4+(3/4)*sum_i m_(e_i)=0 exactly.

## 4. Test every concrete atom and every short XOR witness

Let H0=max(1,h0*s0) be a fixed bound on concrete form support in the residual; a lifted atom's basis union also has size <=h0*s0 (rank<=h0 each form <=s0). For sufficiently large g this is <=k. The lifted atom is genuinely nonnegative on every full physical Boolean word. Its concrete Fourier expression has r independent phase basis forms at most, with 2^r terms coefficient magnitudes 2^-r (sign twists allowed), total coefficient absolute sum one. All terms supported in the single basis union S with |S|<=k. Compare its pseudo evaluation to the actual expectation under L_S by (3):

    E_m I_tilde_j >= -epsilon_g.                         (4)

This includes arbitrary signs of the indicator phase and possible coincident concrete form expressions; the termwise absolute-sum bound remains valid.

Every pair in the direct transport residual has concrete forms u,v with equal projected normal on full odd chart, and its chosen verified XOR witness R_pair is a subset of actual rows, u+v=sum_(r in R_pair) A_r. There are no uncharged extra pin equations in this theorem. Let

    T_g = floor((k-2H0)/3),

positive for all sufficiently large g. Call a witness short if its number of actual rows is <=T_g. For a short witness choose S containing supp(u), supp(v) and ALL the material neighbors of every witness row. Its size <=2H0+3T_g<=k. Since R>=1, every such row vertex and every one of its three incident material vertices lie in the induced H_S forest. Thus L_S satisfies exact-one at every witness row, hence its h parity is even. The concrete character identity chi_u=chi_v holds pointwise under this local law. Comparing the two moments to this SAME law by (3) gives

    E_m(chi_u-chi_v) >= -2 epsilon_g                     (short witness).   (5)

For long witnesses the trivial bound >=-2 holds because both pseudo-moments in [-1,1]. Witnesses may be mixtures; apply this per pair/witness transported weight. No assumption that short witnesses all triangulate a common global forest across the certificate; local S can depend on each term/pair. No use of alias structure or highgirth parity decoding.

## 5. Evaluate complete residual, bound long mass and max charge

After normalization gamma=1, actual on-chart Qlin Fourier constant C<=N: Qlin=N/4+(3/4)sum material chars, so the constant can be at most N/4+3N/4 (indeed nonnegative since odd Q3>=0). The exact positive indicator identity has beta>=0 and constant beta+sum_j lambda_j/2^(rank U_j)=C. Thus

    beta<=N,    sum_j lambda_j<=2^h0 N.                 (6)

This uses genuine subspace phase indicators, whose on-chart constant is positive 2^-rank (not an arbitrary zero-on-chart predicate with unbounded coefficient). We consider the transport residual

    R(h)=Qlin(h)-beta-sum_j lambda_j I_tilde_j(h)
        = sum_(pair,R_pair) t_(pair,R_pair) [chi_u(h)-chi_v(h)],

with nonnegative transported term masses t and exact balance in each projected normal coset. The residual raw term absolute sum is at most N+beta+sum lambda (Qlin Fourier N including constant, each atom absolute sum <=lambda), hence total transport mass M_tot<= (2+2^h0)N. This bound holds even if identical forms are grouped/cancel first; transport uses exact row/column mass sums, so cannot inject arbitrary extra circulation mass. M_long counts those transported weights whose chosen witness is long (>T_g), weighted across mixtures. Per-row charge B_r=2 sum transported weights whose witness includes that row, so

    sum_r B_r = 2 sum_(pair,R_pair) t_(pair,R_pair)*|R_pair|
              >= 2 T_g M_long.                         (7)

Evaluate the exact concrete polynomial identity with m. All its concrete supports <=H0<=k, so this linear evaluation is defined. E_m Qlin=0 and (4) give upper bound E_m R<= -beta+epsilon_g sum lambda. The transport expansion and (5) give lower bound E_m R>= -2 epsilon_g M_tot -2 M_long. Therefore

    beta <= C_h epsilon_g N + 2 M_long,                 (8)

with C_h=2^h0+2(2+2^h0) =4+3*2^h0 (any larger fixed constant also valid). This is an approximate local-law obstruction for any such transport identity; no global pseudoexpectation existence assumed.

Finally any valid robust certificate after gamma=1 necessarily has B_max>=1/2+beta/N. Indeed evaluate its actual pointwise robust inequality at the LEGAL all-zero selected word x=0; h all ones, every s_r=1, Qlin=-N/2, lifted indicators nonnegative, so sum B_r>=N/2+beta. Thus B_max>=1/2, even if beta tiny.

If beta<=2 C_h epsilon_g N, then beta/B_max<=4 C_h epsilon_g N. Otherwise (8) gives M_long>=beta/4, so from (7) B_max>=sum B/N>=T_g beta/(2N), and beta/B_max<=2N/T_g. Hence the normalized claimed bound satisfies uniformly

    (beta/B_max)/N <= max(4 C_h epsilon_g, 2/T_g) = O(g^(-1/3)),

since epsilon_g=O(k^2 * 2^(-Omega(g^(1/3)))) and fixed h0,s0 give T_g of order k. Restoring any original gamma>0 leaves beta/B_max unchanged. In particular if normalized beta>=alpha N for a fixed alpha>0 then M_long>=alpha N/4 for all sufficiently large g and average row charge grows at least on the order of g^(1/3). The general case above also covers sublinear normalized beta and shows no constant legal-gap ratio by this max-charge extraction. If incidence girth is Theta(log N), bound is sublinear O(N/(log N)^(1/3)).

## 6. Scope and relation to prior methods

This proves a method barrier for one-stage FULL-odd positive indicator certificates lifted by fixed bounded material-support XOR basis forms and fixed rank, using the exact direct transport/actual-row witness charge and the max-charge legal gap estimate. It does not rely on alias classes, unlike the earlier separate-anchor highgirth equality witness lower. The raw row-local transport beta=0 charge<=1/2 example is fully compatible. Our positive-beta bounded-core short-girth example with max charge32 does not contradict the growing-girth assumption. Dense XOR concrete lifts, rank growing with g, tracked affine pin constraints, non-indicator proof systems, using detailed legal-syndrome structure rather than max(B_r), and general algorithms are outside the theorem. In particular, a robust proof can choose dense concrete representatives when actual algebra suggests them; this result does not rule those out. It does not assert all highgirth NO sources lack fixed legal defect gaps; it only bounds this specified certificate's returned lower estimate.

Root's exact full odd optimum Q3=72 on the fixed N40320 stock and earlier exact LP positive certificate are separate measured results, not assumed to satisfy any asymptotic or bounded-concrete hypothesis here. Tree Markov construction and TV contraction elementary; no external approximate-consistency theorem assumed. No finite control, raw scan, or general complexity inference.
