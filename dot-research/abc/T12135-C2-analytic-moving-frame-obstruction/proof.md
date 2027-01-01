# C2: analytic moving-frame compactification of degenerate sphere-power spaces

Packet214 excludes any accumulating hard line grid whose actual sphere-power functions lie in ≤5-dimensional subspaces of one fixed finite-dimensional analytic function dictionary. This packet removes the fixed-dictionary hypothesis for arbitrary **one-parameter jointly real-analytic families**, including all orders of planar, spherical, rescaling or complete collapse, and jointly analytic numerator/denominator maps with real poles away from actual labels. The mechanism is an exact finite-anchor analytic moving basis of the sphere-power functions, extending to the potentially totally degenerate parameter value. This is stronger than a particular first-residual graph argument but still does not cover an arbitrary nonanalytic or high-complexity sequence of finite embeddings.

## 1. Analytic moving-frame lemma

Let G be a connected open real source domain (of any fixed dimension), let \(\epsilon\) be a real parameter near zero, and let
\[
                          f_1(\epsilon,p),\ldots,f_r(\epsilon,p)
\]
be jointly real-analytic on a product neighborhood of \(\{0\}\times G\) (or on a fixed connected neighborhood of the compact source chart under consideration). Consider the function span \(V_\epsilon=\operatorname{span}_{\mathbb R}\{f_i(\epsilon,\cdot)\}\). There exist an integer \(0≤s≤r\) and jointly real-analytic functions \(h_1,\ldots,h_s\) defined also at ε=0 on a smaller neighborhood, such that
- the limit functions \(h_1(0,\cdot),\ldots,h_s(0,\cdot)\) are linearly independent real-analytic functions on G;
- for every sufficiently small nonzero ε, their moving versions have the same function span as the original f_i. Thus \(\dim V_\epsilon=s\) there.

This is a statement about a frame of analytic **functions**, not necessarily a fixed finite-dimensional ambient analytic dictionary. The original f_i may depend on ε in arbitrarily high analytic order, may all vanish or be dependent at ε=0, or may become nearly proportional faster than any prescribed finite order. The lemma captures all their finite-order independent directions exactly.

Proof by finite anchor elimination. Among the original functions not identically zero as jointly analytic functions, choose any one \(g(\epsilon,p)\). There is a finite least Taylor order m in ε whose coefficient \(g_m(p)\) is not the identically zero function on connected G; otherwise real analyticity would make g identically zero on the whole connected product chart. Dividing g by \(\epsilon^m\) gives an analytic function h(ε,p) extending to ε=0 with \(h(0,p)=g_m(p)\) not identically zero. The division is genuine analytic divisibility: all lower Taylor coefficient functions vanish identically, so the Taylor expansion in ε near \((0,p)\) has a factor ε^m for every p. The local quotients agree. Since only finitely many functions and a compact chart are needed, all operations below can be restricted to a common small ε-neighborhood and a connected source domain with room.

Choose a fixed anchor \(p_1∈G\) at which \(h(0,p_1)\ne0\). After shrinking ε, the scalar analytic function \(h(\epsilon,p_1)\) never vanishes. For every other original function replace it by the analytic residual
\[
           f_j'(\epsilon,p)
                  = f_j(\epsilon,p)-
                     \frac{f_j(\epsilon,p_1)}{h(\epsilon,p_1)}
                           h(\epsilon,p).
\]
All residuals vanish at p₁ identically in ε. Retain h as the first moving basis member. For every ε≠0 this replacement and the Taylor-power division preserve the span exactly (an elementary invertible change of basis for the surviving functions).

If a residual is jointly nonzero, repeat the same procedure within the residual list: divide one by its least ε-power to get h₂ with nonzero limit, choose a fixed anchor p₂ where that limit is nonzero, eliminate its anchor value from the other residuals. Because all previous residuals vanish at p₁ identically in ε, so does h₂ (including its extension to zero), and the new residuals continue to vanish at p₁. At every stage all current residuals vanish at all previous anchors; their Taylor-power divisions retain this property. Their next nonzero limit cannot be zero everywhere, so a new anchor can always be chosen in G, and is necessarily distinct from previous anchors. After at most r stages the remaining residual functions are identically zero or the list is exhausted. Discard identically zero functions. The s limit functions then have triangular evaluation matrix
\[
              h_j(0,p_i)=0\ (i<j),\qquad h_j(0,p_j)\ne0
\]
at the chosen anchors, hence are independent. In particular by continuity these moving functions remain independent for small ε. Span preservation for ε≠0 at every step proves the result.

If all original f_i were zero the lemma takes s=0. The anchors are fixed real points and the ε-powers are nonnegative integers. No bound on these powers is asserted or needed. On every compact source subdomain the h_j converge to their independent limits in C¹ (indeed in every fixed derivative order) by joint analyticity. This construction remains valid for Puiseux-analytic dependence after a common finite reparametrization \(\epsilon=t^q\) and any analytic curve of parameters through a degeneration point (compose the family with the curve first).

## 2. Narrow strip dimension obstruction with such an analytic moving frame

