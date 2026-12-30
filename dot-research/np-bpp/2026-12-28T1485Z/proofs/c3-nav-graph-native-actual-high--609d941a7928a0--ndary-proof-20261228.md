# A genuine nonuniform circle-energy local minimum on connected logarithmic-girth native YES instances

## Scope and result

This is a rigorous analytical method boundary for the real row-circle objective of the C3/Graph native reformulation. It constructs a growing family of connected proper cubic native YES inventories with logarithmic Berge girth for which the continuous energy has a POSITIVE nonglobal local minimum. Its row Chebyshev invariant is nonuniform (the averages on two distinguished row groups have strictly opposite signs). The global minimum is zero, with an actual exact legal target. Thus local minimization of this continuous energy is not in general global minimization. The family is not claimed to be a fixed-gap NO family, to have linear actual parity defect, or to have every local minimum bad. The exhibited positive local minimum can have energy bounded by an absolute constant; this is a landscape obstruction, not a proof that its near physical decoder must fail. We do not assert it is an isolated/strict local minimum or that a specified numerical optimizer converges to it. Its opposite-average condition proves nonuniform invariants; it does not require that a particular row angle be strictly interior rather than an endpoint.

The ingredients are a fixed forced-value proper cubic base, the earlier C3/NAV full-IID entropy first moment (reproved below in its exact fixed-base legal-near form), initial fixed-base lift expansion, elementary degree-preserving high-girth cycle repair, and a compact separated-region minimization. A crucial detail is that NO expansion theorem after the repair or after the final cluster switch is presumed: all spectral estimates apply to the initial random lift, and only o(N) altered edges are charged. No exact rank preservation is needed. NAV independently confirmed the fixed arbitrary-base near-legal entropy argument. The analytic construction uses the published random lift spectral theorem below. No raw inventory or actual random lift was read, generated, or optimized by this author. A fixed small abstract base and two-copy slot-swap algebra check accompany the proof.

Let A denote the actual binary incidence, with equal numbers of proper row owners and materials, all degrees three. A binary word is legal if W<=N/3 and its defect D counts rows with even selected count. A zero legal defect is exactly a count-one word. The real row-circle objective lets each actual row's port triple satisfy sum zero and squared sum 3/2. Its energy E2 is the sum over each material's three unordered owner pairs of the squared difference of their real port values. For each row its common Chebyshev invariant is T_r=4a^3-3a, the same for every one of its three port values. It satisfies |T_r|<=1 and P(z)=4z^3-3z is 9-Lipschitz on [-1,1]. At zero energy, in a connected actual incidence all T_r must be one common scalar. The earlier C3/Graph proof classifies that zero set exactly. In particular each exact word x yields the row-circle values h_x=(3x-1)/2 at all its material owners, with T=+1, while -h_x yields T=-1.

## 1. An explicit fixed proper cubic base with no disjoint exact pair

Start with the logical positive row (a,a,b). Its binary count-one condition 2a+b=1 forces a=0,b=1. This repeated logical slot is only a description of the source; the actual base below is proper and has three distinct material IDs per row.

There are six a-clones a_0,...,a_5, three b-clones b_0,b_1,b_2. Use three actual payload rows

    (a_t,a_(3+t),b_t) for t=0,1,2.

For the a-clones make four actual owner groups with incident clone lists

    (a_0,a_1,a_2), (a_3,a_4,a_5),
    (a_0,a_1,a_3), (a_2,a_4,a_5).

The first two and last two form the shores of a connected cubic bipartite multigraph on the group vertices, with clones as edges and multiplicity matrix ((2,1),(1,2)). For the b-clones make two groups each with list (b_0,b_1,b_2), the connected two-vertex triple-parallel group graph. For EACH group introduce its own two new private material IDs p_g,q_g and, for each of its three incident clones c, the actual row (c,p_g,q_g). The group multigraph may have parallel clone edges, but the actual incidence has distinct material IDs in each row and no parallel incidence edges. Distinct group private pairs ensure distinct scopes across groups, and distinct clones within each group ensure distinct scopes within it.

