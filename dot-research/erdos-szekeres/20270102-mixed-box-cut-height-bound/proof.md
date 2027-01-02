# Mixed-box count controls a d-cut in two-universal stocks

## Scope

Let S be any finite stage-generic pair-consistent stock with cyclic ordinary roles 0=(a,c),1=(c,d),2=(d,a). Assume role1 has universal loop P, role2 has universal loop Q, and let M count the genuine two-sided boxes whose role1 arc is not P and whose role2 arc is not Q. No restriction on the role0 bank is imposed. All coordinates may be pure strict orders. A counted mixed box must have actual lower/upper witnesses, possibly different, in S.

If an ordinary1 chain of p≥3 roots z_1→...→z_p and an ordinary2 chain of q≥3 roots w_1→...→w_q satisfy
  d(z_p) ≤ d(w_1),
then
  M ≥ min(p−2,q−2).
Equality in the d inequality is permitted only when their shared endpoint is the same root, by stage genericity.

Consequently for every stock with at least two roots there is a strict d-cut with both sides nonempty, low L and high H, such that the local heights satisfy
  g_1(L)≤M+2,  g_2(H)≤M+2.
In particular if there is no counted mixed box, one can choose a cut with both local wrong-color heights at most two. This is weaker than rank-one separated-bank realizability: a height-two cut does not automatically prove J≥n. It avoids assuming absence of raw nonanchor overlap or coherent triangles.

## 1. Two-chain endpoint witness lemma

Suppose U is an ordinary1 chain with first z, last x, length s≥2, and W an ordinary2 chain with first y, last w, length t≥2, with d_x≤d_y. The chains are disjoint or share only their boundary endpoint. Every role1 arc g=(C,D) in the spanning rectangle of U has C≥c_z,D≤d_x. At least s arcs are present and at most one is the universal P, so at least s−1 choices are nonanchor. Likewise the role2 spanning rectangle of W has at least t−1 distinct nonanchor arcs h=(E,A), E≥d_y,A≤a_w. Every pair of these choices has D≤E.

Given those conditions, if z→w is ordinary1 or ordinary2, then each pair of choices g,h extends a true counted mixed box. Indeed the rectangle of role0 with input ≥max(a_z,A) and output ≤min(c_w,C) is nonempty. If z→w ordinary1, a_z>a_w≥A and c_z<c_w, c_z≤C, so z is in that rectangle. If z→w ordinary2, c_w<c_z≤C and a_w>a_z, a_w≥A, so w is in it. Choose an eligible f by positive rank. It overlaps g,h by the chosen bounds, and w is a lower witness (a_w≥A,c_w≥out(f),d_w≥D), z an upper witness (a_z≤in(f),c_z≤C,d_z≤E). Distinct pairs g,h give distinct mixed boxes regardless of which f was selected. Thus a forward endpoint comparison in either of the two colors gives at least (s−1)(t−1) counted mixed boxes. Since d_z<d_w in the present chain setting, the only other possible endpoint comparison is w→z ordinary0.

## 2. Quantitative mixed-box lower bound

For the p,q chains in the theorem, use the nonanchor g arcs in the span of z_1,...,z_{p−1} (at least p−2 choices), and the nonanchor h arcs in the span of w_2,...,w_q (at least q−2). Consider three cross comparisons:

* z_1 and w_q. If forward ordinary1/2, section 1 on these long subchains yields ≥(p−2)(q−2) mixed boxes.
* z_{p−1} and w_q. If forward ordinary1/2, use just the final ordinary1 edge z_{p−1}→z_p and the same long ordinary2 subchain. Their d ranges are separated even when z_p=w_1. Section 1 yields ≥q−2 mixed boxes.
* z_1 and w_2. If forward ordinary1/2, use the long ordinary1 subchain and the first ordinary2 edge w_1→w_2, with separated d ranges. This yields ≥p−2 mixed boxes.

Each alternative already gives the required minimum. Otherwise all three comparisons are reverse ordinary0:
  w_q→z_1,  w_q→z_{p−1},  w_2→z_1.
Choose any f in the role0 spanning rectangle of w_q→z_1: its input ≥a(w_q), output ≤c(z_1), and there are at least two such arcs. For every long-subchain g,h above, all three compatibility inequalities hold. Indeed h.output≤a(w_q)≤f.input and f.output≤c(z_1)≤g.input, while g.output≤d(z_{p−1})<d(w_2)≤h.input.

The root z_{p−1} is a lower witness: its a exceeds a(w_q)≥h.output by the second reverse comparison, its c is at least c(z_1)≥f.output, and its d is at least g.output. The root w_2 is an upper witness: its a is at most a(w_q)≤f.input, its c is strictly below c(z_1)≤g.input by the third reverse comparison, and its d is at most h.input. Thus every such f,g,h is a counted mixed box, totaling at least 2(p−2)(q−2). This final case also yields the minimum. No disjointness of the long-chain spanning rectangles or choice of distinct f across different g,h pairs is necessary.

## 3. Extracting a strict cut

Sweep prefixes in increasing d. If the global ordinary1 height never reaches M+3, choose a cut immediately before the final root; the low height is at most M+2 and the high block is a singleton. Otherwise let x be the first root whose inclusion creates prefix ordinary1 rank M+3. There is a witnessing chain of that length ending at x (the prior prefix has smaller height). Choose the cut immediately *before x*. Its low block has rank≤M+2 and is nonempty (M+3≥3). If the high block had an ordinary2 chain of length at least M+3, its first root would have d at least d_x; it may be x itself. Apply section 2 to the prefix witnessing chain and such a chain truncated to length M+3. It gives M≥M+1 contradiction. Thus the high block's role2 rank is also at most M+2. This argument explicitly permits the shared endpoint, so it does not lose the case of two consecutive-rank jumps at the same d stage.

For M=0 we additionally have the pointwise endpoint restriction: for every cut, every start z of an ordinary1 edge wholly in L and every end w of an ordinary2 edge wholly in H must satisfy w→z ordinary0, by section 1. This stronger structural restriction does not itself imply the rank-one separated class.

## 4. Independent exact replay

Run check.js and compare expected.json. It computes true mixed-box counts by enumerating three bank arcs with the two universal anchors omitted, testing all projection inequalities and separately scanning actual lower/upper witnesses. It checks the quantitative inequality over every ordered pair of low-prefix and high-suffix d limits with the lower limit at most the upper limit, including equality/shared boundary, and finds the promised strict nonempty cut. All local chain heights are recomputed by exact ordinary LIS. Controls comprise actual zero-sum integer GP and pure pair-consistent orders with the prerequisite universals, not arbitrary stocks missing those anchors.
