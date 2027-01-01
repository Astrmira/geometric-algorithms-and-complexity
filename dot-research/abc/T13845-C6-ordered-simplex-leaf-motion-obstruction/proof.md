# C6 — ordered simplex Gale chart, alternating coordinate interleaving, and a true local motion obstruction for a real minimum flip

## 1. Universal actual chart theorem

Let G be a real uniform perfectly balanced rank-r≥2 Gale configuration on N=r+d+1 labels with d≥2 even. Suppose U of size r+1 is a valid minimum-support positive circuit, in the abstract uniform balanced sense defined earlier. Its two occupied fan-cone labels are leaves a,b and its r−1 empty-cone labels form the canonical core C. The exact ordered-core law gives two outside groups A=C_a,B=C_b of size d/2, normalized positive coordinates at the core with a common increasing order in A and precisely opposite in B.

After positive normalization of U to sum to zero and an invertible linear change of coordinates, there is the following canonical projective affine chart:
* The core vectors are the r−1 coordinate axes e_i at infinity.
* Leaf a is (0,...,0,1), a positive finite point at 0.
* Leaf b is (−1,...,−1,−1), a negative finite point at the all-one location.
* EVERY outside vector, after positive scaling to make the absolute last coordinate one and reorienting the negative group for affine display, has coordinates z strictly inside the SAME open ordered standard simplex

      0<z_(r−1)<...<z_2<z_1<1

  with indices in the increasing normalized A-core order. The labels in A have actual homogeneous last sign negative; those in B have sign positive.
* For EVERY coordinate i, the scalar projections of the d outside labels strictly alternate A,B,A,B,... in their increasing z_i order. Including the two leaves, the sequence of actual last-coordinate signs is +,−,+,−,...,+,− from 0 to 1. No two finite coordinates in any one such projection coincide.

Thus this chart is highly constrained even before the remaining higher-dimensional determinant signs are considered. These are necessary statements about actual balanced G and valid U, not a standalone sufficiency condition for arbitrary signed points in that simplex to be balanced.

We also prove that this chart does NOT turn every actual minimum flip into a simple motion of its two leaves. There is an explicit integer rank-three N10 Gale stock with a true ACTUAL minimum-distance neighbor in which no relocation of the two leaf vectors alone can produce its flipped chirotope while all core/outsider vector directions are fixed (positive rescaling allowed). This is a geometric subfamily obstruction, not a claim the new endpoint is nonrealizable.

## 2. Proof of the simplex coordinate and interleaving constraints

Normalize U as h_i with sum h_i=0. Choose the r vectors C together with a as an ordered linear basis (uniformity ensures independent), and use the coordinates making its core h_(c_i)=e_i and h_a=e_r. Then h_b=−sum_(i=1)^r e_i.

For outside x in A=C_a write its positive coefficients as

    x=α h_b + Σ β_i h_(c_i),     α,β_i>0.

Its last coordinate is −α. After positive scaling and reorienting just for display, its finite coordinate is z_i=1−β_i/α. For outside y in B=C_b write

    y=γ h_a + Σ δ_i h_(c_i),    γ,δ_i>0.

Its last coordinate is γ, and finite coordinate is z_i=δ_i/γ.

The displayed formulas already give z_i<1 for A and z_i>0 for B. Balance forces the other strict inequalities. Fix any i and take the hyperplane through the r−1 vectors h_a and all core directions except e_i. Its normal form is first coordinate functional z_i on original homogeneous vectors (i-th entry). The two remaining U vectors e_i and h_b have opposite signs. Every B outsider has i-th entry δ_i>0 and there are exactly d/2 B outsiders. Thus every A outsider must have i-th entry β_i−α<0 by perfect balance of this cocircuit. Hence β_i<α, i.e. its displayed z_i>0. Similarly use the hyperplane through h_b and all core directions except e_i. The functional on homogeneous vectors u is u_i−u_r (it vanishes on h_b and those axes), taking opposite signs on e_i,h_a. Every A outsider has value β_i>0, so every B outsider has δ_i−γ<0. Hence δ_i<γ, i.e. B's displayed z_i<1.

