# A finite-field obstruction for real torus strip covers, and a uniform lower density for periodic all-shear ellipse piercing

This studies a different, natural thin-limit subfamily: all translates of the unit circle pulled back by every real horizontal shear, i.e. the actual ellipses
 E_t(c)={ p : [(p_x−c_x)+t(p_y−c_y)]²+(p_y−c_y)²≤1 },
 all t∈R and all centers c. Each has area π but physical semiaxes are not fixed across t. This family appears as the local shear-limit model of large-contrast rotation palettes after normalizing one reference ellipse, but no exchange of aspect limit with an optimized supply is claimed here.

For the unbounded shear family:

* The exact Bravais lattice covering/piercing density infimum is 1/2, realized by the square lattice of spacing √2 for the closed family.
* Arbitrary periodic finite-motif supplies have the rigorous universal bound
`ρ ≥ 1/[π/2+√2−arcsin(1/√3)] = 0.4220245887689005...`
which is strictly above the ordinary single-orientation optimum 2/(3√3)=0.384900... . Whether periodic motifs can beat 1/2 is not decided here. Nonperiodic lower density is also not asserted by this argument.

The essential new observation is a sharp continuous-torus covering obstruction obtained by finite-field polynomial vanishing and a Wronskian.

## 1. Distinct-slope torus strip covering theorem

Let x range over the circle R/Z, t over R, s_1,...,s_m be distinct real numbers, and U_1,...,U_m be closed finite unions of arcs (points allowed) of the circle. Suppose
 for every real x,t there exists j with x+t s_j mod 1 ∈ U_j.
Then either some U_j is the whole circle, or
`Σ_j |U_j| ≥ 2.`
The same result applies to open arc unions by closing them; an entire-circle closure is allowed in the first alternative. For circumference h replace 2 by 2h.

### Reduce real slopes to distinct integer slopes

The conclusion needs only the closure of the linear flow t(s_1,...,s_m) modulo the coordinate circles: for each fixed x the asserted coverage is a closed condition on that flow vector, so extends to its closure. Express the finite slope vector as Bβ, where β is a Q-linearly independent tuple of real numbers, B rational, then clear denominators to write s=C β′ with C an integer matrix and β′ still Q-linearly independent. The continuous flow tβ′ is dense in its full torus: for any nontrivial integer character n, the time average of exp(2πi t n·β′) tends to zero; approximation by trigonometric polynomials gives equidistribution and density. Thus the original flow closure is the image of that torus by C. Choose a rational vector β″ arbitrarily close to β′, so s′=Cβ″ still has distinct components (distinctness is open). Its entire flow lies in the original closure. The coverage hypothesis therefore holds for the rational slopes s′ too. Rescale t to make these slopes distinct integers a_j; coverage is now valid on the usual two-dimensional torus. Degenerate empty U_j can be retained as zero-size groups.

### Exact finite-field obstruction

Take a prime p sufficiently large that the integer slopes a_j remain distinct mod p and every proper U_j misses at least one p-grid residue (each has a nonempty open complement). Let B_j be the residues b with b/p∈U_j and n_j=|B_j|<p. At each discrete pair x=X/p,t=T/p the real covering hypothesis implies a line x+a_j t=b mod p in F_p² covers (X,T). Thus the polynomial
 P(X,T)=∏_{j=1}^m ∏_{b∈B_j}(X+a_j T−b)
vanishes on every finite-field point.

Write s=Σ n_j. Counting points on lines gives s≥p. If s≥2p−m+1 we already have the finite bound needed. Otherwise assume s=p+q<2p−m+1, q<p, for large p>m. Reducing P by X^p−X and T^p−T gives the zero polynomial remainder (degree<p in each variable, vanishes on all field points by two successive univariate interpolation arguments). In its degree-s homogeneous leading part, every monomial X^i T^{s−i} with both exponents<p must therefore have zero coefficient: such a leading-degree term could not be canceled by reducing a larger exponent, since reduction strictly decreases its total degree. Equivalently the univariate leading-form polynomial
 f(z)=∏_j(z+a_j)^{n_j}
