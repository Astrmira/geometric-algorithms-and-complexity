# High normalized-energy nonglobal circle minima on logarithmic-girth native YES via uniform rainbow-gap inheritance

## Scope and relationship to prior results

This strengthens the earlier C3/NAV/Graph two-cluster nonuniform-local-minimum counterfamily. That theorem obtained a positive but at most constant-energy nonglobal local minimum on connected logarithmic-girth YES by coupling two repaired clusters with one selected incidence swap. The strengthening below obtains a nonglobal local minimum whose circle energy E2 is bounded BELOW by a fixed positive constant times the full physical N, as well as bounded above by a small fixed constant times N. Thus even a local optimizer's nonvanishing NORMALIZED energy is not a valid exact-YES/NO decision certificate. The constructed instance is a genuine YES with an actual exact legal word. We make **no assertion of a lower bound on its decoded actual parity defect D**: the continuous trap may still round to an exact or near word. This is a landscape obstruction of the circle reduction, not a fixed-gap NO construction, not a lower bound on every possible solver, and not a theorem that every local optimizer fails.

The new ingredients relative to the earlier trap are a uniform (in fixed base size) transfer of a RAINBOW-partition gap, two levels of fixed-base random lift, and a macroscopic Chebyshev variance lower bound in the INITIAL global expander. The count-one local entropy estimate reuses the earlier native full-IID legal-only entropy stability method (C3/NAV), with the needed uniform argument reproved here. The prior positive trap note supplies the exact short-cycle repair/bridge-free reconnection argument, valid for any fixed connected proper cubic base. No rank preservation, no postrepair uniform spectral expansion, and no general geometric optimization result is assumed. C7/NAV independent peer scope is the uniform entropy and two-level transfer. No raw data or actual lifted family was read, generated, or numerically optimized by this author. The proof is analytical, not finite calibration.

As before the actual incidence is proper positive cubic: N material IDs and N row owners, degree3 on both sides. A legal binary word x has W<=N/3 and parity defect D counting rows with even selected count. A YES has count one at every actual row. A rainbow partition is a SINGLE three-color assignment of actual material IDs such that every actual row has all three colors; it corresponds to three disjoint exact words partitioning the materials. A rainbow gap merely lower bounds violations for that STRONGER property and is compatible with YES for the original task.

The real row-circle objective assigns to each actual row a port triple sum0 and squared sum3/2. Let E2 be the sum, over all material owner pairs, of squared port differences. Its row invariant T_r=4 a_(rv)^3-3 a_(rv) is independent of the port v, |T_r|<=1; the polynomial is 9-Lipschitz on [-1,1]. A true exact word yields a coherent zero-energy circle h_x=(3x-1)/2, invariant+1, or its negative invariant-1. At zero energy on a connected actual incidence, the Chebyshev invariant is common across all rows. See the earlier universal circle proof for these identities.

## 1. Uniform entropy bound for arbitrary fixed proper cubic base

Let B be ANY fixed proper cubic base of n0 material IDs and n0 actual rows, and let its independent permutation L-lift be the actual random cover. For each incidence type independently take a uniform bijection between its two L-copy fibers. Consider the usual empirical binary density p_v in each material fiber of an actual word, and joint row type q_r on its 8 possible binary triples, consistent by marginals. Exactly as in the previous strict-trap proof, the expected number of words with a given complete type profile is bounded by

    (L+1)^(2 n0) exp{ L [sum_r H(q_r)-2 sum_v h(p_v)] },

and the union over all profiles costs at most the total polynomial factor (L+1)^(11 n0). Here h is binary entropy and H row joint entropy, using natural logs. For completeness the word count is product_v binomial(L,Lp_v); at each row the probability of its joint table is multinomial(L,Lq_r)/product_{v in r} binomial(L,Lp_v), since its incidence permutations are independent. The three occurrences per material leave precisely TWO negative marginal entropies after multiplying by the word count. The binomial lower/type bounds give the stated power, and n0 marginal counts plus eight counts per row suffice to enumerate all profiles. This is a uniform first moment over all actual words, not a fixed-candidate argument.

