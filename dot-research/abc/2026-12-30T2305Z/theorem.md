# Universal high-aspect zero-margin ellipses on finite-bit point stocks have linear primal nets

This strengthens the original C4 finite-precision affine upper and does not require any scale law. For every B≥1 and finite stock of rational planar points whose coordinate numerators and denominators have at most B binary bits, the subfamily of **all actual axis-parallel ellipses of either axis direction and aspect ratio ≥2^{C(B+1)}** has primal strong-net cost O(R), where C and the net constant are absolute. Query areas, axes and centers are arbitrary real legal values and zero-margin open or closed tests are allowed. In particular a given stock's extremely elongated ellipse traces, at any actual physical scale, reduce to a bounded number of standard linear-net range classes. There is no claim that the aspect threshold is stock-independent or that arbitrary unbounded-precision stocks have linear nets.

The proof uses two already verified exact stock-snap mechanisms (three-interval row/column tails and flat-ellipse disk snapping), and adds a third: a parabolic lift with a finite rational rank-stabilization argument, retaining all true boundary ties.

## 1. Uniform projection bound for the parabolic lift

Put D=2^B and for each site p=(x,y) use the homogeneous row
   w_p=(x,y,y²,1) ∈ R⁴.
Every row has Euclidean norm at most 3D². For any independent subset of k≤4 rows, viewed as a k×4 matrix W, the smallest nonzero singular value is bounded below by 2^{−18B−6}. In fact multiply each row by the product of its x denominator and the square of its y denominator, at most 2^{3B}, to clear all entries integrally. A nonzero k×k minor hence has magnitude at least 2^{−3Bk}≥2^{−12B}. The entries have magnitude≤D², so the operator norm of that square minor is at most 4D²; its smallest singular value is at least determinant magnitude divided by (4D²)^{k−1}, giving the lower bound. Since WW^T contains the corresponding square minor times its transpose plus a positive semidefinite extra matrix, the same bound applies to the row matrix.

Consequently, with H=2^{22(B+1)}, if U is spanned by rows for which |l⋅w|≤τ, the orthogonal projection P_U l onto U satisfies
   ||P_U l||≤Hτ,       |(P_U l)⋅w_p|≤Hτ for every stock row.
Indeed choose an independent basis of at most four, use the singular value bound and ||W l||≤2τ for that basis, then bound row evaluations by 3D²||P_U l||; the choice of H covers both with slack. No assumption on general position or l's magnitude is needed.

## 2. Exact sign snapping with all uncertain incidences retained on one parabola

Consider a trace defined by an actual horizontal-major ellipse after multiplying its equation by its minor-axis square:
   f(p)=l⋅w_p+r x² <0 (or ≤0),
   l=(C,F,1,E),  r=(b/a)²>0, C=−2rh, F=−2v.             (3)
Suppose |C|≥K_lo>0 and set ε₀=rD². We require it so small that
   H(4H)^4 ε₀ < min(1,K_lo)/2.                            (4)

For j=0,...,4 let τ_j=(4H)^j ε₀ and U_j be the span of stock rows with |l⋅w|≤τ_j. The subspaces are nested. None has dimension four: if so projection onto one of them would give l itself bounded in norm by Hτ_j<1/2, contradicting its third coefficient one. Thus among these five levels there are j,j+1 with equal subspace. Take this U=U_j=U_{j+1} and project l to its orthogonal complement:
   l₀=l−P_U l.
All rows with |l⋅w|≤τ_{j+1} vanish exactly against l₀. Every stock site with l₀⋅w≠0 therefore has |l⋅w|>τ_{j+1}. Its actual sign in (3) and its sign l₀⋅w are the same as l⋅w, since the original perturbation ≤ε₀ and the projection changes each evaluation by at most Hτ_j=τ_{j+1}/4. In particular these off-tie signs are strict regardless of open/closed convention. Equation (4) ensures l₀=(C₀,F₀,A₀,E₀) with |C₀|≥K_lo/2>0 and A₀≥1/2>0.

The actual tie set l₀⋅w=0 lies on the genuine parabola
   x=−(A₀ y²+F₀ y+E₀)/C₀.
On this parabola the original physical residual (3) is an exact polynomial of degree four in y: it is r times the square of the displayed quadratic, plus the evaluation of (l−l₀) on the homogeneous row, whose degree is at most two. Its leading coefficient r(A₀/C₀)² is strictly positive. Therefore the selected ties, in increasing y order, form at most two contiguous intervals. For closed sign, each bounded component with interior needs two boundary roots counted with multiplicity, and each isolated root component has even multiplicity at least two. For open sign a shared endpoint between negative components consumes a root of multiplicity at least two, while other endpoints each consume at least one. The positive-leading quartic is eventually positive on both tails, so in either convention at most two such components fit in degree four. Since x is a function of y, distinct tie sites have distinct y values. This conclusion includes multiple roots and exact boundary sites.

