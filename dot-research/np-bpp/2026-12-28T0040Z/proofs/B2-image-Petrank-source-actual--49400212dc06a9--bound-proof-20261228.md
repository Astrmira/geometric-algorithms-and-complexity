# Complete affine Boolean readouts on a selector incidence forest; adaptive source-flat obstruction

2026-12-28. Stronger than fixed source readout bank: classify ALL affine Boolean functions of the true full selector-forest integer menu. They are local root/selector/slack bits or two opposite-polarity occurrence-bit sums (and complements). Hence a finite upfront source dictionary is closed under adaptive affine Boolean virtual readout synthesis from true bounded-rank normal-flat menus on high-source-girth OR3, with no exact hull progress. This theorem is SOURCE selector chart only (plus independent factor/signed-copy extension), not arbitrary physical pair-split virtual bank. Six fixed exhaustive incidence-forest controls. No arbitrary SAT lower or generic solver.

## 1. Setup and coefficient normalization

True selector chart for proper signed source OR3: independent integer roots a_v and per-clause h_{r,1},h_{r,2}; h_{r,3}=1−h1−h2, s_{r,i}=L_{r,i}(a)−h_{r,i}, where L is actual signed literal truth. Boolean exact means roots bits, onehot selected true literal, and every slack bit. Source incidence graph assumed a forest (isolated roots allowed). Earlier exact forest theorem gives nonempty full actual Boolean menu and all independent parameter unit differences between its genuine words, hence full integer-affine parameter hull.

Let f be ANY affine function (a priori real coefficients) that takes only 0/1 on this FULL forest menu. Write

    f = c + Σ_v A_v a_v + Σ_r Σ_{i=1}^3 b_{r,i} h_{r,i},

where b_{r,3}=0 as initial choice of private parameter gauge. The actual root unit-toggle proof keeping all selectors fixed implies A_v∈{−1,0,1}. The selector-toggle proof with all three literals true lets any selector i switch to any j keeping all other parameters fixed, hence each b_{r,i}−b_{r,j}∈{−1,0,1}. Each clause's b_i values are integers differing by ≤1; if all equal, absorb as constant; otherwise exactly two adjacent values.

Normalize each nonzero root term to one positive literal indicator R_v (a_v for +1, 1−a_v for −1), absorbing offset into c. Normalize each nonconstant clause's b_i by subtracting minimum, obtaining indicator H_r that its actual selected literal lies in a nonempty proper subset of its three choices. This subset partition always has a SINGLETON side and a two-element side; H_r either singleton selector h or its complement. Thus

    f = c' + Σ_{v active} R_v + Σ_{r active} H_r.

Since full menu contains integer parameter points, c' integer. To be Boolean, the sum of these nonnegative 0/1 features has range at most1 over all actual forest choices. Other terms can be held constant in the constructions below, proving stringent independence restrictions.

## 2. Forest extension facts with prescribed roots

We use only actual source incidence forests; signs arbitrary. All exact root assignments under discussion extend by arbitrary eligible selector per clause unless a specific selector choice required.

A forest of clauses with each arity≥2 is satisfiable with any ONE prescribed root bit per connected component: orient from that root (or choose arbitrary root), each newly encountered clause has at least one fresh child root, choose a literal true if needed; propagate through disjoint child trees. If at most one unary clause in the entire forest, fix its root to satisfy it, then same argument for other arity≥2 clauses, treating unary as already satisfied. Isolated roots free. No conflicts along forest.

For a forest of proper OR3 clauses, arbitrary prescribed values of TWO different roots in same component also extend. Use unique incidence path connecting them; assign other path-root bits arbitrarily. Each clause on this path has two path endpoints and a third off-path root, not another path root (cycle would result). Distinct off-path branches cannot meet or cycle. Set each such third root to make that clause true if needed, then extend each other branch from its already assigned root by one-root extension. If prescribed roots in separate components, do independently. This is crucial for two-clause eligibility combinations.

## 3. At most one active root

Suppose two active roots v,w. Delete both their literal occurrences from every source clause. Remaining incidence graph a forest, each clause arity≥1 because original proper OR3. At most ONE clause can contain both v,w (else Berge 2-cycle), hence at most one unary; all other arity≥2. By first extension fact choose satisfying values of all other variables, and choose a true selector among the surviving literals in every clause. These selectors avoid v,w. Now all four assignments to v,w yield genuine original satisfying forest selector words with OTHER roots and ALL selectors fixed (slacks adjust but they are derived, not additional independent coordinates). The two active root features R_v,R_w vary independently 0/1, other normalized terms constant. Sum range2, impossible. Thus ≤1 active root.

## 4. Active root and clause must share its singleton-side literal

Suppose root v and clause r both active. Unless r contains v as the singleton side of its selector partition, we can select two distinct roots in r NOT equal to v whose selector choices lie on opposite sides of H_r. Indeed if v outside r, pick any one on each side; if v belongs to two-member side, choose its other member and singleton. Set the actual literals of these two roots true.

