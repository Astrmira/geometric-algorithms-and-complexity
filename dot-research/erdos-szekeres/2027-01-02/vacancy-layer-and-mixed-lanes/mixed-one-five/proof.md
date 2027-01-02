# Mixed auxiliary-slope separation: width classification and exact one-plus-five exterior credit

## 1. Actual geometric setup

Use the common-(1,1,2) real GP model, ordinary cup<=3, second angular direction<=3, pure L/H cup<=1, pure M cap<=2, angular rank b and actual convex maximum b+2. The stock is split into two nonempty x-separated substocks X (left), Y (right), with every cross comparison LM (non-H), and all cross slopes lie in a single strict gap of the intracomponent LM slopes. Equivalently relative to any cross slope, every intracomponent LM edge is **low** if smaller than EVERY cross slope (denote auxiliary sector D) or **high** if larger than EVERY cross slope (auxiliary sector U). No intracomponent LM slope lies in the cross band. The auxiliary two sectors are not the original lower threshold sectors L/M; a D edge may be actual L or M, and a U edge may be actual L or M.

The two H components are disconnected; their internal/exterior statuses and widths combine disjointly. Suppose total internal H-width is six and each component has positive internal width. The structural classification of Section 2 requires no exterior-product assumption.

The new counting theorem will concern one of the mixed cases: internal widths (X,Y)=(1,5). In that case suppose additionally no H-isolated exterior points, and a LOCAL complete exterior-product minimum chain cover for Y: five internal H chains with antichain starts and antichain ends, every actual H-minimal source M_Y strictly H before each local start, every actual H-maximal terminal T_Y after each local end. These are actual positive comparisons. Under the classification X is automatically one total H chain with exactly two exterior vertices. Under these hypotheses the six-chain exterior credit bound and hence n<=6b-5 hold for the whole mixed stock. The reverse (5,1) case is not claimed closed here.

## 2. All possible internal-width splits, without product hypotheses

The actual low/high auxiliary ranks below follow from the strict cross-band slope order.

* A 2-edge auxiliary LOW cup inside X could append a cross comparison into an internal Y point, then append its actual H successor, making a forbidden 4-edge ordinary cup. A 2-edge auxiliary HIGH cap inside X could append a lower cross comparison ending at an internal Y vertex (with H predecessor), making an LM cap3 forbidden by the second angular-direction bound. Thus X has low cup<=1, high cap<=1 on its LM-only comparisons.
* A 2-edge auxiliary HIGH cup inside Y ending at an internal point or a nonisolated H-minimal point could prepend a low cross comparison and append that endpoint's actual H successor, again a forbidden ordinary cup4. A 2-edge auxiliary LOW cap inside Y ending at an internal point or a nonisolated H-maximal point could prepend a higher cross comparison and form an LM cap3 ending at a point with H predecessor. Thus Y has high cup<=1 on the first ending-vertex scope, low cap<=1 on the second. In particular both apply on any Y internal antichain.

For a triple in an X internal antichain, its turn is cup iff its SECOND comparison is high (same-sector pure prohibitions and mixed slope monotonicity). For a triple in a Y internal antichain, its turn is cup iff the FIRST comparison is low. All such antichains have ordinary cup and cap lengths <=2 by the usual actual H pred/succ extensions. Dropping the first vertex in the X case or the last in the Y case, any 3-element increasing/decreasing subsequence relative to the auxiliary slope threshold would produce a forbidden ordinary 3-edge cup or cap (prepend or append the omitted vertex respectively). The elementary monotone subsequence size bound four on the remaining labels therefore gives each internal width <=5.

Stronger, if a Y internal antichain contains a high comparison y0->e, then **X cannot have any low LM comparison at all**: a hypothetical low edge p->q in X, followed by cross q->y0, high y0->e, and an H successor of e is an actual 4-edge increasing-slope cup. Similarly if Y internal anti contains a low edge y0->e, X cannot have any high LM comparison: high p->q, cross q->y0, low y0->e gives LM cap3 ending at an internal point e, forbidden by its actual H predecessor. If Y has both types in an internal antichain, all X comparisons must H, so X is a total H chain.

