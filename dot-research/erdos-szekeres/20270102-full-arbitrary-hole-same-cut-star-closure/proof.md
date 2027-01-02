# Full same-cut star count for arbitrarily many row vacancies

This is the final analytic extension of the isolated-hole, star block, outward-switch and equal-connector two-hole theorems. It closes the entire stated same-cut star census for all p,q and arbitrary h, including adjacent blocks of three or more missing cuts. It is still a specific incidence architecture, not unrestricted ETV.

## Main theorem and reduction

Use ordinary strict-GP x-ordered points and outgoing Ferrers rank ideals contained in [p]×[q], with p,q≥2 CUP/CAP edge budgets. Assume no convex p+q polygon and every fullheight-only column boundary type occupied. Write h for the number of missing fullwidth-only row types, d for the number of doubled inner/outer type pairs, m for the number of genuinely missing middle types (both preimages absent).

Assume there is one actual central double D such that ALL absent row types lie on its canonical row path, and every other actual double shares its unique missing row type with D at the SAME cut. Then **d−m≤h**, hence the entire ETV count
|P|≤binom(p+q−2,p−2)+binom(p+q−2,p−1)+binom(p+q−2,p).

We use the previously proved exact star reductions, not the finite p=q3 classification. Every other double shares exactly one row hole with D and there is at most one helper per hole. Thus only d=h+1,m=0 can violate this count. In that case every hole has one helper at its same cut, differing in just that coordinate. Define plus/minus according to whether the helper's free row is larger/smaller than D's.

Uniform-sign adjacent blocks can be repaired, and every outward adjacent switch admits the rank needed for the same simultaneous canonical path (else a forbidden cap or a truly missing middle). Each inward helper pair with cuts separated by at least two, or adjacent with strictly available free-width slack, forces a distinct genuinely missing middle type. Since m=0, a count violation must have EXACTLY ONE adjacent inward switch at v,v+1 (minus then plus in increasing cut order); all missing cuts below v are plus and all those above v+1 are minus. Its two substitute labels coincide, with free widths f=e+1 (and one degenerate free-width equality; the present local argument does not need this last restriction).

Write E for the lower minus-helper at v, F for the higher plus-helper at v+1. Let D_v=s,D_{v+1}=t, E_v=e<s,F_{v+1}=f>t, with other coordinates unchanged and f=e+1. Let A_j(X) be the j-th canonical row type of an inner X, W_X=A_q(X), and I_j(X)=[X_j+1,W_{X,j}] the allowed U range in slot j. All canonical row-path edges between actual occupied endpoints have exact rank in their one-row difference; nondecreasing U implies actual cap. A complete column bank supplies every canonical column cup and the one-cell hybrid column cup. A same-cut helper has its sole missing row type at its own cut.

Put
P=A_{v+2}(D), Q=A_{v−1}(D), B_F=A_{v+2}(F), P_E=A_{v+2}(E), Q_F=A_{v−1}(F), Q_E=A_{v−1}(E).
All helper-derived types are actual. P_E⊃Q_F, and their actual edge has LOW rank row v+2, U∈[D_{v+2}+1,t+1], or HIGH rank row v, U∈[s+1,W_{D,v}]. The middle row cancels exactly because f=e+1.

The preceding equal-connector theorem already excludes HIGH if P is occupied (repair F via B_F,P,P_E,Q_F), and LOW if Q occupied (repair E via P_E,Q_F,Q,Q_E). We now handle each possible adjacent external hole.

## I. HIGH connecting edge, upper neighboring hole P absent

Then v+2≤q−1 (the actual outer W_D cannot be absent). Its helper H, at cut v+2, MUST be minus by the unique-inversion reduction. Write r=D_{v+2}, h_0=H_{v+2}<r, with h_0≥D_{v+3}. Thus H is identical to D except at this coordinate. Its only absent row-spine type is P.

Let M=A_{v+3}(H), N=A_{v+1}(H), its occupied canonical neighbors. M properly contains P_E. In M minus P_E the only differences are:
* row v+3, U∈[D_{v+3}+1,h_0+1] (LOW);
* row v+1, U∈[f+1,s+1] (HIGH).
The middle row v+2 has width t+1 in both.

