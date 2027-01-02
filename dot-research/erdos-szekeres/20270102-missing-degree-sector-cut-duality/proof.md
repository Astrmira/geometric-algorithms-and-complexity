# Missing-degree cut duality: monotone threshold DAG, actual common sector cut, and weighted simplex inclusion

## 1. Setting and results

Use the cyclic three-stage model of the triangular count body. In its weak form I_0,I_1,I_2 are strict permutations on n>=1 roots with no pair increasing in all three. In the actual form the strictly ordered stage scores s_r(x) satisfy s_0(x)+s_1(x)+s_2(x)=0 (for instance a,b-a,-b in common triangular coordinates). The actual zero-sum identity, not merely weak order consistency, is needed for the planar geometric consequence.

All role widths w_r(x) may be arbitrary nonnegative reals. Role-r chain means increasing in the two ranks r,r+1 cyclically; total width is the sum of its role-r weights. Let L_r(a,b) be its maximum weight in the suffix/prefix rectangle I_r>=a,I_(r+1)<=b; the empty chain has weight zero. The weighted body D is the finite union of origin-anchored boxes of all compatible nonempty role triples. Compatibility means the last shared-stage score of each chain is <= the first shared-stage score of the next chain, and a root may occur in multiple roles. We consider strictly positive target degrees m=(m_0,m_1,m_2); this avoids zero-chain ambiguity.

There are three conclusions.

1. For every weak consistent stock, m is absent from D iff its monotone threshold-transition digraph is acyclic, equivalently there is a monotone path of open cut cells from all ranks unprocessed to all processed on which all three local widths are strictly below m.

2. For every actual zero-sum stock and missing m, there is a common three-stage cut p=(p_0,p_1,p_2) with p_0+p_1+p_2=0, not on ANY root stage line, with all three local widths <m. The three opposing sectors Z_r={x:s_r(x)>p_r,s_(r+1)(x)<p_(r+1)} partition all roots.

3. Write N=sum_x w_0(x)w_1(x)w_2(x), and A_r=area of the compatible pair body of roles r,r+1 (not necessarily a projection of the positive triple body if some weights are zero). For actual stocks with N>0,

   m not in D implies N < sum_r m_r A_(r+1).                  (1)

   Thus D contains the positive simplex sum_r m_r A_(r+1)<=N, of volume N^3/(6 A_0 A_1 A_2). In the unit case the stronger discrete inequality for a missing positive integer m is n<=sum_r (m_r-1)|D_(r+1,r+2)|.

These are exact duality and lower-bound results, not yet the unrestricted direct-count inequality n<=|D|.

## 2. Threshold DAG equivalence

Construct a finite graph with ports (r,a), r=0,1,2 and a=0,...,n-1 the integer rank in that stage. Include the same-stage directed edges (r,a)->(r,a+1). Include the interstage transition (r,a)->(r+1,b) exactly when L_r(a,b)>=m_r. These are monotone transitions: decreasing a or increasing b preserves existence.

A compatible positive triple of chains of weights at least m supplies one cut rank in each stage between the preceding last rank and following first rank. (An integer endpoint cut is always available.) It therefore supplies a three-transition directed cycle. Conversely a cycle may have same-stage edges and any positive multiple of three transitions; it is enough to reduce to one cycle of three.

Define f_r(a) to be the least b with L_r(a,b)>=m_r, or the sentinel n when there is none. Extend f_r(n)=n. It is nondecreasing. A transition can only arrive at rank >=f_r(a). Same-stage edges increase the rank. Any directed cycle must have a positive number of interstage transitions, divisible by three, and can be started at stage0 rank a. With F=f_2 composed f_1 composed f_0, monotonicity implies that a closed traversal with 3t transitions requires F^t(a)<=a. If F(a)>a, monotonicity would give F^t(a)>=F(a)>a; impossible. Hence F(a)<=a, with no sentinel anywhere in this composition. Choose b=f_0(a), c=f_1(b). Then L_0(a,b)>=m_0, L_1(b,c)>=m_1, L_2(c,a)>=m_2. Independent optimal chains in these three cut rectangles are cyclically compatible, so m is in D. This proves equivalence even for arbitrary real widths and m; only positivity of m matters.

If m is absent, a topological order exists. At each cut state process a prefix of that order. The processed nodes in each stage are an initial rank segment because of same-stage edges. Interpret the cut as the open gap after that prefix; its start-side roots are unprocessed and its end-side roots are processed. If any local role width reached m_r, some appropriate chain's first root in stage r would be unprocessed, its last root in stage r+1 processed. There is an interstage edge from the former rank port to the latter, contradicting the topological prefix condition. Thus every state is strictly below all thresholds. This path increments precisely one stage count at a time, from (0,0,0) to (n,n,n). Conversely any such monotone path defines a topological order: for every transition its tail must be processed before its head, or else at the intermediate state the corresponding role rectangle has width >=m_r. Same-stage edges are respected by construction. This proves the exact cut-path duality.

## 3. Intersect the actual zero-sum stage plane

Use the actual strict score values in every stage. A path state is the product of the three OPEN intervals between the last processed score and next unprocessed score, permitting unbounded outer intervals. Every point of this open box has exactly the path-state local rectangles, so their widths are all <m.