In a Y internal antichain of size at least four, both types necessarily occur: if all high, high cup<=1 forces cap-only and ordinary cap<=2 gives at most three; if all low, low cap<=1 forces cup-only and ordinary cup<=2 gives at most three. Consequently if width(Y)>=4 then width(X)=1, and total width six requires (1,5). If 2<=width(Y)<=3, a maximum internal antichain cannot have both types (else width(X)=1 and total<=4). If all high, X has only high LM edges, hence high cap<=1 and width(X)<=3; if all low, X has only low LM edges and low cup<=1, also width(X)<=3. Total six therefore forces (3,3), and one of the uniform component LM patterns on X. This does NOT assert that every intra-Y LM edge has the same type as this Y antichain. Thus the entire mixed (3,3) case is not automatically the earlier all-low or all-high join theorem; those fully uniform subcases were already closed.

Finally if width(Y)=1, width(X)=5. A five-point internal antichain in X cannot be all low (low cup<=1) or all high (high cap<=1), so it has both. Then any LM edge ending at a Y internal vertex is impossible: if high, a genuine low X edge followed by cross then that high edge and the actual H successor is a forbidden four-cup; if low, a genuine high X edge followed by cross then that low edge is a forbidden LM cap3 ending at a point with H predecessor. Thus all earlier Y points H precede every Y internal vertex.

The complete possible positive-width splits summing to six are therefore **(1,5), (3,3), (5,1)**, with the exact additional restrictions just proved. This structural result is unconditional in this slope-band geometry.

## 3. Strengthened exterior bounds on Y (certified finite ingredient)

For Y, let M=M_Y and T=T_Y be its true exterior minimal/maximal nonisolated antichains. Ordinary bounds are M cup<=2,cap<=3, T cup<=3,cap<=2. The auxiliary restrictions give M high cup<=1, low cap<=2; T low cap<=1, high cup<=2. The extra low cap<=2 in M holds because a low cap3 in Y would prepend a strictly higher cross comparison to make an LM cap4 forbidden by the second angular bound regardless of its endpoint. The extra high cup<=2 in T follows by prepending a lower cross comparison to a high cup3, making ordinary cup4. The ordinary and pure original L/M bounds remain in force.

The following finite extremal upper bounds hold for such LM-only boundary antichains:

    |M|<=8,
    |T|<=9,
    if pure M cap<=1 within T then |T|<=6.

The certificate packet uses six necessary Boolean cases, n=9 for M, n=10 for T, n=7 for T with pure original M cap<=1, each for both possible orders of auxiliary threshold versus actual lower threshold. On any real stock the auxiliary split can be made by any single real slope within the cross band, since all intracomponent LM slopes are outside. Its low/high comparison bit and its complement are transitive on increasing-x triples, and force the turn of a mixed triple. If the actual lower threshold <=auxiliary one, every L comparison is auxiliary low; if auxiliary <=actual lower, every auxiliary low comparison is L; equality satisfies both. These are the exact two orientation branches in the CNF.

All H bits are forced absent in each boundary antichain. The model otherwise inherits the already explained necessary GP signotope and ordinary/sector cup-cap rules. It adds the just proved auxiliary pure cup/cap prohibitions on genuine physical comparisons, and the actual M/T directional bounds above. No abstract sign table is presumed physically realizable. The six deterministic CNFs were independently solved by Glucose4, every original full proof replayed by the independent monotone RUP verifier, each compact core replayed again, and each tiny compact proof independently checked by the included solver-free Python unit-propagation program reconstructing the exact canonical input. All six case hashes, counts and proofs are included. Thus the three upper bounds above are certified finite theorems. The remaining geometric classification and charge proof are human reasoning.

## 4. Actual cross reward from the left H chain in the (1,5) case

X is a total H chain with actual exterior endpoints r,z, and one internal lane (p,q). It is both H-minimal and H-maximal at those two distinct exterior points, so O_X=2. Its propagated extra Ehat_P(p,q)-2 is at least E_P(r,z) by taking the two true endpoint extensions. Let Y have the complete local exterior-product five-chain cover of the theorem. Its width-five internal antichains necessarily have both auxiliary low and high edges by Section 2.

