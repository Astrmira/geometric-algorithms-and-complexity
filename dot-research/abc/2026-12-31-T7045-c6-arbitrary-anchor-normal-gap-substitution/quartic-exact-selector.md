
## Addendum. Exact all-pair normal bank inside the complete actual macro construction

There is an especially simple input W to §2. Choose positive numbers b_1=1,b_2=2 and b_{j+1}≥100 b_j³. At each pair a<h, abbreviate s=b_a+b_h, p=b_a b_h and put
\[
                  w_{ah}=(2s,2sp).
\]
Take local axial labels x_b=b² and transverse coefficients B_b=(b³,b), using b from the selected finite sequence. Then
\[
 x_b^2-w_{ah}\cdot B_b+(s^2+2p)x_b+p^2
                   =(b-b_a)^2(b-b_h)^2 .
\]
It is exactly zero at a,h, and strictly positive on every other local label, so every pair is a genuine strict local lower supporting pair at its own normal. Other local lower pairs at this same parameter may exist and are not excluded.

All these w samples, together with 0, are in strict convex position. Divide both coordinates by 2 and order by increasing high endpoint h, then low endpoint a. Within a high-endpoint block the normal points are on the strict convex parabola y=h_* x(x−h_*) with h_*=b_h, so its successive secant slopes are strictly increasing and lie between h_*² and 3h_*². Between a block with high value h_* and the next with high value H≥100h_*³, its last point has x≤2h_*, y≤2h_*³ while the first point of the next block is (H+1,H(H+1)). The bridge slope lies strictly between H/2 and 3H, by these bounds, hence above 3h_*² and below H². From 0 to the first normal point the slope is b_1 b_2=2; the next block's bridge is larger. Thus the whole chain including 0 has strictly increasing slopes. Every point except 0 is exposed by a functional of the form (a,−1) with a between its neighboring secant slopes (at the final point choose a greater than the final slope); its value is positive because it strictly beats 0. Consequently §2 applies, with W listed in any chosen macro insertion order.

This supplies a simultaneous true physical anchor with k local labels and one distinct partner macro for every one of the \(\binom{k}{2}\) requested local pairs. At each partner choose any local bank with at least one strict lower pair for its anchor support; §1 then realizes a true ordinary Delaunay tetrahedron for each requested anchor pair. The replay checks every strict lower candidate rather than assuming the specified pair is unique, and compares the entire resulting two-plus-two catalogue. The construction uses superlacunary coordinates and still follows a high-endpoint-star order geometrically; it is an exact positive selector control, not the desired nonstar polynomial-saving family.
