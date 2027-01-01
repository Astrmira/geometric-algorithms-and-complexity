# A4 — quadratic coefficient-one dual support barrier by coarse-line subdivision

This strengthens A4-canonical-dual-quadratic-support. Same strictly convex m-vertex polygon, simple chord crossings, K₂ eligible core after zero singleton ears, and canonical obstruction λ_C≥0 with alternating opposite sums equal. Its cap-linear representation is f=c+Σ J_e1_{H_e}, J_e>0, with active long chords exactly the nonzero jumps. The previous proof showed that on a smallest-cardinality generic continuous counterexample the active graph on the m original vertices has minimum degree at least 2 (hence A≥m), where A denotes the number of active chords.

Let X₁ count strict inner crossings of one active and one inactive long chord, and X₂ count those of two active long chords. Put I=X₁+2X₂. Let s denote the number of strictly positive eligible fine cells of f. We prove independently of minimality that

                  s ≥ 1+(A−m)/3+2X₂/3+X₁/2
                    = 1+(A−m)/3+I/2−X₂/3.                 (1)

Consequently every canonical obstruction at a smallest generic counterexample with m≥11 has

                  s ≥ 1+m(m−17/3).                          (2)

This has leading coefficient one in the quadratic lower bound, enhancing the earlier m(m−5)/4+2. A smaller all-m bound from (1) under the minimum-degree premise is s≥1+2m(m−5)/3. These are structural lower bounds on the support of a dual obstruction, not existence or nonexistence of such an obstruction.

## 1. Coarse zones and fine subdivision

Draw solely the A active retained chord segments inside K₂, a genuine convex polygon with m sides. All retained segments have two distinct endpoints in the strict interiors of the corresponding two ear sides; these 2A endpoints are all distinct. Inner crossings of active segments are simple. The resulting coarse arrangement has exactly 1+A+X₂ open cells (insert segments consecutively), and its vertices consist of the m original corners of K₂, 2A active segment endpoints, and X₂ active-active crossings. The function f is constant and nonnegative on each open coarse cell, since the fine cells cover it except a finite union of inactive lines.

The closures of two different zero-valued coarse cells cannot share any of these coarse vertices. At an inner active-active crossing, the values of the four cells, sorted according to their side bits with respect to the two positive-indicator jumps J_e,J_g, are u,u+J_e,u+J_g,u+J_e+J_g; u≥0, so at most one is zero. At an active endpoint on the K₂ boundary the two cells differ by a strictly positive jump, so at most one is zero. Each K₂ corner belongs to one coarse cell. A nonempty bounded open convex polygonal cell has at least three distinct corners. Thus if z coarse cells have value zero, 3z≤X₂+2A+m. The number p of positive coarse cells satisfies

                 p=(1+A+X₂)−z ≥1+(A−m)/3+2X₂/3.             (3)

When an inactive chord crosses an active chord inside K₂, the high side of that active chord is a positive coarse cell, and the inactive line enters that positive coarse cell at the crossing point. Associate each of the X₁ crossings with one such segment of the inactive line inside its positive coarse cell. A segment can be charged only at its two endpoints, at most twice. Thus there are at least X₁/2 distinct pairs (inactive line, positive coarse cell which it crosses). Every such line splits the interior of that convex cell. Inserting these lines into each coarse cell partitions it into at least one plus the number of distinct lines crossing its interior. All resulting fine cells are positive. Consequently s≥p+X₁/2; this proves (1). No graph dual edge inequality or generic integer weighting is needed.

In fact (1) deliberately ignores every inactive-inactive intersection in a positive coarse cell, each of which produces another fine cell. The exact full count is the sum over positive coarse cells of one, the number of inactive lines crossing their interiors, and the number of inactive-inactive crossings in their interiors. In particular this ignored term is always available for future improvements.

## 2. Short-arc incidence budget

For active chord e let l_e be the strict number of intermediate original vertices on its shorter cyclic boundary arc (ties choose either), 2≤l_e≤floor(m/2)−1. It has precisely l_e(m−2−l_e)−2 inner crossings by the earlier combinatorial count (alternating endpoints, subtract the two endpoint ear crossings). Summing over active chords gives

             I=A(2m−10)+E,
             E=Σ_e(l_e−2)(m−4−l_e)
               ≥(m/2−3) Σ_e(l_e−2).                         (4)

For every active-active crossing of e,g, one endpoint of g belongs to the strict short arc of e and one endpoint of e belongs to the strict short arc of g. Counting these ordered incidences implies, with d(v) the active degree at the original vertex v,

             2X₂ ≤ Σ_{e active} Σ_{v on strict short arc of e} d(v).   (5)

The bound need not be equality; some noncrossing incident edges may also be counted.

Assume now the minimum active degree condition from the smallest-counterexample argument. Write b=A−m≥0, d(v)=2+ε_v where ε_v≥0 and Σ_v ε_v=2b. Each inner sum over a strict short arc is ≤2l_e+2b. Thus

              X₂ ≤ Σ_e l_e + b A
                 = 2A+Σ_e(l_e−2)+b A.                      (6)

Substitute (4),(6) into (1). Since (m/2−3)/2≥1/3 for m≥8, the nonnegative extra-length term can be omitted. This gives

              s ≥ 1+b/3+A(m−17/3−b/3).                     (7)

If b≤m/2 and m≥11, the difference of the right-hand side from its value at b=0 is b(2m−16−b)/3≥0. If b≥m/2, then (1) alone, using X₂≤I/2 and (4), gives s≥1+b/3+I/3≥1+m(m−5)>1+m(m−17/3). Combining the two cases proves (2). The same use of I≥A(2m−10) establishes s≥1+2m(m−5)/3 for all m in scope. All claims are inequalities over real λ, with integral s interpreted by taking the ceiling on right-hand sides if needed.

## 3. Exact native controls

verify.py reconstructs the literal 13-stock full cell arrangement and groups its eligible cells by the exact sign vector of chosen active long chords. This gives the coarse arrangement without any approximate clipping. In 57 active-subset banks (51 with all original active degrees ≥2, including all cyclic length-3/4/5/6 edge sets), it chooses positive oriented integer weights and subtracts their minimum coarse value to create actual zero-valued cells. These are nonnegative synthetic potentials, not alleged obstructions. It checks 8359 coarse cells, 10253 coarse vertices, 62 zero coarse cells with 283 exact zero-vertex incidences, 13702 mixed crossing charges, 15148 inactive-line/positive-cell segments and 34805 positive fine cells. All zero-cell corner lower bounds, no coincident zero coarse vertices, the at-most-two segment endpoint charge, (1) and both derived lower bounds pass. It separately counts 16743 short-arc degree incidences and checks (4)–(6). Geometry signs and intersections are exact integer determinants and Fractions, and the complete real positive fractional stock is included unchanged. Universal conclusions come from the proof; the controls are scoped to these explicit stocks.