### I.a. M→P_E is LOW

Let X=P_E with row v+2 lowered to h_0. This is a valid fullwidth-only row-boundary ideal: its row v+1=f≥t+1>h_0, and h_0≥D_{v+3}. It cannot equal ANY missing type on the central path of D: in row v+1 its width f is strictly between D_{v+1}=t and W_{D,v+1}=s+1, whereas every A_j(D) uses one of the latter two coordinate values. Its last row is zero (v+2≤q−1), so X is actual.

The following actual three-edge detour repairs H:
M → P_E → X → A_v(H).
The first is the hypothesized LOW edge; the second proper inclusion removes only row v+2; the third proper inclusion removes only row v+1. Their U ranges are, respectively,
[D_{v+3}+1,h_0+1], [h_0+1,t+1], [t+1,f].
These lie in I_{v+3}(H),I_{v+2}(H),I_{v+1}(H). In particular f≤s<s+1, so the last one fits. The path replaces precisely three edge slots between layers v+3 and v of H's canonical path, including its only missing cut. Concatenate H's actually present prefix and suffix. Nondecreasing U gives a q-cap; its full p-cup is forbidden. Thus LOW here is impossible.

### I.b. M→P_E is HIGH, internal upper neighbor

Define T from A_{v+3}(F) by lowering row v+3 from r+1 to h_0+1, keeping row v+2=f+1. It is a valid Ferrers ideal because f+1>t+1≥r+1>h_0+1 and h_0≥D_{v+3}. It cannot equal any A_j(D), since in row v+2 its width f+1 exceeds both D_{v+2}=r and W_{D,v+2}=t+1.

If v+3≤q−1, T is a fullwidth-only row label and therefore actual. Use the four actual edges
A_{v+3}(F) → T → M → P_E → Q_F.
The first two proper inclusions remove rows v+3 and v+2 respectively, the last two are the actual HIGH edges. The U ranges are
[h_0+2,r+1], [t+2,f+1], [f+1,s+1], [s+1,W_{D,v}].
They lie in I_{v+3}(F),I_{v+2}(F),I_{v+1}(F),I_v(F). They are consecutive nondecreasing (r≤t). Concatenate F's occupied prefix down to layer v+3 and occupied suffix from layer v−1. Exactly four edge slots are restored; it is a full q-cap for F. Forbidden.

This proof ALSO works if v+3=q provided the outer T is actually occupied. We must establish its occupancy separately at that boundary.

### I.c. HIGH at the bottom external neighbor v+2=q−1

Now M=W_H. The needed T equals W_K, where K is F with its inner row v+2 lowered from r to h_0. It is incomparable to D: row v+1=f>t, row v+2=h_0<r. Therefore all its canonical intermediate row spines are occupied, but that does NOT itself give either preimage. We use m=0 and an actual cap obstruction to force the correct outer preimage.

First, if B_F preceded M, then B_F→M (source difference only row v+2, U∈[t+2,f+1]) followed by the HIGH M→P_E and the already HIGH P_E→Q_F would give three edges restoring F's cut v+1, exactly in I_{v+2}(F),I_{v+1}(F),I_v(F). That is forbidden. Thus M precedes B_F.

Let B0 be P with row v+2 increased from t+1 to t+2. This is a true fullwidth-only row-boundary ideal: t+2≤s+1 since f≥t+1 and f≤s, its last row is zero, and it strictly contains the highest absent boundary type P=A_{q−1}(D). It cannot equal any of the other holes (all are smaller canonical types). Thus B0 is occupied. Also B_F⊇B0, so M precedes B0 (including equality B_F=B0).

Define G' to be H with row v+1 increased from t to t+1. This changes one inner cell, is valid, and is incomparable to D. Suppose G' were inner-present. Then the actual edges
M=W_H → B0 → N → A_v(G')
have U ranges [1,h_0+1], [h_0+1,t+2], [t+2,s+1]. The first follows because M minus B0 consists only of bottom-row cells; the actual order M<B0 was proved. The other two edges are proper one-row inclusions. The canonical G' suffix from A_v(G') to G' is fully present because G' supports no hole, and its initial U≥s+1 fits. The resulting length is 3+v=q since v+3=q. This is a genuine q-cap W_H→G'. The one-cell column splice for H⊂G' gives a p-cup with the same endpoints. Forbidden. Therefore G' is not inner-present.

