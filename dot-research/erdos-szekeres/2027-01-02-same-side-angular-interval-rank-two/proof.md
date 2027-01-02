# An angular-order sufficient repair for same-side rank-two many observations

**Proved local scope.** Let an actual GP planar stock P satisfy chi(P)<=K, N=K-1 and have an observation of rank two. All retained exterior observation directions lie on the same angular side of that anchor, together in an open semicircle. Every retained exterior radius is between 2 and N-1 and has common anchor rank one. Translate binary centers to make the anchor zero, and let S_i be each exterior center support:
1. ordinary pairwise caps dist(c_i,c_j)<=min(N,r_i+r_j-2d_ij);
2. each coordinate belongs to a **contiguous interval** (possibly empty) of the ordered exterior supports, in angular order;
3. for every retained exterior i, its center weight is r_i or r_i-1, and the sequence e_i=r_i-|S_i| in that angular order has at most one change (constant, 0→1, or 1→0).
Then |P| is at most the intersection size of all these balls. Conditions 2–3 are additional angular/placement assumptions, not consequences of the rank data. No general existence of such center assignments is claimed. Any ball already containing the anchor can be removed; if a rank-one observation exists the independent trivial convex-position case handles it. Mixed-side corrected theorem stands separately, and this statement does not cover arbitrary mixed parity or same-side zero common rank. This hypotheses set specifically excludes the new same-side five-view counterexample, whose four top-clique supports each omit a different bit; the bits omitted in interior directions reappear later, violating contiguity.

**Independent auxiliary theorem.** Three same-side nonredundant exterior views that are pairwise incomparable under the rank-forced containment rule satisfy the new actual bound (3) below. This also proves the uncorrected original four-ball upper when the latest of those exterior radii equals N-1, without interval or parity hypotheses. The proof is an abstract weak completion using Jineon Baek, *On the Erdős–Tuza–Valtr conjecture*, arXiv:2206.04260v2, Theorem 2.7, https://arxiv.org/pdf/2206.04260. It is not a claim that all added points are physically placed.

## 1. Same-side angular ranks and containment

Rotate so anchor points north and after reflection if needed ext views point right. Their threshold slopes are t1>t2>... decreasing in angular order. Let h_i be the maximum ordinary cap edge count using only original slopes>t_i. Directional rank r_i equals maximum over p of such a cap starting at p plus an indicator that there is a below-t_i outgoing edge at p: in the rightward view reversed high edges form the initial visible-angle branch, followed by forward low edges, the latter at most one by common anchor rank one. Thus h_i<=r_i<=h_i+1 and h_j>=h_i for i<j. The common rank d_ij>=h_i.

Whenever d_ij=min(r_i,r_j), center distance cap forces the larger-radius ball to contain the smaller; discard the larger. Remove equal balls as well. Retain only a subcollection with no such pair (finite containment relation allows eliminating larger until done; intersection invariant). Any interval membership property and at-most-one parity change are preserved under a subsequence. For any remaining i<j,
    r_i=h_i+1,  d_ij=r_i-1,  r_j>=r_i.                          (1)
Indeed d_ij>=h_i, r_i<=h_i+1, r_j>=h_j>=h_i, while neither direction can contain the other under the rank test, so the only possibility is (1). If at most two exterior balls remain, the already proved all-three-direction low-rank theorem suffices; otherwise use the following new three-exterior bound.

## 2. New geometric bound for any three exterior views in this antichain

Fix actual three exterior threshold directions t1>t2>t3, satisfying (1) for all three pairs. Use r1<=r2<=r3, v_i=N-1-r_i, T(v)=binom(v+2,2), F=F_N(2)=1+binom(K,2). Thus v1>=v2>=v3>=0. We prove
    |P| <= F-T(v1)-(v2+1)-1.                                    (3)
In particular no actual interval-center hypothesis is needed for (3).

Order four abstract blocks P<Q1<Q2<Q3. Q1 internally a genuine sharp cup-two/cap-v1 stock of T(v1) vertices, Q2 a strict cap of length v2 and hence v2+1 vertices, Q3 a singleton. Reflect colors in the eventual theorem application, so ordinary current cup rank two corresponds to its forbidden four-cap. Define the complete ordered triple coloring:
* all triples within one block keep their actual sign;
* two original P vertices then a Q_i vertex are cup iff the old P secant slope is below t_i;
* one Q1 vertex then two Q2 vertices is a cup;
* one vertex each from Q1,Q2,Q3 is a cup;
* every remaining mixed triple is a cap.
This is a legal arbitrary weak point configuration under Baek's Definition 2.1.

