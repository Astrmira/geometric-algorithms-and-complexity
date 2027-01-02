# Mixed auxiliary-slope separation: the remaining three-plus-three local-product case

## Scope

Use the preceding mixed auxiliary cross-band theorem: two actual x-separated H-disconnected components X (left), Y (right), every cross comparison LM; every intra-component LM slope is strictly below ALL cross slopes (aux low/D) or above ALL cross slopes (aux high/U). Ordinary common-(1,1,2) directional bounds, real GP, actual rank b and actual convex maximum b+2. Total internal width six and each component positive. No H-isolated exterior points. Each component has a LOCAL complete exterior-product minimum internal-chain cover, with its starts and ends separately H-antichains.

The previous structural classification showed only width splits (1,5), (3,3), (5,1) are possible in this mixed band model. It separately closed (1,5). Here we prove for the full (3,3) case

    sum_i Ehat_P(p_i,q_i)>=O+11,

and hence n<=6b-5, even if Y's intracomponent LM slopes are not uniform relative to the cross band. The two completely uniform low/high joins were previously proved; the new result fills the remaining (3,3) local-product mixed patterns. The (5,1) case and non-product neighborhoods are not asserted closed.

## 1. Geometry and global outer cardinality resources

From the previous cross-band arguments, X has auxiliary low cup<=1, high cap<=1 in its LM-only stock. Y has auxiliary high cup<=1 on LM cups ending at points with H successor (including M_Y and internal points), auxiliary low cap<=1 on LM caps ending at points with H predecessor (T_Y and internal). Within Y any auxiliary low cap length three and any auxiliary high cup length three are impossible globally (prepend a cross edge and obtain LM cap4 or ordinary cup4). These arguments use actual crossings into the other component and H endpoints.

Choose a real size-three internal antichain in Y. If it contained a high comparison and a low comparison, the mixed classification proof would force X to have NO LM edges: a low edge in X followed by cross, high edge in Y and H successor produces cup4; a high edge in X followed by cross and low edge in Y ending internal produces forbidden LM cap3 with H predecessor. That contradicts internal width(X)=3. Thus the chosen Y antichain is entirely high or entirely low. In the high case every LM comparison in X is high; in the low case every LM comparison in X is low. Moreover if X has any high LM edge then **no low LM edge in Y may end at a point with H predecessor** (same forbidden cap3); if X has any low edge then **no high LM edge in Y may end at a point with H successor** (same forbidden cup4). These strengthen the uniformity for the relevant Y starts/ends and exterior labels.

Write M_X,T_X,M_Y,T_Y for local nonisolated exterior groups. Since X,Y are H-disconnected, the full M=M_X union M_Y and T=T_X union T_Y are true H-antichains. The independent M9 certificate applies to the full actual M (ordinary LM cup<=2,cap<=3,Lcup<=1,Mcap<=2, because every point has H successor). Thus

    |M_X|+|M_Y|<=9.

The ordinary cup-cap bound on full T, ordinary cup<=3, LM cap<=2 by H predecessor, gives

    |T_X|+|T_Y|<=10.

In particular O=O_X+O_Y<=19. These GLOBAL constraints are essential in the largest local count cases and are not replaced by two separate maxima.

As before in each local product define a_K,d_K,c_K,m_K and G_K=max(c_K+m_K,a_K+d_K-1,0), using local ordinary cup-out in M, LM cap-out in T, L-cup and M-cap credits. Each of its three lanes has actual propagated extra Ehat-2>=G_K. Also Ehat>=a_K+v_i and Ehat>=u_i+d_K, with v_i LM cap-out within the local terminal antichain of three and u_i ordinary cup-out in its local start antichain. Their true witnessing paths append the local product H edge exactly as in the prior proof. All these are lower estimates of Ehat on the full real stock.

We use the auxiliary sharpened |M_Y|<=8, |T_Y|<=9 (or <=6 if actual Mcap<=1) from the six independently certified antipodal-boundary cases of the earlier one-plus-five mixed theorem; their necessary Y constraints hold here too. Ordinary stronger small rank bounds will often suffice instead.

## 2. Semi-low case: Y internal anti all high, X LM all high

The actual size-three Y antichain has high comparisons, so X's entire LM stock is high, and X has such an edge. Therefore NO Y low LM edge can end at an internal vertex or a nonisolated terminal. All internal and terminal antichains of Y consist entirely of high comparisons.