There are nine clone materials, twelve private materials, three payload rows and eighteen private rows: N0=21 materials and rows. Every clone belongs to its one payload row and one group on each shore (degree three). Each new private material appears in exactly its group's three rows. The incidence is connected: within a logical clone group, the group-edge connectedness and shared private pairs connect all clones; the payload triples connect a and b groups. It is proper even though the starting logical row had two identical slots in name.

For an exact word each group forces all three clones in it to have the same bit (their common private pair sum determines that bit). By connectedness of each group graph the six a-clones all have bit a and the three b-clones bit b. The payload rows force a=0,b=1 as above. Conversely these clone values extend to exact words: in each of the four a groups choose either one of its two private materials, and in each b group choose neither. Thus there are exactly sixteen exact base words; all three b-clones are selected by EVERY one of them. In particular no two exact base words are disjoint, and no three material color classes can be a rainbow partition of its rows. We will robustly transfer only this latter stronger gap property to large high-girth YES clusters, not a fixed-gap assertion for existence of one exact cover.

## 2. Full-IID fixed-base entropy: uniform near-legal words concentrate near exact repeated words

We give the direct count-one version for any fixed proper cubic base B on n0 rows and materials, including the 21-base above. Let L be the number of sheets. Independently for each actual base incidence draw a uniform bijection of the two associated L-element fibers; the resulting L-fold cover has n0 L=N_c materials and rows and is cubic and proper. The labels of base material fibers are only used for this proof of existence, not as a solver input.

For any fixed binary word x on the lift, let p_j be its selected fraction on the copy fiber of base material j. At base row r let q_r be the empirical probability table of its three binary values on the L actual row copies, in their base slot order. Its three marginals are p_j of that row. For fixed material counts k_j=Lp_j and row type counts Lq_r(s), where s ranges over {0,1}^3, the number of binary words with those material counts is product_j binomial(L,k_j). For one base row, the three independently permuted sequences are uniform over their respective binary sequences with those counts. Thus the probability of its specified joint table is exactly

    Multinomial(L; (L q_r(s))_s) /
          product_{j in r} binomial(L,k_j).

All base incidence permutations are independent even between different base rows sharing a base material; for a fixed word their row probabilities therefore multiply. The expected number of words of this full profile is at most

    (L+1)^(2 n0) exp{ L [sum_r H(q_r)-2 sum_j h(p_j)] }.       (1)

Here H and h are natural-log entropy. The exponent and power follow directly by multiplying the word count and the row probabilities (every material occurs in three base rows), and using the usual type bounds: multinomial count <=exp(LH), binomial >=exp(Lh)/(L+1). The latter follows, for example, by observing that k is a mode of the binomial law with parameter k/L; its probability is at least 1/(L+1), including k=0,L. There are at most (L+1)^(9n0) possible complete profiles, since the n0 material counts and eight row counts per base row suffice. Thus their union incurs only the fixed power (L+1)^(11n0). This is a first moment over actual binary words, not an independence assumption about different words.

For a legal word let n_i count the actual rows with selected count i. The total selected incidence 3W<=N_c implies n_0>=n_2+2n_3. Its all-count-one violation count P=n_0+n_2+n_3 therefore satisfies

    P <= (3/2)(n_0+n_2) = (3/2) D.                             (2)

This is why the entropy proof may use count-one joint tables, not just parity tables. At a profile with every q_r supported on count-one triples, the third bit is determined by any other pair. Hence H(q_r)=H(pair), and entropy subadditivity gives for each of the three pairs the bound by the sum of its marginal entropies. Summing,

    3 H(q_r) <= 2 sum_{j in r} h(p_j).

Equality requires all three pairs independent. Since each such pair has probability zero of simultaneous ones, independence implies p_i p_j=0 for distinct slots. Also the marginals in the row sum to 1. Hence exactly one is 1 and the others zero. Summing the entropy inequalities over base rows gives the exponent in (1) nonpositive; equality can occur only if every one of the row inequalities is equality, so all material densities are 0 or 1 and form a count-one exact base word. No fair-mode alternative is possible under the legal count-one limit.

