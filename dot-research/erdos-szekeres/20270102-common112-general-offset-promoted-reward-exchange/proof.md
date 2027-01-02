# General common-(1,1,2) approximate source-potential theorem by promoted reward exchange

## Statement and scope

Let P be an actual general-position planar stock in the ordinary common-(1,1,2) angular model, with actual third angular-direction maximum b, H height <=b, maximal convex cardinality b+2, and the directional bounds used by the previous rank/polygon decomposition (ordinary cup <=3, second angular direction <=3, one-sector H and L cup <=1, M cap <=2). H is strict coordinatewise dominance in the affine (x,t=y-hx) coordinates. Write H(s,s)=0 and use H(s,t) only for actual weak H reach. Every actual H chain is a descending cap by H-only cup length <=1.

For a positive H pair s<_H t let

    E(s,t)=max(c_s+m_t,Q(s,t)-2,0)
    L(s,t)=b-E(s,t),

where c_s is actual maximal L-cup-out (<=1), m_t actual maximal M-cap-out (<=2), and Q is the actual maximal ordinary lower cup plus LM cap-tail common-endpoint credit (<=6). These are physical short rank/polygon rewards on the FULL stock. A genuine rank or polygon critical pair attains H(s,t)+E(s,t)=b. The real rank and polygon bounds imply H(s,t)+E(s,t)<=b for every positive H pair, hence L(s,t)>=H(s,t).

**Theorem.** Fix ANY set U of actual stock vertices, m=|U|>=1. For every positive H baseline pair (u,w) with u in U, and every v in U with weak H reach to w, the following simultaneous system has a solution in real (indeed rational) source offsets:

    s_v - s_u <= b-E(u,w)-H(v,w) + (1-1/m).       (1)

No antichain hypothesis, common source-tail cone, or stationarity condition is imposed on U or on the terminal labels. This is stronger than the original genuine critical-family approximate-offset system: for each genuine positive baseline pair b-E(u,w)=H(u,w). Restricting to any selected subfamily therefore proves its old constraints with its own value m. In particular, all original true critical pairs have positive H prefix when b>=5 (rank deficit <=3 and polygon deficit <=4). The theorem concerns positive baseline pairs, and makes no claim here about adding zero-edge baseline pairs in the small-b case. It proves a common offset, not the desired universal six-deletion theorem.

The only finite-certified ingredients are the existing, independently checked two-pair short-boundary UNSAT results (14-point polygon/polygon and 12-point mixed). It is essential below that their actual Boolean premises are direct short-reward witness constraints and propagated reward bounds. We do not reinterpret a finite SAT observation as a theorem, and we neither require nor claim a solution of the previous 42- or 48-point obstruction relaxations.

## 1. Reward propagation and extension loss

For every positive H pair define the full propagated reward

    Ehat(s,t)=max_{r<=_H s, t<=_H q}
        (H(r,s)+H(t,q)+E(r,q)).

Here r,q are actual stock vertices and r<_H q automatically. The maximum is attained in the finite stock. From actual concatenation and the geometric bound H(r,q)+E(r,q)<=b, we have

    E(s,t) <= Ehat(s,t) <= b-H(s,t).

The previous extended antichain short-boundary theorem proved the following inequalities for ALL positive H baselines, even noncritical ones:

    E(r,t)>=E(s,t)-2 whenever r<_H s,
    E(s,q)>=E(s,t)-2 whenever t<_H q.             (2)