There is no 4-cup. Within P this is the anchor assumption, within Q1 sharp, within Q2 cap. A crossing cup from P to Q_i can have at most one low original edge before the cross (common anchor rank one), no further exterior vertex after the cross because all one-P+two-exterior mixed triples are caps. Such a cup cannot use another exterior block. Among exterior blocks, a cup can have one Q1 and two Q2 vertices or one each Q1,Q2,Q3, but cannot extend these: preceding two Q1+Q2 is cap, following two Q2+Q3 is cap, following third Q2 is an internal cap, Q3 singleton, and preceding a P point also produces mixed cap. Other crossing exterior triples are caps. Thus all cups have at most two edges.

We check every pair of endpoints for weak polygons. Same block cannot include in-between vertices from other blocks, so its own maximum is <=K. For endpoints p in P and q in Q_i with no intervening earlier exterior block on cap/cup, cap uses an old high-cap path then one crossing plus cap length at most v_i within outside (use 0 for the actual singleton Q3, which is <=v3). Cup can use one old low marker plus crossing. Sum <=r_i+v_i+2=K.

For p in P and endpoint Q2 with cap using Q1, the cap uses an H1 high-only old cap (last old edge must be high for cap across first boundary, all prior slopes steeper), a Q1 cap of at most v1 edges, then two crossings; it has at most one Q2 vertex (one Q1+two Q2 is cup). The cup cannot pass Q1 between P and endpoint due mixed cap triples, so uses at most one old below-t2 marker at p plus direct crossing. The common directional rank d12 is exactly max over starting p of high1-cap rank plus below-t2 marker (the two right view common angular branches). By (1) this is r1-1. Therefore sum <=(r1-1)+v1+3=K.

For p in P and endpoint Q3 with cap using earlier exterior, it cannot use both Q1 and Q2 since the one-from-each Q1,Q2,Q3 triple is a cup. If it uses Q1, previous argument with d13=r1-1 gives sum<=K, Q3 singleton. If it uses only Q2, the same argument with d23=r2-1 and Q2 cap v2 gives sum<=K. Cup cannot traverse an earlier exterior because every P+two-exterior mixed triple cap. If neither exterior used, bound already given.

For endpoints in Q1,Q2 cap length<=v1+1 (cannot have two Q2), cup<=2. For Q1,Q3 cap cannot pass Q2 due Q1,Q2,Q3 triple cup, so cap length<=v1+1, cup<=2. For Q2,Q3 cap length<=v2+1, cup<=1. Each sum<=K (r1,r2>=2). This exhausts all endpoint pairs. Weak polygon vertex count is the sum of cap and cup edge counts with common endpoints, even if chains overlap internally; hence no weak polygon of size >=K+1. We have checked the precise convention in Baek Definition 2.4, not just disjoint actual polygons.

By Baek Theorem 2.7 reflected cup/cap labels and n=K+1, such an arbitrary configuration has at most F vertices. We added T(v1)+(v2+1)+1 vertices, proving (3).

## 3. Cube omission bounds and a useful unconditional 4-view case

Translate anchor center zero. An external center of weight r_i-e_i (e_i=0 or1) omits T(v_i) anchor words: for full weight its antipodal support of size v_i+1 contributes all singles and doubles within; for weight r_i-1 its antipodal support of size v_i+2 contributes all doubles within. If its weight is <=r_i-2 it contains anchor and is redundant. These are all possibilities because d_anchor=1 implies weight <=r_i.