Fix any epsilon>0, and assume B has an exact word (as the explicit base does). For a density vector p the Hamming distance of the actual word from the repeated copy of a base word x0 is exactly L sum_j |p_j-x0_j|. Consider closed types at distance at least epsilon N_c from EVERY repeated base exact word. The set of probabilities is compact with closed marginal consistency. The exponent in (1) is continuous. By the equality argument it is bounded strictly below zero on this closed set when all row tables are exact count-one (or that set is empty). The same strict upper bound, perhaps smaller in magnitude, holds on profiles whose total row bad mass is sufficiently small: otherwise a convergent sequence with vanishing bad mass and nonnegative limiting exponent would give a forbidden pure exact profile. Thus there exist constants d0>0,gamma>0 depending on the fixed B and epsilon such that every legal word with D<=d0 N_c and this distance property contributes a profile with exponent <=-gamma. Equation (2) connects the residual cutoff to the row bad mass.

By (1), union over polynomially many types and Markov, with probability tending to one EVERY legal word with D<=d0 N_c is within epsilon N_c of a repeated base exact word. The bad-word probability is bounded by (L+1)^(11n0) exp(-gamma L). This uniform quantifier is essential; the decoder may depend on the cover. No assumption of independence between candidate words, exact rank of the lift, or special Latin base has been made.

Changing any incidence by a degree-preserving 2-switch changes at most two actual row predicates of any given binary word. Thus after any o(L) such switches that keep the material IDs and base fibers identified, for all sufficiently large L the same uniform conclusion holds for D<=d0 N_c/2: restore the original graph at cost o(L) residual rows, and material Hamming distances do not change. In this argument the switch can even break the covering form, though our cluster repairs preserve it. This gives a uniform near-legal property for all words of the repaired cluster.

## 3. Fixed positive rainbow gap on the repaired YES clusters

Apply Section 2 with the forced 21-base and choose epsilon<1/(4n0). Suppose the materials of the large repaired cluster are colored by three colors and all but P actual rows contain all three colors. The three color-indicator binary words are disjoint. Each has count-one everywhere except at most those P rows. If a color word is under the legal weight limit it has D<=P. If overweight, remove exactly W-N_c/3 selected materials (N_c=21L is divisible by 3). For its initial row counts, 3(W-N_c/3)=-n_0+n_2+2 n_3, where n_i refer to this color word. An arbitrary deletion changes at most three row parities, so the legal trimmed word has

    D_after <= n_0+n_2+3(W-N_c/3)
             =2 n_2+2 n_3 <=2 P.

This is the basic legal trim bound, and deletion keeps the three color words disjoint. If P<=d0 N_c/4 all three trimmed words fall within the uniform near-legal cutoff d0 N_c/2 of Section 2. Each is then epsilon N_c-close to a repeated base exact word, and consequently selects all but at most epsilon N_c<L/4 members of the SAME fixed b_0 material fiber of length L. Already two disjoint words cannot each contain more than three quarters of that fiber, a contradiction. Thus every three-coloring of such a repaired cluster violates at least a fixed positive fraction of rows as rainbow constraints. Denote this lower bound by epsilon_R N_c, for example epsilon_R=d0/4 with the strict inequality above. This is a robust rainbow-partition gap on a YES cluster, NOT the original one-exact-word gap. The base target always lifts and will be preserved by the typed repairs.

## 4. Initial random lift expansion and o(L) high-girth repairs

We use the following primary spectral result only for the INITIAL random lift: C. Bordenave, “A new proof of Friedman's second eigenvalue Theorem and its extension to random lifts,” arXiv:1502.04482, Definition 22 (independent uniform permutations) and Corollary 24 (random lifts of a fixed d-regular base, new adjacency eigenvalues bounded in absolute value by 2 sqrt(d-1)+epsilon with probability tending to one). Primary source: https://arxiv.org/pdf/1502.04482, Section 3, especially p.31 in the displayed PDF numbering. Our base incidence is a finite connected simple 3-regular bipartite graph (42 vertices), exactly within that hypothesis. Choose a fixed epsilon smaller than 3-2 sqrt(2). The base has unique top adjacency eigenvalue 3 by connectedness, and its second eigenvalue is strictly less than 3. The inherited eigenvalues and the bounded new eigenvalues therefore give a fixed positive Laplacian spectral gap kappa0 for the initial random lifts with probability tending to one. The old bipartite eigenvalue -3 does not affect this second-largest/Dirichlet assertion. The event also ensures connectedness, since an additional connected component would contribute another eigenvalue 3 on the new subspace.

