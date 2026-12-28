# Actual raw approximate region recovery on dense-port nonlinear primitive-region images

NAV, 2026-12-28. Bridge the preceding generic measured spectral cut-region acquisition to an ACTUAL highgirth primitive coherent-region construction. Prove the random guard reservoir has uniform small/large volume edge expansion with constants INDEPENDENT of its reservoir ratio J (fixed but arbitrarily large), transfer through actual guard-row incidence paths, separated repair, bounded paths from non-guard vertices, and assigned shared-port labels. Every primitive block interior then has actual unnormalized Laplacian gap bounded below uniformly in J, while its relative external edge boundary is O(1/J). Consequently the deterministic rational spectral greedy-ball algorithm, on only the actual raw graph and numeric size/gap parameters, recovers the UNKNOWN primitive-region partition up to arbitrarily small prescribed constant misassigned/omitted volume by choosing J sufficiently large. This works for ANY gluing of these good primitive regions respecting their physical degree-one ports and degree-three identified shared labels, not only one base source. No exact raw parser, no semantic mode recovery from approximate blocks alone, no generic hidden partition existence or source solver. Pure abstract graph/physical incidence math.

Mothers:
- B2-native-actual-highgirth-dense-port-three-mode-coherent-region-separated-robust-guard-subdivided-expander-uniform-Boolean-retraction-nonlinear-triple-charge-majority-nonaffine-weight-proof-NAV-C7-20261228.md (37,320B, independently PASS; local construction, guard/phase robustness, separated internal repair).
- B2-actual-graph-measured-hidden-expander-region-cut-separation-low-Laplacian-projector-rational-Bernstein-filter-greedy-dense-ball-approximate-cluster-acquisition-physical-owner-edit-bound-proof-NAV-20261228.md (16,696B, independently PASS with size-bound clamp addendum; generic measured acquisition).
- C7 alternative RAL guard entropy and separated-repair methods. This proof strengthens guard connectivity/selected-support activation to uniform all-cut expansion of its physical guard subgraph, and applies a generic bounded-distance anchor transfer to the whole actual primitive interior. It does not assume the full typed graph an expander without proof.

## 1. Original random guard auxiliary graph: explicit uniform volume expansion

Recall the actual primitive region guard construction. P_e=45L external pad labels degree2 in guard incidences, P_i=J P_e internal pad labels degree3 there. Total pad guard halfedges D_g=2P_e+3P_i. Guard row count R_g=D_g/2, owner count U=D_g/6; each owner on three actual guard rows, each row has two pad slots. Independently uniform pad halfedge matching to these D_g slots, independently uniform owner grouping. Condition on that grouping. The auxiliary bipartite multigraph H has one edge per actual guard pad slot joining pad to row owner, pad degrees2 or3, owner degree6, total D_g stubs per side, degree volume 2D_g. No use of Boolean bits in this section. Let D denote D_g here only, and P=P_e+P_i satisfy D/3<=P<=D/2.

We prove a fixed rational constant gamma>0, INDEPENDENT of J, such that with probability 1-O(D^-c) for some absolute c>0, every nonempty shore S of auxiliary vertices has

    |delta_H(S)| > gamma min(vol_H(S),vol_H(V\S)),

when both shores nonempty (we only need a weak >=). Here vol is sum of actual degrees with multiplicity, and all cuts count actual auxiliary edges. Explicit choices:

    epsilon=40^(-10),     gamma=min(1/10,(epsilon/56)^2).

These extremely conservative constants are fixed positive. They are not practical spectral thresholds, but ensure uniformity over any mixture of degree2/3 pads. It suffices to consider smaller-volume shore (volume<=D). Let A pad set, B owner set, h chosen pad halfedges, b=|B| so chosen owner slots count6b. Write t=h+6b<=D for volume, j actual matched pairs internal to this shore, c=t-2j its actual crossing count. A low cut has c<=gamma t<=t/10. Hence

    j >= 9t/20,     9t/20 <= h,6b <= 11t/20.

### 1a. Small-volume union bound, t<=epsilon D