For completeness: rank credit changes by at most one on the source and at most two on the terminal. For an attaining actual polygon witness (ordinary lower cup length a<=3, LM tail length d<=3 to common endpoint e), extending the source keeps the LM tail and uses a direct one-edge lower side, losing <=2. Extending the terminal w to z with w<_H z has three physical cases: x_z<x_e, keep the entire lower cup and use a single LM tail z->e, loss d-1<=2; x_z>x_e and d<=2, replace the final lower vertex by z, using zero tail, loss d<=2; x_z>x_e and d=3, the original final endpoint e has no H predecessor by second direction bound three, so the entire lower cup is LM and appending e->z H gives one extra lower edge, loss d-1=2. The last case cannot have a=3 as that would contradict ordinary cup bound. In the replacement case all earlier lower vertices have t<=t_u, because any H edge of an increasing-slope cup must be its final edge; therefore the new last H comparison makes a valid cup. The equality e=z cannot occur: d=0 gives e=w, while d>0 implies t_e<t_w<t_z. All these are actual short geometric witnesses; the original score need not be critical. Taking the max of rank and polygon credits gives (2).

## 2. Extract a stronger two-pair REWARD exchange from the old certificates

Suppose sources A,B are an H-antichain in increasing x order, and terminals W,Z also an H-antichain in increasing x order. Suppose the two crossed baseline pairs (A,Z),(B,W) have actual positive H comparisons. This already implies all four source-terminal comparisons H: source x order A<B, terminal x W<Z, and B<_H W imply max source x<min terminal x; the reversed t orders on both antichains and A<_H Z imply max source t<min terminal t. In particular A<B<W<Z in x order.

Assume direct reward is fully saturated under propagation at BOTH original pairs:

    Ehat(A,Z)=E(A,Z),   Ehat(B,W)=E(B,W).

They need not be genuinely critical. Then the following stronger reward exchange holds:

    E(A,Z)+E(B,W) <= Ehat(A,W)+Ehat(B,Z)+1.          (3)

If both original direct rewards are attained by rank kind, this is immediate: on the two new pairs c_A+m_W and c_B+m_Z are lower bounds on their direct and propagated rewards, and their sum exactly equals the old rank reward sum.

Otherwise choose either attaining rank or attaining polygon witness for each original direct reward, matching one of the previous certified mixed or polygon/polygon cases. Retain only the real short witnessing paths (rank at most 5 vertices, polygon at most 7), taking union Bdy of their physical labels; the bound is 12 or 14 points respectively. For a rank original retain its maximal L-cup and M-cap paths, with their starts; they are disjoint as proved earlier because an L comparison from the source cannot equal a point of the actual H+M cap, whose cumulative slope is above the lower threshold. For a polygon original retain the actual ordinary lower cup and LM cap-tail to a common endpoint; their separate strict sides cannot intersect in their interiors since they form the real polygon with the positive H prefix. Restriction to Bdy keeps each originally chosen short reward exact. All pair/triple sector and turn data are genuine inherited geometry.

Use the old boundary invariant

    E0_Bdy(s,t)=max_{r<=_H s,t<=_H q in Bdy}
       (0,
        [r!=s]+[q!=t]+c_Bdy(r)+m_Bdy(q),
        [r!=s]+[q!=t]+Q_Bdy(r,q)-2).

It is <=Ehat(s,t), because all its proper extensions are actual H comparisons, full H distances dominate the indicators, and full short reward dominates restricted short reward. It is an integer in [0,6]. On each original pair E0_Bdy equals its direct E exactly: direct attained reward in Bdy gives E0_Bdy>=E; the hypothesis Ehat=E bounds it above. Thus the old Boolean Good(original,d) constraint holds for d=E, with the required exact witness cardinality d+3 (polygon) or d+2 (rank). These cardinality calculations do not use equality E=b-H, only equality to the chosen short reward.

Suppose (3) were false. All terms are integers. Then

    E(A,Z)+E(B,W) >= E0_Bdy(A,W)+E0_Bdy(B,Z)+2.

