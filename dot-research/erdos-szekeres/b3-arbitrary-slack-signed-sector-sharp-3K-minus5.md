# Direct arbitrary-slack signed sector theorem for a=2,b=3: sharp 3K-5

This extends the independently audited central K=5 direct closure to every integer K>=5, by actual complete-high-column geometry. It makes no use of stationary deletion lowering a true convex maximum.

## Exact theorem

Let P be a planar stock in strict general position with distinct x/y projections, ordinary cup length at most two edges, rotated (-y,x) cup length at most three edges, and negative-only ordinary cup length at most one edge. Suppose every true convex-position subset has size at most K, where K>=5. Then

    |P| <= 3K-5 = 10+3(K-5).

This upper bound is attained. The already proved saturated-low-sharp-construction.md gives an explicit rational sharp realization for every b>=2 and s=K-b-2>=0; use b=3 and s=K-5. Its positive parent has ten labels, with s further negative-cap clones at each of three specified parent labels, and the proved true convex maximum is K. This is an arbitrary integer K theorem for this exact signed sector, not the unrestricted Happy Ending conjecture or a claim about other directional cup widths.

We first prove the geometry of complete columns and the general high-anchor exclusion, then verify how each direct central case extends.

## 1. Actual high-column count and genuine prefix extension

Let c(x) be the actual incoming ordinary cap cardinality. With b=3, put S={c<=4}, R={c=4}, N=S minus R, delta=10-|S|. Every high label (c>=5) and every label in R is nonwide, by the ordinary incoming Bcap and no-four-cup argument already proved. In any same-caprank row the points are B-related with true L edges, so their actual Bheights decrease strictly in x-order. The possible heights are 0,1,2,3, and height three can occur in at most one nonwide label in the entire stock (the fixed minimum of the initial wide bank complement).

For h=0,1,2 define its complete high column to mean that actual height h occurs in every caprank row 5,...,K. Let f be the number of these complete columns and e=1 if an extra high height-three label exists, else 0. This is an exact occupancy description of true labels, not a rank-grid realization assumption. A height h<3 which is not complete loses at least one of its K-4 potential high places. Thus

    |P minus S| <= 3(K-5)+f+e.

An overage |P|>10+3(K-5) consequently implies

    f+e > delta.

The previously checked direct delta=0,1 theorem (zero-one-low-deficiency-complete-index.md with paired-conflict-source-clarification.md) already holds for arbitrary K>=5. We henceforth take delta>=2.

For a complete height-h column, its successive actual labels in caprank rows 5,6,...,K form a strict negative C chain, in that very x order. Indeed any B edge between two nonwide equal-height labels would prepend the later actual height-h Bcap and increase the earlier one's height, impossible. Their C edge appends every ordinary cap, strictly increasing caprank; hence x order agrees with increasing row. If a low R_h exists of that height, the same argument with the first high label forces R_h before it (otherwise the negative edge would put the low label's c above the high rank) and makes their edge C. Thus **any true low 3-edge cap prefix ending R_h extends along the full complete height-h column to a genuine K-vertex cap**, with the same source and final top of height h. No larger convex budget is inferred from shorter caps; this is an actual concatenation of existing points with true negative terminal turns.

In a top row the final endpoints of complete columns h decrease by height in their actual positive x-order. Whenever we cite the direct central proofs' paired mixed-lacing contradiction, those proofs' two low prefixes are extended by these actual C columns instead of one terminal top. Their source ranks and terminal Bheights are unchanged, and the global actual source-before-earliest-top theorem applies to the resulting genuine Kcaps at this K. The mixed-lacing pair conflict is already proved for arbitrary K>=b+2 in mixed-lacing-row-minimum-transfer.md §2. Its original strict interweaving and lacing conditions therefore apply verbatim to these actual extended caps.

## 2. Arbitrary b strengthening: a high fullheight anchor excludes a complete h=b-1 column

This lemma works at any b>=2,K>=b+2, still ordinary cup maximum two and pure C cup maximum one. Set low threshold c<=b+1 and high rows b+2,...,K. Let W be a high nonwide fullheight b label of caprank c_W. Suppose the height-(b-1) high column is complete. In W's own row it includes an actual label z of height b-1. The true equal-caprank B/L row order places W before and below z.

Take an actual maximum incoming cap of c_W vertices ending W and let r be its penultimate vertex, with source s. Its final edge r->W is C, since otherwise every edge in that decreasing-slope cap would be positive and c_W>=b+2 would exceed the Bcap bound. In particular r has incoming caprank at least c_W-1>=b+1. It is nonwide: if its incoming cap of at least b edges were entirely B (as it must be when wide), a Bcup2 from r could only turn cup with the final preceding edge to avoid a (b+1)-Bcap, creating a four-point cup. If its incoming cap were longer than b, even the all-B incoming cap itself would be impossible. Either way r is nonwide.