If |A|=u, its pad degree2/3 implies h/3<=u<=h/2, so u>=3t/20. Also b>=3t/40. More usefully total selected node count satisfies

    u+b <= h/2+(t-h)/6 = t/6+h/3 <= 7t/20.

For fixed feasible counts t,u,b,h, number choices of actual label sets <=binom(P,u) binom(U,b). Using P<=D/2,U=D/6, the above lower u b bounds and e<3, each eP/u,eU/b <=10D/t. Consequently choices <=(10D/t)^(7t/20). This overcounts sets of inconsistent halfedge counts, harmless.

For fixed actual A,B, the event of at least j_0=ceil(9t/20) internal matches requires some j_0 distinct selected pad stubs matched to distinct chosen owner slots. Union over choices and bijections; each prescribed partial list matching occurs with probability 1/(D)_{j_0}. Endpoint choices <=2^t, and j_0!/(D)_{j_0} <= (j_0/(D-j_0+1))^j0 <= (2t/D)^j0 when t<=D/2. If j_0>h or >6b the event impossible. Since 2t/D<1 in the small regime, probability <=2^t (2t/D)^(9t/20). Multiply by label choices:

    bound <= [20 (t/D)^(1/10)]^t.

For each t at most (t+1)^3 possibilities of u,b,h. By epsilon choice, 20 epsilon^(1/10)=1/2. Below t<=sqrt(D) summing (t+1)^3 [20 D^(-1/20)]^t is O(D^-c) with fixed c>0 (for large D geometric tail; minimum positive t only improves). Above sqrt(D) up to epsilon D, summing polynomial times 2^-t exponentially small. This count includes multiple auxiliary edges because it uses actual stubs. Constants no J dependence.

### 1b. Large-volume entropy, epsilon D<=t<=D

Write alpha=h/D, beta=6b/D, xi=j/D, d=c/D=alpha+beta-2xi. Then epsilon<=alpha+beta<=1, 0<=d<=gamma<=1/10. In particular alpha>= (1-gamma)epsilon/2>=epsilon/4 and alpha<= (1+gamma)/2<=3/4. Same for beta. For fixed actual pad set and owner set, the matched owner slots of the pad halfedges are a uniform h-subset of D. Probability of exactly j incident to chosen owner slots is

    binom(beta D,j) binom((1-beta)D, h-j) / binom(D,h).

Let H_b denote natural-log binary entropy. Multinomial/binomial entropy upper bounds and denominator lower exp[D H_b(alpha)]/(D+1) give probability exponent per D at most

    -H_b(alpha) + beta H_b(xi/beta)
               +(1-beta) H_b((alpha-xi)/(1-beta)),

up to a factor D+1. Pad label subset choices according to the two degree types: for profile of selected fractions x_e,x_i, log choices <=P_e H_b(x_e)+P_i H_b(x_i) <=(D/2)H_b(alpha) by degree-weighted Jensen (every pad has at least two stubs), since 2P_e x_e+3P_i x_i=alpha D. Owner choices <= exp[(D/6)H_b(beta)]. A polynomial number of all these count profiles. Therefore normalized exponent for union bound across any such profile with d small is at most

    F = -(1/2)H_b(alpha)+(1/6)H_b(beta) + H(U_bit | V_bit),

where U_bit=whether pad endpoint selected and V_bit=whether owner endpoint selected for the actual empirical joint matching table; its marginals alpha,beta and disagreement prob d. The two conditional entropy terms in previous display are exactly H(U_bit|V_bit).

The binary disagreement indicator and V_bit determine U_bit, hence H(U_bit|V_bit)<=H_b(d). Conversely U_bit and disagreement determine V_bit, so H_b(beta)<=H_b(alpha)+H_b(d). Thus

    F <= -(1/3)H_b(alpha)+(7/6)H_b(d).

On alpha∈[epsilon/4,3/4], H_b(alpha)>=H_b(epsilon/4)>=epsilon/4 (since epsilon/4<1/e, and entropy symmetric unimodal). Also H_b(d)<=2 sqrt(d)<=2 sqrt(gamma)<=epsilon/28, using the elementary bound h(x)<=x ln(e/x)<=2sqrt(x). The gamma choice hence gives

    F <= -epsilon/12 + epsilon/24 = -epsilon/24.