Since m=0, G' is outer-only. The unit-cell ascending chain from G' to K fixes row v+2=h_0 and increases row v+1 from t+1 to f. Every type is valid and incomparable to D, has all row and column intermediate boundary types present, cannot be double, and under m=0 has exactly one occupied preimage. An adjacent outer-only→inner-only transition is forbidden by the one-cell hybrid row/column spines (both relevant spines intact). Thus the entire chain is outer-only, in particular W_K=T is ACTUALLY occupied. Section I.b now repairs F. Contradiction.

Every possible HIGH connecting edge is now excluded, with or without an adjacent upper hole, and even at the bottom boundary.

## II. LOW connecting edge, lower neighboring hole Q absent

We give the exact direct lower-side proof rather than assuming that a reflection preserves all row-hole hypotheses.

Here v−1≥1 (D's inner endpoint cannot be absent). The helper H at cut v−1 MUST be plus by the unique-inversion reduction. Write a=D_{v−1}, u=H_{v−1}>a with u<W_{D,v−1}; H equals D otherwise. Its only absent row-spine type is Q. Put L=A_{v−2}(H), B_H=A_v(H), its occupied neighbors.

Q_F properly contains L. Their difference consists of just two strips:
* row v+1 with U∈[t+1,f] (LOW);
* row v−1 with U∈[u+1,W_{D,v−1}] (HIGH).
The row v width is s in both.

### II.a. Q_F→L is HIGH

Let T be A_{v+1}(H) with row v+1 lowered from s+1 to f. It is a valid fullwidth-only row boundary label with last row zero. It cannot equal any hole of D: its row v is u+1>W_{D,v}=a+1, whereas all A_j(D) have that coordinate either s or a+1. Thus it is ACTUALLY occupied.

Use the three actual edges
A_{v+1}(H) → T → Q_F → L.
The first and second proper inclusions remove rows v+1 and v respectively; the third is the HIGH edge. The U ranges are
[f+1,s+1], [s+1,u+1], [u+1,W_{D,v−1}].
They lie in I_{v+1}(H),I_v(H),I_{v−1}(H) and satisfy consecutive monotonicity. Together with H's complete prefix and suffix these repair its sole missing cut v−1. Forbidden.

### II.b. Q_F→L is LOW, internal lower neighbor

Define T' from L by lowering row v from s to e, keeping row v−1=u. It is a valid Ferrers ideal (u>a≥s>e≥t), and its row v−1 lies strictly between a and W_{D,v−1}. Hence it cannot equal ANY A_j(D). When v−2≥1, it is an occupied fullwidth-only row type.

Use the four actual edges
P_E → Q_F → L → T' → A_{v−2}(E).
The first two are the actual LOW edges, the latter two proper inclusions removing rows v and v−1. Their U ranges are
[D_{v+2}+1,t+1], [t+1,f], [e+1,s], [a+1,u].
They lie in I_{v+2}(E),I_{v+1}(E),I_v(E),I_{v−1}(E), with monotonicity since f=e+1 and a≥s. The prefix of E to layer v+2 and suffix from layer v−2 are both complete. This repairs the only missing cut of E, giving its forbidden q-cap.

The same proof works at v−2=0 if the inner T' is ACTUALLY occupied. We prove that here too under m=0.

### II.c. LOW at the top external neighbor v−1=1

Now v=2 and L=H. The required T'=K is H with its inner row v lowered from s to e. It is incomparable to D (row1=u>a,row2=e<s), so all boundary spines available; its inner preimage occupancy still must be shown.

First if L preceded Q_E, the rank cell of L→Q_E would be in row v, U∈[e+1,s], since this is the only difference of the source (row v−1 of L is smaller than Q_E). The actual three edges P_E→Q_F→L→Q_E, with the first two LOW, would restore E's only missing cut v and give a full q-cap with E's prefix/suffix. Thus no-convexity forces Q_E before L=H.

Let C0 be Q with row v decreased from s to s−1. It is a valid true fullwidth-only row-boundary label. It is properly below the lowest missing boundary type Q=A_1(D), hence cannot equal any other hole on D's canonical path. It contains Q_E (since s−1≥e), including possible equality. Therefore C0 is actually occupied and precedes H.

Let G' be H with row v decreased from s to s−1. It is one cell below H, and incomparable to D. Suppose W_{G'} were occupied. Its canonical row prefix to A_{v+1}(G') is available because G' supports no hole. Then use the actual three edges
A_{v+1}(G') → B_H → C0 → H.
Their U ranges are [t+1,s], [s,u+1], [u+1,p]. The first two are proper one-row inclusions in rows v+1 and v; the last is an actual edge by the just-proved order C0<H, with difference only in the top row (the row v difference is in the opposite direction). These ranges are nondecreasing, and the preceding G' prefix has final U≤t+1. That prefix has q−(v+1)=q−3 edges, so this is a full q-cap W_{G'}→H. Since G'⊂H differs by one cell, the full column hybrid supplies its p-cup. Forbidden. Thus W_{G'} is absent.

