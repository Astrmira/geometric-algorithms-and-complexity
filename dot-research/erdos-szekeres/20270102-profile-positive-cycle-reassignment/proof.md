
# A positive projected reverse-implication cycle in a constant-profile slab forces a true global H-reassignment obstruction

This is an exact link between the local finite-type separator obstruction and global actual geometric endpoint scores. It requires constant source/terminal slack profiles on the specified complete slab, but does NOT require a stationary H comparison matrix or the same transition edges at different rows. It gives a real reassignment witness rather than an artificial type-only positive cycle. The original unrestricted W=6b-5 question remains open.

## 1. Exact endpoint profiles and finite change count

Use the true six directional bounds of the common-(1,1,2) problem, beta(v) the actual longest HM descending cap starting at v, b the full rank, and K=b+2 the actual largest convex subset. Every H comparison strictly decreases beta: an H edge can precede any HM cap at its endpoint (if next edge H, H-only cups of length two are prohibited; else the sector gap gives the strict cap turn). Thus every H-chain has length at most beta(u)-beta(w).

For every original rank- or polygon-critical pair (u,w) write h=H(u,w), its actual longest H-prefix length. For a rank pair h+c_u+m_w=b with c<=1,m<=2, so h>=b-3; for polygon h+Q=K and Q<=6 (ordinary lower cup and LM upper tail each at most 3), so h>=b-4. Consequently all such pair slack budgets
   delta(u,w)=beta(u)-beta(w)-h
lie in [0,4]. All critical sources have beta>=b-4, all critical terminals beta<=4.

Consider any consecutive complete beta-row slab with k actual H-chain types and one physical vertex v_i(r) of every type at every integer rank r. Here higher r means earlier on its type H-chain, not generally earlier than all vertices on other types. For each distinct critical source u and each type i define the truncated prefix defect
   P_ui(r)=min(5, beta(u)-r-H(u,v_i(r))),
with value 5 for nonexistent reach. For each critical terminal w define the truncated suffix defect
   S_iw(r)=min(5, r-beta(w)-H(v_i(r),w)),
again 5 for nonexistent reach. Along a fixed type from higher to lower rank, P is nonincreasing and S is nondecreasing. Indeed prepend/append the actual comparison to the neighboring vertex on that type's H-chain: the corresponding H maximum cannot gain less than one extra edge. Strict decreasing beta makes every finite defect nonnegative; nonexistent source reach can only disappear when proceeding down the type, nonexistent terminal reach can only appear. Thus each truncated function takes values from {0,1,2,3,4,5} and changes at most five times.

A vertex is on some attaining prefix of pair u,w exactly when both defects finite untruncated and P_ui(r)+S_iw(r)=delta(u,w). Since the latter is <=4, the truncated value already determines this property (a value 5 cannot occur on such a path). Hence constant-profile intervals, on which all these truncated functions are constant, also have constant actual per-pair vertex-activity flags on every type. There are at most
    1+5k*(number of distinct critical sources + number of distinct critical terminals)
such intervals in any complete slab. These counts are exact necessary bounds, not a statement that an arbitrary maximal stock has few row defects.

Inside a constant-profile slab, a pair's active type i admits the affine form
   H(u,v_i(r)) = C_ui-r,
   H(v_i(r),w) = r-D_iw,
where C_ui=beta(u)-P_ui and D_iw=beta(w)+S_iw are fixed integers. Whenever used below a relevant type is active for the relevant pair at at least one row; the profile constancy then ensures the indicated actual reach and affine form at every row of the slab. We never assume a truncated 5 is an actual affine distance.

## 2. Exact projected edges and the reassignment cycle construction

Use the point-level implication characterization of critical-prefix H-antichain cuts. Inside an allowed slab a forward implication a_p→b_q corresponds to an actual H edge p→q, while a reverse critical implication b_q→a_r corresponds to an actual consecutive edge r→q on at least one original attaining longest H prefix. For every actual two-step segment
    a_p -> b_q -> a_r
of these kinds entirely within our slab, project it to its initial and final types i=type(p), k=type(r). Record the actual points p,q,r and an original critical pair (u_k,w_k,kind) witnessing the consecutive edge r→q. Put j=type(q),
    d=beta(p)-beta(q)>=1,
    e=beta(r)-beta(q)>=1,
and give the projected edge i→k weight e-d. The reverse critical lag e<=5: the original prefix total beta slack <=4 is the sum over its edges of (beta drop -1), each nonnegative. Thus every projected edge weight <=4. There may be several projected edges with different true row locations or different supporting pairs between the same type pair. They are retained as witnessed possibilities (keeping only a maximum-weight witnessed edge suffices for positive-cycle tests).

Local implication b_v→a_v is deliberately not modeled as an extra weighted reverse-critical edge. Consecutive forward H comparisons separated by these locals can be replaced by their true transitive H comparison between first and last vertex; thus any actual certificate segment between reverse critical implications can be compressed to the above two-step form. This does not concatenate invented type-only hops at different rows. Conversely the projected graph may contain cycles whose actual row locations do NOT line up to form a point-level certificate. The following theorem works for any projected cycle with the stated real edge witnesses.

