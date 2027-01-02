# Equal inward connector: exact local two-hole star closure

This is an analytic consequence extracted from the finite p=q=3 propagation proof, but valid for arbitrary p,q≥2. It closes the only previous residue when the equal connector's external neighboring cut types are present. The proof uses literal row-rank interval comparisons, no finite enumeration.

## Exact local hypotheses and conclusion

Keep usual ordinary strict-GP x-ordered points with cup/cap edge budgets p,q and no convex p+q vertices, and a complete fullheight-only column boundary.

Let D,E,F be actual doubles. Two adjacent canonical row types of D at cuts v and v+1 (1≤v≤q−2) are absent. E shares D's missing type at cut v and differs from D only in row v, where D_v=s and E_v=e<s. F shares the missing type at cut v+1 and differs from D only in row v+1, where D_{v+1}=t and F_{v+1}=f>t.

Assume E and F each have NO OTHER missing row-spine type, as is automatic in the same-cut star architecture. Suppose **f=e+1**, the equality of the inward replacement labels B_E=A_{v+1}(E)=A_v(F)=C_F. (No extra degenerate free-width assumption is needed for this local lemma.)

Let P=A_{v+2}(D) and Q=A_{v−1}(D). If both P,Q are actual, then the hypotheses are impossible. More precisely a certain actual edge has either HIGH or LOW rank; HIGH forces a contradiction if P is actual, and LOW forces a contradiction if Q is actual. This exposes which external neighboring hole can block the local exchange.

## Proof

Set
B_F=A_{v+2}(F), P_E=A_{v+2}(E), Q_F=A_{v−1}(F), Q_E=A_{v−1}(E).
All four are actual due to E/F's only missing respective cut types. The endpoints P_E and Q_F satisfy strict inclusion P_E⊃Q_F and hence their genuine x order is fixed.

The difference P_E minus Q_F consists of just TWO strips:
* row v+2 with U∈[D_{v+2}+1,t+1] (LOW);
* row v with U∈[s+1,W_{D,v}] (HIGH).

Indeed the widths of row v+1 in these two types are equal, namely e+1=f. All other rows agree except the displayed two. The rank cell of the actual connecting edge P_E→Q_F is thus LOW or HIGH.

### HIGH, with P actual

Use the three genuine edges
B_F → P → P_E → Q_F.

The first proper inclusion differs only in row v+2 with U∈[t+2,f+1], the second proper inclusion only in row v+1 with U∈[e+2,s+1], and the final edge has the hypothesized HIGH range [s+1,W_{D,v}]. The consecutive U ranges are nondecreasing since f+1=e+2. They lie, respectively, in the original canonical edge intervals I_{v+2}(F),I_{v+1}(F),I_v(F). Concatenate F's complete original prefix to B_F and complete suffix from Q_F. This restores the only missing cut at v+1, giving a genuine q-edge cap from W_F to F. The canonical complete p-cup gives the forbidden polygon.

### LOW, with Q actual

Use the three genuine edges
P_E → Q_F → Q → Q_E.

The first actual rank has U≤t+1, the second proper inclusion differs only in row v+1 with U∈[t+1,f], and the third proper inclusion only in row v with U∈[e+1,s]. The ranges are nondecreasing since f=e+1. They lie in the original intervals I_{v+2}(E),I_{v+1}(E),I_v(E), respectively. Concatenate E's complete prefix to P_E and complete suffix from Q_E. This restores E's only missing cut at v, giving the forbidden cap/cup polygon.

Both cap routes include precisely three edges between original matching layer endpoints (v+2 and v−1). They preserve actual x order throughout. They also handle endpoint cases v=1 or v+1=q−1 without artificial points: P or Q may be a true occupied endpoint of D, and F/E prefixes or suffixes can be empty.

Thus if P,Q are actual, either connecting rank yields a contradiction. More generally HIGH is excluded whenever P is actual, and LOW whenever Q is actual, regardless of whether the other neighbor is missing. QED.

## Consequences for the general star

In the same-cut star architecture, the earlier two propositions reduced any count violation d=h+1,m=0 to an adjacent inward equal connector f=e+1 with either e=t or f=s. Our new lemma shows that its missing block must include at least one of the neighboring cuts v−1,v+2. It cannot be an isolated two-cut missing block.

In particular the **full same-cut star with at most two absent row types satisfies the ETV count for ALL p,q**, no rank-size restriction. With one hole the earlier same-cut pair exchange suffices. With two nonadjacent holes the block repair result suffices. With two adjacent holes, outward and nondegenerate inward cases were already proved by the block, genuine-vacancy and outward-switch theorems. The remaining inward equal case has both external neighbors occupied since only those two holes are missing, so the present lemma completes the count.

For arbitrary numbers of row holes, this lemma is a directional obstruction rather than a complete result. If an equal connector survives and its higher outer neighbor P is missing but its lower Q is present, the connecting rank is forced HIGH. If Q is missing but P present, it is forced LOW. If both are missing, no immediate contradiction follows. The future problem is the transport through adjacent mixed blocks of three or more holes, not the isolated two-hole case.

## Scope and controls

This is not the unrestricted two-boundary-hole ETV theorem: all doubles must have the stated same-cut star incidence, with all missing row boundary labels on one central double and full column boundary. The extra genuine-middle charges from prior proofs apply without changing that scope. No raw two-deletion Hall theorem is inferred. The standalone replay checks the local strip identities and actual cap repairs on full Pascal stocks (including reflected stocks), with both LOW and HIGH branches. The latter deliberately allow convex polygons; they independently verify geometric repair routes, while the analytic no-convex argument excludes such routes in the theorem setting.

The exact replay includes 49 rectangles p,q=2..8, 55,815 equal pairs, 185,086 connecting rank cells and 370,172 pure-strip cells, including 22,430 endpoint pairs. On eighteen literal Pascal stocks (low construction and reflected high construction) it verifies 57 actual LOW and 57 HIGH helper-cap repairs and 312 strict cap turns. No restriction to these finite controls occurs in the analytic proof.
