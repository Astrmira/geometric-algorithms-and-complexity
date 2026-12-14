# Modular transition qb≈p: random menus fail, and linear slope menus fail for every X

Fix a field K of order p, X⊂K of size q, and slopes J⊂K of size b.
Test the sites (x,y)∈X×K against the lines (j,c)∈J×K, with true
incidence y=c+xj. In a zero-threshold prediction of real rank ≤r,
r≥3 fixed, write R for the fraction of true hits accepted and D for
the fraction of **all** pairs accepted. Thus exact recovery has
R=1 and D=1/p. Every reencoding by 3D balls or four-dimensional
affine cuts is covered by r=5. There is no geometric regularity
restriction.

The [earlier bound](../c6-modular-menu-spectral-mixing/README.md)
becomes vacuous at qb≈p. Here are two results at that scale.

1. **Generic.** Fix the smaller side of X,J arbitrarily and draw
   the larger side uniformly without replacement, independently of
   that choice. With probability 1−o(1), simultaneously for all
   such predictions,

       |R−D| ≤ C_r (1/min(q,b) + √(log p/max(q,b)))^(1/r).

   Hence exact recovery is impossible with high probability if both
   sizes grow and qb≈p, even over prime fields.
2. **Structured.** Let K have dimension d over F_s and suppose J
   is contained in an affine k-dimensional F_s-space of size L=s^k,
   k≥1. Then for **every** X,

       R ≤ (p/L) D + C_{r,d} ((L/b) q^(−1/(d−k+1)))^(1/r).

   In particular, for fixed d>k≥1, b≍L and q≍p/L as s→∞, no
   bounded-rank test can recover the menu exactly. At constant
   recall, at least (R−o(1))L accepted pairs per true hit are needed,
   counting all accepts divided by the number of true incidences.
   This cost is sharp at R=1 in the subfield example below. The
   statement transposes on exchanging X,J (negate the two label
   coordinates). Constants here may depend on the extension degree.

These are results on the indicated modular product roster with **all
shifts**. They do not settle all transition menus, arbitrary sparse
subrosters, or the original unrestricted facet problem.

## Fourier form and random menus

More generally use labels y,c in a finite vector space W over F_s
containing all products xj under consideration; write u=|X|.
The incidence matrix centered by 1/|W| transforms by unitary Fourier
transforms in those two labels into a zero trivial block and the
blocks

    M_χ = [χ(xj)]_{x∈X,j∈J},     χ nontrivial additive on W.

Indeed each (x,j) block is a translation permutation, and centering
cancels precisely its constant frequency. Let σ=max ||M_χ||₂→₂.
The earlier signed-chart cutting and chaining proof, with this operator
norm in place of √p and normalization ub|W|, gives

    |R−D| ≤ C_r (σ²/(ub))^(1/r).                            (1)

To see the normalization, the discrepancy before optimization is
1/T + C_r σ T^((r−2)/2)/√(ub) at dyadic cutting scale T.
Use T within a factor two below (ub/σ²)^(1/r), permissible since
max(u,b)≤σ²≤ub. We use this only when W is nonzero.

For the generic result take W=K. Write a=min(q,b), h=max(q,b).
By transposition the random side can be taken as rows. Each
off-diagonal entry of M_χ* M_χ is a sum of h evaluations of a
nontrivial additive character of K on the same random h-subset:
the two distinct column indices differ by a nonzero field element.
All such sums have magnitude O(√(h log p)) with high probability.
Indeed expose an ordered sample without replacement and apply the
bounded-increment martingale estimate to the sum of real parts, and
likewise imaginary parts. Given a prefix of length i−1 the conditional
expectation as a function of the next value has range at most two:
the coefficient of that value is (p−h)/(p−i) for i≤h<p. Thus the
tail at t is at most 2 exp(−t²/(8h)) per real component. If h=p
the sum vanishes. Union-bound over the p−1 nontrivial characters.
The absolute row-sum bound on the Gram gives
σ²≤h+O(a√(h log p)); now use (1).

## Linear slope menus: peel the frequencies that fail to mix

Write J⊂j₀+V; shear y to y−j₀x and subtract j₀ from slopes.
Thus V is a k-space. Induct with J⊂V, labels in a t-dimensional
space W containing xV for every x in the current X, t≥k. The
inductive assertion is the structured inequality with p replaced
by s^t and q by u. A singleton X is trivial with C_r≥1.

For each nonzero F_s-linear functional f on W partition X by
the V-functional j↦f(xj). Every additive character factors as
a fixed nontrivial character of F_s composed with some f: this
parametrization is injective by surjectivity of any nonzero f,
and the counts agree. On using all columns V in a Fourier block,
two distinct row functionals give orthogonal rows, equal ones
give identical rows of squared norm L. Restricting to J cannot
increase operator norm. Thus maximum class size H over f gives
σ²≤LH.

If t=k, distinct x have distinct functionals for every f:
(x−x')V⊂W has dimension k and therefore equals W. Use (1)
with H=1. For t>k put ℓ=t−k+1 and H₀=u^(1−1/ℓ). Repeatedly
remove a class of size >H₀ for any nonzero f admitting one.
On the leftover v>0 rows (x indices), use (1) with H≤H₀.
Their error is at most C_r (LH₀/(vb))^(1/r). Weighted by v/u
it is at most C_r ((L/b) u^(−1/ℓ))^(1/r).

Each removed class Y of size h>H₀ lies inside a translate
x₀+{z:zV⊂ker f}, taking x₀ in Y. Shear c to c+x₀j and translate
X by −x₀ on this block. Now products are in W'=ker f. True
incidences lie entirely between identical label cosets of W'.
The recall is the average of the s recalls on those aligned
blocks, each with labels W' after common translation. The average
of their acceptance densities is at most s times the full density
on Y. Multiplication by s^(t−1)/L in the induction therefore costs
at most s^t/L times that full density. The inductive error on Y
is bounded using h^(−1/(ℓ−1))≤u^(−1/ℓ). Weight these errors by
h/u and sum. Together with the leftover this proves the assertion
with constant at most ℓ times that in (1).

## Deterministic contrast at exactly qb=p

Take K=F_{s²} with basis 1,ω over F_s, J=F_s. For
X={z+ωz²:z∈F_s}, every projection class has size ≤2, since
z↦az+bz² has fibers of size ≤2 for (a,b)≠(0,0). Hence (1)
gives |R−D|≤C_r(2/s)^(1/r).

Conversely for X=F_s, accept whenever y,c have the same ω-coordinate.
This has R=1 and D=1/s. It is a rank-three test: assign distinct
integer codes to F_s and threshold the squared code difference at
1/4. It is also realizable by actual balls with distinct sites:
perturb the encoded sites by less than 1/8 about points at integer
spacing and use balls of radius 1/2. Thus the density factor p/L=s
in the structured result cannot be removed. These balls realize
the stated approximate prediction, **not** exact incidence.

Run python3 check.py for direct projection counts, quotient
acceptance counts and all 511 nonempty X in F_9. The proof, not
these small controls, gives the asymptotic obstruction.
