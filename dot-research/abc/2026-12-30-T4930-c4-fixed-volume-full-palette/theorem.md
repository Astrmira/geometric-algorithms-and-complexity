# C4 — Sharp fixed actual volume full trace retention palette

Let d≥2 be fixed and V>0 an arbitrary fixed physical volume. Query ordinary ellipsoids with freely variable center and SPD shape but actual enclosed volume exactly V. A palette consists of shapes up to scalar, and for each shape its actual scale is now fixed by V; translations remain free. Let D=d(d+3)/2. The worst minimum palette retaining the complete strict trace repertoire on N actual labels is
Θ_d(N^(D−1)).
In particular fixed-area planar ellipses with arbitrary axis ratio and rotation have Θ(N⁴), compared with Θ(N⁵) for the unconstrained physical scale class. The lower stock can be taken wholly on one actual sphere (with radius chosen once for the construction), even inside an arbitrarily tiny patch, and its needed witnesses within an arbitrarily small positive neighborhood of the ball of volume V. The stock sphere radius can be arbitrarily close to that ball's radius; it need not be exactly equal. The actual same-volume constraint is essential, not merely normalization of the matrix trace. The result does not fix individual semiaxis lengths or constrain the center to a fixed location.

The lower depends on the previously frozen spherical full-score root-set palette construction `c4_full_metric_palette_all_dimensions` (theorem SHA 28e363f1027bf0a06d76435cf18a38ef212316d17ea19e56a1353b84d9dd562f), specifically Sections 2, 4, 5 and its exact logarithmic-bit guard separation. The new component is a simultaneous exact-volume adjustment by the first variation and uniform implicit interval.

## 1. General upper by the number of actual parameter sign patterns

Represent a physical volume-V ellipsoid as (x−c)^T A (x−c)<1. Its positive-definite A now has determinant K=(vol(B_d)/V)^2, a constant. Write
A=[[B,v],[v^T,a]], B≻0 of size d−1.
By the Schur complement,
a=(K+v^T adj(B) v)/det B.
Hence there are exactly d+d(d+1)/2−1=D−1 free real entries (center, B upper triangle, v). The score at any fixed physical stock point, multiplied by the strictly positive det B, is a polynomial of degree at most d+2 in those variables. All permissible parameters lie in the real space of these variables; restricting to B≻0 only decreases the possible sign patterns. Warren's real strict sign-pattern bound for N bounded-degree polynomials in a fixed k real variables gives O_{d}(N^k) strict patterns, here k=D−1. For reference, H. E. Warren, *Lower Bounds for Approximation by Nonlinear Manifolds*, Trans. AMS 133 (1968), 167–178, DOI https://doi.org/10.1090/S0002-9947-1968-0226281-1; its strict sign formulation `(4 e degree N/k)^k` is also stated as Theorem 23 in Alon, Moran and Yehudayoff, *Sign Rank versus VC Dimension*, COLT 2016, https://proceedings.mlr.press/v49/alon16.html . We use only the classical bounded algebraic-degree arrangement estimate. Selecting one actual fixed-volume shape for each attainable mask gives the claimed palette upper.

## 2. A suitable spherical osculating line has nonzero spherical mean

Use the rational spherical score-space curve p(t) and its D-dimensional analytic restriction basis from the companion theorem. Denote its row evaluation derivatives by ψ_j(t), j≥0. At any point in an interval of invertible full Wronskian, there is a unique analytic coefficient vector e(t) annihilating ψ_j for j=0,…,D−2 and satisfying ψ_{D−1}e=1. This is its normalized highest-order osculating score line.

The vectors e(t),e'(t),…,e^(D−1)(t) are a basis of the coefficient space at every such t. Indeed induction by differentiating the annihilation relations gives
ψ_j e^(k)=0 for j+k≤D−2,
ψ_{D−1−k} e^(k)=(-1)^k.
The derivative step follows from ψ'_j=ψ_{j+1}; differentiate the last zero relation and use the preceding diagonal relation. Thus their matrix against the invertible ψ-row jet is triangular in reverse order with nonzero diagonal. This assertion does not rely on generic derivatives of a particular e(t).

The spherical mean is a nonzero fixed linear functional on this score space: for f(x)=x^T Bx+l·x+c0 it is
μ(f)=c0+tr B/d.
This is well-defined on restrictions to the unit sphere and nonzero on the constant function. It cannot annihilate e(t) identically on any open interval, since then it would annihilate all of the above D derivatives there, a basis. Consequently one may choose rational t0 as close as desired to a prescribed open patch, with both the affine and full score Wronskians nonzero and μ(e(t0))≠0. Real analyticity implies the exceptional zero sets do not contain any interval. As in the companion ECT proof, all r=D−1 distinct-root score lines for roots in a sufficiently short interval around t0 tend uniformly to this osculating line as the interval shrinks: normalized coefficients and repeated Rolle force vanishing derivatives 0,…,D−2 at t0, and the full jet forces its projective line. Choose representatives f_A of sup coefficient norm one with sign so μ(f_A)<0. On a sufficiently short interval this is uniform, say μ(f_A)≤−b<0 for all such root sets. This sign selection does not change their generic shape directions or their encoded split gaps.

Apply the original generic rational root-bank plus two physical guards per parameter on this shorter interval. The normalized shape direction πf_A is nonzero, and all binom(m,D−1) distinct root sets have pairwise disjoint necessary neighborhoods for any possible realizing SPD shape. The guard masks depend only on the signs of f_A on the unit-sphere stock. Both classes of signs are nonempty for each root set (there is a split guard pair). We now make all witnesses have exactly the same physical volume without changing those signs or the palette obstruction.