For each nonempty selected interval of tie sites choose a real open interval (u,v) containing exactly that block, with endpoints in gaps of the finite tie ordering. The polynomial (y−u)(y−v) selects that block by its strict negative sign and is a linear functional in the existing lifted coordinates (x,y,y²,1). Perturb the snapped functional l₀ by a sufficiently small positive multiple of this polynomial. The finite strict off-tie signs persist, and on ties it selects exactly the chosen block, all strictly. If there are no selected tie sites, simply perturb by a small positive constant. Consequently the entire original, actual trace (open or closed) equals the union of at most two **open halfspace traces** on the lifted stock (x,y,y²)∈R³. No approximating ellipse or dropped tie site was used. The perturbation is only for the representing halfspaces; the original signs are preserved exactly.

The classical linear strong epsilon-net theorem for halfspaces in R³ now gives a single O(R) net for every heavy trace satisfying (3)–(4): its two pieces share the same lifted stock, and any heavy union has a constituent of size at least n/(2R). Cite the primary halfspace-net proof collection Har-Peled, Kaplan, Sharir and Smorodinsky, *Epsilon-Nets for Halfspaces Revisited*, arXiv:1410.3154, or the source monograph's established halfspace theorem. The lifted points are distinct because x,y are retained, so the chosen lifted sites correspond to original stock sites.

## 3. All extremely large aspect ellipses fall into one of the linear-net cases

Take a major-horizontal ellipse of aspect L=a/b≥2^{100(B+1)}, r=L^{-2}, and let K=b²/a. Use the physical stock bounds δ=2^{−2B} for distinct coordinate gaps and η_disk=2^{−16(B+1)} for the exact flat-ellipse snapping lemma. Put
   K_lo=δ²/(16D),    K_hi=2D²/η_disk.
These stock-wide constants suffice for all queries, independently of the axes:

* If K≤K_lo, then 4D K+5rD²<δ², so the original stock-tail theorem shows the exact trace is ≤3 intervals in the (y,x)-lex stock order. One O(R) evenly spaced original point net hits all heavy queries of this case.
* If K≥K_hi, the exact flat-ellipse disk snapping theorem applies to every nontrivial trace. One O(R) disk net hits all heavy queries of this case.
* Otherwise K is intermediate. Since b=K L≥K_lo L is extraordinarily large in terms of D and η_disk, both axes are huge: in particular b≥4sqrt(2)D and b≥2D²/η_disk. If the original ellipse trace is nontrivial, some stock point lies outside; the scaled norm of its center gives sqrt((h/a)²+(v/b)²)≥1−sqrt(2)D/b≥3/4. If |h|<a/2, this forces |v|/b≥sqrt(5)/4>1/2. In (3) the full linear gradient (C,F) then has magnitude≥|F|=2|v|≥b, whereas its full quadratic contribution has magnitude≤2D². Dividing by the gradient norm puts this actual trace in the previous disk snapping regime, and the same disk net suffices.
* In the remaining intermediate case |h|≥a/2, the coefficient |C|=2r|h|≥r a=K≥K_lo. The perturbation ε₀=rD² and H=2^{22(B+1)} satisfy (4) with ample slack by L≥2^{100(B+1)} (the right hand conditioning cost is at most of order 2^{115B+O(1)}, the perturbation at most 2^{−198B−200}). Hence the new parabolic rank-snap theorem represents these actual traces as unions of at most two lifted halfspace ranges, and its one O(R) net covers this case.

Empty and full traces are trivial in any of these classes. Combining the three nets (lex, disk, parabolic lift) gives O(R) for every horizontal-major high-aspect ellipse. Repeat with axes exchanged for vertical-major shapes (the disk net is shared), keeping the number of classes constant. This proves the stated theorem for arbitrary scales and aspect ratios, without a shape law.

In the previous affine finite-bit bound it now suffices to process only central |s|≤O(B) scale bins; every more elongated ellipse already belongs to these linear-net classes, even if its tip radius is intermediate and common scale c is extremely large. The upper order remains O_λ(R[1+ln(1+min(B,R))]) by the earlier shared-bin repair, but the structural reduction is substantially stronger and also applies to arbitrary ratio palettes and area laws at high aspect. This result does not make the bound uniform as B→∞, nor settle the unrestricted zero-margin C4 question.

## 4. Exact physical controls with genuine two-component tie traces

The companion pure Fraction verifier uses actual ellipses with aspect 2^{900}, intermediate K, 39 rational stock sites including a full parabolic tie set and off-parabola rows. It computes every physical squared-distance sign, independently evaluates the exact expanded equation, finds a stable rank and its exact orthogonal projection by rational Gaussian elimination, and explicitly constructs the representing perturbed halfspaces and compares their full union trace. There is an actual two-component tie family: K=1/2+(5/2)r, h=a+4r, v=0, stock x=y², yields leading tie polynomial r(y⁴−5y²+4)+O(r²), so selected ties near y=±3/2 are separated by genuine excluded ties around zero. This is not a pretend polynomial approximation: exact ellipse signs and exact lifted-plane union signs are verified. Across 122 actual open/closed tests, all 4758 physical ellipse signs and 4875 representing halfspace signs are exact, including stabilized row ranks 0,1,2,3 and three two-interval tie selections. The maximum actual tie count is 13. No floating numerical geometric test is used.
