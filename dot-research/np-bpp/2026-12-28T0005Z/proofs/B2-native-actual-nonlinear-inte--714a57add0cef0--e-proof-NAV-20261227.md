# Nonlinear integer graph-flow retraction by residual expansion; actual native cubic D log(N/D) transport and far-pair obstruction

NAV, 2026-12-27. A new true lattice recourse mechanism after median and box-integral retraction. This is for actual integer GRAPH FLOW conservation (oriented incidence) and a verified physical cubic chart realizing those constraints, NOT graph tension/potential rounding. Uses elementary discrete isoperimetry of a bounded-capacity residual graph. Gives an exact integer-affine retraction with squared correction O(K log(n/K)) under measured expansion and bounded vertex residual. This is sharper than a generic floor/ceil O(sqrt(ND)) term for sparse defects. A strict actual legal D=6 family shows that O(D) squared correction cannot be universal even within this flow carrier. All true affine equations remain enforced. Not an arbitrary source/native solver or fixed-gap NO theorem.

## 1. Abstract actual graph-flow correction problem

Let H be a finite connected undirected graph on n vertices, maximum degree d, with a verified edge expansion lower gamma>0:

    |delta_H(S)| >= gamma min(|S|, n-|S|)

for all vertex subsets. Multiple edges permitted if degree and cut sizes counted with multiplicity; loops may be ignored (they carry no vertex divergence and need no correction). Fix an arbitrary orientation of each edge and oriented incidence B (positive at its tail, negative at its head). The genuine integer affine chart is

    B x = b, x in Z^{E(H)},

with b integral and sum b=0. Given an arbitrary integer edge vector x, let s=b-B x be the required divergence correction. Write R>=max_v |s_v|, K=sum_{s_v>0} s_v=||s||_1/2. In particular sum s=0. If K=0 x is already in the chart and no correction required. Otherwise R>=1 and K<=nR/2.

We construct an actual integral edge correction f with B f=s, so y=x+f is an exact integer chart point. We do not insist that y remain binary or lie in original capacity bounds; the intended robust transport is into the EXACT INTEGER affine lattice, for which this is enough. We do bound the signed correction |f_e|. Take integer cap

    C=ceil(2R/gamma)>=1.

If only a certified rational lower on expansion is known, use it for gamma. For instance an exact positive lower on the unnormalized graph Laplacian eigenvalue lambda_2 supplies gamma=lambda_2/2: test the centered indicator of S in the Rayleigh inequality, giving cut>=lambda_2 |S|(1-|S|/n)>=lambda_2|S|/2 for |S|<=n/2. A rational PSD lower on the Laplacian on the orthogonal complement of constants is mechanically checkable. No generic positive constant expansion for arbitrary H is assumed.

## 2. Integral shortest residual-path algorithm and exact directed expansion

Start f=0 with unfilled supply s_rem=s-Bf. Each iteration sends one unit of correction from a vertex with positive s_rem to one with negative s_rem along any shortest directed residual path between the two active sets. A directed traversal of an undirected edge is available iff increasing the correction in that direction by one preserves its signed cap [-C,C]. Equivalently in the edge's orientation require f_e<C, in the opposite orientation require f_e>-C. Update f along that path by +/-1 in its original orientation. Choose a simple shortest path, found by deterministic multi-source BFS; intermediate vertices get no divergence change, the starting remaining supply decreases by one and ending remaining demand increases by one, toward zero. Thus signs of all remaining supplies are contained in their original signs, and partial total supplied magnitude per vertex never exceeds original |s_v|. Throughout

    |(B f)_v| <= |s_v| <= R.

In particular the total net correction leaving any vertex set S is

    net_f(S)=sum_(v in S) (Bf)_v <= R min(|S|, n-|S|),

using also sum Bf=0 for the complement. The analogous negative bound follows as well. This uses real current flow divergence, not an assumption that all existing directed paths are disjoint.

For a fixed cut S, each crossing edge has a signed outward correction value in [-C,C] (negate its original orientation value if needed). Let a be the number of outward saturated edges, with value C, unavailable for a further outward unit traversal; let m_S=|delta_H(S)|. Then

    net_f(S) >= C a - C(m_S-a) = C(2a-m_S).

Combining actual expansion and the choice of cap,

    C(2a-m_S) <= R min(shores) <= (R/gamma) m_S,
    a <= (1/2+R/(2C gamma)) m_S <= (3/4) m_S.

