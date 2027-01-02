# Mixed auxiliary-slope separation: the five-plus-one local-product case

## 1. Scope

Use the actual common-(1,1,2) GP setup of the preceding mixed auxiliary-slope classification: X precedes Y in x, every cross comparison is LM (no H), and all cross slopes lie in a single strict gap among intracomponent LM slopes. An actual intra-component LM edge is auxiliary low if below every cross slope, high if above every cross slope. Low/high are separate from actual original L/M sectors. The common directional bounds and actual rank b, convex maximum b+2 remain in force.

The earlier theorem proved total internal width six with both components positive allows only width splits (1,5),(3,3),(5,1). Assume (5,1), and no H-isolated exterior points. Assume a LOCAL complete exterior-product minimum H-chain cover in each component: five X chains and one Y chain, every local H-minimal source M_K strictly before every lane start of that component and every local H-maximal terminal T_K strictly after each lane end. (Separate antichain starts/ends may be assumed as before, though the following proof of this split does not require them for its reward inequalities.)

**Theorem.** For these six internal chains,

    sum_i Ehat_P(p_i,q_i) >= O+11.

Hence n<=6b-5. This completes the full two-component auxiliary-cross-gap classification under LOCAL complete exterior-product hypotheses, using the earlier (1,5) and (3,3) theorems. It does not close arbitrary partial local neighborhoods, isolated vertices, more components, arbitrary inter-component cross bands, or unrestricted W.

## 2. Strong actual sector simplification

Recall the mixed-gap geometric conclusions. In X, any two-edge auxiliary low cup inside LM would append a higher cross edge to an internal Y vertex then its H successor, giving ordinary cup4. Any two-edge auxiliary high cap inside LM would append a lower cross edge to an internal Y vertex with H predecessor, giving LM cap3 forbidden by the second angular direction. Thus **low cup<=1 and high cap<=1** within X LM.

An internal antichain of size five exists in X. It contains BOTH auxiliary low and high comparisons: if all low, low cup<=1 and ordinary cap<=2 on internal antichains give size<=3; if all high, high cap<=1 and ordinary cup<=2 likewise. This yields three decisive facts.

First, we examine the original sectors of the cross band. If any cross comparison is original L, every auxiliary low comparison inside X is strictly smaller than it, hence original L too. A low X edge followed by an all-L cross would then be a forbidden L cup2; but if cross comparisons straddle the original threshold one cannot assume the particular outgoing cross is L. We therefore distinguish the three cases below.

* If every cross comparison is L, the low edge followed by any cross comparison gives a forbidden two-edge L cup.
* If cross comparisons straddle the original lower threshold, every auxiliary LOW comparison is original L, every auxiliary HIGH comparison is original M. It is not in general justified that an L cross leaves the end of the chosen low edge. We handle this straddling case by the same conservative reward/count argument below, without claiming all cross comparisons M.
* If every cross comparison is M, their sector is already as stated.

For the inequality proof it is ONLY necessary that every auxiliary low comparison in Y is actual L, and every auxiliary high comparison in Y is actual M. These two conclusions hold in the above valid cases:
1. Suppose an auxiliary low comparison y0->y1 in Y were actual M. All cross slopes are greater than it and still LM, so all crosses are actual M. Every auxiliary high comparison in X is then actual M too. X has such a high edge x0->x1, so x0->x1 followed by cross x1->y0 followed by y0->y1 is a strictly descending three-edge pure M cap, forbidden. Thus Y low edges all L.
2. Suppose an auxiliary high comparison y0->y1 in Y were actual L. Every cross slope is smaller and hence all crosses actual L, and every X low edge is also actual L. The low X edge followed by any actual cross comparison violates L cup<=1, as above. Equivalently cross→high Y edge itself gives a forbidden two-edge L cup. Thus Y high edges all M.

This argument also works when cross slopes straddle the actual lower threshold, as the two conclusions follow immediately from their strict gap ordering. No global original-sector uniformity of the cross band is needed. The case of all L crosses is actually impossible because X has an auxiliary low edge. The cases all M or straddling both lead to the identical conclusions required below.

Second, because an X low LM edge exists, no Y high LM edge can end at a point having an H successor: the low X edge, cross, high Y edge, and actual H successor would form ordinary cup4. Because X high LM edge exists, no Y low LM edge can end at a point having an H predecessor: the corresponding high X edge, cross, low Y edge forms LM cap3 ending with H predecessor. Thus all Y minimal-exterior antichain M_Y comparisons are auxiliary LOW, and all Y maximal-exterior antichain T_Y comparisons are auxiliary HIGH. They are therefore respectively pure original L and pure original M.

