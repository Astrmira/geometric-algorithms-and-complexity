# Finite-jet exact root-germ order for arbitrary degenerate polynomial contacts

This extends the common differential splitting theorem and its
generic planar jet-hull unfolding to arbitrary finite degeneracies:
equal lower-order jets, collinear next-order jets, mixed pair
multiplicities, and simultaneous pair-root clusters are allowed.
It yields a finite exact local-word criterion for a *specified*
physical polynomial bank and its common differential perturbation.

## Theorem

Let p_1,...,p_N be distinct real polynomials of degree ≤d and fix
a time τ. Use a monic degree-d polynomial H with d distinct real
roots and the common operator T_e defined in the previous packet.
For each pair whose difference q has a zero of multiplicity m≥1
at τ, write

```
q(τ+x)=Σ_{k=m}^d a_k x^k,   a_m≠0,
P_k(z)=(k!/d!) H^(d−k)(z).
```

Its m local split real roots have the form

```
t(e)=τ+e z(e),
F_q(e,z(e))=0,
F_q(e,z)=Σ_{k=m}^d a_k e^(k−m) P_k(z).
```

Each branch z(e) is real analytic at e=0, with initial value one
of the m distinct real roots of P_m. For any two such branches
z(e),w(e), either their analytic germs are identical or their
order for all sufficiently small positive e is determined by
the first unequal Taylor coefficient through index 2d².
The bound does not depend on N, the closeness of the inputs,
or genericity of their jets.

Consequently one can compute the exact entire local envelope
word of T_e(p_i), for all sufficiently small positive e, by:

1. generating each local pair-root branch and its Taylor
   coefficients through degree 2d²;
2. lexicographically sorting those coefficient vectors,
   grouping identical ones as simultaneous roots;
3. sweeping the resulting root groups and flipping the
   corresponding pairwise comparisons from their known
   initial orders.

This applies even when several labels originally share the
envelope maximum at τ and even when the resulting split-root
groups still contain several genuine simultaneous pair roots.
For rational or real-algebraic input data, including τ and H,
all necessary Taylor coefficients and sign comparisons
are exact real-algebraic operations. No numerical tolerance
is required in the rule.

## 1. Analytic branches and completeness

The scaled polynomial identity follows directly from the
earlier monomial formula for T_e. At e=0, F_q(0,z)=a_m P_m(z).
All roots of P_m are real and simple by repeated Rolle's
theorem. At such a root z_0, the derivative ∂F_q/∂z is
nonzero, and the analytic implicit function theorem gives a
unique analytic branch z(e) with z(0)=z_0. Its Taylor
coefficients can be constructed recursively: after solving
coefficients through index j−1, substitute the truncated
series plus an unknown c_j e^j into F_q. The coefficient
of e^j is linear in c_j with nonzero multiplier
∂F_q/∂z(0,z_0), so solve it exactly.

There is one such branch for each initial root. As in the
prior splitting theorem, the original q^(m) stays nonzero
near τ and so does its perturbed derivative for small e.
Exactly m real simple roots occur in a sufficiently small
fixed neighborhood of τ; the above branches are all of them.
A pair difference not vanishing at τ has no root in such
a neighborhood for small e. Since the stock is finite we
can choose one common neighborhood and positive e threshold.

## 2. Finite order bound by an elimination identity

Consider two branches of two scaled polynomials F,G.
If their initial roots differ, their leading order is
already determined. Otherwise write their common initial
root as z_0 and work over a coefficient field K containing
the real inputs (and, for algebraic computation, z_0).

Each scaled polynomial has z-degree at most d and
e-degree at most d−m, hence at most d. Take a polynomial
gcd D(e,z) of F and G in K[e,z], writing F=D A, G=D B.
No scaled polynomial is identically zero at e=0:
its specialization is a nonzero multiple of P_m.
If D(0,z_0)=0, the nonzero z-derivatives of F,G at the
point force both cofactors A,B to be nonzero there, and
force the z-derivative of D to be nonzero. Thus D itself
has a unique analytic root branch through (0,z_0).
Both branches of F and G must coincide with it by
uniqueness; they are identical germs.

Otherwise D(0,z_0)≠0. Both A and B have the same respective
analytic root branches as F,G through the point, with
nonzero z-derivatives. They are coprime in K[e,z] and
in K(e)[z] (where a purely e-dependent common unit is
irrelevant), so their z-resultant R(e) is a nonzero
polynomial. The Sylvester determinant gives