Uniform negative, independent of J. Polynomial union profile factors times exp(-epsilon D/24) tend to zero. Combining small/large t and using complement for larger shores gives the asserted actual volume expansion event with polynomially small failure, uniformly over pad mixtures. Since every auxiliary vertex degree>=2, its ordinary vertex-count edge expansion is at least

    h_aux = 2 gamma.

All constants can be stated rationally, no compactness/numerical hidden entropy threshold. J must still meet the earlier Boolean guard purity entropy requirement, but this expansion lower itself does NOT decay with J.

## 2. Actual original physical guard subgraph expansion

Let G_g be the actual guard-only incidence subgraph on all guard pad labels (external and internal), all owner labels, and guard row vertices. Omit each external pad's equality incidence for this subgraph. This graph has degrees2 (external pads) or3 (internal pads, owners, guard rows), maxdegree3. The auxiliary H edge is realized by the ACTUAL length2 path pad--guard row--owner. A row has two pad slots, so its one row-owner edge is used in two such auxiliary paths; pad-row edges each only one.

For any physical guard vertex shore S, put T=S∩{pad and owner labels}. Let c=|delta_Gg(S)|. Each aux edge crossing T has a physical length2 path crossing S, whose physical edge can account for at most TWO aux edges (only row-owner has reuse two). Therefore |delta_H(T)|<=2c.

Map every actual guard row vertex to its owner label. Each owner has exactly3 such rows. A guard row whose own membership in S differs from that of its owner contributes its unique actual row-owner crossing edge, so at most c such discrepancies. Thus

    |S| <=4|T|+c,    |V_g\S|<=4|{pads,owners}\T|+c.

Together with aux expansion,

    min(|S|,|V_g\S|) <=4(2c/h_aux)+c,
    gamma_g := (8/h_aux+1)^(-1)

is a valid physical guard edge expansion lower bound. Empty/full T cause no issue (their min zero). This transfer counts actual incidence edge reuse and requires no guard truth assignment. In particular initial guard physical subgraph connected; connects whole primitive as in earlier proof. gamma_g uniform constant independent of J.

## 3. Separated repair preserves uniform FINAL physical guard expansion

Use the exact separated local short-cycle repair from primitive theorem, increasing its fixed radius R if necessary so R+1>=4/gamma_g (also retain earlier R bounds for actual cloud/purity). This is a fixed constant independent of L and can be chosen independent of J for new expansion condition; previous local gamma_0 cloud bound likewise independent of J. For any fixed J, earlier collision/separation and donor count estimates remain polynomially high probability with this fixed R. The repaired actual graph has growing incidence girth g=2 floor(log_2 L/64), proper distinct rows, and different switch blocks final physical distance >4R+10. Only guard pad-slot or owner-slot switches modify G_g; each such switch removes at most two OLD actual physical guard edges and inserts two. Other switches leave guard subgraph unchanged. Guard vertex set and its degree sequence unchanged.

Let G_g' be final guard subgraph. For any shore S of size<=half its actual vertices, split induced connected components T in G_g'[S]. They have no final edges between them, so actual cut counts add. Let a=|T|>0. Original cut on same labels at least gamma_g a. Count b switch blocks that remove any crossing edge of this original cut no longer crossing because removed. More generally every decrement from original cut count to final at most number of old crossing edges removed, <=2b. Each counted removal has an endpoint in T that is itself a vertex of that block (an actual removed guard incidence endpoint). No ambiguity about a contracted or deleted auxiliary vertex. Representatives of distinct blocks in T pairwise final distance>4R+10. If b>=2, T is connected in the FINAL induced GUARD graph; for every representative choose a simple internal path to another, first R+1 vertices in its radius-R ball, disjoint across reps. Therefore b(R+1)<=a, lost cut<=2b<=gamma_g a/2. If b=0 no loss. If b=1 and a>=4/gamma_g, lost cut<=2<=gamma_g a/2.