For a pair i<j satisfying (1), the second omission contributes at most v_j+1 new words outside the first omission. By pair distance cap v_i-v_j+2, the overlap of antipodal supports of sizes v_i+e'_i,v_j+e'_j (e'=1 or2) is at least ceil(v_j+(e'_i+e'_j-2)/2). If both support parameters are one, second support has at most one new coordinate (thus at most its singleton and v_j pairs incident). If first one and second two, at most one new coordinate gives v_j+1 incident pairs. If first two and second one, second support is contained, new words only its v_j+1 singletons. If both two, at most one new coordinate gives v_j+1 pairs. An empty omission only lowers the bound. This proves omitted-union upper T(v_i)+v_j+1 for the pair.

For three exterior views satisfying (1), total omitted union <=T(v1)+(v2+1)+(v3+1). If the last radius equals N-1, then v3=0, and this matches the newly proved (3). Consequently original pair distance caps alone suffice in this same-side four-observation subcase, with no extra center order condition.

## 4. Angular contiguity reduces the same-side many-view case

We now use the additional assumptions from the opening. For all retained observations in sorted angular order, pair distance cap from (1) implies
    |S_i minus S_j| <= 1 - e_i + floor((e_i+e_j)/2) <=1
for every i<j. This follows by subtracting the overlap lower bound
    |S_i intersect S_j| >= r_i-1-floor((e_i+e_j)/2)
from |S_i|=r_i-e_i. In particular if e_i=1 and e_j=0, S_i subset S_j.

A doubleton word is retained by an exterior ball precisely when it hits its support (both parity choices), zero always retained; singleton retained when it hits the support if e_i=0, or always if e_i=1. Thus the intersection in the anchor's radius-two ball is a finite support-hitting family. Let A=S_first; last set contains all but at most one A coordinate. By contiguity all coordinates in both first and last support belong to every intermediate support.

### 4a. Parity constant or changes 0→1 (all full-weight centers are initial)

If A subset S_last, then A subset every support by contiguity. Pair words only need hit A; if full-weight directions exist in this case first is full, so singleton constraints likewise determined by first; if all e=1 all singletons retained. Hence one-ball bound suffices.

Otherwise A minus S_last is exactly {x}; all coordinates in core A minus {x} are in every support. The appearance set of x is an initial interval, with **first drop** at angular index j>1; once absent it never returns. Before j every support contains A. Any pair word not using core must therefore contain x to meet first support, so write it {x,y}, y distinct and outside A. It survives all later observations iff y belongs to every support from j through last. By contiguity of y membership this is equivalent to y in S_j and S_last. Thus the pair intersection is completely determined by the first, first-drop and last balls. Adding last beyond first and first-drop removes at most one additional pair, because |S_j minus S_last|<=1, and such a pair must consist of x and that departing bit. If first-drop equals last, only two needed.

Singleton constraints are also captured: with constant e=1 all accepted; if initially full, allowed singletons must be in A, core never lost, only x may eventually be rejected. If e_j=0, it is already rejected by the first-drop ball; if e_j=1 and the parity sequence has no subsequent 1→0 switch, no later full center can reject it. Thus no extra singleton loss beyond the first two constraints. This covers all constant parity and 0→1 cases. If three distinct retained views are needed, total omitted union <=T(v_first)+(v_j+1)+1 by the pair bound and at most one further pair. Apply (3) to those actual first, first-drop and last views. If only two, the previous triple theorem suffices. Hence the desired arbitrary-many local upper.

### 4b. Parity changes 1→0

Now S_first is a weight-(r_first-1) support and every later full-weight support contains it, by the cap inequality at the start of Section 4. In particular last contains it, and contiguity forces S_first common to all intervening supports. Thus all pair constraints reduce to the first support (all retained pairs must hit it). The only singleton constraints come from full-weight centers, a final nonempty contiguous block of the view sequence. Let f and g be the first and last full-weight direction. Again contiguity of each coordinate means a singleton hits all full-weight supports iff it hits S_f and S_g. Therefore the intersection is determined by the first,f,g views. Its omitted pairs are exactly the omission of first's e=1 ball, of size T(v_first). It may lose at most N-|S_f∩S_g| singletons; since |S_f minus S_g|<=1, this is <=N-r_f+1=v_f+2. If f=g it is exactly at most v_f+1. For distinct f,g use (3) to pay T(v_first)+v_f+2, with three actual pairwise-incomparable observations by construction; if f=g use earlier two-exterior theorem. This completes the angle-order sufficient repair under the stated at-most-one parity change.

No step uses a theorem of global contiguity or parity solvability. In particular the same-side five-observation counterexample to all-subset joint shrink conditions is not reversed or superseded; its center supports violate this new angular condition.

## 5. Native controls

The source constructs the earlier genuine stack counterfamily at small m, uses any three of its four actual pairwise-incomparable right directions (and deliberately loose K as well), builds the abstract extension in full, and independently verifies all endpoint weak maxima/no4cup via exact ordered triple dynamic programs. The support source checks exact word membership for thousands of ordered support sequences generated by nested/one-drop interval membership, verifies the required pair caps and contiguity, then confirms exact reduced-subset intersection and the at-most-one extra pair count. It additionally handles both one-switch parity orders, including actual nested and one-loss full-weight terminal sequences, with exact reductions and omitted-union bounds. Only zero/single/double words need enumeration because anchor radius is two. Uniform parity nontrivial examples include a further pair lost beyond first+first-drop, so the count is not inferred just from nested sequences. No finite replay constitutes the all-size theorem.

The angle-order condition is a new *sufficient restricted local property*, not a necessary condition for good center placements and not a complete repair of the arbitrary many-direction conjecture. Global existence of compatible interval-coordinate assignments, mixed parity behavior, same-side zero-common cases with many views, and higher-rank anchors remain separate questions.