In X, every LM cap length <=1 (aux high-cap restriction), so M_X ordinary cup<=2,cap<=1 gives size<=3, T_X cup<=3,cap<=1 gives size<=4. In Y, the internal start/end antichains of size three are entirely high with high cup<=1 (their endpoints have H successors); hence each is an ordinary cap of length two, including some v_i=2 on the end antichain. T_Y all high and high cup<=2 gives ordinary cup/cap<=2 and size<=6. M_Y<=8 by the mixed certificate; its ordinary cup<=2,cap<=3 etc also hold.

### Actual boost on X

Pick a Y high LM edge y0->e in its internal antichain, followed by an actual H successor f of e. For any r∈M_X, the lower ordinary cup r->y0 (cross below high),y0->e (high),e->f (H) has length three. Choose z∈T_X starting a maximum local LM cap of length d_X (0 or 1, all LM high). Append the strictly lower cross edge from its last point to f to get an actual LM tail length d_X+1. Thus E_P(r,z)>=Q-2>=d_X+2. The local exterior product lets ALL X lanes propagate these r,z, so extras Ehat-2 total at least

    9 if |T_X|>=2 (d_X=1),
    6 if |T_X|=1 (d_X=0).

Let X-extra denote this lower bound. We now combine with Y numbers and the global M/T resources. Need total extras >=O-1. Put a,d,c,m,G for Y local credits.

### G=3

Y-extra>=9. If |T_X|>=2, total extras>=18 and global O<=19 suffices. If T_X singleton, total T count <=7 from |T_Y|<=6; global M<=9 gives O<=16. Total extras>=6+9=15 suffices.

### G=2

Here a+d<=3,c+m<=2. If d<=1, T_Y cup<=2,cap<=1 gives size<=3. If |T_X|>=2, global M<=9 and Ttotal<=4+3=7 give O<=16, extras>=9+6=15. If T_X singleton, O<=13, extras>=6+6=12.

If d=2 then a<=1. If c=0, M_Y pure M with cup<=1,cap<=2 gives <=3, T_Y<=6, O_Y<=9. If c=1 then m<=1; T_Y with cup/cap<=2,Lcup<=1,Mcap<=1 has size<=5 by the suffix monotone lemma, M_Y<=4 (cup1 cap3), again O_Y<=9. If |T_X|>=2 local O_X<=7 gives O<=16, extras>=15; if singleton O_X<=4 yields O<=13, extras>=12. Thus both cases close.

### G=1

Here a+d<=2,c+m<=1. If a=2,d=0, T_Y singleton. The full M count <=9; if |T_X|>=2 then Ttotal<=5, O<=14, and if singleton Ttotal=2,O<=11. On some local Y end label v_i=2 as noted, so its Ehat>=a+v_i=4 gives one extra unit above the local baseline 2+G=3. Thus Y-extra>=4. Combined extras>=13 or10 respectively, exactly sufficient.

If a=0,d=2, M_Y singleton and m<=1. The Y terminal bound from cup/cap<=2 and pure original Mcap<=1,Lcup<=1 gives |T_Y|<=5. Hence O_Y<=6; combining X O_X<=7 or4 gives O<=13 or10, extras>=9+3=12 or6+3=9.

Otherwise a<=1,d<=1. M_Y<=4,T_Y<=3. If |M_Y|=4 then c=1 (otherwise pure M cap<=2 with cup<=1 gives at most3), so m=0 and all T_Y comparisons L, cap<=1 gives size<=2. If M_Y<=3 similarly. Thus O_Y<=6 and same bounds as preceding paragraph.

### G=0

Here a+d<=1,c=m=0. If a=1,d=0, M_Y pure M with cup<=1 cap<=2 gives <=3; T_Y singleton, O_Y<=4. Some local end label v_i=2 gives Ehat>=a+v_i=3, so Y-extra>=1. Combining X O_X<=7 or4 yields O<=11 or8, extras>=9+1=10 or6+1=7. If a=0,d=1, M_Y singleton,T_Y pure L with cap<=1 gives <=2, O_Y<=3; no Y extra needed because extras9 or6 already suffice with corresponding O_X. Both singleton even smaller.

This proves the coupled credit bound in the semi-low pattern, without assuming any of Y's M_Y comparisons all high.

## 3. Semi-high case: Y internal anti all low, X LM all low

Now the Y low internal comparison forces all X LM comparisons low, and X has such an edge. Hence NO Y high LM comparison ends at an internal vertex or nonisolated minimal source. In particular M_Y and all internal antichains have only LOW comparisons.

