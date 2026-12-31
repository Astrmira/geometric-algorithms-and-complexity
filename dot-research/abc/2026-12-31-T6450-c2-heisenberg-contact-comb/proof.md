# C2: discrete Heisenberg reciprocal-comb countercontrol and horizontally-affine projected-line rigidity

## 1. Scope and why this matters

The previous packet derived a genuine discrete contact constraint from actual shared-middle shallow-ball comparisons:
\[
  \Delta\alpha+\tfrac12(m_i+m_j)\Delta\beta=O(\kappa_0),
   \qquad |\Delta m\,\Delta\beta|=O(\kappa_0).
\]
It excluded a dense finite-field reciprocal-box architecture using large polygon signed areas. The present packet shows that the **contact constraint itself is not sufficient**, even with exact zero contact error, actual real row-parameter coordinates, robust reciprocal aspect spans, and even a true collinear planar-mark incidence embedding.

The construction below is still an **abstract incidence system in real row-parameter space**, with a separately specified actual planar projection of the stock labels. It does not realize those incidences by true ball hits. Its projected marks form an extreme comb, demonstrably failing the horizontal nonconcentration premise of main 103. The second part proves a stronger rigidity statement for this architecture: no bounded-degree polynomial assignment of projected-line intercepts can produce both its true projected-line marked incidences and uniform horizontal dispersion. Arbitrary nonpolynomial assignments and actual ball representations are not ruled out. This precisely identifies why a contact-only or parameter-only solution would be false, and why the real spatial dispersion step matters.

## 2. Actual real Heisenberg parameter stock with exact contact along trajectories

Choose an integer base \(B>128\), integer k≥2, and let \(A=B^{k-1}\). Take the desired block length \(d=A\) (any sufficiently large comparable integer works). Set integer outer half-widths
\[
                          X=10dA,\qquad Z=4XdA.
\]
The initial row stock is the Cartesian integer set
\[
 {\cal R}=\{(x,y,z)\in\mathbb Z^3:|x|,|y|\le X,\ |z|\le Z\},
 \qquad M=(2X+1)^2(2Z+1).
\]
Give a row the bounded real parameters
\[
 m=x/X,\quad \beta=y/X,\quad
 \alpha=(z-xy)/(2X^2),\qquad
 \kappa_0=d^2 A/X^2=1/(100A).
\]
Thus \(|m|,|\beta|\le1\), \(|\alpha|\le0.7\) because \(Z=0.4X^2\). The small curvature scale satisfies \(\kappa_0<1/1000\) for large enough A.

For each level \(j=0,\ldots,k-1\), use positive integer direction \(a_j=B^j,b_j=B^{k-1-j}\), so \(a_jb_j=A\). The level-j horizontal integer trajectory through a row (x,y,z) is
\[
        (x+t a_j,\ y+t b_j,\ z+t(y a_j-x b_j)),\quad t\in\mathbb Z.
                                                                    \tag{1}
\]
Changing the starting row along this trajectory does not change the z-increment \(y a_j-x b_j\), so (1) gives disjoint full orbits of \(\mathbb Z\) on \(\mathbb Z^3\). Select the unique representative of each orbit with x-coordinate in \(\{0,\ldots,a_j-1\}\), and partition its integer t-values into consecutive disjoint blocks of length d starting at multiples of d. Take as stock labels all blocks fully contained in the original outer row stock. A row marks precisely the blocks that contain it. Labels remain distinct even when their later assigned projected positions coincide.