For b=1 small a<4/gamma_g fixed threshold, final actual induced connected T is a TREE for sufficiently large L because its size a smaller than final physical girth g. Here all full guard subgraph vertices degree2 or3, and every degree2 vertex is an external pad, adjacent ONLY to degree3 guard row vertices. If tree a>=2, each included degree2 vertex has at least one included degree3 neighbor (by connectedness). Each degree3 neighbor incident to at most3 such vertices. Thus number c3 of degree3 vertices in T is >=a/4. Tree degree count gives

    |delta_Gg'(T)|=2(a-c3)+3c3-2(a-1)=c3+2>=a/4.

For a singleton its degree>=2 similarly. This is why we use actual mixed degree structure, not a false fully cubic tree bound. In all cases final cut >=gamma_g' a, with

    gamma_g' = min(gamma_g/2, 1/4).

Sum over all induced T in S, use complement for larger shores. Thus G_g' has constant final all-cut expansion, uniform in J. This extends earlier guard connectivity and selected-bit activation estimates; no exact-word assumption. The small-tree case is required for arbitrary cuts after localized repair. Distinct repair blocks property remains as in local mother, with donor-distance proof direction from donor toward target.

## 4. Bounded-path anchor transfer to the ENTIRE primitive interior

General deterministic lemma (actual graph, no probability): let W subset of vertices of G, its induced internal subgraph have vertex-count edge expansion h>0. Let a:V→W be an anchor map identity on W, with actual paths from each v to a(v). Suppose at most B vertices mapped to any anchor (including itself), and any actual edge used by at most C of these fixed paths. Then full graph G has expansion at least (B/h+C)^(-1).

Proof: for any shore S of V, if v's membership differs from its anchor's membership, its actual path crosses S at least once. Assign first such crossing edge to v; at most C assignments per edge. Thus number of such mismatched vertices <=C |delta_G(S)|, and with T=S∩W,

    |S|<=B |T| + C |delta_G(S)|,
    |V\S|<=B |W\T| + C |delta_G(S)|.

Take minimum, use expansion of W and |delta_{G[W]}(T)|<=|delta_G(S)|. This exact cut transfer proves lemma. It also permits empty/full T because min(|T|,|W\T|)=0 gives the matching bound directly. All counting actual vertices/edge paths, no independent random assumption.

Apply to fully repaired primitive region INTERIOR I (delete all exposed degree-one port vertices and their incident edges, keep all private materials and all physical row vertices). Let W be its actual guard-only vertices G_g'. The induced subgraph on W is exactly the guard subgraph (external pad equality incidence leads to an equality row outside W, not another W vertex). Every other interior vertex is within actual graph distance<=3 of some guard external pad:
- Equality row directly adjacent to its unique external guard pad, distance1.
- Any non-guard private material X or core/subdivision Y has an actual equality row, hence distance2 to a guard pad.
- Any source row has actual X neighbor, then its equality row and guard pad, distance3.
These path types are preserved by all separated switches; boundary equality rows still present when their degree-one port leaf removed, so paths not broken. There are no other non-guard private/row categories. Guard vertices anchor to self. Choose any such short path per vertex (actual construction can exhibit, but expansion property only needs existence). In a maxdegree3 graph a ball radius3 has <=1+3(2^3-1)=22 vertices. Therefore at most B=22 actual starting vertices can anchor to any fixed guard vertex, and each edge can be used by at most C=44 paths (starts lie in union of radius3 balls about its endpoints; path length<=3). This crude bound holds regardless of overlap or true shortest-path choices.