In X, LM cup<=1 (low cup restriction), so M_X cup<=1 cap<=3 size<=4, T_X cup<=1 cap<=2 size<=3. In Y, M_Y has ordinary cup<=2 and low cap<=2 by the cross-band restrictions. In fact its pure original M cap length<=1: if any original M low comparison exists, then every cross slope is above it and hence original M; prepending that actual cross M edge to any pure M cap2 within M_Y (whose edges are all low) yields a forbidden pure M cap3. If no original M low edge exists, there are no M comparisons at all in M_Y. In either case original Mcap<=1 and Lcup<=1, so size<=5 by the suffix monotone lemma. T_Y general mixed auxiliary bounds give size<=9, and <=6 when its original m<=1, by the independent six finite boundary certificates. The local Y internal start antichain consists of low comparisons with low cap<=1 (H predecessor), so its three points form an actual ordinary cup length two; some u_i=2.

### Actual boost on X

Choose r∈M_X starting an actual length-a_X ordinary cup within M_X, where a_X is 0 or 1 since X LM cup<=1. Choose a true low edge y0->e in a Y internal antichain, and an actual H predecessor y_- of e. The lower cup extends the local r-start cup by cross to y_-, then H y_->e; slopes strictly increase since cross exceeds every intra-X LM (all low), and H is above cross. Its length is a_X+2. For any z∈T_X tail z->y0 (cross),y0->e (lower LM) is a length-two descending LM cap. Same endpoint e, so E(r,z)>=a_X+2. All X lanes can propagate these exterior choices, giving X-extra total at least

    9 if |M_X|>=2 (a_X=1),
    6 if |M_X|=1 (a_X=0).

Crucially this uses a possibly INTERNAL endpoint e in Y, so even when T_Y itself has no useful LM tail we obtain the short reward.

### G=3

Y-extra>=9. If M_X>=2, total extras>=18, global O<=19. If singleton, total M<=1+5=6, T<=10, O<=16. Extras>=6+9=15 suffice.

### G=2

Here a+d<=3,c+m<=2. If d<=1, |T_Y|<=4 (ordinary cup3 cap1), M_Y<=5, O_Y<=9. With X O_X<=7 or4 when M_X singleton, O<=16 or13, extras>=15 or12.

If d=2 then a<=1. If c=1, m<=1, T_Y<=6, M_Y<=3 (cup1 cap2) and same O_Y<=9. If c=0, M_Y pure M with Mcap<=1 and cup<=1, hence <=2. If M_X>=2 then Mtotal<=4+2=6,Ttotal<=10, O<=16; if M_X singleton Mtotal<=3, O<=13. Again extras>=15 or12.

### G=1

If a=2,d=0, T_Y singleton, M_Y<=5, O_Y<=6. If M_X>=2 O_X<=7, total<=13, extras9+3=12; if M_X singleton O_X<=4,total<=10, extras6+3=9.

If a=0,d=2, M_Y singleton,m<=1,T_Y<=6, O_Y<=7. On a true local Y start with u_i=2, Ehat>=u_i+d=4, yielding a bonus of one beyond 2+G=3. Y-extra>=4. Thus O<=14 or11, extras>=13 or10.

If a<=1,d<=1, M_Y<=3,T_Y<=4. If c=0 M_Y pure M with Mcap<=1,cup<=1 gives <=2. If c=1 then m=0, T_Y purely L, cap<=1 gives <=2. So O_Y<=6, and no bonus needed.

### G=0

If a=1,d=0 M_Y pure M with Mcap<=1,cup<=1 gives <=2,T_Y singleton so O_Y<=3. If a=0,d=1 M singleton,T pure L cap<=1 gives <=2, again O_Y<=3; if both zero groups singleton. Thus O<=10 or7 and X-extra9 or6 already suffices.

Every case gives total extras>=O-1. This closes semi-high and hence the whole (3,3) mixed auxiliary-gap local-product case.

## 4. Native actual controls and remaining scope

The replay constructs actual semi-low and semi-high two-component products with X uniform and Y genuinely MIXED auxiliary LM comparison types, not merely the earlier fully uniform joins. It verifies every intra-LM slope against ALL cross slopes with exact integers, the global GP/actual directional bounds and convex maximum, every full Ehat for the specified six physical chains, and the final bound. Default has 37 valid b+2 model stocks (1 semi-low and 36 semi-high), 47 other combinations excluded; minimum actual credit surplus six. These are native scope controls, not a substitute for the mathematical case analysis or the earlier certified tiny boundary lemmas.

Consequently, in the complete LOCAL exterior-product two-component auxiliary-gap model of total internal width six, the (3,3) and (1,5) splits are now closed, including genuinely mixed patterns. The asymmetric (5,1) and arbitrary non-product local neighborhoods remain open. In particular neither the full exterior-credit conjecture nor the unrestricted original W count is claimed.