Order core labels so that β_1<...<β_(r−1) in every A row. The reverse δ order in every B row was proved in the earlier exact fan-and-order theorem. Thus z_1>...>z_(r−1) for both groups by the displayed formulas, establishing the common open standard simplex.

Fix i and contract by all other r−2 core axes; the rank-two residual stock consists of axis e_i at infinity and all finite points (z_i,1) with actual orientation signs + or −, including leaves 0 positive and 1 negative. Uniformity forces distinct finite z_i. Rank-two balance implies that their signs alternate in this increasing finite coordinate order. One direct proof is to list the finite positions t_1<...<t_(d+2) and their actual signs σ_j∈{±1}, with infinity sign fixed. For the determinant cocircuit at finite position t_j, divide out its own sign σ_j; the remaining finite sum of determinant signs is Σ_(k<j)σ_k−Σ_(k>j)σ_k, up to one fixed orientation convention, and the infinity contribution is the same constant at every j. Balance makes that total zero. Subtract the equations at adjacent j,j+1: obtain σ_j+σ_(j+1)=0. Since first leaf 0 is positive, the interior sequence is exactly negative A,positive B,negative A,positive B,... and ends at negative leaf 1. This proves the stated coordinate-interleaving theorem in every axis and includes d=2 and r=2.

## 3. One necessary affine-motion test, exact for the single-leaf comparisons

Keep all nonleaf vectors fixed in this chart (positive scaling may vary without affecting any chirotope sign), and consider trying to move ONLY the two leaves to achieve the minimum flip at U. Because the r-bases C∪{a} and C∪{b} are among changed signs, each moved leaf's nonzero last-coordinate sign must reverse. Therefore after projective display a becomes some negative-orientation finite point p and b becomes some positive-orientation finite point q.

Every other changed r-basis is wholly in U. In particular for each basis containing a and r−1 FIXED nonleaf labels, except the all-core set, its sign must stay unchanged. In the affine chart those r−1 fixed labels define a genuine affine hyperplane, not infinity, by uniformity. Its linear determinant with a finite point is an affine form f(z) with f(0) nonzero. Since the leaf's homogeneous orientation sign reverses, keeping that original determinant sign requires the new p to lie strictly on the OPPOSITE side of f=0 from 0. This requirement is independent of the new position of b, because b is not in the selected basis. All such comparisons impose linear open affine inequalities.

Orient each form as f(z)=n·z−c with c>0, since old a is 0 and must lie on negative side. Then p must satisfy n·p>c for every relevant hyperplane. The exact feasibility of these comparisons alone is equivalent to existence of a direction vector v with n·v>0 for every such normal: necessity follows by v=p; conversely scale any strictly feasible v by a sufficiently large positive scalar. Thus the single-leaf comparison subproblem reduces to a strict homogeneous linear cone (with usual Gordan positive-dependence dual certificate). This is an exact test of that subset of comparisons; even when it passes, other comparisons containing BOTH moved leaves remain to be satisfied. A symmetric test for leaf b starts at all-ones, uses displacement p−1 after orienting forms negative at that old leaf. In particular any infeasibility of either strict cone is a conclusive obstruction to all motion changing only the two leaves.

Because each coordinate hyperplane through one coordinate-less core prefix and an outsider has 0 on its lower side, the new a's projective p_i must exceed all such outsider coordinate values, hence all p_i>0. In rank three this allows the exact comparison cone to be written with d_x=1,d_y=t>0, each oriented normal requiring n_x+n_y t>0, i.e. an interval constraint on t.

## 4. Explicit actual local impossibility with real endpoint

Take rank-three integer rows labeled 0 through 9 as follows:

    0: ( 229, 397, 500)
    1: ( -29,-119,-500)
    2: (   0,   0,   1)
    3: (-167,-359,-500)
    4: (   1,   0,   0)
    5: ( 152, 226, 500)
    6: (  -1,  -1,  -1)
    7: ( 109, 277, 500)
    8: (   0,   1,   0)
    9: (-147,-254,-500).

