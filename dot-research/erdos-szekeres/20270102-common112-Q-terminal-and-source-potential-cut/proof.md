
# Actual Q endpoint weights: fixed polygon-terminal cut and exact simultaneous source-potential criterion

The earlier union-critical H graph gives a sufficient vertex deletion certificate for common-(1,1,d). In the special A=a=3,d=2,K=b+2 problem the desired simultaneous cut has cost six. This packet proves a nontrivial new fixed-terminal result and a precise difference-constraint criterion for when a single global rank layer suffices. Global source-potential feasibility is NOT assumed: a separately frozen true all-b sparse counterfamily disproves it on arbitrary stocks. In particular the criterion is not a solved original W theorem. The near-surplus restricted criterion and alternative simultaneous cuts remain open.

## 1. Keep the actual convex terminal, not merely the H-prefix terminal

Write H(u,w), U(u,z), C(w,z)=C_LM(w,z) for the actual longest H-only, ordinary cup, and LM-only cap edge lengths on x-ordered endpoints; absent paths equal minus infinity, same-vertex paths have zero length. A size-K polygon with leftmost u, rightmost z has its longest upper cap split at w into its H prefix followed by LM cap tail. By the true H-cup bound one, all H prefixes are decreasing caps. A compatible upper cap and lower cup with common left/right extrema have strictly disjoint internal vertices, hence
 H(u,w)+U(u,z)+C(w,z) <= K
for all finite triples in the actual valid stock, and equality precisely witnesses a maximum polygon of this form. The equality implies each piece is longest, by replacement at its two endpoints. We refer to all such triples as critical polygon triples.

Fix a rightmost polygon endpoint z. Its source weight U(u,z) is defined for every u<=z. Define, for every v<=z,
 D_z(v)=max_{u<=v}(H(u,v)+U(u,z)).
This is an actual weighted longest H path potential, over all possible leftmost vertices. On every H edge p→q within v<=z, D_z(q)>=D_z(p)+1 (if the prefix is finite), because every H path followed by that edge remains a decreasing cap. For every w with finite LM cap-tail to z,
 D_z(w)+C(w,z)<=K
by applying the actual polygon inequality to each possible maximizing source u.

Now take any critical triple (u,w,z) and any longest H path from u to w. The endpoint inequalities force
 D_z(u)=U(u,z), D_z(w)=U(u,z)+H(u,w)=K-C(w,z).
Indeed if D_z(w) were bigger, it would violate the actual K inequality; if D_z(u) were bigger, concatenating the H prefix would force the same violation at w. At any edge p→q of this longest prefix, D_z(q)=D_z(p)+1 exactly. Otherwise strict increase by more than one along that edge, combined with at least-one increase along all other path edges, contradicts the two exact endpoint values. Thus ALL possible maximizing H prefixes for this fixed z are simultaneously tight in one potential, even when their leftmost roots u and H-prefix endpoints w vary.

For A=a=3, the source value is at most A=3, and the terminal value at least K-a=b-1. For b>=8 choose any integer c with 4<=c<=b-4. Every H-prefix path for any critical triple with this same z meets the level D_z=c. Restrict the level to vertices actually on such prefixes. It is an H-antichain (D_z strictly increases across any H comparison), has an incoming H edge on each path, and has at least (b-1)-c>=3 H edges remaining. Therefore alpha<a and beta>d=2 for every such vertex by the original rank relations, and the old six monotone-word chain width bound applies. The actual level contains at most six physical points. Deleting them destroys *every* original size-K polygon whose rightmost endpoint equals z, because all its H-prefix alternatives hit the layer. This is stronger than the previous common H-source or common H-prefix-w sink sufficient conditions: z is the true polygon terminal and w can vary.

This fixed-terminal layer does not promise to hit critical polygons ending at another z, or all rank-b witnesses. It is exact simultaneous separation for the stated fixed-z subfamily.

## 2. Incorporating rank-b witnesses into the same Q inequality

For general u,w define the true endpoint profile
 Q(u,w)=max_z (U(u,z)+C(w,z))
as before, and let Mout(w) be the longest M-only outgoing cap length, with Lout(u) the actual zero/one L-out marker. Define
 Q^*(u,w)=max(Q(u,w), Mout(w)+Lout(u)+2).
For finite H(u,w),
 H(u,w)+Q^*(u,w)<=b+2=K.
The new second term is valid because the H prefix followed by an M tail is a real outgoing HM cap, so H+Mout(w)<=beta(u), and beta(u)+Lout(u)<=b. Equality on the second term is exactly a rank-b witness from u with H-prefix endpoint w, and equality on the first is a size-K polygon witness for some z. Thus the original UNION of both critical endpoint pair classes is precisely the set of finite pairs with H+Q^*=K. Q^* is a max of separable source/target profiles, one for each actual z and a further rank profile. Being a maximum of separable profiles does not automatically make all critical pairs compatible with a single source weight.

## 3. Exact source-potential criterion

Let S be the set of all roots of any actual critical pairs (polygons or rank). For all u,v in S and critical (u,w), impose the difference constraint
 s(v)-s(u) <= H(u,w)-H(v,w)
whenever H(v,w) exists. If these finitely many inequalities have a real solution, the single global potential
 D_s(p)=max_{v in S}(s(v)+H(v,p))