Third, the LM cap length anywhere in Y is <=2 for the PURE auxiliary low sector: a low cap3 could prepend a larger cross slope to produce LM cap4, forbidden by the second directional bound. Similarly any auxiliary high ordinary cup in Y has length <=2, since a lower cross could prepend it. On the local exterior antichains this gives precise elementary size bounds below.

For the exterior M_Y all comparisons L, so L cup<=1 forces every increasing-x triple to be cap. Its cap length is at most two by the low cap argument, hence

    1<=u=|M_Y|<=3,
    a_Y=c_Y= [u>=2],
    v_M=u-1 <=2,

where a_Y is maximum ordinary cup, c_Y maximal L cup-out and v_M maximum LM cap inside M_Y. All are actual ranks. T_Y all comparisons M, and it has ordinary cup<=2 (high cup bound) and cap<=2 (ordinary M cap bound). Define a_T,d_T as its actual maximum ordinary cup and LM cap edge lengths. Then

    0<=a_T,d_T<=2,  v=|T_Y|<=binomial(a_T+d_T,a_T),
    m_Y=d_T.

In particular v-d_T<=4 always, and v-d_T<=1 if a_T<=1. All these bounds are human cup-cap consequences and require no extra finite certificate.

## 3. X outer counts and actual global short reward

The X exterior antichains retain the familiar ordinary bounds: M_X cup<=2,cap<=3, T_X cup<=3,cap<=2. Both have auxiliary lowcup<=1 and highcap<=1. For any triple in an LM-only X antichain, its turn is cup exactly if its SECOND edge is auxiliary high: mixed types force the turn, a low-low cup is forbidden, a high-high cap forbidden. Dropping the first point, an increasing subsequence relative to the band threshold of length one more than the allowed ordinary cup length creates a forbidden larger cup by prepending the first point; decreasing similarly for cap. Thus an auxiliary LM-only stock with ordinary cup bound A and cap bound D, lowcup<=1 and highcap<=1 has size at most A*D+1 by the elementary monotone subsequence bound on the suffix. Applying this gives

    |M_X|<=7, |T_X|<=7.

Let a be the maximal auxiliary LOW cup length within M_X, d the maximal auxiliary HIGH cap length within T_X. They belong to {0,1}. If a=0, M_X has only high comparisons, hence highcap<=1 and ordinary cup<=2 give |M_X|<=3. If d=0, T_X only low, hence lowcup<=1 and ordinary cap<=2 give |T_X|<=3. Therefore, with s=a+d in {0,1,2},

    O_X<=6+4s.                                      (1)

Choose r∈M_X starting an actual length-a low lower cup, and z∈T_X starting an actual length-d high descending cap. These are actual LM paths, possibly zero-edge. Define

    g=max(1,v_M,a_T) in {1,2}.

We claim the full-stock short reward E_P(r,z) is at least s+g. There are three actual common-endpoint witnesses:

* For the constant one, take any actual H edge y0->e in Y (exists since its internal width is one and positive). Append cross from the end of r's LOW cup to y0 and then H to e (length a+2, strict increasing slopes). Append cross from the end of z's HIGH cap to the same e (length d+1, strict descending slopes). Thus Q>=s+3, E>=s+1.
* For v_M, choose an actual maximal length-v_M low cap in M_Y, starting y0 and ending e. Append direct cross from r's low cup to e (lower length a+1). Append cross from z's high cap to y0 then this low cap to e (upper-tail length d+1+v_M). Q>=s+v_M+2, E>=s+v_M.
* For a_T, choose an actual maximal length-a_T high cup in T_Y, starting y0 ending e. Append cross from r's low cup to y0 then this high cup (lower length a+1+a_T). Append cross from z's high cap directly to e (tail length d+1). Q>=s+a_T+2, E>=s+a_T.

Every strict turn follows from the actual low<cross<high<h comparisons (and H above cross), not from an assumed interpolation of arbitrary slopes. Common right endpoints are actual physical points in Y. Any construction whose length would exceed the given directional maximum simply excludes that combination of ranks in a real stock; no invalid witness is used. Taking the best proves the claim.

The local exterior product in X lets all FIVE lanes use these actual r,z as one-edge exterior H extensions. Consequently their total propagated extras Ehat-2 are at least

    Xextra >= 5(s+g).                               (2)

We will also use the ordinary local product rank/polygon lower estimate when a counting corner needs it. Let a_o,d_o be maximum ORDINARY cup in M_X and cap in T_X. Their actual short local shared-endpoint witness gives E(r',z')>=a_o+d_o-1: extend an ordinary lower cup in M_X by a genuine H edge to final point of LM cap-tail in T_X. Full local exterior product makes this valid. Thus each X lane extra is at least a_o+d_o-1 independently of (2).