Intersect with the plane p_0+p_1+p_2=0. The sums of open-box coordinates form an open interval (L,U). We show one of the path-state intervals contains zero strictly. It suffices to use large finite lower and upper bounds enclosing all scores, with the first sum negative and last positive (take a common absolute bound greater than all absolute scores plus one). The initial box has its sum interval below or up to zero, since the sum of minima is <=the sum of the three scores of any root, namely zero. The last box analogously has its sum interval above or beginning at zero. Consecutive path-state boxes share the finite boundary value of the stage just processed, while their other two nonempty open intervals remain unchanged. Consequently their SUM intervals overlap in a nonempty open interval: if v is the shared boundary and l,u are the sums of the unchanged two lower/upper endpoints, then the next lower sum is v+l and the previous upper sum v+u, with l<u. The reverse two inequalities follow from positive width of the changed stage intervals. Hence the union of all successive open sum intervals is itself an interval, containing negative and positive numbers. Some state contains zero STRICTLY. Within that box a common proportional interpolation of its three lower endpoints toward its upper endpoints can be chosen to make the sum exactly zero. All three cuts remain interior to their gaps; no equality with a root stage value occurs.

For any root x, the three differences s_r(x)-p_r are nonzero and sum to zero. Thus their cyclic sign word has both signs, and in a cyclic word of length three with both signs there is exactly one positive-to-negative transition. It is precisely membership in Z_r as defined above. The sectors therefore form an exact partition, and their weighted role-r chain widths Q_r equal the corresponding local path-state widths, all strictly <m_r.

The reverse geometric implication is NOT claimed: the existence of an isolated common zero-sum low cut alone does not enforce absence of m, since a transition cycle may occur elsewhere. The full connecting monotone path is the equivalent combinatorial criterion.

## 4. Opposing-chain weighted area bound

For any role r, define its opposing partial order by x<_N_r y iff I_r(x)<I_r(y) and I_(r+1)(x)>I_(r+1)(y). Two distinct roots are comparable in N_r exactly when they are not role-r comparable. Their comparability in N_r implies they are comparable in exactly one of the other two role orders, by the absence of any common monotone pair.

Take any N_r-chain X. Among X, for each root x let E(x) be the longest weighted role-(r+1) chain ending at x and S(x) the longest weighted role-(r+2) chain starting at x. The two chains are compatible at their common stage cut through x, so the corresponding rectangle [0,E(x)] by [0,S(x)] is contained in the positive pair body of those roles (ignoring measure-zero boundaries). The subrectangle

   (E(x)-w_(r+1)(x),E(x)] by (S(x)-w_(r+2)(x),S(x)]

has area w_(r+1)(x)w_(r+2)(x). These rectangles are pairwise disjoint. If x<y in role r+1 then E(y)>=E(x)+w_(r+1)(y), so the first coordinate intervals are disjoint. If x<y in role r+2 then S(x)>=S(y)+w_(r+2)(x), making the second intervals disjoint. One of these role comparabilities holds for every pair in X, in one direction or the other. Zero side lengths simply produce empty rectangles or zero area. Thus

   sum_{x in X} w_(r+1)(x)w_(r+2)(x) <= A_(r+1).            (2)

No compatibility with the third role is needed for this pair-body area assertion.

## 5. Sector weighted Dilworth and simplex inclusion

In sector Z_r from the common cut, an antichain in N_r is exactly a role-r chain sorted by its common increasing ranks. Hence the maximum weighted antichain width with weights w_r is Q_r.

For integral w_r, clone each root x in the opposing poset into w_r(x) pairwise incomparable copies, and for different roots give every pair of their copies the original opposing comparability. This defines a finite strict partial order. Its maximum antichain size is exactly the maximum weighted antichain width Q_r: an antichain can include all clones of each original root represented, and represented roots must be pairwise incomparable. By Dilworth's chain decomposition theorem, the cloned poset partitions into Q_r chains. No one chain contains two copies of the same root, and its original labels form an N_r chain. Apply (2) to each chain and sum, obtaining

   sum_{x in Z_r} w_r(x)w_(r+1)(x)w_(r+2)(x)
       <= Q_r A_(r+1).

For positive rational weights w_r, scale them by a common integer denominator and divide the resulting inequality by that factor. The pair area on the right uses only the other two role widths and does not change. Extend to arbitrary nonnegative real w_r by continuity of finite sums and the maximum over finitely many weighted antichains. All-zero widths in a sector yield zero demand and zero capacity, with the same inequality. The other two role widths were arbitrary reals throughout (2).

Summing the three inequalities over the partition gives N<=sum_r Q_r A_(r+1). If N>0, some root has all three weights positive, so every pair area A_r>0. Since every Q_r<m_r strictly, (1) follows. Equivalently every positive m with sum m_r A_(r+1)<=N is in D. Ordinary simplex volume yields the stated bound. For unit weights and integer m_r, replace Q_r<m_r by Q_r<=m_r-1, and counts by pair-area integer counts.

As a particularly transparent unit case, if (2,2,2) is absent ("thin body"), an actual stock partitions at a common strict geometric cut into three opposing chains. Any positive compatible pair degree extends to a third singleton (the previously proved pair-extension lemma), so the pair bodies are precisely the face projections. Since the thin body lies on the three positive coordinate faces (at least one coordinate one), their union has size |D|, while their pairwise intersections are the three axes of lengths g_0,g_1,g_2, and triple intersection is the origin degree (1,1,1). Hence the dual yields n<=|D|+g_0+g_1+g_2-1. It does NOT yet eliminate the boundary loss; other mechanisms may prove exact thin count.

## 6. Controls

Run `node check.js`. It independently generates 1,000 actual strict additive stocks (500 unit, 500 arbitrary nonnegative integer role weights), n up to9. It enumerates all positive threshold tuples up to one beyond each coordinate maximum, comparing original compatible triple cut feasibility with exact digraph acyclicity. For every missing tuple it reconstructs the entire topological sweep, verifies all local widths stay strictly below threshold, chooses an exact rational zero-sum cut in a strictly interior gap, checks every root belongs to exactly one sector with all strict actual stage signs, computes true independent pair-body areas and verifies all sector-weight inequalities and the final strict bound when N>0. The unit thin specializations are also checked. These controls are independent of the proof.