is tight along every longest H-prefix path of every critical pair. The endpoint constraint is exactly D_s(w)=s(u)+H(u,w); concatenation from u gives D_s(u)=s(u), and the ordinary >=one H increase plus equality of endpoints gives unit increase on every path edge, as in Section 1. Conversely, if a source-weight potential of this form exposes all pairs with D_s(w)=s(u)+H(u,w), then it satisfies the displayed constraints. This is an exact criterion for this particular common-potential mechanism, not a necessary condition for all possible 6-vertex separators.

Normalize by actual original beta ranks, putting
 d(u,w)=beta(u)-beta(w)-H(u,w), t(u)=s(u)+beta(u).
The H dominance rank gives nonnegative integer costs d on finite pairs. The difference constraints become
 t(v)-t(u) <= d(v,w)-d(u,w).
There exists such t iff the finite directed constraint graph (edge u→v with the displayed right-hand side for each critical target w) has no negative directed cycle. The usual shortest-path proof is immediate: if no negative cycle, add a super-source of zero-edge cost to all roots and take shortest path potentials, satisfying every edge inequality; if there is a negative cycle, summing its inequalities gives a contradiction. All weights integral, so shortest paths give an integer solution. No assumption of independent geometric realizability enters this algebraic equivalence.

A negative cycle has a particularly useful endpoint rearrangement meaning. Write its consecutive sources u_i,u_(i+1) and the chosen critical pair (u_i,w_i) giving that edge. Its total weight is
 sum_i [d(u_(i+1),w_i)-d(u_i,w_i)]
 = sum_i [H(u_i,w_i)-H(u_(i+1),w_i)],
because source betas telescope and terminal betas cancel. Thus a negative cycle exists iff some cyclic reassignment of the critical terminal endpoints to the next sources increases total H length (every reassigned H path exists). By the Q^* bound and equality on the original pairs, the sum of Q^* of the reassigned pairs must be strictly smaller than the original sum. This is the exact obstacle to a common source-weight potential, making explicit why the actual Q geometry matters. It is not merely a positive cycle in the unweighted Hasse type projection.

## 4. A conditional 6-cut with explicit large-b threshold

For a critical polygon pair the H length is >=b-4 (Q<=6), so beta(u)>=b-4,beta(w)<=4 and the rank-drop slack d(u,w)<=4. For a rank-b pair the H+M tail achieves beta(u) and Mout(w)<=beta(w), so d(u,w)=0, beta(u)>=b-1 and beta(w)<=2. Thus every negative edge of the normalized difference constraints has weight >=-4. If a solution exists and m=|S|, the shortest-path solution t from a super-source can be chosen in the range [-4(m-1),0], since a shortest path can be made simple when no negative cycles exist and each negative edge costs at least -4. A source's D_s value is therefore at most -b+4, while any critical terminal's potential is at least -4(m-1)-4-4=-4m-4.

If b>=4m+12, the integer c=-4m-7 lies strictly above all critical source values and at least three below all critical terminal values. The level D_s=c restricted to the vertices actually on critical prefixes meets every such path, including every rank-b prefix. As in Section 1 every level vertex has incoming H and at least three H edges remaining, and is part of the original six-chain high region. The level is an H-antichain, so its size is at most six. Deleting it lowers both chi and the rotated b rank by one and does not violate any of the other stated bounds, by the earlier union-critical deletion theorem.

For the present special six-type table and b>=6, at most four nonexceptional beta levels b-1,...,b-4 can contribute critical roots, each at most six. The exceptional stock has at most nine (as proved in the weighted-frame theorem). Hence m<=33. The simple sufficient uniform threshold is b>=144. If one could establish common-source feasibility on the true overweight regime for all b>=144, the actual simultaneous deletion (not an abstract row automaton pumping) would reduce every hypothetical large-b counterexample to one with b<144 while preserving its strict excess over W=6b-5. This is conditional only; in fact the companion sparse counterfamily shows feasibility is false for arbitrary b even with all actual directional ranks tight. That counterfamily does not have six full rows or a surplus, so the overweight-specific hypothesis is still not disproved by it.

## 5. Actual native checks

The independent deterministic source builds the canonical and delayed-cluster true integer equality stocks, removes randomly selected actual points, recomputes the actual ordinary convex size and b direction rank, and chooses the minimal b parameter enforcing the stated caps. It constructs the real critical pair set including both kinds of endpoints, uses exact Bellman-type constraints, and if possible verifies a common D_s level with real point deletion. It separately computes every actual critical polygon terminal z and checks the endpoint values and each individual H edge tight, chooses fixed-z layers for b>=8, and tests their actual elimination of the original per-z longest paths. This tests the canonical and substantially noncanonical actual subsets, not a hypothetical symbolic profile order.

Small mode: 50 stocks, 2,066 vertices, 1,535 critical union pairs, all 50 sampled difference systems feasible (two requiring nonzero spread); 48 stocks possess the particular tested common layer. Fixed-z controls have 402 terminals, 4,081 critical triples, 188,718 tight-edge checks and 303 actual tested layer cuts. Default: 400 stocks, 16,316 vertices, 10,673 critical union pairs, all sampled difference systems feasible, seven require nonzero spread1, and 353 stocks have a tested common layer. There are 3,267 fixed terminals, 26,702 critical triples, 1,025,634 exact tight-edge checks, 2,425 actual fixed-z layer cuts (8,036 vertices removed, max cut six). These observations do not imply general feasibility. The separately documented counterexample and its all-size lift explicitly disprove the unrestricted version.
