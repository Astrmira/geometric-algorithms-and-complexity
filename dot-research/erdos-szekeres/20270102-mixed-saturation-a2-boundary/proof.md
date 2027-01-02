# Saturated mixed debt: the a=2 boundary also closes

This short supplement extends sector-mixed-multihole-saturation-complete to the previously excluded a=2 dimension. Work in the original real GP d1 extra-Xcap sector, Xcup≤a, rotated cup≤b, Xcap≤b+1, convex size≤K=a+b. Let U have h missing boundary types and one small D0 of excess exactly h≥3; small vacancies arbitrary.

**Theorem.** At a=2 (and hence, together with the earlier proof, all a≥2,b≥2), no other type in U repeats. For a=1 or b=1 the small ideal inventory consists only of the empty ideal, so the same saturated conclusion is immediate. Thus the general all-parameter saturated h≥3 theorem is now complete. This does not settle nonsaturated or h=2 residuals, nor unrestricted ES.

The earlier mixed-saturation preliminary theorem applies at a=2,b≥2: D0 nonempty maximal width w=1, no outer vacancy, at most one sink vacancy. Pure-source saturation was already closed. In the mixed case D0 is therefore a vertical column of height c≥h_s≥2, with h_s=h−1 source holes at mandatory indices I⊆{1,...,c}, and precisely one sink hole V (the full-height width-one column). Its last label q0 is a true C-sink via its actual own source cap of b−h_s edges and h further C edges (total b+1).

Every other small type is a vertical column D_r of height r≠c, 0≤r≤b−1, with r=0 the empty ideal. The sink V is mandatory for all these types, since the only nonouter sink index is1 and its state is simply the width-one full column. We exclude any other repeat.

## 1. Larger heights

If r>c, none of the source holes of height c contains D_r. Thus any interlaced source cap to D_r is complete; for two repeated labels its last q_r is a true sink via a b+1 cap from its own outer W(D_r). The transposed ordinary comparison applies directly (or the following two-edge proof): q_r precedes q0 with B since its ideal strictly contains D0 and both endpoints are true sinks. This edge has transposed cup coordinate at least c+1 and at most c+1 by the target height, hence exactly c+1.

The transposed smaller outer W(D0)^T=(b,c+1) contains D_r^T=(r,0). Its edge to q_r is forced B. If its rank is low (transposed cup coordinate≤c+1), append q_r→q0 to obtain a full two-edge original cup from W(D0) to q0, contradicting its actual b+1 cap. Otherwise the high coordinate is exactly r+1. The nested edge W(D_r)^T=(b,r+1)→W(D0)^T has coordinate at most r+1; appending the high edge gives the full original cup from W(D_r) to q_r, contradicting its own b+1 cap. Thus larger heights cannot repeat.

## 2. Smaller positive heights: manufacture the appropriate cap anchor

Let 1≤r<c and suppose D_r repeats. Its sole removable corner is in row r, column1. Comparing W(D_r)'s source profiles with the saturated holes, its only possible source supports are M_r and M_(r+1), at source index c. They are complementary half-cylinders: keeping its corner gives the larger initial-prefix hole M_(r+1), deleting gives M_r. No other M_i matches, since a row i+1 before its corner would have full width and a row i+1 after the corner would have width one. V remains mandatory.

If these two holes are not both missing, choose the corresponding simultaneous-inner corner choice G=D_r or D_r minus its last corner avoiding the existing source hole (or either if neither). Its source cap is complete, so including a negative edge gives an actual b+1 cap W(G)→q_r to its second label; more repeated labels would directly exceed the bound. Thus q_r is a true sink. Its outer transpose is (b,kappa), with 1≤kappa≤r+1. In the keep case kappa=r+1, in the delete case kappa=r.

