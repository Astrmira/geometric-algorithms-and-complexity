# Uniform linear envelope for every finite all-pairs stationary-resultant bank

## 1. The new finite theorem

A labelled bank consists of \(N\) real cubic-or-lower polynomials \(p_i(x)\) and arbitrary real scalar rates \(R_i\), represented by \(z_i=(A_i,B_i,C_i,D_i,R_i)\in\mathbb R^5\), with \(p_i(x)=A_i x^3+B_i x^2+C_i x+D_i\). Set \(g_i=p_i'+R_i\).

Assume that for every pair with different cubic coefficient \(A_i\ne A_j\), the two polynomials \(p_i-p_j\) and \(g_i-g_j\) share a root, which may be *complex*, repeated, or an outside real root. No smooth parameter family, general position, rationality, or fixed algebraic support of the given bank is required. Then there is a universal finite constant \(C\), independent of \(N\) and all coefficients and rates, for which the number of maximal open strict winner runs of the whole-axis lower envelope satisfies
\[
 L\le C N .                                                \tag{1}
\]
The same applies to upper envelopes by sign reversal. In particular using such a bank as the stationary midpoint bank gives at most \(CN\) bounded common-shift retained-donor forward equal-width marks, since every mark has its own distinct strict midpoint run. This resolves the proposed tactic of enforcing stationarity automatically for every coefficient pair, even for arbitrary finite exceptional banks, rather than only smooth all-pair families.

It is not an upper bound for banks where only actual selected switches are stationary. Those banks can have other, unconstrained pair comparisons, and in particular the previously exhibited stationary comparison graphs contain \(K_{3,3}\) minors. The all-pairs hypothesis is essential to the present argument.

The proof has three parts: a bounded-degree closure of a finite bank converts the pairwise algebraic condition to a uniformly bounded-complexity semialgebraic set; every smooth dimension-at-least-two piece of that set is structurally restricted; a fixed-complexity one-dimensional piece has a linear envelope by monotonic movement of its finitely many critical branches. A uniform finite semialgebraic decomposition gives (1).

## 2. Bounded-degree pairwise algebraic closure

Let \(\mathcal R(z,w)\) be the determinant of the nominal degree-three/degree-two Sylvester matrix of \(p_z-p_w\) and \(g_z-g_w\). It is a polynomial in their coefficient differences of total degree at most five, hence of degree at most five in either point separately. For \(A_z\ne A_w\), their actual degrees are three and two, and the determinant vanishes exactly when they have a common finite complex root. For \(A_z=A_w\), both nominal leading coefficients vanish and the determinant is zero automatically (the first column of the Sylvester matrix is zero). Thus by the hypothesis
\[
 \mathcal R(z_i,z_j)=0\quad\hbox{for all }i,j.              \tag{2}
\]

Let \(I\) be the real vector space of all polynomials of total degree at most five in five variables that vanish at every stock point. Choose a basis, with at most \(\binom{10}{5}=252\) elements, and let \(Z\subset\mathbb R^5\) be their common real zero set. It contains the entire bank and has uniformly bounded semialgebraic description complexity, irrespective of the coefficients and \(N\).

For each stock point \(z_j\), the polynomial \(\mathcal R(\cdot,z_j)\) belongs to \(I\), so \(\mathcal R(z,z_j)=0\) for every \(z\in Z\). Now fix \(z\in Z\). The polynomial \(\mathcal R(z,\cdot)\) belongs to \(I\) by this last statement, hence it vanishes at every \(w\in Z\). We obtain
\[
                    \mathcal R(Z,Z)=0.                    \tag{3}
\]
This second use of the same degree-bounded closure is important: merely intersecting a few hypersurfaces from selected stock labels would not itself give (3).

## 3. Tangent classification allowing complex stationary roots

Write a polynomial-plus-rate vector as \(z=(p,c)\). For a finite scalar \(\tau\in\mathbb C\), define the complex three-space
\[
 L_\tau^\mathbb C=\{z:p(\tau)=p'(\tau)+c=0\}.
\]
For real \(\tau\) let \(L_\tau\) denote its real part. Another real two-space is
\[
 T_r=\{(p,c):p(x)=a(x-r)^3+(c/2)(x-r),\quad a,c\in\mathbb R\},
                  \qquad r\in\mathbb R.                   \tag{4}
\]
Every pair difference within either \(L_\tau\) or \(T_r\) has a common polynomial root at the specified real time (for \(T_r\), this is a root of \(p\), not necessarily of \(p'+c\)). Therefore each such affine comparison family has quadratic-difference envelope complexity on either half-axis after division by that common factor.

We require a precise linear classification: if a real linear subspace \(T\subset\mathbb R^5\), \(\dim T\ge2\), contains a nonzero-leading direction, and the nominal stationary resultant vanishes on \(T\), then either \(T\subset L_\tau\) for a unique real \(\tau\), or \(T=T_r\) for a unique real \(r\). This is the complex-root extension of the earlier smooth all-pairs middle-root lemma.

The polynomial resultant vanishing identically on \(T\) also vanishes on its complexification \(T^\mathbb C\), because a complex polynomial vanishes identically if it vanishes at every real coordinate in a real linear basis. Every vector in \(T^\mathbb C\) with nonzero leading coefficient then has a common finite complex root of \(p,p'+c\).

For \(x\in\mathbb C\), let \(E_x:T^\mathbb C\to\mathbb C^2\) evaluate these two polynomials. If its generic rank is two, with no rank-zero time, the incidence dimension rules out covering the open set of nonzero-leading vectors. Off the finite zeros of a nonzero polynomial minor, solve two coordinates in terms of the remaining \(\dim T-2\) complex coordinates and one complex parameter \(x\). The projection to \(T^\mathbb C\) has real measure zero, as a countable union of locally Lipschitz images of real dimension \(2\dim T-2\). At finitely many rank-one exceptional times the kernels themselves have codimension one over \(\mathbb C\). Thus a rank-zero time \(\tau\in\mathbb C\) exists, with \(T^\mathbb C\subset L_\tau^\mathbb C\). If \(\tau\ne\bar\tau\), the real nature of \(T\) also gives inclusion in \(L_{\bar\tau}^\mathbb C\), impossible: for distinct scalars \(s,t\) the intersection \(L_s^\mathbb C\cap L_t^\mathbb C\) is one-dimensional. Indeed \(p=(x-s)(x-t)(a x+b)\), and equality of its derivatives at \(s,t\) gives \(2b=-a(s+t)\); the rate is uniquely determined. Hence \(\tau\) is real and unique for dimension at least two.

If \(\operatorname{rank} E_x\le1\) everywhere, the vanishing of the pair evaluation determinants gives
\[
 p(q'+c_q)-q(p'+c_p)\equiv0\quad\hbox{on }T.
\]
The rate-zero subspace has dimension at most one by the Wronskian identity. If all rates were zero, this would contradict \(\dim T\ge2\). Thus \(\dim T=2\). Let \(q\) span the rate-zero direction and let \(p\) have nonzero rate \(c\). Then \((p/q)'=-c/q\). The presence of a cubic direction forces \(q\) to have degree three: if \(\deg q<3\), \(p\) has degree three and \(q p'-p q'\) has degree \(\deg q+2\), impossible for \(-c q\). A derivative of a rational function has zero simple-pole coefficient at every complex finite pole, so \(q\) cannot have any simple root. A cubic with no simple complex root is a triple root, \(q=a(x-r)^3\) with real \(r\). Integrating gives \(p=kq+(c/2)(x-r)\), so the space is exactly (4). Its \(r\) is unique, for example from the quadratic/leading ratio of any nonzero-leading vector.

The two types are disjoint: a common root of all rate-zero triple-root polynomials in (4) would have to be \(r\), where the stationary value of \(((x-r)/2,1)\) is \(3/2\ne0\). This completes the classification without any real-root or middle-root restriction.

## 4. Integrability on smooth higher-dimensional pieces

Consider a connected real analytic embedded manifold \(S\subset Z\) of dimension at least two. On the open regular region \(U=\{dA\ne0\}\), every vector of \(T_zS\) is a tangent chord limit. By (3), homogeneity and continuity of the resultant determinant, it vanishes on this linear tangent space. The preceding classification applies.

The type of tangent space is locally constant on \(U\). The common-root type is closed relative to \(U\): for a convergent sequence of tangent spaces choose a continuous tangent vector of nonzero leading coefficient near the limiting point; its coefficients remain bounded and leading coefficient bounded away from zero, so the common roots remain bounded. A subsequential root limit gives inclusion of the limit tangent space in the corresponding common kernel. The rank-one type is also closed relative to \(U\): if \(T_{r_n}\) converges and \(|r_n|\to\infty\), every bounded-norm vector in \(T_{r_n}\) has \(B=-3r_n A\), so \(A\to0\), and the limit tangent space would have identically zero leading-coordinate differential, contrary to the definition of \(U\). Thus \(r_n\) stays bounded along a subsequence, and the limit is \(T_r\). Since these types are disjoint and exhaust \(U\), each is relatively open as well.

In the rank-one region, the function \(r(z)\) is \(C^1\) (indeed it is the ratio \(-dB/(3dA)\) evaluated on any local \(C^1\) tangent vector field with nonzero \(dA\)). The tangent equations of (4) are
\[
 dB=-3r\,dA,\qquad dC=3r^2\,dA+\tfrac12 dR,\qquad
 dD=-r^3\,dA-\tfrac r2 dR.
\]
Exterior derivatives of the first and third equations give \(dr\wedge dA=0\) and \(dr\wedge dR=0\). The forms \(dA,dR\) are independent on the two-dimensional tangent space \(T_r\). Therefore \(dr=0\), so this region is locally an affine translate of one fixed \(T_r\).

In the common-root region, \(\tau(z)\) is locally \(C^1\) by the same root-bound/implicit-function argument as in the earlier theorem: uniqueness gives continuity using a locally nonzero-leading tangent vector, and at a common root some tangent polynomial has nonzero first or second derivative since otherwise every tangent vector would be a multiple of \(((x-\tau)^3,0)\). Use as simple defining equation respectively \(p(\tau)=0\) or \(p'(\tau)+c=0\).

The vanishing evaluation maps are
\[
 dD+\tau dC+\tau^2dB+\tau^3dA=0,\quad
 dR+dC+2\tau dB+3\tau^2dA=0 .
\]
As before their exterior derivatives yield
\[
 d\tau\wedge dR=0,\qquad d\tau\wedge(2dB+6\tau dA)=0 .
\]
Dimension three forces \(d\tau=0\) by the independence of the latter two forms on \(L_\tau\), and dimension above three is impossible here. In dimension two, if \(d\tau\ne0\), the level-leaf argument gives open intervals of affine lines in the directions \(((x-\tau)^3,0)\), with \(A\) as local leaf coordinate. Take two nearby distinct level values \(\tau,\sigma\). Chords between their leaves have form
\[
 q(x)=Q_0(x)+a(x-\tau)^3-b(x-\sigma)^3,\quad c=c_0
\]
on an open real \(a,b\)-rectangle. Off the line where the leading coefficient vanishes, (3) requires a finite complex common root. At any such root \(x\) the two affine linear equations on \(a,b\) have determinant
\[
 3(\tau-\sigma)(x-\tau)^2(x-\sigma)^2.
\]
Thus for \(x\ne\tau,\sigma\) their unique solution, if any, is a pair of rational functions \(a(x),b(x)\) of one complex variable. These are algebraically dependent. An elementary proof is to take the \((m+1)^2\) monomials \(a(x)^i b(x)^j\), \(0\le i,j\le m\); after clearing a common denominator their numerators have degrees \(O(m)\), so for large \(m\) a nontrivial linear dependence gives a nonzero polynomial identity in \(a,b\). At \(x=\tau,\sigma\) the rank is one, giving at most an affine line of solutions at each. Multiply the preceding nonzero polynomial by the two line equations when those solutions exist. All pairs with a stationary root thus belong to the zero set of one nonzero complex polynomial in \(a,b\), which cannot contain an open real rectangle minus one line. This extends the previous two-leaf argument to *complex* roots, without mistaking a complex-parametric image for a real one-dimensional graph. Contradiction. Hence \(d\tau=0\) also in dimension two.

We conclude that on any nonempty regular local patch of \(S\), all points lie in one fixed affine \(L_\tau\) or affine \(T_r\). If \(A\) is nonconstant on the connected analytic manifold \(S\), its differential is nonzero somewhere. The defining linear affine equations of that fixed space are real analytic functions on \(S\), constant on a nonempty open patch, hence hold on all of \(S\) by the real-analytic identity principle. If \(A\) is constant, no such argument is needed; all polynomial differences are quadratic.

Therefore every connected analytic stratum of \(Z\) of dimension at least two is contained in a single constant-leading hyperplane or one of the two common-polynomial-root affine families. Each yields \(O(m)\) pieces for a stock of \(m\) labels within the stratum: quadratic comparison envelopes in the first case, and quadratic comparisons after subtracting a reference polynomial and dividing by the common factor on the two half-axes in the second. The latter comparison sense reverses on the negative side of this factor, so use upper rather than lower quadratics there. The standard order-two bound follows from at most three alternating runs of any pair of distinct quadratics. For strict-run counts including isolated ties, retain strict samples; perturb constant terms independently, with sufficiently small amplitude. Between consecutive same-label strict samples choose one tie/nonwinning separator; with probability at least \(1/2\) the perturbed separator has another winner, adding two compressed transitions, whereas originally different-label adjacencies each add one. Expected compressed length is at least the original count. Thus exact strict-run count is at most \(2m-1\) for quadratics, and \(4m-2\) for the two half-axes.

## 5. Uniform linear complexity on one-dimensional pieces

Use the standard analytic cell decomposition and monotonicity properties of semialgebraic sets, with the polynomial coefficients as parameters. The collection of possible sets \(Z\) in Section 2 is a *fixed* real semialgebraic family: a parameter is a list of coefficients of 252 polynomials in five variables of degree at most five (pad unused polynomials by zero). Apply analytic semialgebraic cylindrical decomposition to this universal family, ordering the parameter coordinates first. For each fixed parameter the fibers are a finite union of connected real analytic cells. Their number and their semialgebraic formulas come from one fixed finite decomposition, so are uniformly bounded by absolute constants. This use of decomposition in the total parameter family, rather than separately invoking arbitrary finite decompositions, ensures the uniformity needed in (1).

Consider a one-dimensional cell, a graph of real analytic semialgebraic coordinate functions \(z=z(a)\) over an open interval in one of its coordinates \(a\). Zero-dimensional cells are individual parameter-dependent points. The score \(f(a,x)=p_{z(a)}(x)\) and its partial derivative in \(a\) are semialgebraic functions, uniformly in all base parameters. The derivative's uniform definability also follows directly from the first-order epsilon/delta derivative formula and real quantifier elimination. Apply semialgebraic cylindrical decomposition in the order (base parameters, time \(x\), cell coordinate \(a\)) to the sign of this derivative and the coordinate domain. For any fixed base parameter, over each of finitely many open time intervals, there are a bounded number of ordered section graphs \(a=\gamma_j(x)\), possibly including fixed coordinate endpoints, and open strips between them, such that \(f(\cdot,x)\) is constant or strictly monotone on each strip. This follows from the derivative's constant sign; on the cell its differentiability is guaranteed by the analytic coordinate chart. By the uniform semialgebraic monotonicity theorem (or another decomposition of the section derivatives), further divide the time intervals a bounded number of times so that each finite section function is monotone, either strictly monotone or constant. All uniform bounds follow from the same fixed formulas and finite parameter-family decompositions. Unbounded coordinate endpoints cause no additional finite section changes.

Sort the \(m\) stock parameters in this cell. At a given time, on each nonconstant monotone strip its minimum among stock points is attained by one extremal parameter, the first or last. If a strip is constant, retain its two extremal stock labels, or its only label if it contains exactly one, to record a possible tie. At a section graph retain the stock label there if it exists. Thus a uniformly bounded list of candidate labels represents the minimum and detects whether it is unique; every omitted label either is strictly above a retained one or is tied with a retained label in a strip with two retained labels. Since each monotone section crosses each of the \(m\) sorted parameters at most once, this candidate list changes at only \(O(m+1)\) time breakpoints, with an absolute constant. A section constant on a time interval has no repeated crossing event; equality at an isolated time is counted as a breakpoint. This argument requires no bounds on speed, derivative magnitude, or rational coordinate precision.

For each fixed time interval between breakpoints, the list is constant, and its minimum is the envelope of a bounded number of cubics. All pair differences have at most three distinct real roots unless identical; identical polynomials simply remain tied. Thus the list has only a bounded number of strict-winner pieces within this interval. In particular the cell has linear strict complexity, and more usefully its bounded candidate list represents both the minimum and possible ties on \(O(m+1)\) intervals.

## 6. Merging cells and concluding the uniform theorem

For each analytic cell of dimension at least two, Section 4's quadratic comparison argument provides a minimum representative on each of \(O(m+1)\) time intervals. Quotient any identical polynomial labels and retain a second label of any winning duplicate class, so uniqueness is represented faithfully. For distinct quadratics, all tie times of the actual lower envelope are isolated; each either splits a strict winner interval or is a switch. The above uncompressed strict-run bound therefore bounds all their minimum/tie breakpoints. Add the single common-factor time if appropriate. This supplies a constant-size representative list on a linear number of intervals. Empty cells may be discarded. Zero-dimensional cells have a constant label list.

Combine the time partitions from all cells. Their number is absolutely bounded by Section 5, so the number of combined breakpoints is \(O(\sum m+1)=O(N+1)\). On each resulting open time interval, the union of all candidate lists contains at most an absolute constant number of labels, and it faithfully represents both the global minimum value and its uniqueness. Every omitted label is strictly dominated by a retained one, or cannot make a false unique winner because a tie is already witnessed by two retained candidates in its own cell. The cubic comparisons of this constant-size list introduce only an absolute constant number of additional roots and strict winner runs. A breakpoint itself is a point, not a new open strict run, and splitting at all of them can only increase this upper count. Thus the complete strict lower envelope has \(O(N)\) runs with an absolute constant. This proves (1) for arbitrary finite real banks.

If all pair chords are specifically central-stationary, the above result applies a fortiori. For any higher-dimensional cell contained in (4), its stock must have just one leading value if the central condition is imposed: when two points differ in leading coefficient, their polynomial difference is \((x-r)[\Delta a(x-r)^2+\Delta c/2]\); the two common stationary roots are the outside roots when real and simple, never the middle root, or the cubic is not strictly three-real-rooted. This observation is not needed for the uniform envelope bound.

The theorem concerns an all-pairs resultant identity in the stationary model, rather than a bound on a sparse stationary comparison graph. Applying it to the original unrestricted C7 conjecture would require a new reason that the family of its marked endpoints has an all-pairs or bounded-piece closure of this type.

## 7. Exact controls

Run python check.py. It independently derives the nominal stationary Sylvester determinant and verifies degree five and the automatic zero at zero cubic coefficient, then checks factorized identities on fixed common-root and rank-one spaces. Exact simplex-grid interpolation of all degree-at-most-five monomials verifies that the degree-bounded closures of several concrete affine comparison families equal the specified affine spaces: their defining affine linear equations belong to the vanishing ideal, and restriction to each affine space is a polynomial of degree at most five, determined by its values on the simplex grid (falling-factorial evaluation matrix triangular with nonzero diagonal). The checker verifies every unordered stationary pair in these physical coefficient banks by exact polynomial arithmetic. A separate three-label all-pairs stationary example with genuine comparison roots at different times has finite degree-bounded closure equal to the three stock points, illustrating why direct extrapolation of the smooth common-time theorem to arbitrary finite exceptional sets would be wrong. These controls illustrate the exact algebraic closure mechanism; the universal finite upper bound follows from the proof, not a sample enumeration.