These have a strictly positive zero-sum relation with weights (1,1,200,1,53,1,200,1,32,1). The checker verifies all 120 nonzero rank-three determinants and every one of 45 pair cocircuit balances. Hence this is an actual real Gale stock of a GP neighborly dimension-six polytope on N10 labels. In particular source existence does not rely on nonrealizable abstract input.

Use U={2,4,6,8}, core C={4,8}, leaves a=2,b=6; U vectors already sum zero. All finite outside labels lie in chart 0<z_x<z_y<1, with signs negative A={1,3,9}, positive B={0,5,7}. The ordered-core theorem gives validity, and the complete exact checker also directly verifies the changed triple sign support against an actual target.

Suppose the minimum flip could be achieved by changing only leaf vectors 2,6 while all other vector directions remain fixed positively. The orientation of a must reverse, so its projective display is some p=(X,Y) with negative last sign. As shown in Section 3, the unchanged bases containing a and a core vector plus an outside label force X>0,Y>0. Its unchanged comparison with outside pair {1,7} forces it to be on the opposite side of their affine line from 0. That line passes through (29/500,119/500) and (109/500,277/500); its opposite-side inequality is exactly

     −158 X + 80 Y > 4938/500.

Likewise pair {0,9} has finite positions (229/500,397/500) and (147/500,254/500), imposing

      143 X − 82 Y > 193/500.

The constants are strictly positive, so both forms are correctly oriented opposite to the original leaf a=0. Multiply first inequality by 82 and second by 80, add:

     −1516 X > (82·4938+80·193)/500 > 0.

This contradicts X>0. These comparisons do not mention leaf b, so arbitrary simultaneous repositioning of b cannot repair them. There is no permitted fixed-nonleaf two-leaf-only motion or even endpoint of that restricted shape for this explicit stock. The obstruction permits arbitrary new leaf directions, not just movement along the old diagonal or a bounded displacement.

However the requested flipped chirotope itself DOES have an actual real endpoint. We supply in seed.json an explicit rational inscribed dimension-six target: record id 1 of Moritz Firsching's actual complete N10,d6 corpus, relabeled by (6,9,5,1,8,7,4,3,0,2) in the fixed source labels. The checker reconstructs its rank-three Gale kernel and verifies all actual sphere equations, positive affine weights, GP and perfect balance, and every one of its Gale triple comparisons against the small integer stock above. After a common sign alignment the EXACT four changed triples are

       {2,4,6}, {2,4,8}, {2,6,8}, {4,6,8},

with no other changes. It also reconstructs actual affine primal neighborly coordinate stocks from both Gale kernels and independently verifies the four-basis primal star difference on center L=complement U. Thus this is a real-to-real minimum move which cannot be achieved by the simple two-leaf local Gale operation on the displayed starting coordinates. Realizability of the flipped endpoint is not disproved; the restricted coordinate-motion architecture is.

## 5. Provenance and replay

Run node check.js seed.json. The integer source bank is explicit above; its small coordinates were obtained by rational rounding the exact chart of source record id 24 while retaining its full Gale chirotope, but the proof uses the displayed integers directly, so no rounding assumption is needed. The actual endpoint target coordinates are adapted from upstream Apache-2.0 source mo271/polytope-data/inscribe/neighborly/neighborly10_6inscribed.txt, Git blob 5fef1cfc387a534138ecfdd3da4395e49687375e, record id 1 with the given relabeling and positive homogeneous denominator clearing. Include the upstream license.

The checker supplies exact determinant, facet, rank-two support, integer affine-kernel, and linear infeasibility controls. The chart constraints are separately proven analytically in all ranks. This is not a universal real-flip theorem or a counterexample to the ambitious realizability-homogeneous-component conjecture: both endpoints here are real. It pinpoints a simple tempting geometric transformation which cannot realize every known real valid flip.