For use below the corresponding bound on the original row-owner graph is particularly simple. Assign centered real values f_r to the original row IDs, and extend to each material by the mean g_v=(1/3)sum_{r owns v} f_r. The sum of g is the sum of f, hence the combined vector on the bipartite incidence is mean zero. Its actual incidence Dirichlet energy satisfies

    E_bip(f,g)=sum_(rv)(f_r-g_v)^2
              =(1/3) sum_v sum_{r<s owners(v)}(f_r-f_s)^2
              >= kappa0 (sum_r f_r^2+sum_v g_v^2).

Therefore on the ORIGINAL owner graph

    E_owner(f) >= 3 kappa0 sum_r f_r^2.                         (3)

This is a Poincare inequality for the original cover. No expansion is inferred for the repaired cluster or the final coupled graph.

We also describe the needed high-girth repairs, since we only need o(L) changes, no rank compensation or postrepair spectral theorem. Choose g_L=floor((1/20) log_2 L) for sufficiently large L, interpreted now as a length in incidence-graph edges (the resulting Berge row girth is at least g_L/2). The expected number of actual simple cycles of length less than g_L in the independent lift is O(2^g_L). Indeed there are at most a constant times L*3*2^(ell-1) possible rooted nonbacktracking base-edge sequences of length ell. Explore the corresponding path from its specified lift starting copy. For a simple lifted cycle the intermediate vertices must be distinct. Along such a path each outgoing incidence at the newly reached vertex, except the arrival incidence which is not used by nonbacktracking, is still unexposed. On the final step closure to the initial copy has conditional probability at most 1/(L-ell) (or zero if the required endpoint slot has already been used); the independent permutation is uniform on its unused slots. Thus the sequence count times this probability, then summing ell<g_L, is O(2^g_L). This overcounts cycles, which is harmless. By Markov their count is at most L^(1/10) with probability tending to one. Combine this event with the entropy and spectral events above and choose a lift in their intersection for each sufficiently large L.

In the current cover, while a short simple cycle exists, choose one of its edges (r,v). Choose a donor edge (r',v') of the SAME base incidence type, with both endpoints outside distance g_L balls of both r and v, and with the donor edge not belonging to any current cycle shorter than g_L. There are L edges of the given type. Degree three bounds the excluded distance balls by O(2^g_L), and the set of all short-cycle edges by at most g_L times the number of remaining short cycles, hence o(L). A donor therefore exists. Remove (r,v),(r',v') and put (r,v'),(r',v). This is a swap of two endpoints in the same base incidence permutation, preserving the covering form, all degrees and proper scopes. It breaks the currently selected short cycle. A new simple cycle shorter than g_L cannot use only one new edge, since the other path would have to connect the far donor and cycle endpoints in the graph with both old edges removed. If a new cycle uses both new edges, removing them yields two old paths. Their pairing is either cross between the distant endpoint clusters (which gives a long path) or the two old local endpoint pairings. In the latter case the donor alternate path from r' to v' has length at least g_L-1, since otherwise the old donor edge belonged to a short cycle. Adding the two new edges alone already makes this cycle length at least g_L+1. Thus the switch creates no new short cycle. Repeat; the short-cycle count decreases each time, so at most L^(1/10) such swaps are needed.

If any repairs have disconnected the cover, each component is itself cubic bipartite and has no bridge: the imbalance of the two shores in a hypothetical bridge cut, multiplied by degree three, would have to equal +/-1. Each component also projects surjectively to the fixed connected base by path lifting. Take one same-base-type edge in each of two distinct components and cross-switch them. Removing the nonbridges keeps each internally connected, and the crossed edges join the components. No new short cycle can use just one of these cross edges, and a cycle using both has two old alternate paths of length at least g_L-1 in the two previous components (which already had girth at least g_L), so its length is at least 2g_L. Reconnect until one component remains. Removing two edges can increase the number of components by at most two per prior switch, so since the initial graph was connected the number of added reconnection switches is O(L^(1/10)). The final repaired cluster has logarithmic girth, is connected, proper and cubic, has the fixed repeated base exact words, and differs by S_L=o(L) incidence 2-switches from the initial expander. No equality of ranks or postrepair expansion is invoked. By Section 2 its uniform legal-near entropy property survives, so Section 3's robust rainbow gap holds throughout this repaired family.

