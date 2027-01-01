# Analytic endpoint interlacing for a new isolated label beside a saturated ordinary boundary

This general a,b>=1 result is independent of the fixed central finite profiles. It gives new actual d1 subfamily closures; arbitrary isolated positions and the full sector remain open.

## 1. Ordinary augmentation theorem (all B edges)

Let S be an actual ordinary saturated B-only stock with B-cup bound a and B-cap bound b-1, |S|=binom(a+b-1,a), and let W be one additional label B-related to every S label. Assume all S+W B cups have length<=a, all B caps length<=b, and all B caps **starting at a label of S** have length<=b-1 even if they use W. Each S label's outgoing rank ideal O^S (within S) is identical to its ideal O^(S+W), since the latter is still in [a]x[b-1], and the two injective ideal censuses each exhaust that rectangle with pointwise inclusion. By B-edge separation, the new label's ideal O_W cannot equal any S ideal; hence O_W has height b. Write its row widths
  h_1 >= h_2 >= ... >= h_b >= 1, all <=a.
Then for **every** tuple of interlacing widths
  h_{c+1}-1 <= d_c <= h_c-1  (1<=c<=b-1)
there is a length-b actual cap starting at W and ending at the unique S label of outgoing small type D with row widths d_c. In particular this tube of possible endpoint types is nonempty, and all its D's are in the small [a-1]x[b-1] rectangle. Widths automatically decrease weakly since d_c>=h_{c+1}-1>=d_{c+1}.

Proof. Apply the 180-degree rotation (x,y)->(-x,-y), reversing the B order and exchanging cup with cap and incoming with outgoing. The previous outgoing ideals transpose: in this reverse ordinary stock, S incoming ideals exhaust the rectangle [b-1]x[a], while W has incoming ideal I with column heights h_1,...,h_b. Every proper S ideal contained in I must occur BEFORE W in the reverse order: if it occurred after W, the incoming separation lemma for that B edge would be violated. In particular all ideals below J=I cap ([b-1]x[a]) occur before W. In reversed types, the endpoint D has column heights d_1,...,d_{b-1}. Form the chain of S ideal types from D to J by filling each column in order i=1,...,b-1, to its height h_i. These are genuine ideals because left columns are already filled and right columns have heights <=d_i. There is a nonempty difference at each step since d_i<=h_i-1. They occur in strictly increasing B order by incoming separation. The incoming edge-rank pair from one type to the next belongs to the ideal difference, i.e. is (i,c_i) with d_i+1<=c_i<=h_i. Hence c_i>=h_{i+1}>=c_{i+1}. If either consecutive slope decreased, the next edge's incoming cap rank would be at least c_i+1, contradiction. Thus all intermediate slopes strictly increase. On the final edge J->W the incoming rank pair belongs to I\J, so its cap coordinate is <=h_b<=c_(b-1); the same argument forces increasing slope. This gives an actual reverse length-b cup from D to W. Reversing back proves the claimed cap. When b=1 the S stock has a single label, J=D empty, and the one inverse edge itself is the claimed chain; a=1 also allowed with all d=0.

Equivalently, using the original ideal O_W and small rectangle,
  L(O_W) = {(u,c):(u+1,c+1) in O_W},
  U_cap(O_W) = {(u,c):(u+1,c) in O_W}.
The proved family comprises EVERY ideal D with L(O_W) subseteq D subseteq U_cap(O_W), clipped to the small rectangle. This is a sufficient family of endpoint types; it need not enumerate all endpoints.

## 2. Leftmost augmentation

If W precedes ALL S labels in the original B order, there is additionally a length-b cap from W to the S label whose outgoing type is the entire small rectangle R=[a-1]x[b-1], regardless of O_W's shape. In reversed order W is after every S label. Starting from the transposed small rectangle, fill the top row of the S rectangle [b-1]x[a] by singleton additions along its b-1 columns. Their incoming edge label cells all have cap coordinate a. The precise cover-rank rule proves slopes increase; the final S full-type->W edge must also increase, since otherwise its cap rank would be >=a+1, impossible (even without an ideal difference argument). This yields b edges. The case b=1 is again the one edge. No claim W is always leftmost in a d1 stock.

