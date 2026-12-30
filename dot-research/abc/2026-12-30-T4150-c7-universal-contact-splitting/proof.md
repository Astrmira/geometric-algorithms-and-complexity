# A common differential operator splits all finite polynomial-envelope contacts

This turns the two-contact construction used for the exact 29-cubic
extremum into a uniform mechanism. It applies to shared-label
contacts, cyclic mixed-multiplicity contact graphs, and arbitrary
fixed polynomial degree. There is no independent edge coefficient
compatibility problem.

## Theorem (simultaneous mixed-order root splitting)

Let p_1,...,p_N be a finite bank of distinct real polynomials of
degrees at most d, and consider their upper envelope. Suppose
at each of finitely many distinct times τ_i exactly two labels
a_i,b_i share the envelope maximum and every other label is
strictly below. Let the nonzero polynomial difference
q_i=p_{a_i}−p_{b_i} have a root of multiplicity m_i≥1 at τ_i.
Also prescribe finitely many times with unique strict winners,
away from these contacts if needed.

Fix any monic polynomial H of degree d with d distinct real roots,
written H(z)=Σ_{k=0}^d h_{d−k} z^{d−k}. Define one and the
same constant-coefficient differential operator on **all** labels:

```
T_e(p)=Σ_{k=0}^d h_{d−k} e^k (d−k)!/d! · p^(k).
```

For every sufficiently small positive e, each designated contact
splits into m_i distinct real simple crossings of its same two
labels in a shrinking neighborhood of τ_i. All m_i+1 local
winner intervals alternate between those two labels, with all
outsiders strictly below throughout that neighborhood. All other
prescribed strict winners remain strict. If the original
coefficients and H are rational, choosing rational e gives
an exact rational stock.

There is no assumption that the contact incidence graph is a
forest; its shared labels and edge cycles are automatically
consistent because the transformation is applied to the physical
polynomials, not separately to edge differences. The same
statement holds for lower envelopes by negating the bank.

## Proof

For any τ and m≤d, direct differentiation yields the exact identity

```
T_e((t−τ)^m) evaluated at t=τ+e z
  = e^m (m!/d!) H^(d−m)(z).
```

Indeed the k-th derivative is m!/(m−k)!·(t−τ)^(m−k)
for k≤m and zero otherwise; after substitution all the e
powers are e^m, and the coefficients are exactly those of the
(d−m)-th derivative of H.

Write q_i(t)=a_m(t−τ_i)^m+ higher powers, with a_m≠0.
The scaled transformed difference satisfies

```
e^(−m) T_e(q_i)(τ_i+e z)
   → a_m (m!/d!) H^(d−m)(z)
```

uniformly on every compact z-window, directly from the above
polynomial identity term by term. By repeated Rolle's theorem,
the derivative H^(d−m) has exactly m distinct simple real roots.
Choose m+1 fixed finite probe z-values, one in each complementary
interval around these roots. They have strictly alternating
nonzero limiting signs. For all sufficiently small e, those
same sign alternations hold for the scaled transformed difference.
The intermediate value theorem therefore gives at least m
distinct real zeros between the probes.

Choose a small fixed neighborhood of τ_i containing no other
root of q_i, on which q_i^(m) is nonzero (and no other
designated contact). As e→0, T_e q_i and all its derivatives
converge uniformly there to q_i and its corresponding
derivatives. Its m-th derivative stays nonzero. Rolle's theorem
counting multiplicity gives at most m zeros counted with
multiplicity in the neighborhood. Since there are already m
distinct zeros, all m are simple and no additional zero exists
there. Thus there are exactly m+1 alternating local strict
winner intervals between and outside the roots.

At τ_i the two designated labels have strict positive gaps
over every outsider. By continuity these persist throughout
some fixed neighborhood for both labels. Because T_e converges
coefficientwise to identity, for sufficiently small e the same
strict dominance over outsiders holds in a possibly smaller
fixed neighborhood. Combining finitely many positive e thresholds
proves the simultaneous statement. The finite prescribed strict
comparisons are also preserved by continuity.

## Exact whole-axis extension

If every top tie of the original bank is isolated, involves
exactly two labels and strict outsiders, include them all in
the designated contact list. Then for sufficiently small positive e
the true whole-axis transformed winner word is exactly the
original envelope's interval order with each such contact
replaced by its alternating m_i+1 local winner intervals,
coalescing matching neighboring endpoints in the usual way.