For Y's single lane, local product rank credit c_Y+m_Y = [u>=2]+d_T is actual lower bound on E(r_Y,z_Y), and both exterior H extensions exist. Therefore

    Yextra >= G_Y=[u>=2]+d_T.                       (3)

We only use these lower bounds, not exact equality of all actual short rewards.

## 4. Complete integer charge calculation

Write O_Y=u+v. The required total extras condition is Xextra+Yextra>=O_X+O_Y-1. We prove it using (1)--(3) and the elementary rank estimates above.

### g=2

Always

    O_Y-G_Y = (u-[u>=2])+(v-d_T) <=2+4=6.

The first term at most two because M_Y<=3. The second at most four by the ordinary cup-cap estimate of T_Y with cup/cap<=2 (size<=6; for d_T=0 size1, d_T=1 size<=3, d_T=2 size<=6).

If s>=1, (1)--(3) give

    Xextra + Yextra - (O_X+O_Y-1)
      >= 5(s+2)+G_Y - (5+4s+O_Y)
       = s+5-(O_Y-G_Y)>=0.

If s=0 but O_X<=5 then Xextra>=10 and O_X-1+O_Y-G_Y<=4+6=10, also sufficient. The remaining corner is s=0 and O_X=6. Then both M_X and T_X have size three, with M_X entirely high and highcap<=1 (so its three points form a true two-edge ordinary cup), T_X entirely low and lowcup<=1 (so its three points form a true two-edge ordinary cap). Thus a_o=d_o=2, and the ordinary local shared-endpoint estimate gives each X extra >=3. Xextra>=15, while O_X-1+O_Y-G_Y<=5+6=11. This also closes the corner.

### g=1

Now v_M<=1 implies u<=2. Also a_T<=1, so T_Y ordinary cup<=1 and cap d_T gives v<=d_T+1. Therefore

    O_Y-G_Y <=1+1=2.

If s=2, equations (1)--(3) give difference at least s-(O_Y-G_Y)>=0, sufficient.

If s=0, O_X<=6, X extra>=5. For O_X<=4, O_X-1+O_Y-G_Y<=3+2=5, sufficient. If O_X>=5 then M_X and T_X each at least two (both <=3), one size three. Since a=d=0, M_X all high with cap<=1 and T_X all low with cup<=1. The size-three group has the corresponding ordinary 2-edge cup or cap, other group provides at least one-edge opposite type. Thus a_o+d_o-1>=2 and Xextra>=10. Required O_X-1+O_Y-G_Y<=5+2=7, sufficient.

If s=1, O_X<=10 and Xextra>=10. For O_X<=9 required O_X-1+O_Y-G_Y<=8+2=10, sufficient. At O_X=10, the two group sizes must be (7,3) when a=1,d=0, or (3,7) when a=0,d=1. In the first case the size-three low T_X group has ordinary cap2; the size-seven M_X group has ordinary cup2 since cup<=1,cap<=3 would allow at most four. In the second case the size-three high M_X group has cup2, and T_X size7 forces cap2 (cup<=3,cap<=1 would allow at most four). Thus a_o=d_o=2, giving Xextra>=15; the required O_X-1+O_Y-G_Y<=9+2=11 is satisfied.

All cases prove Xextra+Yextra>=O-1. Adding the two base propagation units on all six lanes,

    sum Ehat >=12+O-1=O+11.

The six-chain cardinality argument now proves n<=6b-5, with no remaining finite case under these hypotheses.

## 5. Scope and exact native controls

This completes all three structural splits for two auxiliary-cross-gap H-disconnected components with local complete exterior product and no isolated vertices: (1,5) and (3,3) were already proved, (5,1) is now handled by this purely human charge argument. The important extra mechanism beyond earlier crude counts is the actual pure-M cap3 prohibition across a high X edge, cross gap, and low Y edge, forcing all Y low comparisons original L. The original sector of arbitrary cross comparisons is not assumed uniform if the actual lower threshold lies inside the cross band.

The native replay constructs mixed (5,1) products with left width-five internal anti components and right one-lane components, using actual integer GP points, verifies exact cross-band comparison signs, all real six directional ranks and actual convex maximum, and computes full propagated credits of every specified chain. Default includes 26 valid b+2 stocks, all satisfy charge with smallest gap two; 166 combinations outside the stipulated model are excluded. These are exact geometric controls, not a substitute for the analytic proof.

Full common-(1,1,2) exterior credit for arbitrary partial source/terminal neighborhoods or non-separated components remains open. Do not infer absence of a general six-cut obstruction merely from these separated-product closures.