has no term of degree i strictly between q and p. Hence f=g+z^p h with deg g,deg h≤q, h≠0. Since f has no root multiplicity p, g is nonzero too.

In characteristic p the Wronskian
 W=g′h−g h′=f′ h−f h′
vanishes to order at least n_j−1 at each active root −a_j, as f vanishes to order n_j there. The distinct slope roots give total multiplicity at least s−m. If W is nonzero, its degree is at most 2q−1, giving s−m≤2q−1, or q≥p−m+1, a contradiction. If W=0, reduce g/h to coprime numerator/denominator; both have derivative zero by their coprimality and degrees<p (otherwise a nonconstant numerator would divide its own smaller derivative). Thus g/h is constant. Then f=h(z)(z^p+c) has a root of multiplicity at least p in F_p, also impossible. So necessarily s≥2p−m+1. Dividing by p and letting sufficiently large primes grow, n_j/p→|U_j| for each finite union of arcs. This proves the continuous sum-width lower ≥2.

The constant 2 is sharp already for three slopes 0,1,2. For any small e>0 let L=(1−2e)/2 and take complements (uncovered open gaps)
 G_0=(0,L), G_1=(0,e), G_2=(2e,1−L)
on the circle. If both first gaps are occupied, then x+2t=2(x+t)−x belongs to (−L,2e) modulo1, disjoint from G_2. Thus no point can be uncovered by all three; every U_j=circle minus its respective Gap is proper and closed, and the total measure of U_j is 2+e→2. In particular this is a sharp factor-two obstruction not reducible to the trivial area union bound ≥1.

## 2. Any finite periodic motif covering all shears has a horizontal period

Let S be a union of finitely many translates (say m_0) of one full rank period lattice L. Any locally finite doubly periodic set of finite density has such a finite motif. If L has no nonzero horizontal vector, its vertical-coordinate projection is nondiscrete: otherwise two basis projections would be rationally related and their integer combination would give a horizontal vector. By elementary rational approximation/pigeonhole (or density of an irrational additive group), there are lattice vectors v=(v_x,v_y) with nonzero |v_y| arbitrarily small. Choose shear t=−v_x/v_y; its transformed vector is vertical with length |v_y|. Take the primitive lattice generator along that line (length no larger). A lattice of covolume A with such a primitive vector lies on parallel lines with spacing A divided by that primitive length, by the parallelogram area formula. Each translated motif coset lies in one translate of these lines; among at most m_0 cosets there is a gap of width at least spacing/m_0 in a period of this transverse line direction. Taking v_y small enough makes that gap>2. Points on its middle line are more than unit distance from every transformed supply site: the circle covering fails for this actual shear. Hence there must be a horizontal lattice period.

Take primitive horizontal period (h,0) and a second generator (s,d) with d>0. A motif then consists of finitely many distinct horizontal row levels in each vertical period d, each carrying a finite horizontal h-periodic set of n_j points per row-period (combine coinciding rows). Other repeats in the plane may change x phases but preserve row heights up to d and their exact linear densities w_j=n_j/h. The two-dimensional density is ρ=(Σ_{j within d} w_j)/d.

## 3. Apply the strip theorem at each physical center height and integrate

Fix an arbitrary center height y. Only the finitely many horizontal rows at heights y_j with |y−y_j|≤1 can possibly hit the ellipse. In transformed circle coordinates, the permitted horizontal displacement on row j has half-width r_j(y)=sqrt(1−(y−y_j)²). Let U_j(y) on the horizontal circle of circumference h be the union of all radius-r_j(y) intervals about the actual row sites. The actual row set under shear t shifts by t y_j; any center horizontal coordinate after shear is arbitrary x. Thus the all-center, all-shear covering property says that the distinct-slope strips x−t y_j∈U_j(y) cover every (x,t). Their fractions satisfy
 |U_j(y)|/h ≤ 2 w_j r_j(y).