This gives an explicit satisfying choice of the four deficiency guesses of the OLD certified short-boundary necessary Boolean model: d1=E(A,Z), d2=E(B,W), d3=E0_Bdy(A,W), d4=E0_Bdy(B,Z) (use the appropriate mixed orientation). The ranges, exact short chain cardinalities, all four Good constraints, sum inequality, and real boundary union-size/overlap constraints hold. In particular the guessed old d1,d2 need NOT be true deficits b-H here; the Boolean models had no full H lengths or global b input and imposed precisely these reward/witness conditions. The old redundant early-role order, non-H lower-chain pairs, three-tail end H-input exclusion, and final-role conditions are genuine geometry, independent of original score attainment. The boundary sizes and, for the largest polygon cases, original d1,d2 and last common endpoint branch conditions are exactly those covered by the already verified independent RUP certificates.

The 14-point polygon/polygon and 12-point mixed impossibility certificates therefore prohibit this explicit assignment. This proves (3) without assuming actual H-gain of two on the swapped paths. It is a statement about **reward loss under a swap followed by possible propagation**, not a bound on true H-gain alone. The distinction is what avoids paying the same original slack repeatedly in a Monge sorting argument.

## 3. Reduction to a global minimum extended bad cycle

Assume some system (1) fails. Its finite difference-constraint graph has a simple negative cycle. Each comparison chooses an actual positive baseline pair and an actual weak H reassignment. Since m>=k, negativity is equivalent to the integer extended net gain

    G=sum_i H(u_i,w_(i+1)) + sum_i E(u_i,w_i) - k b >= k

on k distinct source labels. Conversely any such extended bad cycle violates the corresponding rational constraints with m>=k. We now minimize k not just within U, but over the full stock and ALL positive H baseline pairs. Any failure of (1) provides an obstruction in this enlarged family, so such a minimum exists. This permits introducing actual positive H pairs and actual sources outside the original U inside a proof by contradiction; we are not claiming those were already selected constraints of that restricted system. A length-one self reassignment has net gain H(u,w)+E(u,w)-b<=0 and cannot be bad.

The previous extended-boundary theorem gave the following elementary minimal-cycle properties using (2). We include the arguments to make this proof independent of the later finite-layer machinery.

### 3.1. No comparable source labels

If u_i<_H u_j are distinct original source occurrences, rotate indices to i=0,j=a, 1<=a<=k-1. Split into cycles A=(u_0,u_1,...,u_(a-1)) and B=(u_0,u_(a+1),...,u_(k-1)). In A change baseline at u_0 to (u_0,w_a), positive by actual H concatenation; keep its old outgoing reassignment chain. In B retain original baseline at u_0 but change its first outgoing reassignment to w_(a+1) through u_a, then keep later reassignments. Both cycles have individually distinct sources, of sizes a,k-a (despite sharing u_0 across the two cycles); a length-one case is a valid self cycle. All other baselines stay original. Net gains satisfy

    G_A+G_B
      =G + H(u_0,w_(a+1))-H(u_a,w_(a+1))
         +E(u_0,w_a)-E(u_a,w_a)
      >=G+H(u_0,u_a)-2 >=k-1.

But minimality implies each smaller integer gain <= its size minus one, total <=k-2, contradiction.

Reverse the H order, transpose all baseline pairs and E, and invert the cyclic reassignment (preserving G). The terminal extension inequality in (2) is the exact needed transpose of the source extension inequality. The same proof forbids comparable distinct terminals. Repeated terminal physical labels also cannot exist in a minimum cycle: transposing two equal terminal occurrence labels in the baselines leaves all actual physical assignments and total E unchanged, and splits the relative cyclic permutation into two shorter cycles. Their gains sum to G>=k, contradiction. Thus both physical endpoint sets are genuine H-antichains with pairwise distinct labels.

### 3.2. Every original pair has Ehat=E

Among minimum bad cycles choose one minimizing the total physical endpoint depth sum Hin(u_i)+Hout(w_i). Suppose for one original positive baseline (s,t) a strict extension r<=_H s,t<=_H q satisfies

    H(r,s)+H(t,q)+E(r,q)>=E(s,t).

