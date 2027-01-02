# Middle central low label: directional role and cup-chain exclusions

Actual same-side internal one-defect expanded pin with anchors a,b, interior order p, left high pocket, q, right high pocket, r; p,q,r fee1, low pair margins H_pq≤3, H_qr≤3, H_pr≤4, H_ab≤4, true G≤2. Assume q has both incoming and outgoing M edges (middle vertex under two-pole coordinates).

## 1. Exact role restrictions

By actual singleton budget, h_q=alpha_q+beta_q≤2. An outgoing M edge forces a mandatory initial V in phase1 W1_q, incoming M a mandatory initial H in phase2 W2_q, by the established coupled scan facts. Hence exactly W1_q=V,W2_q=H. Any middle vertex has both mandatory heads; if it were compatible with q, its words would share both virtual prefixes with q, impossible by oriented prefix separation. Thus every other middle vertex is M-comparable to q.

For any compatible high i left of q, its pair cannot be L: the oriented incomparable event in phase1 would require X_i<X_q=0. It must be R, and its phase2 counts require X_i<X_q≤1, Y_i>Y_q=0. Thus X_i=0,Y_i≥1 and W2_i starts V. In particular i cannot have an incoming M (mandatory H in phase2). An incompatible high i left of q has edge i M q and has outgoing M. Therefore there are **no pure M sinks in the left pocket**. On the right, mirror reasoning gives no pure M sources: a compatible pair q,i must be L, and W1_i starts H; an incompatible pair has q M i.

Let L_M be left high middle labels with p M i, and R_M right high middle labels with j M r. They cannot both be nonempty. For if i∈L_M,j∈R_M, the above comparability yields the chain p M i M q M j M r. Any triple from a strict M chain must be a cup in original x order: if it were a cap, the strict global anchor slopes at both ends of every M edge allow prepending a and appending b, giving a strict 5-vertex cap, forbidden by H_ab≤4. Therefore the five listed interior labels are an actual strict cup from p to r, H_pr≥5 contradicting its low margin.

In particular it is impossible that **every high label is a middle vertex** in both nonempty pockets. Under that assumption p is the unique minimal vertex of the middle poset and r its unique maximal vertex: all other labels (including q) have both incidence directions; p earliest and r latest then necessarily occur as extrema (existence of at least one edge). Thus p M every high and every high M r, so L_M,R_M both nonempty, contradiction. This is a structural exclusion of a physically impossible role class, not a new mass theorem for a nonempty family.

## 2. A more specific nonempty-role exclusion by low word shapes

Suppose additionally p is a pure source and r a pure sink. p being first means all updates to either of its phase words are V (L or outgoing M in phase1; R in phase2); r being last means all its updates are H. In particular they have mandatory phase1 V and phase2 H respectively.

If W1_p=V,W2_p=V and W1_r=H,W2_r=H, then there cannot exist both a pure source high s in the left pocket and a pure sink high t in the right. Reason: s is compatible with p (sources antichain) and has phase1 word starting V; since that shares p's literal phase1 prefix, separation must be R. Its W2 must start H to separate from p's literal V by oriented counts. Therefore s shares q's two prefixes V,H, forcing s M q. Likewise t is compatible with r, has phase2 head H, so separation with r must be L and t's W1 starts V, forcing q M t. The pairs p→s R, s→q M, q→t M, t→r L yield a strict original cup through all five p,s,q,t,r. The two successive middle edges turn cup by the three-M-point lemma, and the first R and last L slopes are respectively below/above their incident middle edge slopes by the anchor comparisons. Again H_pr≥5 forbidden.

The word-shape premise is an actual checkable condition, not inferred from the middle role alone. The argument is just a necessary exclusion; other mixed source/sink/interior-isolate configurations remain open.