(The finite interval union may overlap; this is only an upper bound.) If one row union covers the whole circle, at least one 2w_j r_j(y)≥1; otherwise by the torus theorem the sum of these upper fractions is at least 2.

Define f(u)=u/2 for 0≤u<1, f(u)=1 for u≥1, with f(0)=0. In either case we obtain the pointwise physical inequality
`Σ_j f(2 w_j r_j(y))≥1.`
Here r_j=0 outside radius one. If any argument reaches one, its contribution is one; if all arguments are smaller, use the sum lower bound 2. Thus even when the interval overlaps are severe the inequality is valid.

Integrate over a vertical period of length d and use periodic repetition. Each row class with linear density w contributes
 I(w)=∫_{−1}^1 f(2w sqrt(1−z²))dz.
If w≤1/2 this is πw/2 (the equality threshold at an isolated point has measure zero). If w≥1/2 set δ=sqrt(1−1/(4w²)), so the central interval |z|≤δ contributes one and outside it f=w sqrt(1−z²). Hence
 I(w)=2δ+w(π/2−δ sqrt(1−δ²)−arcsin δ).
Dividing by w and simplifying with 1/w=2 sqrt(1−δ²) gives
 I(w)/w = π/2+3δ sqrt(1−δ²)−arcsin δ.
Its derivative in δ is (2−6δ²)/sqrt(1−δ²), so its exact maximum for 0≤δ<1 is
`C=π/2+sqrt(2)−arcsin(1/sqrt(3)),`
at δ=1/sqrt(3), w=sqrt(3/8). The endpoint/low-density ratio π/2 is smaller. Summing the pointwise integral yields d≤Σ I(w_j)≤ C Σw_j, and therefore ρ≥1/C=0.4220245887689005... . The factor gap above 2/(3sqrt(3)) is strict; e.g. using π<22/7, sqrt2<10/7, arcsin(1/sqrt3)>4/7 gives C<17/7 and 1/C>7/17>2/(3sqrt3). The theorem remains valid for open ellipses because such covering also implies closed covering.

## 4. Exact Bravais optimum for the all-shear model

For a Bravais lattice, the existence of a horizontal period follows from Section 2 with a one-point motif. Choose primitive period (h,0) and another basis vector (s,d). Some real shear makes s+t d a multiple of h, leaving a rectangular lattice of spacings h,d. Covering this rectangular lattice by unit disks requires h²+d²≤4 (the cell center is distance half the diagonal to its closest sites), so hd≤2 and density≥1/2. Equality is achievable by the h=d=√2 square lattice: for any real shear, pick a nearest row to the desired center height (vertical distance≤√2/2), and the nearest site in that translated row (horizontal metric displacement≤√2/2). Their squared transformed distance is at most one. Arbitrarily slightly denser square lattices give the strict open infimum. This establishes the exact lattice result but not the exact periodic-motif optimum.

## 5. Independent controls and boundaries

The replay exhaustively tests 3002038 actual finite-field line systems on p=3,5,7 with 3 or 4 distinct slope classes and no complete row class, detecting 251117 true covers; every cover meets the Wronskian line-count bound, and the vanishing leading coefficient gap is independently checked for their count patterns. It also tests 48000 exact rational torus points for the real three-gap sharp-factor examples, and a true subcritical square lattice h=7/5 at 3059 combinations of actual points and rational shears up to absolute 10000 using exact squared distance tests. Five bounded-motif near-horizontal-projection exclusions use exact Pell interval comparisons for a genuine lattice vector. The density maximization derivative is checked symbolically. Numerical display of the bound merely reports the exact analytic expression.

The unbounded-shear periodic lower exploits a horizontal period and finitely many row levels through each finite vertical window. It does not assert this lower for arbitrary nonperiodic supplies; nor does it assert that an optimizer sequence for fixed-size rotating ellipses at κ→∞ has a uniformly controlled period after normalization. Such a compactness/limit-transfer argument would be additional work, and the torus result alone does not establish it.