The key strengthening is a universal local count-one entropy slack, with a constant independent of the base. If q is supported on the three count-one triples, its marginal p=(p1,p2,p3) is itself the probability simplex vector of those outcomes. Put S(p)=sum_i h(p_i) and H(p)=-sum_i p_i ln p_i. The earlier pair-determines-third inequality gives 3H<=2S, with equality only at a pure vector, since each pair must be independent and simultaneous 1s have probability0. We claim there is an absolute c>0 such that

    2 S(p)-3 H(p) >= c S(p)                                (1)

on the entire onehot simplex (including pure points where both sides zero).

Indeed away from its three pure vertices the ratio of the left side to S is continuous and strictly positive, by the equality argument. Near a pure vertex write p=(1-epsilon,epsilon alpha,epsilon(1-alpha)), alpha in [0,1]. Uniformly in alpha, the binary entropy expansion h(t)=t ln(1/t)+O(t) for t in [0,epsilon] gives

    H(p)=h(epsilon)+epsilon h(alpha)
         =epsilon ln(1/epsilon)+epsilon h(alpha)+O(epsilon),
    S(p)=2 epsilon ln(1/epsilon)+epsilon h(alpha)+O(epsilon).

These expansions are uniform because one has exactly the epsilon h(alpha) cross term in the split of epsilon, while 0<=-(1-t)ln(1-t)<=t and h(alpha)<=ln2. Thus 2S-3H=epsilon ln(1/epsilon)-epsilon h(alpha)+O(epsilon), and (2S-3H)/S tends to 1/2 uniformly as epsilon tends to zero. Combining with compactness away from the vertices proves (1) with an absolute positive c. No base size is involved. This proof deliberately avoids a nonuniform entropy ratio near pure types.

For an arbitrary row table q let b be its bad mass (outcomes not count-one). Condition on its count-one outcomes to get q* if b<1, and choose any pure count-one table if b=1. Their total variation distance is at most b. Entropy continuity has a uniform modulus on this fixed eight-point alphabet: put theta(0)=0 and theta(t)=t ln(e/t) on (0,1]. Then |H(q)-H(q*)|<=C theta(b), and each binary marginal entropy differs by at most theta(b). For clarity this follows by a coupling with mismatch probability d<=b: conditional entropy is at most h(d)+d ln(k-1) for k possible outcomes, and h(d)<=theta(d)<=theta(b); theta is increasing concave on [0,1]. It holds also when b=1. Combining with (1),

    3 H(q) <= (2-c) sum_i h(p_i) + C0 theta(b).               (2)

Here C0 is an absolute constant. Summing (2) across the actual base rows and using degree3 and concavity of theta yields a uniform upper bound on the type exponent

    sum_r H(q_r)-2 sum_v h(p_v)
          <= -c sum_v h(p_v) + C1 n0 theta(avg row bad mass). (3)

For a legal word of parity defect D, its all-count-one violation count P<=3D/2, as proved in the earlier strict-trap theorem: weight condition gives n0_count>=n2_count+2 n3_count, so P=D+n3_count<=3D/2. Thus if D<=eta N, for fixed sufficiently small eta>0, the average empirical row bad mass is at most 3eta/2 and the last term of (3) is <=C2 n0 theta(eta) with an absolute constant (theta(3eta/2)<=3 theta(eta)/2). Choosing a sufficiently large universal K0, any legal word with D<=eta N and average marginal entropy greater than K0 theta(eta) has type exponent <=-n0 theta(eta). By the exact first moment above, the probability of any such word is at most

    (L+1)^(11 n0) exp(-L n0 theta(eta)),

tending to zero as L tends to infinity for fixed eta and fixed base. Therefore, with probability tending to one, every legal near word at this cutoff obeys

    (1/n0) sum_v h(p_v) <= K0 theta(eta).                     (4)