```
deg_e R ≤ deg_z(A) deg_e(B) + deg_z(B) deg_e(A) ≤ 2d².
```

Degrees in e and z of a polynomial factor are no larger
than those of its product, so the scaled-polynomial
bounds apply to A and B. The standard Sylvester
adjugate identity gives polynomials U,V in K[e,z]
such that

```
U A + V B = R(e).
```

Evaluate at the analytic root z(e) of A:

```
R(e)=V(e,z(e)) B(e,z(e)).
```

Since B_z(0,z_0)≠0 and w(e) is its analytic root,
B(e,z(e))=(z(e)−w(e)) times an analytic unit. This
factorization follows, for example, by writing the
polynomial difference B(e,z(e))−B(e,w(e)) and dividing
by z(e)−w(e), whose limiting factor is B_z(0,z_0).
The other factor V(e,z(e)) is analytic and cannot
cancel a zero by a pole. Hence the vanishing order
of the branch difference is at most the vanishing order
of the nonzero polynomial R(e), which is at most 2d².
This proves the finite order bound. The sharper expression
with the actual two scaled degrees may also be used.

Thus identical Taylor coefficients through index 2d²
certify identical analytic germs; unequal vectors fix their
eventual relative order by their first nonzero difference
for positive e. No arbitrary truncation hypothesis is used.

## 3. Exact local envelope sweep

Choose a fixed small interval around τ where the original
pair differences have no other zeros. For sufficiently small e,
all local roots of all transformed differences lie inside it
and are exactly the analytic branches above. There are no
other local roots. Their order and equality groups are
determined by the finite coefficient comparison. The pair
order at the left endpoint is the unperturbed sign there:
for differences vanishing at τ the sign is
sign(a_m)(−1)^m, and for other pairs it is the sign of
q(τ), since the interval is sufficiently small.

Every root of an individual pair difference is simple,
so its sign flips when that branch is crossed. If several
pair branches are identical, flip all their comparisons at
once. Because the computed germs are actual roots of the
physical bank for all sufficiently small positive e, the
resulting comparisons describe a real total score ordering
on each open interval between adjacent root groups. In
particular there is a unique strict winner (the polynomials
are distinct and no pair vanishes throughout an interval).
Compress consecutive identical winners. This is the actual
local strict-winner word, including all effects of multiple
labels and simultaneous root groups, not only a sampled
subsequence or a formal combinatorial candidate.

This algorithm determines the eventual local pattern. It
does not choose a universal numerical perturbation radius
or solve the inverse global realizability problem for a
prescribed DS3 word.

## 4. Exact degenerate cubic checks

The attached independent checker uses d=3, H=z³−z,
hence P_1=z, P_2=z²−1/3, P_3=z³−z, and works entirely
in the explicit quadratic field Q(√3) (pairs of exact
rational numbers). It computes every branch coefficient
through index 18 directly by truncated power-series
convolution and implicit coefficient division, then sorts
and groups them with exact quadratic-field sign tests.

The three physical banks (all p_i at τ=0) include:
1. equal a groups in a multiway double contact, with
   multiple pure-triple pair differences;
2. collinear second-order jet triples and nontrivial
   additional labels;
3. mixed first-, second- and third-order pair multiplicities,
   including shared leading roots between different orders.

For each bank the checker independently applies T_e at
e=1/4096 and e=1/1048576 using exact rational coefficients,
isolates all actual pair roots in [−2e,2e] with exact Sturm
arithmetic, verifies simple roots, checks every coincident
root group through polynomial gcd and root counting, and
evaluates every actual open root cell. It compares the
entire ordered list of pair-root identities and equality
groups against the finite-jet prediction, not only the
winner word.

| Stock | Pair branches | Distinct root groups | Shared groups | Literal local word |
|---|---:|---:|---:|---|
| equal m=2 jets |22|15|5|DEADE|
| collinear jets |30|20|6|FCADF|
| mixed m=1,2,3 |21|13|5|ABDE|

All six exact physical controls agree, including genuine
shared-root groups. Run `python check.py`.
Together with the generic convex-hull formula, this
provides a complete finite local ordering procedure for
the common differential perturbation of any specified
distinct-polynomial bank.