If both holes are missing, D_r is exactly the same-width complementary shape in the all-complementary source theorem: p=r, j=c, v=0, w=1. Its compensated lower connector applies using the h_s source holes. The conflict branch had at least b+1 cap edges ending at q0 when counting h_s negative edges; here the extra negative edge of D0 makes it b+2, so no missing sink cup into q0 is needed. The same low edge from the occupied lower slot M_k (or p0) to B is forced. Its unmodified return construction from W(G_k), lowering the chosen first rows of D_r, gives an actual cap of b+1 edges to the second D_r label q_r. The mandatory sink V is not asserted absent from that return; the cap itself forces q_r a true C-sink and additional repeated labels are impossible. Here G_k is a vertical column of height max(0,k−1) with k<r, so W(G_k)^T=(b,kappa) where 1≤kappa≤r+1.

Thus in every smaller positive height case we have constructed a particular present outer W(G) with actual b+1 cap to q_r, and transposed width parameter kappa≤r+1<c+1 or, at r=c−1 keep, kappa=r+1=c<c+1. We will use this exact anchor rather than assuming the original source cap of D_r is full.

## 3. Empty candidate also has a b+1 cap anchor

The empty ideal supports only M_1 on its source side, mandatory when that hole exists. If M_1 is not missing, its source cap is complete and a negative pair gives a b+1 cap from W(empty) to its second label.

If M_1 is missing, apply the lower-width exceptional connector to D_*=empty, w=1. In detail B0=S_(c−1)(empty) and F=D0 with its last cell of row c removed. The row-removal detour W(F)→B0 has b−1 edges, with possibly M_c the only missing intermediate slot (skip it preserving the safe rank interval order). If B0 precedes p0 of D0, its edge is C or high B of cup rank2; append the h≥3 negative track to the at least b−2 prefix and this edge, exceeding b+1. Thus p0→B0 is B of rank (1,c). Append the canonical suffix of c−1 edges to the first empty label and C to its second label q_empty, giving c+1 edges.

Put A=S_(c+1)(empty). Its outer prefix W(empty)→A of b−c−1 edges is present, and A contains D0 with low additional row c+1 of width1 above its old zero tail and high bottom col2. The full b−1-edge detour W(D0)→A removes rows b,...,2 individually, strict and safe, and avoids all holes by its retained row c+1. A high or negative edge into p0 followed by h C edges would exceed b+1; a low edge joins the outer prefix to the p0 connector, giving b+1 cap edges from W(empty) to q_empty. This is the same source-return construction as before, but we do not need and do not assert V absent. Hence the empty label is a true sink, with no third label permitted. Its transposed anchor is (b,1).

We have thus covered r=0 with the same cap-anchor assertion as Section 2, kappa=1≤r+1.

## 4. Common modified-anchor comparison for every smaller height

For 0≤r<c, both q0 and the constructed q_r are true C-sinks. Since D0 strictly contains D_r, q0 precedes q_r by B; its exact transposed cup coordinate is r+1 (the difference is the bottom interval r+1,...,c and the target height is r). Write Z=W(G)^T=(b,kappa) for the constructed cap anchor, with 1≤kappa≤r+1<c+1. It contains D0^T=(c,0). Its edge to q0 is forced positive B by full original height and sink role. If low with coordinate≤kappa, append q0→q_r to get a two-edge original cup from W(G) to q_r, contradicting its constructed b+1 cap. Hence its coordinate is high, exactly c+1.

The outer W(D0)^T=(b,c+1) strictly contains Z, with the direct edge between these fullheight labels of transposed rank maximum≤c+1. Append the forced high B to q0: it gives a full two-edge original cup from W(D0) to q0, contradicted by its actual b+1 cap. This eliminates every smaller height including empty. No swapped extra-cap bound has been used.

Therefore no other small type can repeat for a=2. Boundary types cannot repeat by their full-width/full-height roles. At a=1 or b=1 only one small type exists, so the conclusion is automatic. The combined all-dimensional theorem still requires a single class saturating all h≥3 missing boundary slots; no conclusion for general distributed excess follows without further geometry.

Native control covers b=3,...,29, checking 3,276 larger source-clean candidates, 27,405 smaller-height modified outer anchors, and 378 exact empty return detours. All rank-coordinate differences, forced interval joins, and source occurrence cylinders are checked with integers. These are independent geometry-shape controls supporting the analytic comparison.