Therefore at least m_S/4 crossing edges have an available directed OUTWARD unit arc at EVERY intermediate stage. Applying the same reasoning to the complement gives corresponding INWARD availability. For |S|<=n/2, their outside neighbor endpoints include at least gamma |S|/(4d) distinct vertices, since each vertex has degree at most d. Thus in the CURRENT directed residual graph the outward BFS of any small vertex set grows by at least factor 1+gamma/(4d) until exceeding n/2, and reverse BFS grows by the same factor. No use of a fixed orientation expansion or undirected BFS in place of the actual directed residual condition.

When k>0 units remain, each of the active positive and negative vertex sets has at least k/R vertices, because remaining absolute supply per vertex is <=R. Run outward multi-source BFS from active positives and reverse BFS from active negatives. In at most

    B(k)=1+ceil( log(nR/(2k))/log(1+gamma/(4d)) )

steps each reaches more than half the vertices. The numerator is nonnegative since k<=nR/2. Their reached sets meet, yielding a directed residual path from some active source to some active sink of length <=2B(k). Therefore the algorithm never gets stuck before all K units routed, exactly achieves B f=s, and preserves |f_e|<=C. A shortest multi-source BFS path attains the same upper bound without separately running and splicing the two searches.

Each augmentation increases ||f||_1 by at most its path length; reversals/cancellations can only decrease that cost. From zero,

    ||f||_1 <= sum_(k=1)^K 2B(k)
            <= 4K + (2/log(1+gamma/(4d))) sum_(k=1)^K log(nR/k)
            <= 4K + (2/log(1+gamma/(4d))) K (1+log(nR/K)).

The last bound uses sum log k>=K log K-K (integral estimate), valid also K=1. Logs here natural. Since each final correction edge is integral and |f_e|<=C,

    ||f||_2^2 <= C ||f||_1
              <= C K [4 + 2 (1+log(nR/K))/log(1+gamma/(4d))].

This is O((R/gamma+1)(d/gamma) K(1+log(nR/K))) with ordinary uniform constants since gamma<=d. Handle K=0 by f=0 and zero cost. In particular for a fixed measured expansion and degree bounds and bounded vertex residual R, squared correction is O(K(1+log(n/K))), sublinear in n whenever K=o(n). It is not universally O(K) even in expanders (strict actual example below).

The explicit unit algorithm uses O(K) BFS searches with integral bookkeeping; for bounded R, K<=nR/2 makes it polynomial in graph size (the native application has R<=2). If R is very large in binary, this explicit algorithm is pseudopolynomial in R; alternatively use an ordinary polynomial-bit min-cost flow with capacity C separately on each directed edge arc and unit per-arc transport cost. The above constructive proof supplies a feasible signed flow within cap and transport cost bound. Represent it on one nonnegative direction per edge. A minimum-cost integral capacitated flow has no greater cost; opposing directions can be canceled, and its signed net satisfies the same C cap and L1/L2 upper bounds. Standard integral min-cost flow yields a polynomial-bit implementation if needed. No hidden nonlinear optimization.

## 3. A genuine proper cubic physical flow chart, not a virtual conservation assumption

Let G be a connected simple CUBIC BIPARTITE graph on n vertices with m=3n/2 edges and measured expansion gamma. Its two bipartition sides have equal size by degree count. Use one abstract positive material per graph edge and one actual partial triple row at each vertex, its three incident edge labels. Every partial row is proper and distinct (simple cubic edges), each material occurs twice, partial incidence connected. The original exactly-one equations on common edge phase z are sum of incident edge z=1 at each vertex. Orient all edges from left to right, and multiply the right vertex equations by -1: they are precisely the integer conservation equations B z=b with b_v=+1 on left, -1 on right. This is an actual FLOW conservation matrix; graph TENSION/potential equations are a different dual geometry.

Complete to a true proper square cubic physical inventory: take three copies of the partial star row list and its edge labels. Each old edge material had one missing incidence; for every edge e introduce its unique fresh private pair (u_e,v_e) and three actual rows

    (x_e^(1),u_e,v_e), (x_e^(2),u_e,v_e), (x_e^(3),u_e,v_e).

There are N=3m+2m=5m=15n/2 materials and N=3n+3m=15n/2 rows. All triples proper distinct: different partial star rows in one copy distinct by the simple graph, copies use distinct labels, and deficit pairs fresh per edge with distinct old-copy entries. Every old material now degree exactly three (two star rows plus one completion row); every private label degree three (its completion triple). Partial copies are connected by the actual private-pair rows, so full incidence graph connected. No pad pin or existence-only chart restriction is imposed.

The exact INTEGER affine chart of all actual physical rows is exactly:

    x_e^(1)=x_e^(2)=x_e^(3)=z_e,
    B z=b,
    u_e+v_e=1-z_e for every actual edge owner e.