## 5. Couple two YES clusters, preserving a global exact word

Take two copies A and B of the just constructed repaired cluster, with their actual row and material IDs disjoint. In each choose the same repeated exact base word x0. In each choose one actual incidence at a selected b-clone material (forced selected in all repeated base exact words). Cross-switch these two selected-material incidences between the clusters. Every row remains proper (the imported material is in the other cluster), every degree remains three, and the union of the two chosen exact words is STILL a true global exact word x: each swapped slot was selected and remains selected. No duplicate row scope is introduced, since each of the two changed rows now has two material IDs in one cluster and one in the other, and they have opposite cluster counts; all other scopes are internal.

The repaired clusters are bridge-free by their cubic bipartite degree property. Deleting one incidence in each leaves it connected internally, and the two crossed edges connect the whole new graph. Any new simple cycle must use both cross edges and two old alternate paths (one in each cluster), giving length at least 2 g_L. Thus the joined actual inventory is connected and high logarithmic girth, with N=2N_c=42L materials and rows and a true exact legal word of weight N/3. It is a YES instance, not a constructed fixed-gap NO.

For a real row-circle state on this graph attach to each row its original cluster designation. Initially give each port (r,v) the value h_x(v)=(3x_v-1)/2 if its row was in A, and -h_x(v) if its row was in B. Since x is exact, each row satisfies the circle constraints. Its invariant is +1 throughout row group A and -1 throughout B. Every material other than the two cross-swapped materials has all three owners originally in the same cluster, hence zero owner energy. Each swapped MATERIAL is selected, therefore h_x(v)=1, and has two owners from its original cluster and one from the other. Its mismatches consist of two opposite-sign pairs of port values, contributing 2*(1-(-1))^2=8. The total initial circle energy is exactly

    E2_initial=16,  mean_(A rows) T=+1, mean_(B rows) T=-1.     (4)

All counts use actual owner pairs, not just two graph edges. This initial circle state need not be stationary.

## 6. A positive nonglobal real local minimum by an invariant boundary energy barrier

On the joined graph let K be the closed region of the product of unit row circles defined by

    mean_(A rows) T_r >=0,
    mean_(B rows) T_r <=0.

It is compact and nonempty by (4). We prove a positive-fraction energy barrier on its boundary, where at least one of the two means is zero. Fix any such boundary state, with total joined energy E. Undo the final two-cluster incidence switch to view the same row triples on two separate repaired clusters: move each affected real port value back with its row slot to the original material. The row circle constraints and invariants are unchanged. Only the two affected material owner-pair terms change. Each contributes at most 3*4=12, since all ports lie in [-1,1]. Thus the total port energy on the restored two clusters is at most E+24. In particular this is an upper bound on the restored cluster C whose T mean is zero.

For every restored owner pair, |T_r-T_s|<=9|a_(rv)-a_(sv)| using the common row cubic on their corresponding incidence values. Hence the T Dirichlet energy in the restored repaired cluster C is <=81(E+24). Compare this with the INITIAL random cover of C before its S_L repairs, retaining exactly the same row IDs and T values. Each incidence 2-switch affects two material owner sets, hence at most eight owner-pair edge occurrences are added/removed, and each squared T difference is at most 4. Therefore the ORIGINAL owner graph T Dirichlet energy is at most

    81(E+24)+32 S_L.

The mean T in C is zero by its boundary choice, so the INITIAL Poincare inequality (3) gives

    sum_(r in C) T_r^2 <= [81(E+24)+32 S_L]/(3 kappa0).         (5)

Thus at most

    B_bad <= (108/kappa0)(E+24)+(128/(3 kappa0)) S_L