Replace this occurrence's source and terminal by r,q. All source labels remain distinct: if r differs from s and coincides with another original source it contradicts their antichain property. The analogous statement holds for a distinct terminal replacement. The new baseline (r,q) is certainly positive H. Increase its outgoing reassignment by prepending the actual longest H(r,s) path, and incoming reassignment by appending H(t,q). For k>=2 these are distinct cyclic reassignment occurrences. Their combined maximum H length increase is at least those two lengths. The resulting net gain is no smaller, so another minimum-cardinality bad cycle results. But the Hin and Hout depth strictly decrease at each strictly extended endpoint, contradiction. Hence every strict propagation expression is <E(s,t); in particular Ehat(s,t)=E(s,t). No assumption says the original actual surplus sigma=b-H-E is zero.

These two conclusions hold for any minimum-depth chosen extended bad cycle, all b, without k<=6 or a long middle layer.

## 4. Split a minimum cycle by swapping two BASELINE terminals

The original baseline assignment must have an inversion between its sources and terminals in their increasing-x antichain orders. Otherwise that assignment is the noncrossing sorted matching, which maximizes total actual H among all comparable assignments on those two multisets: any crossed assignment has actual x-monotone H paths meeting geometrically (source and terminal orders in t are reversed), and at a shared vertex exchange their tails, or at a proper crossing exchange their incident edges by actual strict H comparisons through the crossing coordinates. The two resulting paths have total number of edges unchanged, so maximum distances do not decrease. GP excludes any unhandled vertex-in-edge or overlapping collinear contact. Sorting inversions gives the sorted matching, never requiring an unavailable comparison. Thus no actual reassignment could have total H larger than original total H, and L>=H would give G<=0, contradiction. There is an original inversion.

Let the two inverted baseline occurrences be i,j, with original pairs (u_i,w_i),(u_j,w_j), ordered as crossed antichain pairs in Section 2. Exchange their **baseline terminal occurrence labels** w_i,w_j, leaving every reassigned physical comparison exactly as before. Both new baselines are actual positive H by the antichain rectangle property. Denote their endpoint pairs s_i,t_i and s_j,t_j respectively (s_i=u_i,t_i=w_j; s_j=u_j,t_j=w_i).

The old reassignment permutation on source occurrence indices is the k-cycle pi, with each source reassigned to the old terminal label w_(pi(i)). Swapping which original baseline occurrence carries w_i,w_j is the transposition tau on occurrence indices. Relative to the NEW baseline labeling, the same physical assignments now form permutation tau composed with pi. This splits a single cycle into exactly two cycles of positive lengths k1,k2 with k1+k2=k, <k individually. Explicitly cut the two incoming links to the baseline indices i and j around pi, then reconnect each chain to its own start by that transposition. The two swapped baseline occurrence indices i and j lie in DIFFERENT new cycles (they are precisely the two chain starts). Any one-edge cycle is permitted. All the unaffected baseline pair labels and reassigned comparisons are original.

If we used new direct E alone their total reward might fall by more than one. We instead **promote each new baseline to an attaining pair for its propagated reward**, exactly as allowed in the extended model. For (s_i,t_i) choose real r_i<=_H s_i,t_i<=_H q_i attaining Ehat(s_i,t_i), replace its baseline by (r_i,q_i). Do likewise independently for (s_j,t_j). Each newly split cycle contains exactly ONE of these two replacements, since i,j lie in different cycles. Within each shorter cycle the source labels remain distinct after the replacement: the old source set was an antichain, and an actual strict H ancestor r_i of s_i cannot coincide with any other original source. The same observation holds for terminals, though a simple source cycle would already permit terminal repeats. There is no requirement that these two separately evaluated cycles have mutually distinct physical labels; e.g. their promoted ancestors may coincide across cycles without problem.