The constant K0 is ABSOLUTE; the required sufficiently large lift size may depend on the fixed eta and chosen base. In particular this is stronger than merely fixed-base compactness with an unknown shrinking cutoff, which would be inadequate in the two-level argument below. The probability estimate includes all words and does not assume they are chosen independently of the lift. No exact rank or special property of B is used.

## 2. Uniform rainbow-gap inheritance from arbitrary fixed bases

Suppose any three-coloring of the base B makes at least epsilon_B n0 actual base rows not rainbow, for some fixed epsilon_B>0. We claim there is a positive epsilon_R depending only on epsilon_B (not on the base size) such that the independent lifted cover has at least epsilon_R n0 L nonrainbow rows for every coloring, with probability tending to one as L tends to infinity. Here take base/cover size divisible by three as in the construction below.

Assume a physical three-coloring has at most P<=eta N bad rows, N=n0 L, with eta chosen small. Its three color-indicator binary words are disjoint; each is count-one except at most P rows. If some is overweight, delete exactly its integer excess over N/3 to make it legal. This excess is <=2P/3, since every bad row contributes at most two extra selected incidences. As in the earlier legal trim, if its original row counts are n_i, then D_after<=n0_count+n2_count+3(W-N/3)=2n2_count+2n3_count<=2P; an underweight word already has D<=P. The total deletions in the three color words are at most 2P and they remain disjoint. Thus (4) at legal cutoff 2eta applies simultaneously to all three trimmed words.

For each base material fiber and color j, take the binary majority bit b_j(v)=1 if the trimmed color density is STRICTLY greater than 1/2, otherwise zero. At most one b_j per fiber is one, since the trimmed color words are disjoint. The Hamming distance from each trimmed word to its repeated base majority bits is L sum_v min(p_v,1-p_v), which is at most L sum_v h(p_v)/(2 ln2) by concavity of h on each half interval. Equation (4) and theta(2eta)<=2theta(eta) bound the total across the three colors by (3K0/ln2) N theta(eta). Restoring the deleted bits adds at most 2P<=2eta N to the total discrepancy with the original color indicators. Hence with C3=3K0/ln2+2 this original total Hamming discrepancy to the repeated PARTIAL color vector b_j is at most C3 N theta(eta).

A base material with no majority color has b_j=0 for all three j on its whole L-fiber. Since the original physical coloring assigns exactly one color at every actual material, such an uncolored base fiber contributes L to that total discrepancy. There are at most C3 n0 theta(eta) uncolored fibers. Fill each with an arbitrary base color; this adds at most L per such fiber, so the resulting SINGLE full base coloring, repeated across the lift, differs in actual color indicators by at most 2 C3 N theta(eta). The number of actual materials where the color differs is at most this total indicator Hamming cost. Changing one material color can affect at most 3 actual rainbow row constraints. Thus the repeated coloring has at most

    P+6 C3 N theta(eta) <= (1+6 C3) N theta(eta)

nonrainbow actual rows. But a repeated base coloring has each base row's rainbow status on every one of its L copies, by the covering form. Its number of bad base rows would be at most (1+6 C3) n0 theta(eta), a contradiction if eta is sufficiently small that this fraction is strictly less than epsilon_B. Such eta>0 depends only on epsilon_B and the absolute K0. This proves the uniform inherited rainbow gap, with epsilon_R=eta for that choice. The cutoffs may be small but are fixed positive constants; they do not deteriorate with the selected base size. Notice that disjointness was used only after legal trims and majority, and no simultaneous exact lift rank theorem was needed.

## 3. Choose a large but fixed robust cluster base, then a second coupled lift

Use the earlier explicit forced-one proper connected N0=21 base B0 (logical row (a,a,b), three proper payload copies, connected 2-by-2 a-clone equality groups and connected two b groups with private pairs). It has exactly sixteen true exact words, all containing the three b-clones, hence no disjoint exact pair and no rainbow partition. Thus every three-coloring has at least one nonrainbow row, giving the fixed base rainbow gap epsilon_B=1/21. This base and its proof are the prior strict nonglobal-minimum note, not a new raw data source.