Indeed let small disjoint fixed neighborhoods cover all the
original top ties. Outside them the original winner is unique.
On any compact remainder its positive winner-versus-other gaps
have a uniform positive minimum over each of the finitely many
winner cells, so they are preserved. The tails cause no loss
of compactness: T_e preserves the highest nonzero coefficient
and degree of every pair difference (H is monic, all other
terms use a positive derivative order). Pair-difference
coefficients vary continuously, so by an ordinary polynomial
root bound all their real zeros remain in one common compact
interval for small e. Far to either side, the pair order is
fixed by the unchanged leading nonzero coefficient and degree.
Within each tie neighborhood the preceding exact local result
accounts for every winner change, since outsiders stay strictly
below. Nonwinning-pair ties outside these neighborhoods
are harmless. This proves the literal global statement.

The requirement of exactly two top labels at every designated
contact is essential to this argument. General simultaneous
three-way or more top ties are not automatically resolved by
the above pairwise sign proof.

## Cubic specialization and contact-graph constraints

For d=3 choose H(z)=z³−z. The operator simplifies to

```
T_e(p)=p−e² p''/6.
```

Every full triple difference δ(t−τ)^3 becomes **exactly**

```
δ(t−τ)((t−τ)^2−e²).
```

All triple differences are therefore split simultaneously
at the precise roots τ−e,τ,τ+e, even when they share labels.
This alone would remove any algebraic cycle-consistency
concern regarding the splitting operation.

There is an additional genuine structural restriction for
the special case of an entire contact graph consisting
only of full odd-degree contacts with strict outsiders.
In fact that graph must be a union of directed paths.
Consider distinct contacts a,b at τ_i and b,c at τ_j,
writing along the path

```
p_b−p_a=w_i(t−τ_i)^d,
p_c−p_b=w_j(t−τ_j)^d,  d odd.
```

At the first contact p_b>p_c; at the second p_b>p_a.
Consequently sign(w_i)=sign(w_j)=sign(τ_j−τ_i).
Orient every edge by positive leading-difference coefficient
(i.e. toward the larger degree-d leading coefficient).
Any two distinct incident edges must form one directed
incoming and one directed outgoing edge. Thus indegree
and outdegree are at most one, and the times increase on
every directed path. A directed cycle is impossible.
For full cubic triple contacts this explains why a strict
pure-triple cyclic top-contact stock is impossible, despite
formal edgewise polynomial cycle identities. The universal
operator is still stronger than a forest construction because
it requires no such structural decomposition or separate
edge adjustments and covers mixed multiplicities and degrees.

## Concrete cyclic mixed-order physical example

Take three actual rational polynomials

```
A=0,
B=t³,
C=(8t²+11t−10)/9.
```

Their pair differences show three distinct top contacts:

* t=−2: A=C=0>B; contact order one;
* t=0: A=B=0>C; contact order three;
* t=1: B=C=1>A; contact order two.

The final double factor is
B−C=(t−1)²(t+10/9).
All three edges belong to the contact graph triangle, a true
cycle. The original literal strict word is C A B, with the
double top touch at t=1 not causing a winner-run change.

Apply the uniform cubic operator with e=1/10 (or any
sufficiently small e). The new bank is

```
A_e=0,
B_e=t³−e²t,
C_e=(8t²+11t−10)/9−8e²/27.
```

It preserves and splits all three contact types. The attached
exact rational/Sturm replay checks e=1/10,1/20,1/100,1/1024:
for each there are eight distinct globally separated simple
pair roots, nine open root cells, and exactly the full
literal envelope word

```
C A B A B C B.
```

In the three disjoint local windows it checks respectively
one, three, and two roots and winner patterns CA, ABAB,
BCB. Thus the cycle, all three multiplicities, all strict
outsider conditions and the actual whole-axis word are
physically verified rather than abstract sign constraints.

## Further independent degree controls

The replay also constructs H with consecutive integer roots
for d=2,...,8, and for every 1≤m≤d tests genuinely
order-m polynomial differences at τ=2/7, with an additional
nonzero affine factor when m<d. With rational e=2^−20 it
uses exact Sturm isolation to verify precisely m simple local
roots, and checks all m+1 probe signs against the derivative
H^(d−m). All 35 mixed-order cases and 154 signs agree.
Run `python check.py`.

This theorem is a general exact contact-splitting mechanism.
It does not construct the initial collapsed contact stock
for an arbitrary DS3 word, prove arbitrary-word cubic
realizability, or resolve the unrestricted marked-pair problem.
It removes the simultaneous splitting and difference
compatibility difficulty once a strict outside-contact
stock exists.