We first prove

    E_P(r,z)>=2.                                    (X2)

Take a high edge y0->e in a true internal Y antichain and a true H successor f of e. The lower cup r->y0 (cross), y0->e (higher LM), e->f (H) has length3. The LM tail z->f (cross direct) has length1. Common endpoint f gives Q(r,z)>=4, hence E>=2. All cross comparisons exist and non-H. Alternatively a low edge y0->e and real H predecessor y_- of e give lower r->y_->e length2, tail z->y0->e length2, same bound.

There are two simple sufficient conditions for a larger reward:

    E_P(r,z)>=3 if M_Y contains a HIGH comparison
                   OR T_Y contains a LOW comparison.          (X3)

If M_Y contains high u->v, choose any low edge y0->e of an internal Y antichain. By the local exterior product, v (an H-minimal Y point) H precedes e (every M reaches every lane start, then its internal descendants). The lower cup r->u (cross),u->v (high),v->e (H) has length3; LM tail z->y0 (cross),y0->e (low) length2. Q>=5 gives E>=3. If T_Y contains a low edge w->f, choose any high edge y0->e in an internal Y antichain. H e->f by local product (through its chain end). Lower r->y0->e->f length3, tail z->w->f length2. Again Q>=5. These are actual common endpoints and actual strict slope inequalities, with no fake cross-threshold interpolation.

## 5. Full charge on the five Y lanes

Let a,d,c,m be the actual maxima of ordinary cup in M_Y, LM cap in T_Y, L cup-out in M_Y and M cap-out in T_Y respectively. Thus a,d<=2, c<=1,m<=2. Let G=max(c+m,a+d-1,0) in 0..3, and O_Y=|M_Y|+|T_Y|. The previous local product reward formulas apply: each of five lane extras Ehat_P(p_i,q_i)-2 is >=G; additional inequalities Ehat>=a+v_i and Ehat>=u_i+d hold for LM cap-out v_i within the five local end labels and ordinary cup-out u_i within five start labels. Those label sets are actual internal antichains. Each has ordinary LM cup/cap<=2, so at least TWO labels start a length-two cup and at least two start a length-two cap: deleting <=1 starting label would leave >=4 vertices with cup<=1/cap<=2, or cup<=2/cap<=1, whose ordinary cup-cap bound is only3.

We also need one special positive local boost in the smallest case: every Y internal antichain of FIVE points necessarily contains some pure ORIGINAL M cap of length two. Otherwise original Lcup<=1 and M cap<=1 would make every triple turn determined by whether its SECOND edge is original M. But in Y its turn is also determined by whether its FIRST edge is auxiliary low (Section 2). Number the five points 0..4. For each middle label j=1,2,3, fix any earlier i<j; the turn C(i,j,k) is independent of k>j, so all its outgoing original M indicator values M(j,k) are the same bit beta_j. For every pair j<k in {1,2,3}, take i<j and l>k. The two consecutive turns in the four-point chain i,j,k,l are beta_j and beta_k. They cannot be equal, since either three-edge cup or three-edge cap is forbidden on this true internal antichain. This would require three pairwise distinct Boolean bits, impossible. Thus some local end label q_i starts a true pure M cap of length two within the end anti set. With any actual M_Y predecessor of p_i, its rank reward E(r_Y,q_i)>=2 and the exterior source H extension supplies a unit, so Ehat_P(p_i,q_i)>=3, an extra of at least one.

We now show that the X extra plus the sum of five Y extras is >=O_Y+1 = O_total-1, using X2/X3 and the local product inequalities.

### G=3

The certified M<=8,T<=9 imply O_Y<=17. Five Y extras >=15. With X2 this suffices when O_Y<=16. If O_Y=17 then M has eight points, so cannot consist only of low comparisons (auxiliary low cap<=2, ordinary cup<=2 would give at most six). Hence some high M comparison yields X3 and total extras >=18=O_Y+1.

### G=2