In a shorter cycle, modify the outgoing reassigned comparison at the replaced source by prepending its actual longest H(r_i,s_i) path, and its incoming reassigned comparison into the replaced terminal by appending its actual longest H(t_i,q_i) path. This realizes all new weak H comparisons, with summed maximum H length at least the old sum plus the two extension lengths. If the cycle has length one, the incoming and outgoing are the SAME comparison; it is modified by BOTH extensions, giving a single valid concatenated H(r_i,s_i)+H(s_i,t_i)+H(t_i,q_i) path. No length is added twice: the two extension parts occupy distinct increasing coordinate intervals outside the old middle part. The same applies to any equality comparison under the weak H convention.

Therefore if G_1,G_2 are the net gains of these two actual extended cycles after the independent promotions, then

    G_1+G_2 >= G
        + Ehat(u_i,w_j)+Ehat(u_j,w_i)
        - E(u_i,w_i)-E(u_j,w_j)
       >= G-1 >= k-1.

The equality of Ehat to the actual extension lengths plus the newly attained short reward is its very definition; all baseline terms -kb are unchanged since k1+k2=k. The last inequality is the independently certified **reward exchange (3)**, applicable because both old baseline occurrences have Ehat=E by Section 3.2. We have not assumed their H distance equals b-E, nor charged a slack term twice.

Minimality requires G_1<=k1-1 and G_2<=k2-1, so their sum <=k-2, a contradiction. This excludes every extended bad cycle over the full stock. It is the desired global conclusion, obtained without the previous k3..6 finite search or a separate all-pair ordinary Monge sorting estimate.

By the difference-constraint criterion there is no negative cycle in (1). Hence a rational feasible offset solution exists (e.g. Bellman-Ford shortest-path potentials with rational edge weights after adding a zero-weight super-source), proving the theorem. For a fixed restricted family of genuine positive pairs, using its own number m of distinct sources is valid because absence of any integer bad cycle is now proved. If m=1 its error is zero, as expected.

## 5. Consequences for the prior central-cut construction; precise unresolved boundary

For any family of genuine positive critical pairs and its m sources, define at each actually reachable vertex

    F(v)=max_{u in U:u<=_H v}(s_u+H(u,v)).

On every vertex v of every actual longest H prefix of a chosen genuine (u,w), one has

    0<=F(v)-s_u-H(u,v)<=epsilon=1-1/m.

The lower bound follows from the u term; any upper violation appended along the remaining longest H suffix violates the true constraint at w. F increases by >=1 along actual H comparisons. This argument is the exact earlier antichain-family offset proof, now requiring no antichain hypothesis. Along every true critical edge the F jump is in [1,1+epsilon]<2; the total excess along any longest prefix is <=epsilon. Rounding floor(F+constant) gives at most one jump of size two per individual path. This is the earlier geometric two-row central hitting-set framework, now available on all genuine positive families.

For large b, the earlier depth-two endpoint promotion permits selecting the full reduced relevant family with source/terminal depth <=1 and at most 16 sources/16 terminals, preserving central hitting. Applied to it, the earlier bounded-offset difference-constraint argument gives a central order-convex deletion at most 12 for b sufficiently large, without needing original endpoints antichains. Its exact safe numerical threshold and layer-refinement conditions must be taken from the prior twelve-cut theorem (no new threshold is asserted in this proof). The general goal of a separator with six actual physical vertices remains OPEN; proving one-unit net exchange removes the general common-offset obstruction, not the two-row capacity obstruction. The known actual asymmetric ladder still forces three internal vertices at width two, illustrating why one cannot simply halve that bound.

This result also supersedes the need to rule out the abstract k3..6 **long-path** offset obstructions directly: no such extended or genuine bad cycle can be real. The earlier 42-point short-boundary necessary relaxation alone may still admit artificial models because it lacks some global propagated exchanges; this proof does not assert they all UNSAT. All physical geometry and prior certified ingredients remain scoped to the real common-(1,1,2) problem.
