# Universal paired positive Max2Lin3 and real row-circle reformulations of the native fixed-gap promise

## Scope

This proof uses only the actual positive, proper, three-uniform, three-regular incidence: N material IDs, N actual row owners, three distinct material IDs per row and three distinct owners per material. Each owner row appears once in all counts. No source inverse, structural chart, hidden target, rank premise, expansion, or randomness of the input is needed. The original fixed-gap promise distinguishes an exact legal binary word from instances where every legal binary word has parity residual D>=delta N. A legal word x has W=sum x_i<=N/3, and D is the number of actual rows with even selected count (0 or 2). Every exact legal word has all row counts one, by the cubic incidence sum; conversely count one everywhere gives W=N/3. One can reject N not divisible by three before the reduction, since then no exact word exists. The following central quantitative bounds use N divisible by three. The construction is an explicit universal reduction/continuous reformulation, NOT a solution to the optimization problem it defines. In particular nothing here establishes NP in quasipolynomial randomized time or BPP.

The owner-local onehot and majority decoding use the prior native physical-row convention. The new arithmetic identity is a paired positive Max2Lin3 objective with independent ternary row states and an exact 2/3 satisfaction cap; the new geometric identity is a real product-of-circles quadratic energy with a Chebyshev invariant and universal square-root rounding modulus. B4, C4, C7 and NAV confirmed the respective formulations are distinct from their earlier conditional affine/owner and Gram-factor results. Graph independently checked the discrete and continuous proof stems. No raw inventory was read by the author. Two small fixed abstract proper cubic controls and exact rational circle tests accompany the proof.

## 1. Universal local onehot, minority interpretation and legal consensus repair

For each actual row r, number its three distinct material slots by the residues alpha_(rv) in F=GF(3), in any fixed order. Choose one independent ternary state t_r in F and define its actual local material selection

    b_(rv) = 1[t_r=alpha_(rv)].

Thus every row has exactly one local selection. Different rows need not agree on the same material. For each material v let its three owners be r,s,u and put

    k_v = b_(rv)+b_(sv)+b_(uv)   (integer in {0,1,2,3}),
    n_j = number of material IDs with k_v=j,
    m=n_1+n_2.

Define C(t) as the integer sum of local bit disagreements over all three unordered pairs of actual owners of each material. If k_v is 0 or 3 this contributes zero, and if k_v is 1 or 2 it contributes exactly two. Therefore C=2m exactly. Since there is one local selection at each of the N actual rows,

    n_1+2 n_2+3 n_3=N.                                             (1)

Zero owner disagreement is equivalent to a genuine exact word: select the common bit at every material and retain every actual row's onehot choice. Conversely any actual exact word gives these row labels and has C=0.

There is also a useful canonical odd-prime interpretation. If the actual affine system A y=1 over F is empty, the original instance has no exact word (but emptiness is not needed for the independent-row formulation). For any y in it, every row has the form (p,p,p+1), up to permutation, in F. Indeed a triple of all distinct residues or all equal residues has sum0, while the repeated p and singleton z satisfy 2p+z=1 iff z=p+1. Thus the singleton beside the repeated value is the unique minority. For an oriented row (a,b,c) the cyclic differences

    L_(ra)=y_b-y_c, L_(rb)=y_c-y_a, L_(rc)=y_a-y_b