Within one label, two rows have parameter differences
\[
 \Delta m=\ell a_j/X,\quad \Delta\beta=\ell b_j/X,
 \quad
 |\Delta m\Delta\beta|\le d^2A/X^2=\kappa_0,
\]
where \(\ell\) is their integer trajectory parameter difference of magnitude <d. Moreover the exact relation
\[
                      \Delta\alpha+\tfrac12(m+m')\Delta\beta=0      \tag{2}
\]
holds. To see this, substitute \(m=x/X,\beta=y/X,\alpha=(z-xy)/(2X^2)\), with (1). The numerator cancels because \(\Delta z=\ell(y a_j-x b_j)\) and \(\Delta(xy)=\ell(y a_j+x b_j)+\ell^2 a_j b_j\). The trapezoid term supplies the exact remaining \(\ell(2x+\ell a_j)b_j\) numerator. This is the ordinary real, not modulo, contact geometry.

At a common level labels are disjoint. Different levels have nonparallel projected directions \((a_j,b_j)\) in the actual (x,y) lattice, so their continuous lines meet in at most one xy point. Since trajectories are injective along x, their stock block intersection has at most one row, even before imposing z. Thus point-pair codegree is one.

## 3. Prune to polynomially many rich rows with robust reciprocal combs

Every label initially has d row incidences. At each of the k levels the full blocks are disjoint, so the stock label count is at most \(kM/d\). Every row in the central half-width box \(|x|,|y|\le X/2,\ |z|\le Z/2\) belongs to a complete block at every level: moving by at most d trajectory steps changes x and y by at most \(d A=X/10\), and z by at most \(d X A=Z/4\). The outer half-widths are even, and the central box has more than \(M/8\) rows. Thus the initial total incidence count exceeds \(k M/8\).

Now repeatedly delete any row of degree less than \(k/32\), or any label of degree less than \(d/32\), until neither exists. The total incident edges deleted via rows are at most \(kM/32\); via labels at most \((d/32)(kM/d)=kM/32\). Hence the surviving count exceeds \(kM/16\), and there are at least \(M/16\) surviving rows (each row degree at most k). Every retained row has at least \(k/32\) different level labels, and each retained label has at least \(d/32\) rows and at most d. Deletion preserves both exact contact relation (2) for any two incident rows and pair codegree one. This is a finite constructive pruning argument; there is no wrap-around or modulo identification at the outer boundary.

For any surviving level-j label, its actual marked-row trajectory t-span is at least \(d/64\) and at most d for d sufficiently large. Pick its bottom and top quarter groups by t order: each contains at least \(d/256\) distinct rows, separated by t-gap at least \(d/64\) (after slightly increasing the absolute starting d if needed). Thus the marker-induced slope span \(L_p\) and beta span obey
\[
       \frac{d a_j}{64X}\le L_p\le \frac{d a_j}{X},\qquad
       \frac{d b_j}{64X}\le\operatorname{span}_p\beta\le\frac{d b_j}{X},
       \quad
       \frac{\kappa_0}{4096}\le L_p\operatorname{span}_p\beta\le\kappa_0 .
\]
These are robust two-half spans, not a single outlier making L_p large. Consecutive levels have actual m spans separated by at least \(B/64>2\), and B can be made arbitrarily large. Each retained row has Ω(k) distinct levels, so it has no forced large constant-ratio comparable subset as k grows.

With \(d=A=B^{k-1}\), \(M=\Theta(A^8)\) and the surviving label count \(N\le kM/d=O(kA^7)\) (also \(N\ge kM/(16d)\)). In particular there are Ω(M) surviving rows with k of order \(\log N\) and \(M_{\rm surv}\ge c(N/k)^{8/7}\), positive polynomially superlinear exponent. Average label degree is of polynomial order A. This proves that exact contact, robust reciprocal scale aspect boxes and codegree one can coexist with dense abstract banks. It does not contradict the area-cycle theorem: all actual row cycles here have zero signed parameter area because (2) telescopes exactly.

## 4. A true collinear planar projection of the label incidences, still with an extreme x-comb

Give each row i the projected-line intercept \(h_i=\beta_i/A\), line equation \(y_{\rm proj}=m_i x_{\rm proj}+h_i\). For each level-j block label p, define
\[
        x_p=-b_j/(A a_j)=-B^{-2j},\qquad
        y_p=m_i x_p+\beta_i/A
\]
using any incident row i. This is well defined on the entire trajectory: \(\Delta m\,x_p+\Delta\beta/A=0\) by (1). Hence every marked incidence in the abstract bank has an actual common planar label \((x_p,y_p)\) exactly on its row's real projected line. Stock labels may have coincident projections (an actual third coordinate has not been assigned), and we do not assert that every projected incidence is necessarily a marked one.

In each row the x-coordinates of all its marked labels are distinct values from the single geometric sequence \(-B^{-2j}\). For any set of r≥2 distinct levels, normalize its own x-interval to length one. If j₀ is its smallest level, the interval has width at least \((1-B^{-2})B^{-2j_0}\). All but
\[
                         O_B(1+\log(1/\rho))
\]
of the selected x-values are within a \(\rho\)-fraction of the interval's right endpoint, for every fixed \(\rho>0\); this follows directly from \(B^{-2(j-j_0)}\) and does not require consecutive selected levels. Thus a growing row cannot satisfy a fixed horizontal nonconcentration hypothesis after any positive affine longitudinal normalization. This is a true projected-line comb, not a successful actual-ball construction of the difficult dispersed subcase.

## 5. Stronger rigidity: bounded-degree polynomial intercepts cannot fix that dispersion

Consider the pruned incidence system of §3. Suppose each retained row (x,y,z) is assigned projected-line intercept \(h_i=F(x,y,z)\), where F is a real polynomial of degree bounded by a fixed integer D, independent of k (its coefficients may depend arbitrarily on the bank). Suppose there are actual real projected positions \((x_p,y_p)\) for all retained labels such that
\[
                                 y_p=m_i x_p+F(x,y,z)
\]
for every marked incidence. Then, for all sufficiently large k, **F must be an ordinary affine function of x,y,z**.

To prove this, each retained label lies on a true horizontal affine trajectory (1), and has ≥d/32 distinct integer t-positions. On those positions F, as a function of t, equals \(y_p-x_p(x+t a_j)/X\), an affine function of t. For d/32>D+1, the polynomial restriction (degree at most D) is therefore affine on the entire real line containing the trajectory. Introduce the horizontal differential operators
\[
                              {\cal X}=\partial_x+y\partial_z,\qquad
                              {\cal Y}=\partial_y-x\partial_z .
\]
The trajectory (1) has derivative \(a_j{\cal X}+b_j{\cal Y}\) at every point, since \(y_ta_j-x_tb_j\) is constant. Consequently
\[
         (a_j{\cal X}+b_j{\cal Y})^2F=0
\]
at every surviving row belonging to a label of level j. Every surviving row belongs to at least \(k/32\) distinct levels, so for sufficiently large k there are three distinct positive ratios b_j/a_j. The last expression is a homogeneous quadratic polynomial in a_j,b_j with coefficients \({\cal X}^2F,({\cal X}{\cal Y}+{\cal Y}{\cal X})F,{\cal Y}^2F\) evaluated at that row. The three distinct ratio roots force all its coefficients to vanish there. Each coefficient is a polynomial of degree at most D on the original x,y,z lattice. The surviving rows constitute at least an \(1/16\) fraction of the original Cartesian grid. A nonzero polynomial of degree ≤D vanishes on at most \(D/S_{\min}\) times the grid size, where \(S_{\min}\) is the smallest coordinate-list size; this is the elementary Cartesian polynomial root bound obtained by induction on variables. Here \(S_{\min}\to\infty\), so every coefficient polynomial is identically zero. We have globally
\[
        {\cal X}^2F={\cal Y}^2F=({\cal X}{\cal Y}+{\cal Y}{\cal X})F=0.  \tag{3}
\]

This is a true contact differential rigidity, not a counting dimension argument. Since \([{\cal X},{\cal Y}]=-2\partial_z\), (3) gives
\({\cal X}{\cal Y}F=-F_z,\ {\cal Y}{\cal X}F=F_z\).
Apply \({\cal Y}\) to \({\cal X}^2F=0\), commute once, and use the preceding identity:
\[
          0={\cal X}({\cal Y}{\cal X}F)+2\partial_z{\cal X}F
                             =3{\cal X}F_z .
\]
Likewise applying \({\cal X}\) to \({\cal Y}^2F=0\) gives \(0=-3{\cal Y}F_z\). Their commutator yields \(F_{zz}=0\); therefore \(F_z\) has both ordinary x and y derivatives zero too, hence is constant. Subtracting a constant multiple of z preserves (3), and leaves a polynomial of x,y with zero ordinary Hessian. It is affine, proving the claim.

Now let \(F=c_0+c_x x+c_y y+c_z z\). Its derivative along level-j trajectory (1) is \(a_j(c_x+c_z y)+b_j(c_y-c_z x)\), with the parenthesized combination at that trajectory point. Since \(m=x/X\), the true projected x-coordinate required for a label containing row i is
\[
                 x_p=-X\left[c_x+c_z y_i+
                                  (c_y-c_z x_i)\frac{b_j}{a_j}\right].
\]
For a fixed row this is a row-dependent affine function of \(b_j/a_j=B^{k-1-2j}\) across its many distinct levels. If \(c_y-c_z x_i=0\) the projected x-coordinates are all identical; otherwise their relative pattern is exactly a translated/rescaled geometric sequence. In both cases the normalized horizontal dispersion fails as in §4. The conclusion is independent of polynomial coefficients, and remains true under the arbitrary pruning described above.

Thus within this concrete real-parameter Heisenberg architecture, satisfying the exact projected-line incidences with fixed-degree polynomial row intercepts cannot generate the dispersed x geometry required by the 103 second-kind proof. This does not prove that all nonlinear discrete intercept assignments are impossible, nor does it replace the actual-ball geometry of the original C2 problem. In particular it is a negative mechanism result identifying a stronger joint obstacle, not a universal near-linear incidence theorem.

## 6. Independent exact controls

The executable replay enumerates two compact integer orbit stocks using reduced box/degree constants (not the asymptotic parameter choice). It builds canonical integer orbit representatives by Euclidean x division, all complete trajectory blocks, and the actual abstract row-label incidence lists. Across 153,986 original real parameter rows and 124,077 labels it checks 179,638 row-induced pairs of labels literally for codegree one; it also performs a genuine two-sided degree pruning on the full incidence lists. The smaller control thresholds are explicit in the replay. Surviving are 64,577 rows, 78,326 labels and 166,284 marked incidences. For every surviving pair in every label it checks the exact integer trajectory, the genuine zero trapezoid contact identity and reciprocal span-product bound (97,590 each). The actual planar-projected marked-line incidence formula is verified at all 166,284 surviving row-label incidences. A nontrivial fixed affine intercept \(7+2x-3y+5z\) exercises its alternative real line-coordinate formula on 87,958 distinct trajectory pairs.

An independent monomial-operator calculation checks the horizontally-affine polynomial rigidity for degrees 1 through 7: construct the three integer coefficient operators \({\cal X}^2,{\cal Y}^2,{\cal X}{\cal Y}+{\cal Y}{\cal X}\) on the full monomial basis and perform exact elimination modulo the prime 101. In every tested degree the rank is precisely the number of monomials minus four, with the four ordinary affine monomials independently verified in the kernel. A nonzero modular rank minor is nonzero over the integers, giving the same lower bound on the real rank; the affine nullspace gives the matching upper bound. This is a separate algebraic verification, while §5 proves all fixed degrees by the contact commutator argument. Twelve exact rational geometric-sequence subsets verify normalized horizontal concentration independent of absolute scale and subset level spacing.

The finite orbit banks use reduced sizes to exercise exact blocks, pruning, contact and actual projected geometry; the asymptotic density theorem is the counting argument in §§2–3. Neither is a claimed actual ball-hit construction. The entire point of the control is to show exactly what the contact and projection-incidence constraints do, and do not, rule out.