Apply Section 2 to random lifts of B0 to obtain a fixed positive rainbow gap epsilon_0 for all physical colorings with high probability as the first sheet number L0 grows. Independently, the fixed-base random-lift spectral theorem gives a uniform initial bipartite adjacency gap kappa_0>0 for those random lifts with high probability. We use Bordenave's primary result already explicitly checked in the prior strict-trap proof: arXiv:1502.04482, Definition 22 and Corollary 24 (https://arxiv.org/pdf/1502.04482), which is precisely independent uniform incidence permutations, and bounds new adjacency eigenvalues in absolute value by 2 sqrt(2)+epsilon for a fixed degree-three base with probability tending to one. The old eigenvalues of the fixed connected B0 have unique +3, so the second largest is bounded away from 3; the old -3 from bipartiteness is harmless. Thus one may choose arbitrarily large fixed M=21 L0 and an actual connected proper cubic lift B_M of that size with both the uniform rainbow gap epsilon_0 and the adjacency Laplacian gap kappa_0. It contains the repeated exact target x_B. No high-girth repair is required at THIS first level, nor is any particular B_M instantiated here.

Let epsilon_R>0 be the gap inheritance constant of Section 2 for epsilon_B=epsilon_0. It is independent of M. Likewise the next IID lift of a fixed B_M has initial bipartite spectral gap at least a fixed kappa>0, uniformly in our selection of M, because B_M itself has kappa_0 and the new eigenvalues are bounded by a fixed number below3. Choose M sufficiently large by a quantitative inequality below, keeping both properties and the target. M then becomes a FIXED finite base size for all remaining L tending to infinity. This ordering is essential to avoid assuming a spectral theorem uniformly over growing bases.

Form the connected proper cubic base J_M on two copies A and B of B_M by one selected-incidence switch between them, exactly as in the prior positive nonglobal trap. Choose a target-selected material incidence (r_A,v_A), and its corresponding copied incidence (r_B,v_B). Remove them and add (r_A,v_B), (r_B,v_A). The cubic bipartite components are bridge-free (a bridge cut would require degree3 times integer shore imbalance =+/-1), so this connects the whole graph and keeps each internal remainder connected. The repeated union exact word still satisfies every row, since both switched slots contain selected materials. Degrees and proper distinct scopes are preserved. This fixed J_M is connected, so its own initial random L-lifts have a uniform-in-L positive spectral gap kappa_J>0, though kappa_J may depend on the chosen fixed M.

Now take an IID L-lift of J_M. Its two special cross incidence types each have L actual cross edges: with independent uniform permutations pi_A,pi_B, they map r_A copy i to v_B copy pi_A(i), and r_B copy j to v_A copy pi_B(j). One can undo all these cross-type edges by L switches pairing i with the unique j having pi_B(j)=pi_A(i). The restored edges map r_A i to v_A pi_A(i) and r_B j to v_B pi_B(j). All other incidence types remain unchanged. Thus undoing the cross types gives TWO INDEPENDENT IID L-lifts of the original fixed cluster base B_M, exactly, not just graphs approximately distributed as such. The two restored cluster lifts each have spectral gap at least kappa and robust rainbow gap at least epsilon_R with probability tending to one, by the cited results and Section 2. The INITIAL global lift of J_M also has gap kappa_J with high probability. No independence between the global spectral event and the cluster events is asserted; their simultaneous occurrence follows by a union bound.

Finally repair short cycles in the initial global lift of J_M by the same-type two-edge switches of the earlier strict trap proof, and reconnect components by same-type intercomponent switches if necessary. That proof applies to ANY fixed connected proper cubic base: expected number of simple cycles shorter than g_L=floor((1/20) log_2 L) in incidence edges is O(2^g_L) by nonbacktracking exposure (conditional final closure probability at most 1/(L-ell)); w.h.p. at most L^(1/10). Each target short cycle is broken by swapping its edge with a donor of the same type far from both its endpoints and on no short cycle. The count of excluded donors is O(2^g_L)+o(L), so it exists; a cycle using one new edge must use a long crossed path, and one using both must use either long crossed paths or the donor's long alternate path, so no new short cycles. If disconnected, bridge-free component cross-switches reconnect in O(number repairs) steps and preserve high girth. Thus we use S_L=o(L) switches total, keeping the fixed-base typed lift, properness, all degrees, and the repeated base exact target. These elementary repairs were independently audited in the earlier trap theorem; no rank compensation is needed here.