If r.y<z.y, then r< W<z in x, and its B edge to z prepends z's actual (b-1)-Bcap and gives h(r)>=b, contradicting r's actual C successor W. Therefore r.y>z.y. Replace W at the end of its chosen incoming cap by z, using the C edge r->z. This remains an actual cap of c_W vertices, with same first label s. Append the remaining complete height-(b-1) column from row c_W+1 to K, all genuine negative edges as above. The resulting genuine Kcap from s to the final top q of height b-1 avoids W.

The top q follows W (in its own row z follows W, and later column labels follow z). W has no C successor, hence W.y<q.y. The non-wide W prepends q's (b-1)-Bcap, giving full Bcap b starting along W->q. Now s<W<q. If s.y>W.y, the triangle s,W,q is C-B cup. Otherwise both edges are B; a cap turn would prepend s to W's full b-edge cap via q and exceed b. Again the triangle is cup. Thus adding W as actual lower vertex to the modified Kcap gives K+1 convex points.

Contradiction. Consequently the high fullheight extra label always excludes the complete highest ordinary column h=b-1, even when W is not in the final high row. This is stronger than merely excluding a later top of height b-1 when W itself is top; its entire suffix from W's row was used.

## 3. No high fullheight, arbitrary K

Here e=0, and f<=3. The overage and delta>=2 therefore force

    delta=2, f=3, |S|=8.

All height 2,1,0 columns are complete, and these are all high labels in each row. In particular the very first high row c=5 has its height-two point z2 first, by the true B row and decreasing heights. This is the globally earliest high label: the earliest x label of c>=5 must have c=5 by taking its actual incoming cap prefix of five vertices. There is no extra high fullheight. The final top row likewise has heights 2,1,0 in this order.

The possibilities |R|=2,3,4 and |N|=6,5,4 are precisely those of the central direct theorem since low size is eight. We verify each prior direct proof is applicable by the low-prefix extension.

### |R|=2, |N|=6

The missing actual low-row height count is 4-2=2=delta, hence the hybrid positive-hole count d2 is zero. The independently proved hybrid-one-column-holes-sharp.md applies for arbitrary K, with the corrected paired source-avoidance clarification. It directly excludes the overage under this exact hypothesis including the low-anchor or no-anchor alternatives. No special central adaptation is needed.

### |R|=3, |N|=5 and true heights R=2,1,0

An additional low fullheight W, if any, is in N. The direct missing F/J/H/V N proofs already construct actual two interweavable low cap3 prefixes with source-rank bounds for two different heights (or a direct contradiction in the stated order). Their low calculations use only b=3, true low row c=4, true heights 2,1,0, N ordinary cap/cup bound two, and no high fullheight. In particular no high can precede R2: an earlier high whose edge to R2 is C would extend to higher cap rank at a low point, while a B edge from that nonwide high would prepend R2's height-two Bcap and give a high fullheight, excluded. All true prefix calculations are consequently the same.

Use those actual low prefixes and extend each through its complete high column by section 1, rather than merely to the one central top. The source incoming ranks and endpoint heights used for the mixed-lacing sum are exactly the same. By the actual source-before-earliest-top theorem both source labels are before the first top of rank K, and their already proved distinct x order corresponds to the decreasing endpoint height order. Thus the two actual Kcaps are strictly interweaved and each mixed-laced at b=3. The arbitrary-K mixed-lacing theorem contradicts the original convex bound.

The separate b3-five-low-N-anchor-outside-R-addendum.md checked that these low calculations remain valid with a fullheight low point in N; the same just-described extension respects that exact scope. In the difficult H/V rank computations, any exclusion of an earlier high still follows from E h=2 with no high fullheight and the same caprank/B-prepend argument. No step uses c(high)=5 except that its rank exceeds that of the low labels.

### |R|=3, |N|=5 and W has height three in R

The two further row heights are a two-element subset of {0,1,2}. The direct low-anchor case proofs in b3-low-fullheight-R3-N5-complete.md construct either W-avoiding true low cap3 prefixes with sufficient source incoming ranks, or use the actual low row/source obstruction. Whenever such a prefix to R_h occurs, append its complete high column to obtain the genuine Kcap. W precedes all high labels in this no-high-fullheight low-anchor setting: if an earlier high label were below W, its B edge would prepend the full Bcap and exceed b; if above W, its C edge would force W's incoming rank above that of the high label. W also has no C successor, so it is below the final top. Its true lower-cup argument applies to the extended Kcap without change: if the source s before W is above W, C-B cup; if below W, W fullheight forces s wide, its actual incoming Bcap rank r_s together with the prescribed outgoing cap bound gives Bcap(s,W)<=b-r_s<=h+1, since r_s>=b-h-1. W's edge to the final top prepends its h-edge Bcap, so a cap turn s,W,top would force Bcap(s,W)>=h+2. If W precedes s, prepend W instead. Exactly the same true convex/extra-cap contradiction follows for arbitrary K.