satisfy L_(rb)=L_(ra)-1 and L_(rc)=L_(ra)+1, by the row sum1 and characteristic three. In the slot numbering 0,1,2 these are precisely t_r-alpha_(rv) for t_r=L_(ra). Exactly the minority has L=0. An actual exact x considered as y has this local bit equal to x. If an affine y has zero owner disagreement, its decoded x is exact and y_v-x_v is constant along every actual row (equal to that row's p). Therefore in a connected material cooccurrence component, y=x+c for a single ternary constant c. No global shift is inferred between distinct components. For the optimization below we can discard the requirement that t arise from a single affine y: the independent row states suffice both for the YES witness and for the following all-state physical decoder.

**Lemma 1 (sharp owner-discrepancy repair bound for this majority decoder).** Given ANY local row states, one can construct a genuine legal binary word x with

    D <= m + max(0,(n_2-n_1)/3) <= (4/3)m=(2/3)C.                (2)

Start with the material majority x_v=1 iff k_v>=2. This differs from exactly one owner bit at each mixed material and from none at the other materials, so its total incidence disagreement with the local onehot choices is m. Its weight W=n_2+n_3 obeys 3W-N=n_2-n_1 by (1). If W<=N/3 the current word is legal. Otherwise e=W-N/3=(n_2-n_1)/3 is a positive integer. There are at least e material IDs of type k_v=2: e<=n_2/3. Choose ANY e of these selected IDs and remove them. Each such removal changes its three owner mismatch count from one to two, increasing total incidence disagreement by exactly one, independent of any neighboring removals. The resulting W=N/3 is legal. Every row whose selected-count parity is even must disagree in at least one local incidence with its onehot choice. Hence D is at most the total remaining incidence disagreement, which is m+e. Using e<=m/3 proves (2). This is stronger than deleting arbitrary selected IDs under the generic legal trim; it retains the actual owner counts and does not presume the row labels were globally consistent.

Thus on a delta-gap NO every local row assignment satisfies C>=(3/2)delta N; on a YES some has C=0. The decoder is deterministic linear time in the actual incidence list. The argument is for the parity residual D, not an unsupported all-count-one near repair guarantee. When N is not divisible by three, one may either reject the exact YES possibility immediately or round the overweight removal number to W-floor(N/3), losing at most an additive 2/3 in the mismatch bound; no such rounding is needed in the stated promise reduction.

## 2. Paired positive equation objective, exact cap and graph structure

For any s,t in F, let I(s)=1[s=0]. The four projective lines in F^2 give the exact integer indicator identity

    I(s)+I(t)+I(s+t)+I(s-t) = 1+3 I(s) I(t).                     (3)

At (0,0) all four left indicators are one. At a nonzero pair exactly one of the four relations holds: the two axes and the slopes +/-1 are all four projective lines, or one may directly check the two onezero cases and the both-nonzero case. Therefore for the disagreement of the two zero flags,

    1[I(s)!=I(t)] = I(s)+I(t)-2 I(s)I(t)
                  = 2/3+(I(s)+I(t))/3
                       -(2/3)(I(s+t)+I(s-t)).                 (4)

At each actual material v and each of its three unordered owner pairs r,s, use the two affine two-variable equations

    t_r-alpha_(rv) = +(t_s-alpha_(sv)),
    t_r-alpha_(rv) = -(t_s-alpha_(sv)).

Let S(t) count how many of these 6N positive equation occurrences are satisfied over F, with coefficient one for every occurrence. There are exactly 3N owner pairs. Across those pairs the total of the two individual zero flags in (4) is exactly 2N: each of the 3N local owner flags appears in two pairs at its material, and exactly N flags are one (one per row). Summing (4) therefore gives the exact objective identity

    C(t) = (8N-2 S(t))/3.                                       (5)

Equivalently, S=4N-(3/2)C. This has no signed objective terms and no unknown constant shift; it holds for EVERY assignment of independent ternary row labels. The unconditional cap S<=4N follows from nonnegativity of C. The paired equation set has 2/3 as the exact saturation fraction: a YES attains S=4N, and attaining it gives zero consensus defect and an exact actual word. On any delta-gap NO, (2) and (5) give

    max_t S(t) <= 4N-(9/4)delta N.                              (6)

More generally, for every t, the decoded legal word obeys D<= (2/3)C = (4/9)(4N-S). These are actual owner-weighted counts, not the value of a fractional CSP relaxation.

The constraint graph has one vertex per actual row. Each material adds a triangle on its three actual owner vertices, with two equations on each triangle edge. Hence the row graph, counting parallel edge occurrences, is 6-regular, and each row variable occurs in 12 equation occurrences. If no two rows share multiple materials, the owner graph is simple; that extra condition holds for sufficiently large Berge girth but is not used in the identity. The owner graph necessarily contains the material triangles even when the original incidence is high-girth, so we do not claim a high-girth constraint graph here. Each equation is one translation or reflection of the ternary state; both maps send the marked category at r to the marked category at s. This special paired structure, exact cap, and physical trim distinguish the reduction from an arbitrary Max2Lin3 approximation statement. A generic constant-factor approximation for Max2Lin3 does not settle the arbitrary fixed positive near-cap gap in (6).

## 3. Real row-circle relaxation and the common Chebyshev invariant

For each actual row, replace its discrete triple of port values (1,-1/2,-1/2), with the 1 at the chosen slot, by ANY real triple

    a_(rv) (v in row r),   sum_(v in r) a_(rv)=0,
    sum_(v in r) a_(rv)^2=3/2.                                 (7)

This is a circle in the row's two-dimensional zero-sum plane. It can be parameterized by three 120-degree cosines of one angle, but no trigonometric parameter is needed for the rounding. Define a nonnegative real disagreement energy

    E2(a)=sum_v sum_{unordered owner pairs r,s} (a_(rv)-a_(sv))^2.

For the discrete row states a_(rv)=(3 b_(rv)-1)/2, E2=(9/4) C exactly. Every exact word gives E2=0. Conversely, even for arbitrary real circles, zero energy will yield an exact word and the full structure in Section 5.

Let a,b,c be a row triple in (7). Every |a|<=1, since b^2+c^2>=(b+c)^2/2=a^2/2 and hence 3/2>=(3/2)a^2. Also

    ab+ac+bc=-3/4,    bc=a^2-3/4,
    T_r = 4abc = 4a^3-3a = 4b^3-3b = 4c^3-3c.                 (8)

The polynomial P(z)=4z^3-3z maps [-1,1] into [-1,1], with derivative |P'(z)|<=9 on this interval, and P(1/2)=-1, P(-1/2)=1. The equal Chebyshev value T_r is a ROW INVARIANT computed from any one of its actual port values; no arbitrary choice of a phase orientation is hidden.

We need the exact maximum/minimum geometry. At most one entry can exceed 1/2, since two would force the third below -1. If all three entries are <=1/2 put u_i=1/2-a_i>=0. Their sum is 3/2 and their squared sum is 9/4 by (7). Equality of the squared sum with the square of the sum forces all pair products u_i u_j=0. Thus the only case with no entry above 1/2 is the permutation (-1,1/2,1/2), having T_r=-1. Otherwise there is exactly one entry >1/2. Negating proves the symmetric statement: exactly one entry <-1/2 unless the row is (1,-1/2,-1/2), where T_r=1. In particular a largest-entry tie can only be the first endpoint and a smallest-entry tie only the second. Middle entries equal to a threshold are addressed explicitly, not arbitrarily rounded.

## 4. Universal Lipschitz common-threshold rounding and fixed-gap continuous separation

**Theorem 2.** For every actual system of real row circles satisfying (7) there is a deterministic row-label construction and legal physical decoder with

    D <= 3 sqrt(3N E2).                                         (9)

Thus every actual delta-gap NO has E2>=delta^2 N/27 for EVERY such row-circle system, whereas every YES admits zero. The search for a sufficiently low-energy system is nonconvex and is NOT solved by the theorem.

To prove it, first use one common random threshold tau uniform on [-1,1]. Ignore endpoint and equality thresholds of measure zero; for a deterministic sweep we take strictly interior points of the cells. In row r choose its unique maximum if tau<T_r, and its unique minimum otherwise. If T_r=-1 the maximum is never chosen (except a possible zero-measure endpoint); if T_r=1 the minimum is never chosen. The preceding maximum/minimum facts therefore ensure exactly one chosen material at each row, including repeated-value endpoint triples.

The selection event of a particular port depends ONLY on its real value x, not on the rest of its row or on a choice of local angle:

* if x>1/2, it is the unique maximum and selected iff tau<P(x);
* if x<-1/2, it is the unique minimum and selected iff tau>P(x);
* if |x|<=1/2, it is never selected, up to zero-measure endpoint cases.

The last statement holds at x=1/2 because T=P(1/2)=-1 and the tied maximum gate has probability zero; for x=-1/2 use T=1 similarly. For two port values x,y, let d(x,y) be the probability their selected indicators differ under this SAME threshold. If both are on the same outer side, their threshold intervals are nested, so d=|P(x)-P(y)|/2 <= (9/2)|x-y|. If both are middle entries the probability is zero. If exactly one is a middle entry and the other is on the positive outer side, use the zero event at 1/2: d=(P(x)+1)/2 <= (9/2)|x-1/2| <= (9/2)|x-y|. The negative side is identical with -1/2. If the two outer sides are opposite, |x-y|>1, so even the trivial bound d<=1 suffices. This proves the uniform pair coupling modulus

    d(x,y) <= (9/2)|x-y|.                                       (10)

Sum (10) over the 3N actual owner pairs and use Cauchy-Schwarz. There is a common threshold whose induced onehot row states have

    C <= E_tau C <= (9/2) sum_owner_pairs |a_(rv)-a_(sv)|
                   <= (9/2) sqrt(3N E2).

In the first inequality the left side denotes the minimum over thresholds, not an assertion for every individual threshold. Choose a minimizing threshold by sorting the finitely many row invariants T_r, inspecting the open intervals inside [-1,1], and evaluating C at one point in each interval; there are at most N+1 such cells. At the endpoints or breaks no evaluation is needed. All row labels are constant on a cell. Finally apply the targeted mixed-material decoder (2), yielding (9). For rational supplied triples all comparisons, invariant values, and threshold midpoints are rational with polynomial bit complexity, and the final result is a verified legal physical word. For algebraic triples given by exact isolated numbers the same finite comparison formulation applies when those comparisons and arithmetic can be performed; we do not assume arbitrary oracle real inputs can be manipulated exactly. The theorem in real form is independent of computation model; the rational-input rounding algorithm is explicit. The original half-width threshold [-1/2,1/2] with a fixed root margin also works but has a weaker constant. The full interval and the exact single-port selection events are what give the factor 9/2 here.

For clarity, the energy relaxation itself is a sparse homogeneous quadratic form on a product of circles. For each row choose two coordinates u_r in R^2 of norm one and use projections onto three unit axes at angles 0,120,240 degrees for its port triple. Write P for the block-diagonal linear map from these row vectors to the 3N actual ports. Then P^T P=(3/2) I. Let L be the block-diagonal Laplacian of a triangle on the three owner ports per material (each graph edge counts its squared difference once). Its operator norm is 3. Thus

    E2(u)=u^T Q u,   Q=P^T L P >=0,   ||Q||_op<=9/2,
    ||u_r||=1 for every actual row.

The block-unit equalities are essential and nonconvex. The kernel of Q corresponds linearly to the real homogeneous material kernel: E2=0 without the block-unit constraints means the port values agree on each actual material and the row sum is zero. An arbitrary nonzero vector in that kernel need not have equal row norms. No conclusion of zero circle energy follows merely from a zero eigenvalue or from an arbitrary vector-valued SDP satisfying local trace conditions.

## 5. Exact zero-energy feasible set: a graph of great-circle arcs indexed by disjoint exact words

Assume the actual material cooccurrence graph is connected and nonempty; otherwise the following description applies separately to its connected components, whose independent product is the full feasible set. If E2=0, all three owner copies of a material carry the same real value h_v. Conversely h gives a zero-energy row-circle system iff

    A h=0,   sum_(v in r) h_v^2=3/2 on EVERY actual row.

The cubic invariant T in (8) propagates across shared material IDs, so by connectedness it is one common scalar T on the entire incidence. Thus each h_v is a root of 4 z^3-3 z=T. More strongly, the multiset of each row's three values is the entire root multiset of this cubic: by (7) and (8) its monic polynomial is z^3-(3/4)z-T/4. For |T|<1 the cubic has three distinct real roots (its two critical values are +/-1, at the critical points +/-1/2), so every row contains each root once. The three value classes of material IDs are then THREE disjoint exact words partitioning all the materials. Conversely any such rainbow partition gives these solutions. For T=1 the triple necessarily is (1,-1/2,-1/2), up to permutation, and for T=-1 its negative, by the root factorization or maximum/minimum proof. Hence these endpoints correspond exactly to h=+h_x or -h_x where x is an actual exact word and

    h_x=(3 x-1)/2.

There are no other real zero-energy states. Each connected component of the actual graph has constant T independently, not necessarily equal across components. This is an exact classification of the nonconvex real feasible set, not an assertion that knowing only the row norms' averaged value suffices.

For a connected incidence the topology of this set is particularly concrete. All its h vectors satisfy ||h||_2^2=N/2 by summing row squared norms and using degree three. Let {S_1,S_2,S_3} be any unordered partition into three disjoint exact material sets. Each has size N/3. Set, for v in S_j,

    h_v(theta)=cos(theta+2 pi (j-1)/3).

This is a great circle contained in the zero-energy set: the three values have sum0 and squared sum3/2 for every theta. Indeed the two material-coordinate vectors of cosine and negative sine at the three fixed phases are orthogonal, both with squared norm N/2 by the equal class sizes. Its six parameter values with cos(3 theta)=+/-1 give the six signed endpoint target vertices +/-h_(S_j). The six arcs between consecutive endpoints each join +h_(S_i) to -h_(S_j) with i!=j. They form the C6 joining the positive and negative triples with the three same-index edges omitted. Every nonendpoint zero-energy vector belongs to a unique such unordered partition, because its three distinct values identify the three exact material classes, regardless of their names. Distinct partitions may share endpoints but cannot share any interior arc point.

Any pair of disjoint exact words x,y necessarily belongs to the unique partition {x,y,1-x-y}: each actual row contains one selection from each of x,y, these are distinct material IDs, and its remaining ID is selected by the complement. Thus the topological graph of the full feasible set has one vertex +h_x and one vertex -h_x for every exact word x, and one unoriented arc connecting +h_x to -h_y for each ORDERED pair (x,y) of disjoint exact words. The two opposite orderings are two different signed arcs. There are no duplicate arcs between a given signed pair of vertices (the third partition class is determined) or hidden positive-dimensional components, by the common-root classification. The endpoint vertices are all distinct: equality +h_x=-h_y would require x_v+y_v=2/3 for all v, impossible for binary words. A target with no disjoint exact partner contributes two isolated vertices. In particular a connected YES with no partition has only finitely many isolated zero-energy points, even though the ambient constraint space is real continuous.

For disjoint x,y the physical inner product is h_x dot h_y=-N/4, by expanding (3x-1)/2 and using x dot y=0 and the exact weights N/3. Thus h_x and -h_y have angle pi/3 on the sphere of radius sqrt(N/2), exactly the minor great-circle arc angle above. The graph description gives its connected components and first Betti number |edges|-|vertices|+number of components in terms of disjoint exact partners. It is a structural geometry/topology characterization, not a generic way to enumerate those words or compute that graph without solving the original CSP.

## 6. Fixed finite checks and independent diagnostic scope

The accompanying fixed abstract exact replay enumerates all independent row-label assignments on two small proper cyclic/Latin cubic incidences. For the six-material cyclic stock with row i={i,i+1,i+3} modulo 6 it checks 729 assignments, exact C/S identity, physical majority and targeted legal trim; no assignment has C=0 and maximum S=18 (not a claimed fixed-gap growing family). For the nine-material Latin stock with rows (a_i,b_j,c_(i+j mod3)) it checks all 19,683 assignments; exactly 3 achieve C=0, and maximum S=36. Both stocks attain the decoder ratio D/C=2/3 for some assignments (this illustrates the stated decoder bound, not a globally optimal D lower bound). Independent exhaustive affine y enumeration gives respectively 3 and 27 solutions of A y=1 over F, with respectively 0 and 9 zero-consensus states. The latter are the three exact covers times three global ternary shifts as predicted.

For rational real circle checks the replay uses 16 distinct rational triples obtained by intersecting rational lines through (1,-1/2,-1/2) with the exact circle (7), then checks every pair of triples and their port choices (2,304 pair couplings). It analytically counts the threshold-interval lengths by rational arithmetic. The maximum observed mismatch-probability/difference ratio is 1568/361, strictly below 9/2. It checks 144 fixed circle assignments on the nine-row Latin control, including 16 zero-energy controls, 514 threshold cells, exact Chebyshev identities, Cauchy-Schwarz and all physical legal bounds. All pass. These checks are illustrative; the proof establishes arbitrary dimension/incidence and does not use finite calibration.

Separately the parent reported an independently run finite diagnostic on its existing N=40,320 exact-NO, near-legal inventory, not read or rerun by this author: from the prior D=64 legal word, five fixed paired Max2Lin3 row-coordinate-descent restarts finished with C=190,194,184,192,200 and decoded D=69,69,76,72,70 respectively, with the exact S/C identity and targeted legal trim verified in that work. None improves the prior D=64. This is a finite negative local-search control, not a generic success/failure theorem or fixed-gap NO certificate. It is deliberately separate from the universal identities above.

## 7. Remaining problem

The universal fixed-gap promise now has an exact positive paired Max2Lin3 reduction and a real circle energy reduction with a deterministic physical square-root rounding. The latter connects row-local trigonometric/real cubic geometry to global owner consistency, and its zero set is a graph of target-related great circles. The hard remaining part is acquiring favorable row assignments or low-energy continuous circles in the worst case: the unit norm in every row is a nonconvex collection of constraints. A standard low-rank, low-defect, signed-graph, or spectral method would still require a valid hereditary or measured structure theorem, or a new genuinely general geometric optimization result. No universal efficient algorithm for the circle problem, Max2Lin3 saturation, the original fixed-gap B2 promise, or NP is claimed.