Select a realization with the initial simultaneous expansion/rainbow/cycle events. Its final connected repaired inventory is a true YES with N=2 M L actual rows and materials, and logarithmic Berge girth (at least g_L/2, with M fixed). We make NO assertion that the final graph has inherited uniform spectral expansion. The INITIAL global and initial restored-cluster spectral properties suffice after charging the S_L changes.

## 4. Opposite-endpoint initial energy and local separating barrier

In the final connected inventory, retain each row's designation by the A or B ancestral copy of B_M. Give it the actual repeated exact x target's normalized ports h_x for A and -h_x for B. This is a valid circle state. There are exactly two cross MATERIAL fibers (one in each cluster), each of length L with target bit1 and exactly one owner in the opposite row cluster; typed repairs do not change the base incidence types or target values. All other material owners have the same sign. Each cross material contributes two squared port differences of magnitude2, so the energy is exactly

    E_initial=16 L,  mean_A T=+1, mean_B T=-1.                (5)

Note that this is a linear number of cross incidences in L, but an arbitrarily small fixed fraction 1/M of the physical cluster size, because M was chosen as a large fixed base first.

Consider the compact region K in the product of real row circles defined by mean_A T>=0 and mean_B T<=0. We show that every state in this region with E2<=16 L must have the STRICT stronger separation mean_A T>1/4 and mean_B T<-1/4. In particular its energy sublevel within K avoids the boundary.

Given any final circle state of energy E, restore its two INITIAL independent cluster covers: first reverse all S_L high-girth repair/reconnection switches, then undo all L original cross-type switches as described in Section 3. Carry each row's scalar port value with its row slot as material IDs are reassigned. Every row triple remains the same numerical triple, so its circle constraints and T are unchanged throughout. A switch changes the owner sets of at most two actual material IDs. Each material's owner-pair energy is at most 12 (three pairs, each squared difference<=4). Consequently the restored two independent clusters have total port energy at most

    E_restore <= E+24(S_L+L).                                (6)

For E<=16L this is <=40L+24 S_L.

On either restored cluster C, every owner pair has |T_r-T_s|<=9|a_(rv)-a_(sv)|, and hence its T Dirichlet energy is at most 81 E_restore. As in the prior trap, the bipartite spectral gap kappa of this INITIAL restored cluster implies the owner Poincare inequality

    sum_v sum_{r<s owners(v)} (T_r-T_s)^2
          >= 3 kappa sum_{r in C} (T_r-mu_C)^2,

where mu_C is its row mean. This follows by extending the centered row values to material-owner averages: the bipartite mean is zero, its incidence Dirichlet energy is one third of the owner Dirichlet energy. Thus if |mu_C|<=1/4, the number B_bad of its rows with |T_r|>1/2 is at most

    16 sum_{r in C}(T_r-mu_C)^2 <= (432/kappa) E_restore.

Each remaining good row has three distinct ordered values, with max/middle/min on intervals separated by +/-1/2. As in the prior trap, each value has distance at least1/18 from BOTH thresholds by P(1/2)=-1, P(-1/2)=1 and Lipschitz9. Color the good local ports by their ranks. A pair of good owner ports at the same material with unequal ranks must differ by at least1/9 and hence contributes >=1/81 to restored port energy. The number B_pair of such pairs is at most81 E_restore. Assign each material its common color if all its owners are good and agree; otherwise assign arbitrary color. At most3 B_bad+B_pair material IDs are exceptional. At most B_bad+3(3B_bad+B_pair) rows are then nonrainbow in the restored cluster. Combining,

    P_rainbow <= (4320/kappa+243) E_restore.                 (7)

