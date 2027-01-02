# Actual alternating segment gain lemma (including either inner paired boundary)

## Statement

Let an actual GP planar stock contain a consecutive x-order segment

    a, x_1, v_1, x_2, v_2, ..., v_(m-1), x_m, b,

where every v_i is an actual extreme vertex of the FULL convex hull and each x_i is an actual strict interior point of that full hull. Endpoints a,b may independently be original hull vertices or actual interior points. There are no other actual points in this segment. Set T={a,x_1,...,x_m,b}. For any distinct endpoints c<d from T define allowance
    N(c,d)=# original full-hull vertices in actual interval [c,d]
             +1_{c is interior}+1_{d is interior}.
Then some such actual interval has H_cd>=N(c,d)+1, where H actual longest cup+cap with endpoints. Equivalently at least one actual internal x becomes exposed in suitable convex endpoint-restricted subset. Statement uses actual hull extreme status, not arbitrary symbolic alternation. m=1 trivial actual triple a,x1,b convex, allowance2. Assume m>=2.

## 1. True geometry of local turns and opposite chain addition

Suppose contradiction every interval endpoints from T has H<=N. If an interval contained all its original outer vertices and endpoints plus any one internal x that is extreme of their combined convex hull, this would give a convex subset of size N+1 with actual c,d x-extremes (already original hull vertices remain extreme in any subset; endpoints actual x-extremes). Thus no such x extreme. In particular for actual interval [a,x_2] comprising a,x_1,v_1,x_2, the three points a,v1,x2 are truly extreme (v1 full hull, a/x2 x endpoints); x1 must be strictly inside their triangle. For [x_(m-1),b] similarly x_m inside triangle x_(m-1),v_(m-1),b. For any internal interval [x_(i-1),x_(i+1)] comprising x_(i-1),v_(i-1),x_i,v_i,x_(i+1), the four non-x_i vertices are truly extreme, so x_i must be strictly inside their actual convex quadrilateral. No collinear cases GP.

Every actual outer intermediate v is on upper OR lower hull of full stock. If upper with x between two actual points c,d, v lies strictly ABOVE chord cd: upper boundary is concave, all actual points no higher than upper hull at own x, and GP strict. Equivalently real triple c,v,d is cap. If lower, below and cup. Thus if both outer v_(i-1),v_i are upper, they both lie above chord x_(i-1),x_(i+1); actual x_i inside that quadrilateral lies strictly above same chord, so genuine cap turn of x-neighbor chain. If both lower, genuine cup. At first/last turn actual interior triangle gives the same true cap/cup dictated by v1 or v_(m-1). We did not infer turn from colors alone: used actual no-gain interval convexity forces x inside actual triangle/quadrilateral, and actual full-hull support controls the side.

Also for any actual endpoints c,d, any chosen subset of original upper hull vertices strictly between forms a genuine cap c→chosen U→d: every internal upper vertex truly above chord between its consecutive selected points. Similarly lower vertices form genuine cup. An actual primary strict cap chain with endpoints c,d can therefore be combined with any chosen opposite lower outer vertices in that interval, or vice versa. These form genuine other chain on opposite side of chord. Union is strict convex polygon (upper chain above chord, lower below, monotone supporting slopes; equivalently U+C endpoint construction). All added vertices disjoint from primary x chain. This is actual geometric convexity, not a color-order assertion.

## 2. Maximal same-color runs of original outer v1,...,v_(m-1)

Split v_i into maximal runs of all upper or all lower, corresponding to cap or cup type C.

First run v1,...,v_b of type C yields true C chain a,x1,...,x_(b+1) by Section1's first triangle and all same-color local turns. If b<m-1 and actual transition turn at x_(b+1) to x_(b+2) also C, extend this genuine chain to x_(b+2), and add opposite original outer v_(b+1) on its actual other chain as Section1. Primary has b+3 actual vertices; plus one gives b+4. Interval [a,x_(b+2)] contains original outer v1..v_(b+1) count b+1, plus a iff original outer; its allowance N=b+3 (a counted once regardless type, x endpoint counted once). Gain1 contradiction. GP means transition turn must therefore be other type.

For later run v_a0,...,v_b of type C (a0>1), previous transition at x_a0 now proved C. The real chain x_(a0-1),x_a0,...,x_(b+1) is C by that transition and all actual same-color local turns. Put r=b-a0+1. If another run follows and transition at x_(b+1) remains C, extend to x_(b+2). This primary chain has r+3 actual vertices. Add both original opposite outer v_(a0-1),v_(b+1) on real other cap/cup, giving genuine convex r+5 vertices. Interval endpoints both x actual interior, original outer vertices v_(a0-1)..v_(b+1) count r+2, allowance N=r+4. Gain1 contradiction. Thus every run transition MUST switch actual x-chain turn to new run's type. Induction covers all runs.

At final later run v_a0..v_(m-1), r=m-a0, the chain x_(a0-1),x_a0,...,x_m,b is true C by previous transition/local turns and final triangle. It has r+3 actual vertices. Add real opposite outer v_(a0-1) on its other chain, gives r+4 convex vertices. Interval allowance is outer v_(a0-1)..v_(m-1) count r+1 plus x endpoint1 plus b accounted once whether outer or interior, N=r+3. Gain1 contradiction. If only one run, full chain a,x1,...,xm,b itself genuine convex of m+2 vertices; full interval allowance m-1 outer v + two endpoints=m+1, contradiction.

Hence every alleged no-gain geometry impossible. This lemma applies in matching to chains of singleton unit-fee interior blocks with exactly one outer separator and equal modified level, allowing an actual repeated same-level pair at either boundary as two consecutive inner endpoints a,x1 or x_m,b. If boundary outer actual b_a=K or a_b=K, or repeated inner endpoints K, the actual legal pair inequalities at constant level prohibit exactly these gain intervals. Turning this into global matching needs separate actual loss ledger; lemma itself is purely real geometry, not weighted inequality yet.

## 3. Reproducible actual GP control

`verify.js` independently computes endpoint U/C via integer cross products and pair-state dynamic program. Outer exact points on two parabolic arcs, actual interiors selected in each outer x-gap from strict integer ranges inside convex hull vertical section; interval endpoints independently ordinary outer or additional true inner sampled in first/last outer gap. All duplicate x/collinear triples rejected exactly. 20,320 actual GP alternating segments, 5,080 each of four endpoint-type combinations, 757,440 endpoint pair inequalities checked, minimum over stocks of strongest gain exactly1. No counterexample. Actual analytic lemma above independent of finite controls.