Here a+d<=3,c+m<=2. If d<=1, ordinary cup<=3, cap<=1 gives T<=4, M<=8 hence O_Y<=12. If O_Y=12, M has eight and has a high comparison as above, giving X3. If d=2 then a<=1. For c=0 M pure M, with cup<=1,cap<=2 implies M<=3; T<=9 hence O_Y<=12. At equality T has nine points and some auxiliary LOW comparison, since if all high then high cup<=2 plus ordinary cap<=2 gives T<=6. So X3 again. For c=1 we have m<=1, M<=4 (cup1 cap3), T<=6 by certified bound, O_Y<=10. In every case Y extras>=10, and X2 suffices if O_Y<=11, X3 if O_Y=12.

### G=1

Here a+d<=2,c+m<=1. If a=2,d=0, T singleton, M<=8, O_Y<=9. The at least two local end labels with v_i=2 yield Ehat>=a+v_i=4, i.e. one more than ordinary baseline 2+G=3. Thus Y extras>=7. If O_Y=9, M has eight, has high edge, giving X3; otherwise X2. Total suffices. If a=0,d=2, M singleton,m<=1,T<=6, O_Y<=7. The at least two local start labels with u_i=2 yield the same bonus, Y extras>=7, so X2 suffices.

Otherwise a<=1,d<=1. M<=4,T<=4. If M=4, c=1 (pure M cap<=2 with cup<=1 would permit at most three), then m=0, T all L with cap<=1 gives T<=2, O_Y<=6. Otherwise M<=3,T<=4 gives O_Y<=7. Five Y extras>=5 and X2 suffice if O_Y<=6. If O_Y=7 then T has four points; with cap<=1 their whole sequence is a cup of length three. Its comparisons cannot all be auxiliary high because high cup<=2 in T, so T contains a low edge and X3 applies. Total >=8=O_Y+1.

### G=0

Here a+d<=1,c=m=0.
* If a=1,d=0, M is pure original M with cup<=1, cap<=2, size<=3; T singleton, O_Y<=4. At least two local end labels with v_i=2 give Ehat>=a+v_i=3, hence Y extras>=2. If O_Y<=3, X2 suffices. Otherwise M has three points, all comparisons pure M and every triple cap (cup<=1). If their comparisons were all auxiliary low, prepend one of the actual cross edges to this pure M cap of length two: that cross edge has larger slope than a pure original M low edge and is itself original M, yielding pure M cap3, impossible. Thus M contains a high comparison, X3 applies, and total extras>=5=O_Y+1.
* If a=0,d=1, M singleton; T pure L (m=0) with cap<=1 implies at most two, O_Y<=3. At least two u_i=2 give Ehat>=u_i+d=3, Y extras>=2, X2 suffices.
* If a=d=0, both exterior groups singleton, O_Y=2. The special five-point actual M-cap2 lemma above gives Y extra >=1, and X2 brings total >=3.

This exhausts G. Every case yields X-plus-Y extras >=O_total-1. Therefore sum Ehat>=12+O_total-1=O_total+11, and the six-chain counting theorem gives n<=6b-5. The argument is valid for arbitrary sizes of the actual H chains and arbitrary mixed auxiliary slope patterns meeting the stated hypotheses; no all-low/all-high join assumption remains in this (1,5) case.

## 6. Controls and open boundaries

The native exact replay constructs an actual left H chain and a right five-lane complete local exterior-product stock, with strict auxiliary low/high separation around an intermediate cross slope, both relative lower-threshold orders, varying local H lengths and exterior counts. It independently checks all physical GP/rank/convex bounds, compares every real intra-LM slope to ALL cross slopes to verify the exact separation, computes full Ehat and actual charge, and excludes combinations not satisfying the actual b+2 model. Default has 132 valid actual mixed products, 218 outside-model combinations excluded, minimum credit gap one.

The six certified finite boundary cases are separately replayable via pure Python with embedded small compact cores; all six pass independent unit propagation. The original direct generator's necessity inputs are described in Section 3. The structural width classification in Section 2 applies also to (3,3) and (5,1). Only the earlier uniformly low/high joins of (3,3), and the present (1,5) mixed case with local product, have been closed by these exterior-charge results. The general mixed (5,1), all remaining (3,3) patterns, and non-product local neighborhoods require new arguments; no complete arbitrary-frame bound is claimed.