Use the source m-dimensional strip notation and dense same-query hit/neighbor approximation condition of 214 §3. Suppose at each attempted source size and nonzero \(\epsilon_N\to0\), every genuine query sphere power on actual labels, after a label-dependent multiplication positive on those labels and common to all queries at that stage, is the evaluation of a nonzero function in \(V_{\epsilon_N}\) spanned by the joint analytic label functions of §1 with r≤d+2. The original functions need not be a basis or nonzero at zero; even the entire analytic stock map may collapse to one point or to a lower-dimensional manifold.

By the lemma use the moving basis h_j, s≤r≤d+2, with independent limit functions. For each fixed target hyperplane \(q=(b,c)\) in the open parameter family choose its approximating actual strip queries. Their actual sign-power functions have expansions in this same moving basis. Normalize the coefficient vectors by positive Euclidean norm to one; each is nonzero because the query trace has a strict selected or excluded sign. Extract a subsequence converging to a unit coefficient vector, giving a limiting combination of \(h_j(0,\cdot)\). The combination is a nonzero analytic function in the **same** s-dimensional limit basis, by its independence. Uniform C¹ convergence on compact source chart follows from joint analyticity and convergent coefficients. The source sign-sandwich at the selected label and its two excluded neighboring y labels, for each of the dense rows of the same approximating query, forces both the limiting function and its y derivative to vanish along \(y=b\cdot x+c\), exactly as in 214. The choice of coefficient subsequence may depend on q, but the limit function space does not.

Hence that fixed limit space satisfies the double-hyperplane dimension theorem of 214 §2, so
\[
                         d+2\ge s\ge \binom{m+2}{2}.             \tag{1}
\]
In particular R³ cannot realize the accumulating planar narrow line grid (m=2), even if at each size it uses a different member of any jointly analytic moving family and arbitrarily divergent sphere centers and radii. We did not use the physical tangent-sphere limit, which could lose all nontrivial information if the data collapse; the entire moving span of actual signed powers is renormalized before taking a limit.

## 3. Concrete map classes excluded

For jointly real-analytic maps \(P(\epsilon,x,y)\in\mathbb R^d\) one uses the r=d+2 analytic label functions
\[
                       1,\quad P_1,\ldots,P_d,\quad \sum_j P_j² .
\]
Every true ordinary ball power is a real linear combination, so §2 applies, even if \(P(0,\cdot)\) is planar, cospherical, singular, noninjective or constant. No assumption of convergence of any actual query centers or radii is made.

More generally consider jointly analytic numerator functions \(A_1,\ldots,A_d\) and a jointly analytic denominator D near the parameter and source charts, and the actual physical maps \(P_\epsilon=(A_1/D,\ldots,A_d/D)\) where D is nonzero at all actual labeled sites at the selected ε_N. Multiplying physical ball powers by the positive squared denominator at these labels yields the r=d+2 original analytic label functions
\[
                        D²,\quad DA_1,\ldots,DA_d,\quad \sum_j A_j² .
\]
This is the exact power identity of 214 (4), now with joint analytic functions rather than bounded-degree polynomials. These analytic functions may all vanish identically on the limiting ε=0 chart; the moving-frame lemma still recovers their independent Taylor directions. Poles away from the actual labeled sites are harmless because only the multiplied analytic test values on the labels matter. Different analytic component denominators can be combined into the common denominator product as usual. This includes meromorphic dependence and finite Puiseux reparametrizations.

In either case apply the bound (1) for m=2 to the exact retained hard line bank of 214 §4, whose single-query good-row mesh property is independent of the chosen physical maps. Thus there is no such one-parameter analytic degenerating realization of that accumulating source in R³. It includes as a particular special case graph embeddings \((x,y,g(\epsilon,x,y))\) with analytic graph thickness g(0,x,y)=0: even if the first several normal Taylor terms are exactly spherical/planar and all the information seems to occur in a higher residual, analytic anchor elimination eventually separates every genuine analytic sphere-power feature or shows it absent, then the same six-function obstruction applies.

An analytic multi-parameter map family whose chosen parameters approach their limit along one real-analytic (or finite-Puiseux-analytic) arc is also covered by composing with that arc, but we do not assert that an arbitrary parameter sequence lies on such a path. Nor does arbitrary C∞ dependence imply analytic finite-order separation: genuinely flat features may evade it, and arbitrary finite maps of unbounded complexity remain permitted by the original C2 question.

## 4. Relation to 211–214 and proof's new content

This theorem does not replace the unrestricted bounded-degree rational obstruction 214: that theorem already covered **arbitrary** coefficient sequences of bounded algebraic degree without requiring analytic dependence on one parameter. The new theorem instead excludes genuinely unbounded-degree analytic functional families when they vary analytically with one degeneration parameter; it can capture features such as trigonometric/analytic compositions where no finite fixed function dictionary contains all ε slices. It also strengthens the fixed-map and bounded stable geometry conclusions of 212–213 by directly tracking the full true ball-power feature span through arbitrary analytic degeneration.

The only new proof mechanism is the finite-anchor analytic moving-frame construction and its application to genuine homogeneous ball-power functions, together with the already established double-hyperplane dimension lemma. Neither a generic coefficient-conditioning hypothesis nor any finite-bit bound has been added. The native independent controls use exact bivariate polynomial-in-ε families with multiple high Taylor orders and dependencies, execute the anchor/Taylor elimination literally, and verify exact span equivalence at multiple nonzero ε and independence of the limiting anchors. They do not purport to prove the general analytic identity/divisibility or line lower bound experimentally.