## 3. Simultaneous volume tuning on a fixed positive perturbation interval

For f_A(x)=x^T Bx+l·x+c0, consider the actual score on R^d
F_ε(x)=||x||²−1+ε f_A(x),  ε≥0.
On the unit-sphere stock its sign for every ε>0 is exactly the sign of f_A. For ε sufficiently small uniformly, Q=I+εB is SPD, center c_ε=−εQ^(−1)l/2, and squared radius
R²=1−εc0+ε² l^T Q^(−1)l/4>0.
The actual ellipsoid has physical volume relative to unit ball
G(ε)^(1/2),    G(ε)=(R²)^d/det Q.
The exact derivative at zero is
G'(0)=−d c0−tr B=−d μ(f_A)>0.
This is uniformly bounded away from zero across all root tuples in the chosen interval, by Section 2. The norm-one coefficients form a compact bounded family with this mean bound. The volume expression is smooth for small ε where SPD and positive radius hold uniformly, so by continuity on that compact coefficient family one common ε0>0 gives strictly positive derivative throughout [0,ε0] for every f_A, with a uniform positive lower bound. The same small ε0 makes Q, center and squared radius arbitrarily near the unit-ball parameters. In particular there is a common strictly positive interval (1,1+c) of volume ratios squared attainable by every request with ε in (0,ε0).

Choose a fixed small positive number α so (1+α)^(2d) lies in that interval. Then every request admits a unique ε_A∈(0,ε0) on its monotone branch with G(ε_A)=(1+α)^(2d). The points themselves and the witness centers/radii are now rescaled by λ=1/(1+α) (matrix Q kept, center multiplied by λ, squared radius by λ²). The resulting shape is unchanged, the actual score signs on the rescaled stock are unchanged as they are multiplied by λ², and the new ellipsoid squared volume ratio is λ^(2d)G(ε_A)=1 exactly. Thus every designated witness has precisely the physical volume of the unit ball on the same spherical stock of radius λ. A further single similarity rescales the construction to any prescribed volume V. The root-set shapes remain incompatible by the original arbitrary-shape guard separation, since similarities and multiplication by the scalar ε_A preserve the projective anisotropy directions; indeed any hypothetical common shape at fixed volume would also be an arbitrary-volume shape realizing those two masks, already excluded.

This proves Ω_d(N^(D−1)) lower even with precisely fixed volume and all stock labels strictly exposed on one sphere, matching Section 1. If desired choose α rational uniformly small. For prescribed volume equal to the unit ball or a fixed rational-radius ball, this keeps the logarithmic-bit rational stock of the companion theorem; more generally the single overall physical similarity may be an arbitrary real constant. The tuning roots for ε_A are algebraic of bounded degree when the scores and α are rational, as shown next. We do not claim all such witnesses have rational semiaxes or even rational matrices under the same-volume equality.

## 4. Exact equal-volume polynomial and independent replay

Let P(ε)=det(I+εB), and write
S(ε)=(1−εc0) P(ε)+ε² l^T adj(I+εB) l/4.
Then R²=S/P, and
G(ε)=S(ε)^d/P(ε)^(d+1).
Both P and S are polynomials of degree at most d and d+1 respectively. Positivity of G' on a small interval is equivalent to
T(ε)=d S'(ε) P(ε)−(d+1) S(ε) P'(ε)>0
provided P,S>0. At zero this polynomial is exactly −d μ(f_A)>0. With fixed target σ=(1+α)^(2d), the equal-volume parameter is the unique monotone-branch positive zero of
S(ε)^d−σ P(ε)^(d+1)=0.
Its degree is bounded by d(d+1). On the rational near-ball interval P,S remain positive, and a rational bracket with opposite signs certifies a true algebraic root; no floating-point approximation to volume is accepted. Rational input coefficients of logarithmic height and characteristic fixed d yield bounded-degree algebraic descriptions of logarithmic coefficient height (for normalized rational target).

Run `python3 replay.py` (Fraction and SymPy integer DomainMatrix, as in the main exact packet). The replay uses 3 actual stocks in d=2,3,4. It verifies the nonzero spherical mean of the exact osculating line, all relevant root-set near-line mean signs and nonparallel shape directions, and the original quantitative guard bounds. It computes P,S,T by exact rational interpolation of determinant evaluations and augmented determinants (the bordered determinant is −l^T adj(Q)l). It chooses one rational positive high parameter for each stock with every T strictly positive over the whole interval by the elementary coefficient bound T0−Σ|T_k| ε0^k>0. It chooses a common dyadic α giving actual rational stock radii 1024/1025, 4096/4097, and 2048/2049 in the three tested dimensions. For each requested trace it gives a unique algebraic root of the target equation by a strict 40-step rational isolating bracket, verifies Q SPD and genuine positive radius on the interval, and checks every label sign and completing-square score identity at both bracket endpoints. The exact identity on the sphere makes those signs valid for the entire positive branch, including its unique algebraic root; its volume equation and the rational stock rescaling ensure exactly unit-ball physical volume. No assertion of exact equal volume rests on either numerical endpoint alone.

Native exit 0: 74 unique positive algebraic fixed-volume witness roots, 2,944 exact actual geometry bracket-endpoint scores and radius/determinant controls, 1,186 shape direction pair separations, 602 split guard controls. The summed polynomial degree bounds and complete bank parameters are in replay.txt. This is the new fixed-volume geometry; the earlier general root-set palette theorem remains a separate prerequisite.