Under m=0, G' must be inner-only. The unit-cell ascending chain K→G' fixes row1=u>a and increases row2 from e to s−1. All are valid, incomparable to D, with intact boundary spines; each has exactly one preimage and cannot be a double. Because adjacent outer-only→inner-only is impossible and the largest G' is inner-only, ALL of them are inner-only. In particular K=T' is ACTUALLY occupied. Section II.b now repairs E. Contradiction.

Thus every possible LOW connecting edge is excluded as well.

## III. Completion and scope

Every remaining equal-connector rank must be HIGH or LOW, and their occupied and missing outer-neighbor cases have now all been excluded under m=0. Therefore d=h+1,m=0 cannot occur in this architecture. The earlier d≤h+1 helper count then gives d−m≤h without any restriction on h, adjacency, or dimensions. Combining this identity with the complete column inventory proves the stated ETV count.

The only invocation of middle-type occupancy in the new endpoint arguments is from the exact hypothesis m=0. Having an intact row spine is NEVER taken to imply that its inner or outer preimage occurs; the required preimage is proved by a genuine contradiction plus the monotone single-cell chain. All cap repair types are either actual helpers, actual boundary labels whose coordinate cannot equal any hole on D, or these proved actual preimages.

This theorem is not the unrestricted arbitrary-hole count. It assumes all holes on a single actual double, all other doubles meeting their respective holes at the SAME cut, and all column types occupied. The previously verified true n14 p=q3 sole-hole equality with two DIFFERENT supporting cuts is outside this incidence architecture. No raw Hall conclusion is asserted for the new multi-hole class, and no general ETV or ES closure is implied.

## Reproducible controls

The standalone checker verifies 36 rectangles p,q=2..7, 11619 equal connector pairs, 5215 upper and 5215 lower adjacent-helper configurations, 29876 connecting strip cells, and all four extended pure-strip paths (22407, 14938, 22407, 14938 cells). It separately visits 2541 bottom and 2541 top incomparable mixed chain types with 25410 endpoint hybrid rank cells.

An independent strict-integer physical control constructs 45 full Pascal stocks by low, high and mixed recursively separated slope joins (p=2..4,q=3..5), computes every outgoing rank by BigInt orientation DP, verifies the complete actual ideal inventory, and checks all four actual long-window branches (38 upper-LOW, 53 upper-HIGH, 38 lower-HIGH, 31 lower-LOW). At the external boundaries it directly checks 15 bottom direct and 16 top direct repair paths, plus 8 actual bottom one-cell hybrid and 5 actual top one-cell hybrid cap/cup constructions. The latter verify both real cap turns and real transposed hybrid cup turns, not merely the ideal inventory. Totals: 739 strict cap turns and 37 strict cup turns. These complete stocks intentionally allow the polygons whose absence is used in the theorem; their purpose is independent rank/geometry verification of the actual repairs, not a simulation of a no-convex stock. The proof is unrestricted in p,q under its stated incidence assumptions.
