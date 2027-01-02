# Full ordinary-height R row: arbitrary-b exact anchor bound without assuming pure B tails

This substantially strengthens the full-R-only result in distinct-terminal-lacing-theorem-full-R-anchor.md. It uses its independently proved distinct-terminal theorem only with k=1 (the ordinary single-laced-cap assertion). It applies to arbitrary K and b with a low or high nonwide fullheight anchor, under the stated actual row saturation. No general missing-R claim is made.

## 1. Setup and statement

The original actual signed sector is a=2,b>=2,d<=1,K>=b+2, with strict general position, distinct x/y projections, and true convex maximum<=K. Let c(p) be incoming ordinary cap cardinality, h(p) be its full-stock outgoing pure-positive Bcap edge length. Put S={c<=b+1}, R={c=b+1}, M=binom(b+2,2), delta=M-|S|. Let f count the complete high columns of actual ordinary heights 0,...,b-1 (actual label of that height in every c row b+2,...,K), and e=1 if a high nonwide fullheight b anchor W exists, else e=0.

Assume the unique nonwide fullheight W exists (low or high), and **every ordinary height b-1,b-2,...,0 occurs as an actual Bheight in R**. There may additionally be W=R_b in R; if not, W is either low in N or high.

Then

    |P| <= M+b(K-b-2).

This covers the original full R case and the full ordinary R with W outside R. Thus it covers all b4 delta2 or delta3 cases with those row heights and an anchor, irrespective of missing ordinary N types.

## 2. Filter the low stock by completed matched heights

Suppose an overage. The established high occupancy count gives f+e>delta.

Start with S, delete W if low, and delete each R_h, h<b, whose high column is incomplete. Call the resulting actual stock T. High labels are not in T. Because all b ordinary R heights are present, there are precisely b-f deleted incomplete matched R labels. Therefore if W low,

    |T|=M-delta-1-(b-f)=binom(b+1,2)+f-delta > binom(b+1,2).

If W high,

    |T|=M-delta-(b-f)=binom(b+1,2)+1+f-delta > binom(b+1,2),

since f+1>delta. Its actual ordinary cup edge bound is two, cap edge bound b (any longer original cap ending in low S violates its endpoint's original c). So T admits an actual b-edge laced cap by the separately proved distinct-terminal theorem.

Every actual maxcap terminal in T is an original R_h, h<b, whose high column is complete. Indeed its original incoming cap cardinality is >=b+1, and all points of T are low; the deleted W is the only height-b possibility and any incomplete ordinary match is deleted.

## 3. Tail discrepancy cannot survive this filter

Claim: in an original convex-valid stock under the assumptions, for every retained original R_h point in T its actual ordinary outgoing cap length in T is <=h.

Otherwise choose its actual ordinary cap of t>h edges in T. The original low row has all larger *ordinary* heights b-1,b-2,...,h+1, in exactly decreasing height x-order before R_h; every edge between these equal-c row labels is universally L. Prepend that genuine row chain to the cap, restoring the earlier ordinary row labels if any were deleted as incomplete. Never use W: it has height b, not one of the ordinary heights. The resulting genuine cap lies wholly in original S and has

    (b-1-h)+t >= b

edges. Since every cap ending in S has length<=b, equality holds (if it were larger, the original low caprank contradiction already closes the case).

Its final label q is the final vertex of the original t-edge cap in T, and the cap now attains b edges. Hence q is an original R endpoint retained in T, with ordinary height h(q)<b and complete high column by section 2. The source is R_(b-1) (or R_h itself if h=b-1); it has actual incoming cap length b, thus qualifies for the fullheight anchor lowercup threshold at any ordinary h(q). Append q's true complete high C column to the actual low prefix, creating a genuine Kcap avoiding W. The actual fullheight anchor lower-cup theorem applies, contradicting the original convex bound.

For clarity about that anchor use: if W lies low, all highs follow it (an earlier high into W cannot be C by caprank nor B by its nonwide ability to prepend the full Bcap of W), and no C successor of W exists. If W lies high, the matching complete column has its actual label in W's own high row later and above W, with its final top later still and above W by no C successor. If W precedes the cap source, its positive edge L prepends the cap to give K+1 points. If W follows the source, that source's incoming rank r>=b-h(q)-1 forces the real lower triangle with W and the final top (general-low-fullheight-anchor-max-height-column-exclusion.md §1 and the same high-W argument in b3-arbitrary-slack-signed-sector-sharp-3K-minus5.md §4). This is an actual strict cup, adding W, which is not a member of the chosen cap.

This proves the claim without asserting that any outgoing ordinary cap from R is inherently positive. The filtering and restored earlier ordinary row are both essential to ensure the extended endpoint is a completed match and W is omitted.

## 4. Finish by lacing

Take the b-edge ordinary laced cap in T from s to p. Its endpoint is a retained R_h with complete column by section 2, and its ordinary outgoing cap length in T is <=h by section 3. Lacing in T means c_T(s)-1+outcap_T(p)>=b-1, so its original source incoming rank c_P(s)-1>=b-h-1. Its actual cap avoids W and appends p's true negative high column. The fullheight anchor lowercup argument, with the source rank and anchor relative positions just checked, produces the forbidden actual convex K+1. Contradiction.

## 5. Genuine limitation and a partial generalization

If some ordinary heights above p=R_h are absent from original R, the restored earlier ordinary row chain has length only b-1-h-g(h), where g(h) counts those missing *higher ordinary heights*. The same defect argument then gives only

    outcap_T(p) <= h+g(h).

Indeed if the ordinary outgoing cap exceeds this latter bound, prepending the actual earlier ordinary row still gives at least b edges, and its completed matched endpoint qualifies exactly as in section 3. This is a new filtered bound that need not hold without deleting incomplete endpoints first.

For a full ordinary row g(h)=0, it proves the required transfer. For a nonfull row with g(h)>0, additional geometry is needed: the cap/cup rank sum from ordinary lacing may be too weak by g(h). No general arbitrary-missing-R conclusion or no-anchor complete theorem is claimed.