Delete v's occurrences from entire source, giving forest clauses arity≥2. In r the two chosen roots still present and true, so r satisfied. Remove r while extending those two prescribed roots: since original incidence is forest, components of remaining graph contain at most one of r's roots (a connection between two would cycle with r). Thus the two prescribed choices extend independently by §2 first fact. No other prescribed values needed; satisfy r by its chosen literals. Fix selectors at every clause other than r to a true remaining literal (not v). At r either chosen non-v selector is eligible. Now root v may independently toggle, and r may independently switch between the two chosen sides; all other roots and selectors unchanged. Two normalized feature terms vary independently, impossible.

Therefore if both types active, the root is incident to r and singleton-side selector is exactly that root's occurrence. This uses actual signs only through true literal values, and holds with either side of H_r singleton.

## 5. Active clause pairs and maximum two active clauses

Two active clauses r,t. We can independently switch their H indicators whenever each has an eligible literal on both sides of its partition, simultaneously with fixed root values. Determine when impossible to arrange such root values.

If r,t have disjoint root sets, make all their actual literals true, which is compatible. Remove the two clause nodes. Each remaining incidence-forest component can contain at most ONE root of r and at most ONE root of t (any alternate path between two roots of the same clause would create cycle in original graph). Thus each component has at most two prescribed root values. All its clauses are still proper 3-clauses; §2 second fact extends them. Restore r,t, both fully true.

If r,t share a root v, it is unique (forest). To make H_r switchable, if its singleton-side root is v, require that specified literal of v true, and choose an eligible root on other side. If singleton-side is another root, choose that root true and choose a member of the two-member side DIFFERENT from v true, so no requirement on v. Likewise for t. Requirements on their nonshared roots cannot conflict. Therefore simultaneous selector flexibility can be arranged unless BOTH singleton sides are the shared v with opposite signed literal requirements. In the compatible cases set common v value as needed, select the two eligible roots in each clause, fix other clause-root values arbitrarily. Removing r,t leaves every remaining component with at most one root from each clause, hence at most two distinct prescribed roots (shared v counted once); §2 second fact extends. Restoring r,t, selectors can switch independently on fixed roots.

Whenever simultaneous flexibility arranged, fix every other selector and switch r,t independently between sides. Other terms constant (root terms fixed). Sum range2, impossible. Thus any pair of active clauses MUST intersect in one shared root whose two actual literal signs opposite and which is singleton side of both selector partitions.

If three active clauses pairwise intersect in a source incidence forest, they must all share ONE common root. Proof: first two share v, third intersecting them in different non-v roots yields Berge triangle cycle; if third shares v with one and another root with other, those two clauses share two roots, Berge2-cycle. These are all alternatives. Hence all pairwise shared roots same v. Opposite sign condition for every pair impossible among three binary signs. Thus at most two active clauses. When two, singleton-side occurrence of same shared root with opposite signs is necessary.

## 6. Complete local dictionary and exact remaining cases

The resulting affine Boolean functions on FULL selector forest menu are precisely the following distinct functions (allow duplicates of descriptions):

1. constants 0,1;
2. root literals a_v,1−a_v;
3. actual h_{r,i}, s_{r,i}, and their complements;
4. sums b+b' and complements of such sums, where b is either h or s of an actual occurrence of a root v in one clause, b' is either h or s of an occurrence of the SAME root v with OPPOSITE literal sign in another clause.

Every listed function is genuinely Boolean whenever its own involved source clauses have valid Boolean selectors: h,s lie in {0,1}, h+s=literal truth, so at opposite occurrences their selected h or s bits cannot both1. No dependency on other source clauses is necessary. Constants and root literals obviously local.

Proof of exhaustiveness after §§3–5:
- No active root, no active clause gives constant. One active root only gives root bit/complement. One active clause only gives singleton selector or complement (both sides reachable with all literals true).
- One active root and one active clause: by §4 root v is singleton-side occurrence. Let L its actual signed literal, h its selector bit; s=L−h. Feasible (L,h)=(0,0),(1,0),(1,1) all extend (make other literals true and use forest extension). Root feature R=L or1−L; selector feature H=h or1−h. Examine four choices of R+H: L+h and (1−L)+(1−h) range2, impossible. Other choices give L+1−h=1+s or (1−L)+h=1−s, so after required offset exactly s or complement.
- No active root and two active clauses: by §5 common opposite-literal root, occurrence selector bits h,h' with h+h'≤1. All three allowed patterns (0,0),(1,0),(0,1) extend: choose shared root phase as needed, other literals true, extend forest as above. H,H' either their singleton indicators or complements. Mixed orientations range2; equal orientations yield h+h' or 1−h−h' after offset. Listed sum case.
- One active root and two active clauses: root must equal their common root by §4. Let L its literal truth in first, other has 1−L. Singleton h≤L, h'≤1−L. At L=1, h free0/1 and h'=0; at L=0, h=0 and h' free0/1, all extend. Let H(0),H'(0) denote their singleton indicator/complement baseline, b,b'∈{0,1}. Root feature R=L or1−L. Conditional sum R+H+H' has range of length1 in each root phase; minima R(1)+b' and R(0)+b must be equal for overall range≤1. If R=L, implies b=1,b'=0, yielding after offset L−h+h'=s+h'. If R=1−L, implies b=0,b'=1, yielding h+s'. These are listed and complements of each other because s+s'+h+h'=1.