For the low h2 match case, the prefix-source/inside-W argument uses the same Bcap bound and low 3-edge cap count. For the previously corrected missing-H, missing-h2 hard subcase, use the following explicit replacement of the central terminal label by **z2, the first height-two high label at rank five**. This avoids any erroneous assumption about the absence of high labels before the final top.

Every actual 5-vertex cap ending z2 extends along the rest of the complete height-two column to a genuine Kcap. In the original low-anchor theorem, *every* genuine Kcap to that height-two final top must start W, by the same lower triangle W with h=2=b-1 that automatically cup-turns regardless of source incoming rank; if W preceded the source, prepend it; if W is internal, the same strict cup contradicts its upper cap. Therefore every actual 5-cap ending z2 must start W as well. It needs three interior labels before z2. W is the first low R and has a witnessed incoming cap of three edges from earlier N, so at most two N labels follow W. There are no high labels before z2 at all. If z2 precedes R1, there are too few interior labels. If z2 is between R1 and R0, the only available cap could be W,A,E,R1,z2, but the hard branch has the actual strict cup A,E,R1 (the other turn was solved by a real W-avoiding prefix). Thus both R1,R0 precede z2. Both are nonwide and have height below two, so their edges to z2 must be C (a B prepend to z2's height-two Bcap would force height three). As in the corrected central argument, delete W and all high labels **once** in the joint low-deficiency transport: d1=1 and delta=2 imply at most one of R1/R0 loses its actual incoming cap3. A retained true low prefix avoiding W appends z2 and the remaining height-two C column, giving a genuine Kcap avoiding W, contradicted. This is the exact arbitrary-K adaptation of b3-low-fullheight-R3-missing-H-erratum-repair.md.

Thus every low-anchor R3/N5 case is excluded with arbitrary K and all complete columns. None of the false outgoing-preceding-turn inference from the superseded original hard branch is used.

### |R|=4, |N|=4

Here W has height3 low and R2 follows it in R. All high labels follow R2 (the same caprank/B-prepend argument). Its genuine incoming cap3 is either W-free, in which case the complete h2 column extension produces the automatic anchor contradiction; contains W internally, which is impossible by the actual s,W,R2 cap subsequence and W's full Bcap via R2; or starts W, which requires two N labels between W and R2. W itself needs three earlier N labels, but there are only four total. This is the direct b3-low-fullheight-R4-N4-complete.md argument, unchanged except that the W-free prefix appends the entire complete column.

All possible low row sizes are thereby excluded in the no-high-fullheight case at arbitrary K.

## 4. High fullheight at arbitrary K

Here e=1. Section 2 forbids a complete height-two column, so f<=2. The overage f+1>delta and delta>=2 force

    delta=2, f=2, |S|=8.

The two complete columns are precisely heights1 and0. The unique nonwide fullheight label is already high, hence |R|<=3. Thus |R|=2, |N|=6 or |R|=3, |N|=5.

For the first the independent hybrid d2=0 theorem again applies for arbitrary K, and explicitly includes the high anchor case.

For the second R heights are 2,1,0. The true later-prefix lemma high-fullheight-later-top-gap-and-N5-prefix.md §2 produces a low 3-edge cap ending R1 or R0, with source incoming rank r_s>=2-h. Its proof uses only the stated low N/R geometry, actual height and incoming/outgoing bounds, no earlier-top h2 assumption and no restriction on high labels interspersed with N beyond the original b=3 caprank bounds. Hence it applies unchanged here. Extend the chosen prefix to the final top of its matched height-h complete column by section 1, forming a real Kcap which omits the high W. In W's own row there is the actual node of that complete column, so W precedes the final top and lies below it (no C successor). Apply precisely the same genuine fullheight anchor lower-cup proof: if W precedes source s prepend it; if s precedes and is above W the C-B lower cup is immediate; otherwise s is wide, r_s>=2-h bounds prescribed Bcap(s,W)<=3-r_s<=h+1, while W prepends the true terminal height-h Bcap to h+1. Therefore s,W,final top is strict cup and adds a real lower vertex. Contradiction.

This exhausts the high case. The proof of the missing-H N prefix does not assume that the full-stock ideal of A is exactly (1,1) when high labels can occur earlier; it only uses its established lower first and second heights to bound O_S(A) by (2,2) as in the extracted prefix lemma.

## 5. Conclusion and scope

Both possible overage regimes at arbitrary K>=5 are excluded, with the delta<=1 portion independently proved earlier. The explicit rational stock of saturated-low-sharp-construction.md attains 10+3(K-5)=3K-5 for every such K. This is an actual sharp arbitrary-slack theorem for the exact signed sector a=2,b=3,d<=1. No stationary deletion of maximum cap and rotated cup chains has been used to infer a lower true convex bound. The earlier central closure index and its low-anchor erratum are retained and are used only through the verified low-prefix / complete-column geometry explained above. No claim is made for b>=4 or the unrestricted Erdős–Szekeres problem.
