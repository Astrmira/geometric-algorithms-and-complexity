# Sharp stretched polynomial-window profiles for all balls

Fix 0<a<b<1 and 0<γ<1/2. There is a separated realization
of [the stretched exact-mass windows](../c1-matched-stretched-windows/README.md)
on one compact law and bounded injective rational sequence,
for which the following estimates concern **every real
3D ball**, of arbitrary center and radius. Write L=log₂ N,
and g(k)=k τ_k/N for the empirical strong cost. Over the
whole polynomial band [N^a,N^b]:

* g(k)=O_{a,b,γ}(L^(1−γ) log L) at **all** integer k;
* except in O_{a,b}(1) intervals of logarithmic width
  O_{a,b,γ}(L^γ), g(k)=O_{a,b,γ}(log L);
* there are Θ_{a,b,γ}(L^γ) dyadic k with g(k)≥
  c_{a,b,γ} L^(1−γ) log L, including one consecutive
  dyadic window of that many scales. Therefore the sum of
  g(k) over dyadic k in this polynomial band is
  Θ_{a,b,γ}(L log L).

These quantifiers hold for every N-term odd-stride block
of the sequence for sufficiently large N, and almost
surely eventually for iid prefixes of the law. The high-gain
amplitude and exceptional count are tight for this **specific
architecture**. Merely taking all unprogrammed balls does
not densify its stretched windows. No bound for general
free three-dimensional sample sets or a full logarithm is
asserted.

## 1. Local reference chart and separation

Use the same retained switches and the same exact
child counts as in the lower-bound construction. At each
parent use the exact cylindrical reference template of
[note 120 §1](../../../notes/120_all_balls_on_digit_samples.md),
with input exponent digit 3^z also at mixing positions, and
the prescribed mixing output contribution v_i C^(-B_i).
This leaves all programmed unit-ball signs as before:
at a highest differing mixing input with equal earlier
outputs, the squared vertical exponent 2B_i is strictly
below the smallest possible horizontal comparison
exponent 4(2−1/15)B_i, and equal mixing outputs on
the same line cannot have different inputs. The other
digits are unchanged. Use C sufficiently large. The
template points have distinct axial coordinates and
private tangencies.

Use precisely the two separations in
[all-ball matched windows §1](../c1-allball-matched/README.md):

* Every local reference template admits disjoint small
  neighborhoods such that no sphere meets more than B₀
  of them, for an absolute B₀, independently of the digit
  parameters. This is the uniform sphere/plane occupancy
  theorem in [nested arbitrary balls §1](../c1-nested-arbitrary-balls/README.md),
  followed by shrinking neighborhoods.
* Perturb each newly inserted site and its own private
  center by the same arbitrarily tiny rational vector,
  except for the zero child already at its parent. Require
  no five sites of an entire generation cospherical or
  coplanar, no four coplanar and no three collinear.
  The zero children inherit these restrictions; each new
  point avoids finitely many proper lines, planes and
  spheres. Shrink its *second* neighborhood, inside
  the first, so that any sphere meets at most four
  second neighborhoods of the whole generation.
  Otherwise take a limit of normalized sphere powers,
  obtaining a nonzero sphere or plane through five
  distinct generation sites. The construction preserves
  all earlier strict signs, private tangencies, common
  core and rational eventually-zero addresses.

All descendants stay within each prescribed neighborhood.
An arbitrarily large sphere is included in the assertions
(the compactness argument does not restrict centers).

## 2. Dyadic occupancies and one stopping generation

In the lower-bound schedule choose λ close enough to one
that both
```
          λ < (1−a)/(1−b),       λ(1−a)<1−a/2 .
```
Set e=k/N, z=log₂(1/e), and stop at the first generation i
with 2^{−S_i}≤e/C, where C is a fixed large number,
e.g. 1024(B₀+1). Since S_i/S_{i−1}→λ, uniformly in the
polynomial band we have S_i≤(1−a/2)L for all large N,
and D_i=Θ_{a,b}(L). There are O_{a,b}(1) different stopping
generations in the band. Write u=2^{−S_i}, ρ=e/u.