Thus every repaired primitive INTERIOR actual graph has edge expansion at least

    gamma_I = (22/gamma_g' +44)^(-1),

constant independent of J and region size, on the new original guard expansion event and earlier separated repair event. No need separate expansion of source or mode-cloud part for this whole-interior cut result (those remain essential to Boolean retraction). This proves actual internal cut expansion, not just abstract macro type graph connectivity.

## 5. ANY gluing of these good primitive regions: hidden full-block partition with uniform internal gap

Take k genuine good repaired primitive regions of the above type at same L,J, and identify ALL their degree-one port occurrences into actual shared labels of degree3 in any permitted arrangement (e.g. earlier clause-per-row compiler, or arithmetic macroregion internal/external gluings together). Each original primitive boundary row has exactly one port (its two private labels remain), all primitive interiors disjoint, all shared labels actual IDs distinct from all primitive private IDs. After full gluing overall graph native physical maxdegree3; highgirth may be proved by earlier suitable typed repairs, not required for this spectral step. All exterior assignment changes that preserve the primitive interior and one-boundary-slot pattern preserve this argument. In particular external-only switches from earlier full constructions leave primitive interior matrices unchanged.

Define a proof comparison partition of the ENTIRE actual raw vertex set into k blocks: each primitive's interior private-material and row vertices, plus assign each global shared label to ONE of the primitive regions it actually touches (any deterministic choice if types known; algorithm will not know these assignments). Each shared label has three actual incidences, possibly several within same primitive if ports folded. At least one is to its assigned primitive. Each primitive boundary row has at most ONE shared-label incidence. Thus inside each block's induced graph, every assigned shared label can anchor along one edge to its own actual neighboring primitive boundary row. All primitive interiors themselves remain. Apply anchor lemma to this block with W=primitive interior, B=2 including self (each boundary row attaches at most one chosen shared label), C=1 (paths length1 along distinct edges). Additional internal shared-label edges only improve expansion; not assumed absent. Then EVERY comparison block has internal expansion

    gamma_B = (2/gamma_I +1)^(-1),

uniform in J, L, k and gluing. This is a genuine partition of all private/row/shared vertices, not ignoring the shared vertices at spectral interface.

For an unweighted graph of maxdegree3 with edge expansion h, unnormalized Laplacian gap >=h²/6. We recall proof to fix normalization. For nonnegative g supported on <=half vertices, layer cake gives sum_edges |g_u²-g_v²| = integral_0^∞ cut({g²>t})dt >= h sum g_v². By Cauchy and degree bound, this sum <=sqrt(sum_edges (g_u-g_v)² · sum_edges (g_u+g_v)²) <=sqrt(6 sum g_v² · energy(g)). Therefore energy(g)>=h²/6 · sum g_v². For any mean-zero real f, choose a median m, split positive and negative parts of f-m, each supported on <=half. Across every edge energy(f) >= sum energies of those two parts (cross opposite signs only increases square), and sum squared values =||f-m||²>=||f||² by mean zero. This gives the claimed unnormalized gap. Thus every hidden comparison block satisfies the exact spectral prerequisite

    a = gamma_B²/6 >0,

constant uniform in J, L, k. All graph cuts and eigenvalue comparisons count actual vertices, not source incidence degree.

Quantify actual size and EXTERNAL boundary of these blocks. Primitive has p=(93+67.5J)L private material vertices, m=(96+67.5J)L row vertices, d=9L boundary port slots. So interior size p+m=(189+135J)L. At most d additional shared labels assigned to any one block (each touches at least one of its d boundary slots). Therefore

    M_min=(189+135J)L,
    M_max=(198+135J)L,
    C_size=M_max/M_min <=2.

Let q_i be #shared labels assigned to block i and t_i the total number of its own boundary incidences belonging to these assigned labels. Then q_i<=t_i<=d (each assigned label touches some local slot). Of its d boundary incidences, d-t_i lead to labels assigned elsewhere and are cut edges. The shared labels assigned here contribute 3 q_i-t_i cut edges to row vertices in other blocks. Sum actual external boundary = d+3 q_i-2 t_i <=d+q_i<=2d. Interior private edges never cross. Hence its external-boundary-per-vertex ratio <=

    delta = 2d/(p+m) = 18/(189+135J).

This tends to ZERO as J→∞, while a above stays the same absolute strictly positive constant independent of J! This is the required parameter separation, not just intuitive communities. The guard entropy theorem demands J at least a fixed huge value; we can increase J further without invalidating either local semantic robustness or uniform-in-J expansion. Each chosen J then fixed while L,k grow. Local retraction constants may deteriorate with J but do not enter this spectral acquisition.

## 6. Mechanically recover approximate physical primitive-region partition from RAW graph

Apply the earlier measured spectral algorithm using ACTUAL global raw incidence graph Laplacian, known numeric a,delta,M_min,M_max and k (k useful for low-band count). Those size/count parameters describe construction scale, not actual region labels, port labels or semantic types. The comparison partition of §5 is UNKNOWN to the algorithm. Choose fixed J so 2delta<a. Spectral gap a-2delta then positive fixed rational, suitable for exact rational polynomial filter. M_max clamp to n actual vertex count (earlier audit addendum), no issue for k>=1. Let n_raw=#raw graph vertices=2N for full square cubic inventory. The earlier theorem yields disjoint actual vertex sets with a partial one-to-one alignment to the hidden partition and

    |E_err| <= (6 C_size+1) 1600 C_size n_raw delta/a.

Since C_size<=2 and a uniform fixed, for ANY prescribed constant eta>0 we can choose fixed J sufficiently large (and satisfying all earlier guard entropy constraints) so this upper <=eta n_raw. Thus deterministic polynomial actual-graph acquisition of approximate primitive partition with arbitrarily small prescribed constant misassigned/omitted vertex fraction on this true distributional family. No metadata for WHICH physical vertices belong to which region; only actual graph, size/count bounds and fixed spectral parameters. The output sets are actual physical IDs and can be checked for size/cut statistics, alignment proof existential. Numeric k,L may be given by the known reduction scale; not asserting blind determination of parameters on arbitrary input.

Since raw maxdegree3, any internal/crossing edge classification error touches E_err so <=3|E_err| actual edges. Any physical row whose own vertex and all incident material vertices are outside E_err has correct region assignment and all boundary/incidence classification under the alignment; at most3|E_err| affected physical row owners. Thus arbitrary small constant row-owner edit fraction also follows by choosing eta appropriately. This is a genuine raw approximate structural acquisition on the constructed image, not a generic promise all highgirth graphs have such partition.

Good event scope: new uniform guard expansion event §1 fails polynomially small in L for fixed J (indeed uniform in J as D=Theta_J(L)); combine earlier good primitive events and separated repair. For k growing choose polynomial L exponent large enough to union bound all primitives, as already in earlier full compiler; arbitrary typed internal-to-macro and external global repair after primitive construction leaves primitive interiors intact, so no new expansion event needed. This includes the dense-port clause-per-row compiler and primitive-level pieces of the arithmetic macroregion construction. No claim that spectral recovery simultaneously finds arithmetic MACROREGIONS, exact guard/pad type labels, original source signs, or full local mode menus. Approximate primitive sets with small actual corruption do NOT automatically admit the exact nonlinear retraction theorem, which required genuine local matrices and typing. A separately proved robust semantic parser or edit correction would be needed to exploit approximate sets for a blind source solver. Source coordination can still encode the full hard base problem; no universal QP/BPP conclusion.

## 7. Summary of constants, independence and scope

Explicit chain: epsilon=40^-10, gamma=min(.1,(epsilon/56)^2), h_aux=2gamma, gamma_g=(8/h_aux+1)^(-1), gamma_g'=min(gamma_g/2,1/4), gamma_I=(22/gamma_g'+44)^(-1), gamma_B=(2/gamma_I+1)^(-1), a=gamma_B²/6. Choose separated repair R+1>=4/gamma_g as well as prior local bounds, fixed independent of L. All constants positive rational, conservative. Choose J sufficient for prior guard entropy plus 2delta<a and desired error (delta=18/(189+135J)); J fixed but may very large. No practical efficiency/numerical threshold claim. This establishes the actual measured cut-separation premise in a full class of true positive cubic region gluings rather than merely suggesting spectral clustering.

Uniform guard expansion is proved for arbitrary pad type mixture before and after the specified separated repair, through exact volumes/physical cuts, not from Boolean exact assignments. Whole primitive interior transfer uses actual bounded-length paths to the guard. Raw acquisition outputs approximate partition only, no local table completeness on corrupted components, generic raw structure or solver guarantee. No numerical stock run.