## 3. Genuine d1 consequences for fully saturated source and sink groups

In a genuine d1 stock with parameters a,b, suppose C-source S and C-sink V groups are BOTH saturated at sizes F_S=binom(a+b-1,a), F_V=binom(a+b-1,a-1). The saturated-layer theorem proves their local outgoing labels equal full-stock O^P and every small type occurs once in each boundary group. For any C-isolated W, the hypotheses in §1 hold on S+W: all positive cups are bounded by a, and every positive cap starting at any S label has length<=b-1 because its negative outgoing edge in the actual full stock contributes one to the second-observation bound. Similarly, by swapping x and y, every V+W yields a length-a cup from W to each V label in the corresponding sufficient family. If O_W^S and O_W^V denote the W outgoing ideals computed in S+W and V+W separately, these families are
  L(O_W^S) subseteq D subseteq U_cap(O_W^S),
  L(O_W^V) subseteq D subseteq U_cup(O_W^V),
  U_cup(O) = {(u,c):(u,c+1) in O}.
A common type D exists whenever
  L(O_W^S) subseteq U_cup(O_W^V) and
  L(O_W^V) subseteq U_cap(O_W^S).
There is no claim these cross inclusions always hold. If they do, choose any intervening ideal, e.g. the union of lower ideals. Both W->S_D cap length b and W->V_D cup length a exist. Equal full-stock outgoing type makes S_D->V_D a genuine C edge, necessarily S->V direction. More generally its actual negative-cap type track passes through one point in every middle layer where that full-stock outgoing type occurs. Let r_D be that total number of actual track labels INCLUDING the source and sink. The upper chain is the W->S_D cap followed by this negative track; the lower chain is W->V_D cup. All labels distinct except common endpoints (W is isolated and the upper B tail lies within S+W, lower B chain within V+W, and any intermediate track labels lie in M). Both slopes have the correct strict monotonicity and opposite curvature. The result is a true convex polygon of size a+b+r_D-1.
In particular K>=a+b+1 even with h=2, excluding any isolated label in this scoped saturated-boundary zero-surplus branch under the stated type intersection condition.

Two simpler sufficient cases need no cross-ideal test:
1. If full-stock O^P_W lacks cell (2,2), both lower ideals L are empty, so choose D empty. This includes a=1 or b=1 cases by default. In fact O^P_W must reach width a and height b: otherwise it equals a saturated S or V type, impossible for an isolated B-related label. If W lies AFTER either boundary label of small full type R and a,b>=2, it cannot contain R by outgoing separation. For a=b=3, this forces (2,2) absent, hence the empty-type conclusion. In other dimensions no such implication from missing full R is asserted.
2. If W precedes ALL S and ALL V in B order, use §2 on both, choose full small type R, and again K>=a+b+r_R-1. With every middle level saturated, r_R=h and thus K>=a+b+h-1. This is exact for that restricted geometry in view of the existing layered+isolated construction.

These statements are real geometric chain constructions, not abstract shape optimizers. They do not solve general saturated S/V with arbitrary W: the cross interlacing conditions may not hold, and other endpoint types/geometry must handle that remaining case. They also do not address deficient source/sink groups.

## Native controls
The verifier builds actual integer ordinary saturated S stocks by high-positive-slope recursion and samples one real B-related W in all x/y slots, rejecting those not satisfying the actual directional bounds and start-specific cap restriction. It computes exact O^(S+W), tests **every** interlacing endpoint type by literal fixed-endpoint cap rank, and checks the additional full-type implication for leftmost W. Integer determinants are arbitrary precision. All 765 admitted stocks are actual GP geometry, including 23 nonleftmost W. General theorem is analytic, not inferred from these finite controls.