For every odd-stride block each level-i child's empirical
weight lies in [u/2,2u], uniformly for those generations:
N u≥N^{a/2} and the residue rule differs from exact counts
by at most one. For iid prefixes the same weight bounds
hold almost surely eventually, by the binomial lower and
upper tails. A union bound over at most O(log L) such
generations and at most N children per generation costs
O(N log L exp(−cN^{a/2})), summable over N. These estimates
apply to **all** children, not to a typical hit.

Buy one arbitrary sample site in each nonempty level-(i−1)
parent, costing O(1/e) since this is the first stopping
generation. A missed heavy ball can then meet occupied
points only in parents whose second neighborhoods its
boundary meets; a wholly included neighborhood would
supply its bought point. At most four parents are such
(the root case has only one). Thus one parent accounts
for ≥e/4 of the empirical mass.

Within this parent test the **exact reference sites** by
the original ball. Its trace differs from whole-child
membership on at most B₀ exceptional children. Since
their masses are ≤2u≤2e/C, the reference trace has mass
≥e/4−2B₀u. Buy a local reference net at threshold
e/(16u) in unweighted reference labels, and repeat
B₀+1 passes on the residual label sets. Each bought
label is represented by one actual site in its child.
If the ball is still missed, only exceptional children
among its template hits could have been bought. The
residual template hit mass therefore stays ≥e/4−4B₀u,
so its cardinality on **every** pass exceeds e/(16u).
A purchase from that trace is forced each time,
impossible if all such purchases are exceptional.
No partial membership of an exceptional child's
descendants is assumed to be a planar or local test.

## 3. Local counts, thresholds and exact exceptional budget

Let d_i be the number of child-index bits and
m_i=2^{d_i} the local template size. Let q_i be its number
of switch rounds and H_i=2^{floor(D_i^γ)} its parameter.
Thus q_i=Θ(D_i^(1−γ)) and there are 4q_i digits,
with maximum radix H_i³. For local threshold r'
of order ρ, [note 120 (2)](../../../notes/120_all_balls_on_digit_samples.md)
gives, on every residual subset,
```
    O((m_i/r') log(2D_i) · (1+h(r'))) ,
```
where h counts digits of radix at least r'/(C₀·4q_i),
using the unchanged digit parameters. The ambient
address product is polynomial in m_i. The proof of
120 (2) uses log m_i (an upper bound) on any residual
subset, not a polynomial-density assumption of that
subset. This distinction matters when earlier passes
have removed many labels. For r'<C₀·4q_i buy all
reference labels in that parent; their normalized
charge summed over parents is O(ρ)=O(q_i).

Summing the local costs over parents and the constant
number of residual passes uses total m_i times the
number of parents equal to 2^{S_i}=1/u. Thus
```
  g(k)=O(q_i log(2D_i)), and g(k)=O(log(2D_i))
                    whenever ρ≥C₁ q_i H_i³.
```
The latter holds because all high digits disappear at
that local threshold. The stopping condition gives
ρ≥C, and log₂ρ=S_i−z. So the only exceptional thresholds
are in intervals with
```
            log₂ C ≤ S_i−z ≤ O(log q_i + log H_i)
                           = O_{γ}(L^γ).
```
There are O_{a,b}(1) such intervals. This proves the
all-ball upper profile. The programmed lower bound
of the exact-mass construction applies unchanged to
one consecutive dyadic window of size Θ(L^γ),
at amplitude Ω(L^(1−γ) log L). For sufficiently
large L the ordinary bound O(log L) is smaller.
Thus the large-amplitude count has matching order.
The lower dyadic sum is Ω(L log L); the exceptional
upper is O(L^γ · L^(1−γ) log L) and all other O(L)
dyadics contribute only O(L log L), as claimed.

Run python3 -B check.py for exact residue/occupancy,
B₀-exception and threshold-budget controls. Proofs of
cylinder occupancy and the all-local-ball theorem are
the linked results, not simulated by the finite checks.