No other active-feature cases remain. Classification is of affine functions on the FULL independent integer parameter chart, not merely values on a subset of satisfying root words: the menu spans whole real affine chart, so equality on all menu words implies equality of affine readout functions. Coefficients/normalization were justified from actual unit toggles, not assumed integer.

## 7. Adaptive source normal-flat consequence on high-girth OR3

Define finite dictionary D of all listed actual local affine readouts on ANY proper signed OR3 selector chart (even one globally unsatisfiable). Each nonconstant D readout has private selector support in at most TWO clauses; any pure root dependence in it belongs to actual involved clause roots or one root literal. Each readout is provably Boolean on the actual valid local clause word(s) of its own listed scope, irrespective of other clauses. Dictionary size polynomial in source occurrence count: one/constant/selector/slack forms plus O(Σ_v deg(v)^2) opposed occurrence pairs each finite choices. No virtual synthesis is needed to enumerate it, though an algorithm may use only a subset.

Let source Berge girth g. Consider any current bank drawn from D, and a whole normal flat of rank k with 2k<g. Choose k actual independent generator labels. Since each has private support at most2, their union of private clause supports T has size≤2k. Every readout in the complete flat closure is a linear combination of normals of these basis forms, so its private selector supports are contained in T. In D, any extra root dependence belongs to involved clause roots or isolated root literal; thus all readouts depend only on T clauses' actual selector parameters and their roots, plus possible extra isolated roots. Induced complete touched source incidence forest as 2k<g. Full exact Boolean forest selector menu has full integer-affine parameter hull (previous theorem), and every tested D label Boolean on this menu by its own local scope. Hence its true integer projection generate entire actual old projected lattice of the flat, and are actual integer extensions of the global selector chart by arbitrary outside parameters. Integer-affine hull stable exactly, even if actual projected lattice nonprimitive.

Now permit adaptive **affine Boolean virtual-readout synthesis from such local tested menus**. Namely from any rank≤k flat exact simultaneous Boolean projected menu obtain any affine function of that tested profile, verifiably Boolean on all its menu and defined on its actual affine lattice; adjoin it as additional readout. Pull back f to the true selector chart. Its private support lies within touched T; and because full actual forest menu projects into the tested menu, this f is Boolean on the entire full touched forest menu. Classification above applies to this forest (including extra isolated roots) and shows f, as actual affine function, equals one of D. There is no new possible affine readout outside D. Indeed equality of functions on the full forest menu spanning its chart gives identical affine normal/offset globally on the involved independent parameters, and both forms have no support outside that subsystem. Hence after any number of virtual-readout acquisitions of this specified bounded-rank menu type and Boolean lattice-hull scans, the bank stays inside D and chart never changes. Repeated/adaptive synthesis cannot circumvent by accumulating more clauses' private supports, because classification returns ≤2 private clauses each time.

This yields stronger adaptive SOURCE selector chart method obstruction for all ranks k with 2k<g, including high-source-girth NO sources (no global Boolean word). It applies to all affine virtual functions certified from actual local menus, not arbitrary Boolean nonlinear functions or target-derived semantics using higher-order global inference. It does not yet transfer adaptive virtual acquisition through raw native pair-split private directions; prior fixed-material bank obstruction remains the only physical claim here. Signed copies/constants and independent gadget root bits can be treated as simple duplicates/isolated roots at source aggregate chart, but arbitrary augmented physical fibers require separate classification.

## 8. Fixed exhaustive small incidence forests: complete affine function identification

Six predeclared forest cases: one clause; two clauses sharing root with same signs; same with opposite signs; disjoint pair; three-clause chain; three-clause star. Mixed actual signs in controls. For each enumerate every actual source root word and all eligible selector choices, actual independent parameter rows. Select a complete affine basis of rows (exact nonzero modular minor verified; exact rational inverse). Every affine Boolean function on full menu has 0/1 values at the d+1 independent affine basis rows (d=#roots+2#clauses). Enumerate ALL 2^(d+1) such value assignments; solve exact rational coefficients, reject noninteger (unit toggle theorem implies no Boolean function missed; in these controls all candidates integer), verify exact substitution at basis, then test every full actual menu row. Compare exact affine coefficient tuples (not merely values on a subset) to the complete D enumeration for that fixed forest. No variant search or chosen success.

Results (case, independent dimension, actual full menu size, tested value assignments, exact Boolean affine functions = dictionary size, extras/missing):
- single,5,12,64,20,0/0
- shared same sign pair,9,80,1024,36,0/0
- shared opposite pair,9,64,1024,40,0/0
- disjoint pair,10,144,2048,38,0/0
- chain3,13,336,16384,60,0/0
- star3,13,384,16384,60,0/0.

All exact full menu tests complete, no counterexample. Portable replay computes exact rational inverse using BigInt arithmetic, no floating tolerance for affine coefficients. This is finite control for the all-forest analytic classification, not induction from samples.

No new native stock execution, solver lower, high-girth native adaptive claim, or NP inclusion.