All counts are on actual restored independent-cluster row and material IDs. This is the same rank-coloring argument as the previous strict trap, now using the wider mean interval and the linear cross repair cost.

Let Cstar=4320/kappa+243, uniform over the permissible first base choices. In Section 3 choose the FIXED large M so that 41 Cstar/M < epsilon_R. This is possible because epsilon_R and kappa do not deteriorate with M. For sufficiently large L, S_L=o(L), so if E<=16L, (6) is at most 41L. If any |mu_C|<=1/4, (7) then bounds P_rainbow<epsilon_R M L, contradicting the uniform inherited rainbow gap of that restored cluster. This proves the claimed separation of means for all low-energy states in K. In particular no boundary state has energy<=16L.

By compactness and the initial witness (5), a global minimizer over K exists and has energy<=16L, hence lies strictly inside the two mean constraints and is a true continuous LOCAL minimum of the original E2 on the entire product of circles. Its energy is positive since a zero-energy state on the connected final graph would have one common T, incompatible with these opposite means. The global minimum of E2 is nonetheless zero from the actual repeated exact target. This already establishes the nonglobal trap.

## 5. A positive normalized lower bound on that local-minimum energy

The separated means also force high energy using the INITIAL GLOBAL spectral expansion (not merely cluster expansion). For the interior minimizer just obtained, mu_A>1/4, mu_B<-1/4. Since there are equally many actual rows in both clusters, its overall row variance obeys

    sum_all_rows (T_r - mean_all T)^2
           >= N (mu_A-mu_B)^2/4 > N/16.

On the initial global L-lift of J_M, the row-owner Poincare bound from spectral gap kappa_J therefore gives its T Dirichlet energy >=3 kappa_J N/16 for the same row values. Restore the relation to the FINAL owner graph after its S_L typed repairs: each incidence switch changes at most eight owner-pair edge occurrences and each squared T difference<=4, so initial owner T energy is at most final owner T energy +32 S_L. Since S_L=o(L)=o(N),

    E_owner,T(final) >= 3 kappa_J N/32

for sufficiently large L. For the final circle ports, T differences are bounded by 9 times corresponding owner-port differences. Consequently

    E2(final) >= E_owner,T(final)/81 >= (kappa_J/864) N.      (8)

Together with E2<=16L=(8/M)N, this is a positive fraction-of-N lower AND upper bound for the nonglobal local minimum, constants depending on the fixed chosen first base. Its Chebyshev invariants are genuinely nonuniform across two macroscopic row groups. The final graph need not have a verified uniform spectral gap; bounded T and o(L) edge changes suffice for (8). The original global expansion survives at least at macroscopic cut/variance scales relevant to this argument, but we deliberately do not claim a general postrepair spectral theorem.

## 6. Conclusion and limitations

The two-level construction proves an explicit analytical existence family of connected proper cubic native YES with logarithmic girth and genuine high normalized-energy nonglobal local minima of the universal continuous row-circle objective. It avoids two potential gaps in a naive two-cluster extension: (i) assigning more sheets to a large but fixed base cannot be assumed to inherit a base-size-independent rainbow gap by mere compactness, so Sections 1–2 proved the needed uniform legal entropy and rainbow transfer; (ii) the final graph spectral expansion cannot be assumed after repairs, so Sections 4–5 compare only with INITIAL covers and charge actual changed incidence positions.

The earlier strict-trap note already gave exact finite checks of the N21 base and the selected-incidence cross-slot opposite-sign energy. Here no additional raw or numerical local-minimum experiment is needed: the new conclusion follows from entropy, fixed-base spectral estimates, the explicit constants in the boundary rank coloring, and compact minimization. It is a stronger obstacle to an algorithm which treats any positive-density local circle energy at convergence as evidence of NO, even when it expects expanding-origin large instances. It remains possible that an actual legal-word decoder succeeds at these local minima despite their large circle energy (the starting exact bit word is itself a counterexample to conflating the two costs). We have not shown they fail the original physical fixed-gap threshold, nor that a stronger optimizer or a different algebraic method cannot find the true exact word. The universal NP algorithm remains unproved.