Let
    i_0 -> i_1 -> ... -> i_s=i_0
be any directed projected type cycle. For edge l (indices mod s), write its actual points p_l,q_l,r_l with initial type i_l, reverse predecessor type i_(l+1) and middle type j_l. Original critical pair (u_l,w_l) supports the edge r_l→q_l, so
    h_l = H(u_l,r_l)+1+H(q_l,w_l)
        = C_(u_l,i_(l+1)) - D_(j_l,w_l) + 1-e_l.
Now construct a TRUE alternate H path from the source u_(l-1) of the previous original pair to the terminal w_l of the current original pair: choose a longest H chain from u_(l-1) to the actual point p_l, use the actual H comparison p_l→q_l, then use a longest H chain from q_l to w_l. Its first segment exists because u_(l-1) has active origin type i_l (it is the actual type of r_(l-1)); by the constant profiles its actual H distance to every vertex of type i_l within the slab, including p_l at its own possibly DIFFERENT row, is the indicated affine value. Its last segment already occurred on the true critical path of the current pair. All these concatenations are legal H chains, with no repeated vertices because x strictly increases. In particular no fictional intersection or hypothesis of same-row coincidence is used. Their constructed lengths are exactly
    h'_l = C_(u_(l-1),i_l) - D_(j_l,w_l) + 1-d_l.
The actual maximal distances of these reassigned pairs are at least their constructed lengths.

Summing, each source/type constant in the first expression occurs once in the second (cyclic index shift), while the same terminal/type constants occur in both; the actual different row ranks have already canceled individually in each expression. Hence
    sum_l h'_l - sum_l h_l = sum_l(e_l-d_l).
A positive projected cycle yields a STRICT actual H-distance improvement by this reassignment of the multiset of original critical source/terminal pairs. Repeated sources, terminals, or actual pair-kinds around the cycle are allowed; the identity is a multiset statement. It does not assert that the newly spliced paths themselves attain original rank or convex size.

This implies the exact global source-offset constraints
    s_v+H(v,w) <= s_u+H(u,w)
for all original selected pairs u,w cannot be feasible if such a positive projected cycle exists: summing the inequalities for this real reassignment cancels the s weights and contradicts the increased distance sum. Even if some source/terminal H entries outside the selected pairs are missing, the particular constructed reassigned entries are genuinely reachable. No Monge condition was needed here. If the sources and terminals of this cycle are H-antichains, the earlier actual Monge original-two-swap theorem gives a concrete strict two-pair improvement within those original pairs.

## 3. Real reward upper bounds on the cycle gain

For all actual original pairs define c_u (global pure L-cup out), m_w (global pure M-cap out), and rank gap
    gamma(u,w)=b-c_u-H(u,w)-m_w.
The true rank bound makes gamma nonnegative; it is zero for rank pairs and at most four for polygon pairs by the above H-length restriction. Every reassigned true H path can be accompanied independently by its real c source credit and m terminal cap, and yields rank at most b. These contributions sum to the same total over the old and the reassigned multiset. Thus
     sum_cycle(e-d) <= sum_cycle gamma( original pair ).
In particular an all-rank projected cycle cannot have positive weight. A positive cycle must include at least one polygon occurrence with positive rank gap. This explains why positive type flow cannot be certified by arbitrary all-Hasse edges: their supporting original pair scores are essential.

Stronger bound for a genuinely common conic-separated supported subfamily: if all original pair-kinds chosen for the cycle have actual source/terminal cones R,T with every R→T comparison H and attaining short witnesses contained in them, use the previously proved full ordinary cap credits A_u,D_w in those cones. For every reassigned source-terminal H path the actual cone cap splitting and common lower H-edge construction give h'+A_u+D_w<=b+1. Every supported old polygon has full score b+1; every supported old rank has full score b or b+1, since its full deficits sum <=1. Hence
     sum_cycle(e-d) <= number of zero-defect rank OCCURRENCES in the chosen cycle.
The counts are occurrences, not distinct pairs (a positive type cycle may repeat the same two old pairs). Combining both bounds, in the genuine common-cone case a positive projected cycle requires BOTH a zero-defect rank occurrence and a positive-rank-gap polygon occurrence. If all relevant pairs are polygon kind, or all zero-defect rank pairs already removed, no such positive projected cycles remain for this conic-separated subfamily. With antichain endpoint families as well, the old exact conic two-swap theorem localizes a strict reassignment obstruction into its rank-zero plus double-defect polygon pattern. Unseparated original witnesses or conic-incompatible alternative pair choices are not silently included in this stronger statement.

## 4. A wide-profile-slab six-cut condition without stationary H matrices

Return to the exact implication cut framework for ALL original critical rank and polygon prefixes. Suppose a full k=6 type slab [L,U] has constant truncated profiles above, consists of vertices with actual H-in and H-out, is allowed entirely for deletion, and meets
   L>=5, U<=b-5, U-L>=4k+4 (=28 for k=6).
