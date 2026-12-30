# Sharp physical dimension for bounded-degree rational lifts of guarded planar strip tables

Together with the preceding two-sided-guard obstruction for arbitrary fixed-degree rational maps into R³, the following construction gives a genuine sharp dimension separation. Every finite strict planar strip sign table can be realized by actual **unit balls in R⁴** after one shared degree-two polynomial lift. Consequently the high-incidence guarded tables of that obstruction have minimum physical dimension exactly four within the fixed-bounded-degree rational-lift paradigm (as a family of increasingly large and fine finite tables).

## 1. One common polynomial lift and variable radii

A planar strip can be written as a strict polynomial test \(q(x,y)=(ax+by+c)^2-w^2<0\), with \(L=a^2+b^2>0\), \(w>0\). Suppose a finite stock and finite family of such tests have no zero scores. Choose a common small \(\epsilon>0\) and put
\[
    \Phi_\epsilon(x,y)=
       (\epsilon x,\epsilon y,\epsilon^2(x^2-y^2),
                                   2\epsilon^2xy).
\]
This injective degree-two map is the same for all queries of the finite table. For the given strip choose the physical center
\[
 C^0=\left(-\frac{2\epsilon ca}{L},-\frac{2\epsilon cb}{L},
            -\frac{a^2-b^2}{2L},-\frac{ab}{L}\right)
\]
and squared radius \(R^2=\|C^0\|^2-\frac{2\epsilon^2}{L}(c^2-w^2)\). Because \((C^0_3)^2+(C^0_4)^2=1/4\), this is a genuine positive radius for sufficiently small \(\epsilon\). Direct expansion gives
\[
   \|\Phi_\epsilon(x,y)-C^0\|^2-R^2
       =\frac{2\epsilon^2}{L}q(x,y)
                         +\epsilon^4(x^2+y^2)^2.       \tag{1}
\]
All signs are therefore preserved for sufficiently small common \(\epsilon\), since the table is finite and strict. This uses physical Euclidean balls, not an arbitrary six-coordinate sign representation.

## 2. A common radius, hence real unit balls

The same lift can use radius \(1/2\) exactly. Put
\[
           s=\sqrt{1-\frac{8\epsilon^2}{L}(c^2+w^2)}
\]
and choose the center C with first two coordinates of \(C^0\) and last two coordinates multiplied by s. For sufficiently small common \(\epsilon\), the root is positive and real for every strip. Now
\[
    \|C\|^2-\frac14=\frac{2\epsilon^2}{L}(c^2-w^2).
\]
Writing \(p=(x,y)\) gives the exact identity
\[
\begin{aligned}
 \|\Phi_\epsilon(p)-C\|^2-\tfrac14
 &=\frac{2\epsilon^2}{L}q(p)+\epsilon^4\|p\|^4\\
 &\quad+\frac{\epsilon^2(s-1)}{L}
           \big((a^2-b^2)(x^2-y^2)+4abxy\big).
\end{aligned}                                                \tag{2}
\]
The extra term is \(O(\epsilon^4)\) on the entire finite table, because \(1-s=O(\epsilon^2(c^2+w^2)/L)\), and all strip parameters and stock coordinates are fixed for that table. The strict target signs are again preserved for sufficiently small common \(\epsilon\). Finally multiply all physical coordinates and centers by two, giving unit-radius balls exactly. No common interior point property is asserted.

This is a single lift per whole finite table, not separate lifts per strip. The scale \(\epsilon\) may depend on the table. Equivalently it is the fixed quadratic formula \(\Phi_1\) applied to the uniformly scaled planar input, followed by multiplying physical coordinates by two for unit radius. We make no claim that one unscaled physical map preserves all possible finite input/strip tables with no input scaling.

## 3. Rational coordinates and bit control

If the planar stock coordinates and \(a,b,c,w^2\) all have rational bit length at most B and all signs are strict, then each nonzero \(q(p)/L\) has magnitude at least \(2^{-O(B+1)}\), and all relevant stock norms and parameter ratios have upper bounds \(2^{O(B+1)}\). The constants here are absolute because the number and degree of the rational arithmetic operations is fixed. Thus choosing dyadic \(\epsilon=2^{-C(B+1)}\) with a sufficiently large constant preserves the signs in (1) and (2), even with half of the leading margin reserved. The resulting physical stock has O(B+1)-bit rational coordinates.

For (2), \(s\) need not be rational; approximate it by an O(B+1)-bit dyadic \(\widetilde s\), with error at most \(2^{-C'(B+1)}\). Center coordinate changes and the resulting power changes are bounded by \(2^{O(B+1)}|\widetilde s-s|\), so sufficiently large fixed \(C'\) preserves the remaining strict margins. Hence the actual center coordinates may be rational O(B+1)-bit as well, and the ball radius is the same rational 1/2 (then 1 after scaling). This is uniform across the finite strict table and does not depend on its number of queries.

For the doubly guarded HS rich lines, take the rational small vertical guard displacement and a sufficiently thin rational-width strip about every nonvertical line. The required stock and strip parameters have bit length O(k) for the fixed guard-precision multiplier. Thus the construction has log-bit rational physical coordinates and unit-ball centers for that finite table.

## 4. Physical dimension separation

The preceding obstruction rules out any shared rational map into R³ of any fixed bounded degree for the arbitrarily large symmetric-guard high-richness table family (taking the degree-dependent guard exponent large enough). Padding a hypothetical lower-dimensional rational lift with zero coordinates cannot evade that result. Equations (1)–(2) supply an injective shared degree-two polynomial lift into R⁴ for every member, even with unit radii and log-bit stock/center coordinates. Thus four is the sharp physical dimension *within this bounded-degree rational transfer framework for the guarded high-incidence family*. This says nothing about arbitrary free nonalgebraic placements in R³ or the original unguarded/one-sided HS table under all possible maps. Quantifiers: each fixed degree bound is excluded in R³ by sufficiently fine/large members of the family; no assertion is made about a fixed finite table failing for every unbounded degree.

## Exact independent controls

Three actual rational stocks have 49 base grid points, 98 symmetric guard points and 35 nonvertical strip directions/intercepts, at guard distances \(2^{-30},2^{-90},2^{-180}\) with common lift scales \(2^{-80},2^{-200},2^{-380}\) respectively. Every strip genuinely hits exactly its original on-line base points and misses both guards and every off-line label. The replay checks 15,435 exact variable-radius physical power identities, 15,435 variable-radius strict signs, 15,435 common-radius strict signs after rational center rounding, 15,435 exact unit-ball scaling identities, and 15,435 original strip/guard signs. The 105 algebraic center factors s are bracketed by exact integer square-root/dyadic intervals before choosing the rational lower approximation; no floating sign or near-radius predicate is used. These are positive physical controls supplementing the general formulas.