Indeed the three completion rows imply equality by subtraction and the paired sum, and then all three copies of the star equations coincide with the actual conservation system. Conversely these conditions satisfy every actual physical row. For integer z the private pair has genuine integer extensions, and every complete physical integer chart point has this form. This is a verified two-sided integer reduction, not a hidden source target assumption.

## 4. Nonlinear physical retraction for arbitrary binary words in this carrier

Take ANY actual binary physical word X. Let Q_bad be its number of failed actual onehot rows (all three copies' star rows and all completion rows). Let q_def be failed completion rows and q_star=Q_bad-q_def failed star rows. First, for each edge, choose the majority z_e of its three actual root copy bits; if mixed change exactly one copy, otherwise none. A mixed triple of copy values forces at least one failed actual completion row, since its three equations share the same u_e,v_e. Different edge groups are disjoint physical row owners. Thus root-copy Hamming changes <=q_def.

For each edge group set the private pair to a binary pair summing to 1-z_e, keeping it if already correct (at most two changes otherwise). Every group needing adjustment had at least one failed old completion row: if all three were originally exact, root copies equal and old pair already correct. Different groups distinct. So private Hamming changes <=2 q_def and total first-stage Hamming (squared Euclidean distance between binary words) is <=3 q_def. Denote the resulting binary intermediate by X_0. It satisfies ALL actual completion rows and has common binary roots z.

Only root-copy changes affect star rows; each such changed root copy lies in two actual star rows. The number of failed star rows after majority is therefore <=q_star+2 q_def. Since all three star copies now have identical row values of the common graph phase, the number q_G of failed graph vertex rows satisfies

    3 q_G <= q_star+2 q_def <=2 Q_bad.

For this common binary edge vector z, each vertex star count 0,1,2,3, so required signed divergence correction s=b-Bz has |s_v|<=2, and ||s||_1<=2 q_G, with sum zero. Thus R=2 and K=||s||_1/2<=q_G<=Q_bad. Apply the exact signed-cap expansion correction of Sections 1--2 to get integer phases z'=z+f satisfying B z'=b. On the actual physical inventory update all three copies of each edge by f_e and update, for example, u_e by -f_e, leaving v_e unchanged. This preserves u_e+v_e=1-z'_e and gives all actual star rows count1. It is an actual integer affine-chart point Y, explicitly verified on the original physical rows. It may have nonbinary material values; we assert exact INTEGER not Boolean retraction. If X was already exact binary, the majority/pairs unchanged, residual zero, and Y=X.

The squared physical distance from X_0 to Y is exactly 4||f||_2^2 (three root copies and one private correction coordinate per actual edge). By two-term Euclidean inequality,

    ||Y-X||^2 <= 2||X_0-X||^2 + 2||Y-X_0||^2
              <= 6 Q_bad + 8 ||f||_2^2.

This is a deterministic actual retraction on every binary input, with no hidden target or fixed-pin violation assumption, although the graph structure and its expansion are required properties of this carrier. It need not be a linear map. For actual legal physical X, Q_bad<=3D/2 as usual (counts q_i, 3W-N<=0 gives q_2+2q_3<=q_0). In fact K<=q_G<=2Q_bad/3<=D. With nR=2n<=N, the function k(1+log(N/k)) is increasing on 0<k<=N. Thus for D>0,

    ||Y-X||^2 <= C_gamma D (1+log(N/D))

for an explicit measured constant C_gamma, obtained from 6 Q_bad and the previous cap/degree/expansion bound with R=2,d=3. For D=0 output unchanged. This integer flow transport is stronger in the very small defect region than the general floor/ceil sqrt(ND) rule when gamma bounded; it uses actual graph isoperimetry. Any certified integer-chart energy gap requiring distance^2 >=c N from legal near words would thereby imply D>=epsilon(c,gamma) N, since x(1+log(1/x)) tends to zero at x=0. On this particular cubic bipartite carrier exact Boolean solutions already exist (Hall matching), so this is a robust transport theorem/strict control, not a new actual fixedgap NO construction.

## 5. Actual legal constant-defect far-pair lower, sharp method obstruction

Let G be any connected simple d-regular bipartite graph with equal sides, d>=2 (we use cubic for the physical carrier). For any nonempty proper subset S of the left side, |N(S)|>=|S| by edge degree count; equality would force all edges of N(S) to land in S, forming a disconnected component, contradiction. Hence STRICT Hall |N(S)|>=|S|+1. Remove any prescribed left vertex u and any right vertex v. For every subset of the remaining left vertices the neighborhood after deleting v has size at least that subset's size; empty trivial, all nonempty sets originally proper. Hall's theorem supplies a matching covering every remaining vertex of the two equally sized sides. This matching misses precisely the prescribed u,v. No assumption about an augmenting path in a particular fixed perfect matching.

Choose u,v in opposing sides with large graph distance. In a maxdegree-three graph the ball of radius r around u has at most 1+3(2^r-1) vertices. Since its opposite side contains n/2 vertices, some opposing v has dist(u,v)=Omega(log n). This holds for any growing connected cubic bipartite graph, also those with constant measured expansion.

Let z be the binary near-perfect matching indicator missing exactly u,v. In the actual physical carrier of Section 3 take all three root-copy vectors equal to z and pick any exact private pair sum1-z for each edge. Completion rows all exact; star rows all exact except u,v in each copy, whose count is zero. Thus the ACTUAL binary physical defects are

    Q_bad=D=6,   all six failed physical rows have count zero.

If each edge phase z_e is selected, its total physical material weight over three copies and private pair is 3z_e+(1-z_e)=1+2z_e. Therefore

    W=m+2(n/2-1)=N/3-2,

a genuine legal physical word. No canonicalization or parity correction assumed.

Consider ANY physical integer chart point Y, not just our algorithm. Its common root phase z' satisfies B z'=b, so f=z'-z is an integer flow of divergence one unit at u and opposite at v. For actual sign orientation, use the 1-Lipschitz potential phi(w)=dist_G(u,w). The exact incidence identity |phi^T Bf|=dist(u,v) and |phi^T Bf|<=sum_e |f_e| prove

    ||f||_1 >= dist(u,v),       ||f||_2^2 >= ||f||_1

(the latter for integer f). The three physical root copies alone give squared physical distance >=3 dist(u,v). In fact the paired private coordinates strengthen it to >=4 dist(u,v): for each edge their total change has sum -f_e, so their squared integer change >= sum of their absolute changes >=|f_e|. Thus the true full physical squared distance to the integer chart is at least 3||f||_2^2+||f||_1>=4 dist(u,v).

This is attained by routing exactly one unit along a shortest simple graph path u-to-v, with signed f_e=+/-1 on it, and adjusting the first private label by -f_e as above. The orientation gives precisely the missing divergence; all actual integer physical rows count1. Hence for this legal far-pair word the minimum squared physical distance to the integer chart is EXACTLY 4 dist(u,v)=Omega(log n), despite D=6. The word is not a global NO (true perfect matchings exist by Hall); its nearest integer affine repair distance proves a method obstacle to any uniform O(D) physical squared retraction over this full graph-flow family. On a constant-expansion family the upper O(D log(N/D)) is of the right order at D=6. In contrast the previous pure equality expander carrier admitted O(D) nonlinear repair despite its linear-section obstruction. This is a genuine distinction in nonlinear geographic recourse.

## 6. Fixed finite actual control

A single predeclared deterministic circular ladder G=C_6 square K2 was used as a physical control, not inferential evidence for the asymptotic theorem. n=12,m=18,N=90. Index two rims 0..5 and 6..11, add their cycle edges and rungs. The actual bipartition is rim parity reversed on bottom. Enumerate all smaller shore subsets: 2,509 cut checks gave exact edge expansion 4/6. Choose u=0 and farthest opposite v with least index (v=3, distance3). Deterministic augmenting-path bipartite matching excluding u,v found five actual selected graph edges, all other vertices covered once. Form full 90-row physical word with all three copies equal and exact private pairs. All row triples proper/distinct, degree exactly3, incidence connected. Direct complete physical counts W=28=N/3-2, D=Q_bad=6, six zero-count rows only. The exact correction supply has +1 at u and -1 at v; for this actual residual R=1, cap ceil(2R/gamma)=3. A shortest residual path is 0-1-2-3, signed flow (1,-1,1) on its three edges. All 90 physical integer output row sums equal one after the explicit root/private update, and actual squared physical distance is 12, exactly the proved lower 4 dist. The portable replay contains every actual row, original and repaired integer physical word, graph edges, matching, correction vector and exact count arrays. No previous hard stock used.

## 7. Scope

The abstract repair is on a true graph FLOW affine lattice, not the graph tension case or arbitrary TU subspace. The physical construction proves that such charts can occur inside actual proper connected cubic native inventories, and the actual majority/local pair map does not presuppose the integer chart of an arbitrary near word. General native raw inputs need not have this graph-flow representation or favorable expansion, and exact-only pins in other chart presentations still require separately proved robust transport. No all-instance O(D), O(D log(N/D)), NP inclusion, or arbitrary fixedgap lower claim.