Suppose its projected weighted graph from Section 2 has no positive cycle (each projected edge is a true H-forward then true critical-reverse transition, arbitrary physical row locations).

We claim the original whole family has an H-antichain cut contained in this slab. Apply the exact implication system with only these slab active vertices allowed. If infeasible, its genuine directed implication path begins at a terminal a variable with beta<=4<L, ends at a source b variable with beta>=b-4>U. Consider the first occurrence of beta>U and the last preceding occurrence beta<L on this path. All intervening states are within the slab. The entry from below L must be a reversed critical edge (the only arc increasing beta; local transitions preserve beta, forward H strictly decreases it). Since reverse critical lag <=5, this entry is an a variable at rank r_in<=L+4. Similarly exit from the slab above U must be reverse critical, with its last inside state a b variable of rank r_out>=U-4. Between these inside endpoints every forbidden local a→b move is absent, because all inside vertices are allowed. Compress successive forward H steps connected by the local b→a implications using true H transitivity. Thus the inside segment from the entering a variable to the exiting b variable consists of a sequence of actual H-forward then critical-reverse two-step transitions, followed by one nonempty (possibly compressed) forward H comparison into the last inside b variable. All these projected edges are those defined above, and their net beta gain is exactly their sum of recorded weights, followed by a decrease at least one.

In any finite k-state graph with no positive-weight cycle and every edge weight <=4, any walk gains at most 4(k-1): remove every repeated-state closed subwalk (its weight <=0), leaving a simple path with at most k-1 edges and weakly greater weight. Therefore r_out<=r_in+4(k-1)-1<=L+4k-1. But r_out>=U-4 implies U-L<=4k+3, contradiction. Hence the precise implication system has a feasible truth closure, yielding a physical H-antichain cut inside the slab. As every allowed vertex has actual H-in/H-out, ordinary induced cup and cap ranks <=2 imply its size <=6. Deleting these points destroys every original attaining H prefix and reduces both rank and largest convex size as required.

This sufficient criterion is independent of the earlier stationary guarded-transfer algorithm. It allows arbitrary changes of actual H comparisons from row to row, provided the selected slab has constant profiles and no positive projected cycle. It is not an unconditional W proof: obtaining such a slab, or handling actual positive-cycle profiles and their exterior markers, remains the geometric challenge. In particular real phase stocks DO possess positive projected cycles and fail the central-only antichain cut even though their six mandatory boundary vertices supply a global cut.

## 5. True geometric controls and a concrete repeated-pair phase cycle

The replay reconstructs true BigInt-coordinate phase, hybrid and canonical stocks, computes all actual directional ranks, true convex sizes and all original attaining pair-kinds. It constructs a real H-chain partition (the exact B/A phase types on the stationary internal rows, valid greedy chain partitions elsewhere), verifies each full row and every truncated source/terminal defect profile, and partitions full rows into exact constant-profile intervals. For every interval it constructs every projected edge from actual H and actual pair-supported reverse critical edges. It exhausts all simple directed type cycles (safe for the finite six-type samples), and if positive extracts a maximum-gain witnessed cycle. For each edge of it the replay chooses actual longest H paths to and from its real comparison, checks their true concatenation and exact lengths, and independently verifies both the distance-sum gain equality and rank-gap inequality. For the phase cycles with common-cone supported witnesses it also computes the actual full ordinary cap-outs and checks the conic slack bound above.

In the true phase stocks m=6,10,18 the constant-profile slab is beta=4,...,m (beta3 is a distinct profile). A positive simple six-type cycle repeatedly uses the same two original pair-kinds: XA:0 to B_m:0 (polygon) and X:0 to A_m:1 (rank), alternating the three B/I local types. Each T→I step through a B middle type gains one, and each I→T step through an A middle type gains zero. Thus the actual cycle gain is THREE, with three occurrences of each original pair. For each original XA polygon occurrence H length is m, the swapped X-to-B_m constructed prefix has m+2; for each original X rank occurrence H length m+2, the swapped XA-to-A_m prefix has m+1. Their six original distances sum to 6m+6 and reassigned constructed lengths to 6m+9. Their true rank-gap sum is six, and the full common-cone slack sum exactly three (three occurrences of the zero-defect rank). The two sources may be H-comparable here; no antichain 2-swap necessity is assumed. This is a concrete true multiset certificate connecting the observed long reverse drift to actual global pair incompatibility.

For the hybrid and canonical controls all tested constant-profile projected cycles have maximum weight zero (not positive); finite type potentials satisfying the weight inequalities are independently checked. The long hybrid stock control b=38 has constant-profile full slab beta=3..36, trims it to the safe beta interval 5..33 (rank span 28), and obtains the Section 4 actual six-antichain cut directly by the full implication system and fresh geometric H-distance checks. The implication verifier independently checks every old attaining prefix is shortened; the rank/convex reduction then follows from the proved implication theorem. The short bands serve only as local controls, not as evidence of the wide slab theorem's applicability everywhere. Complete deterministic source and outputs use "node replay.js small" and "node replay.js default".