rows in the restored cluster have |T_r|>1/2. All other rows (good rows) have three distinct root values, one each in the max, middle and min intervals cut by +/-1/2. Every root is at distance at least 1/18 from BOTH thresholds: P(1/2)=-1, P(-1/2)=1 differ by at least 1/2 from the row's T, and |P'|<=9 on [-1,1]. Color each good row's three local ports by their three different ranks. If two good owner ports of the same material disagree in rank, their values differ by at least 1/9, contributing at least 1/81 to the restored circle energy. Thus the number B_pair of such good-good mismatched owner pairs is at most 81(E+24).

Assign each material in C one global color: if all its owners are good and their port ranks agree, use that common color; otherwise use any fixed color. The number of exceptional material IDs is at most 3 B_bad+B_pair (a material with some bad owner is incident to one of those bad rows, and any disagreement among three good owners contains at least one mismatched pair). Each exceptional material affects at most three actual rows. Consequently at most

    B_bad +3(3 B_bad+B_pair)
        <= (1080/kappa0+243)(E+24)
           +(1280/(3 kappa0)) S_L                              (6)

rows of C fail to be rainbow under this global coloring. Every nonexceptional good row has exactly its three different rank colors. This argument never assumes the joined port values came from a single physical material vector.

Section 3 gives the robust gap epsilon_R N_c for every global coloring of the restored repaired YES cluster. Comparing with (6), and recalling S_L=o(L)=o(N_c), shows for every boundary state

    E >= [epsilon_R N_c - (1280/(3 kappa0)) S_L]/
                      (1080/kappa0+243) -24,

which is at least c N_c for all sufficiently large L for some fixed c>0. In particular the boundary energy exceeds 16. The estimate uses the original spectral theorem and a bounded number of cross changes, not any unwarranted spectral inheritance for the weakly coupled final graph.

Now minimize the continuous nonnegative E2 over compact K. By (4) its attained minimum is at most 16. Every boundary state costs strictly more for sufficiently large L, so a minimizer lies strictly inside the two opposite-sign mean constraints. It is therefore a genuine local minimum of E2 on the ENTIRE product of row circles, because a neighborhood of that point still lies inside K. Its energy is strictly positive: a zero-energy state in the connected joined incidence has one common invariant across every row, which cannot have the two means strictly positive and strictly negative. It is not a global minimum, since the fully coherent h_x state has zero. This proves the claimed analytical family of nonuniform nonglobal continuous local minima, with energy <=16. The topological separating barrier involves the Chebyshev invariant and the robust absence of a rainbow partition in each large cluster, not an unverified numerical optimization run.

## 7. Finite algebraic control and limitations

The accompanying exact fixed abstract replay builds the N=21 proper base described in Section 1, checks actual row and material counts/connectivity, enumerates all 512 clone assignments and every valid private completion. There is exactly one exact clone profile and sixteen exact full words; the minimum overlap of distinct exact material sets is three. It then performs the indicated selected-slot cross-switch between two copies of this SMALL base (N=42), verifies actual proper/cubic/connected output and exact physical weight 14, and counts the opposite-sign row-circle energy exactly in doubled port units: E2=16, invariant means +1,-1. This finite control checks the algebra and local swap counts. It does not instantiate a random lift, does not claim high girth for the tiny base, and does not numerically find a stationary minimum. The growing-family existence theorem above uses the explicit entropy, spectral and repair arguments, not the finite check as a substitute.

The joined family has a bottleneck by construction. It is a useful strict counter to a hoped-for universal no-nonglobal-minima theorem for the continuous row-circle reduction, complementing the earlier near-corner and common-interior landscape restrictions. It does not rule out stronger statements on genuinely expanding instances or on minima above a significant normalized energy, and it does not supply a fixed-gap NO local minimum (the family is YES with an exact target). Indeed its positive local-minimum energy upper bound is constant, so the earlier universal rounding can still deliver a near-legal physical word of sublinear defect there. No complexity lower bound or obstruction to all possible solvers follows. What remains open is how to acquire low-energy circles or legal words at the universal promised gap and within the required running time.
