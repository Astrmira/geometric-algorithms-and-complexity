# Every fixed unused-count DS3 survivor layer admits a linear-time tree evaluator

This generalizes the exact u=0,1,2,3 formulas in the earlier
survivor-DP packets. It does not claim a uniformly efficient
algorithm in arbitrary unused count u.

**Theorem.** For each fixed u≥0, the maximum continuation
length f(p,u) of the order-three Davenport–Schinzel live-label
survivor recurrence on a 312-avoiding permutation p of r
live ranks is computable in O_u(r) arithmetic operations using
its Catalan minimum-root tree. In particular, a fixed number
of final unused-label layers of the dense Catalan recurrence
may be replaced by exact linear tree scans instead of full
state expansion.

The proof gives a constructive finite-dimensional max-plus
tree representation. Its straightforward dimension growth is
very large in u (d_0=1 and d_{j+1}=d_j²+2d_j), so this is a
fixed-u statement and not a polynomial-time algorithm for a
general alphabet of unbounded size.

## 1. Repeat closure and first fresh label

Use ordinary max-plus notation: addition of tropical scalars
is maximum, multiplication is ordinary addition, and tropical
zero is −∞. Write ⊕ and ⊗ for tropical sum and product.

As in the preceding packets, an old repeat selecting nonfinal
rank x deletes d smaller ranks strictly to its right and moves
x to the end, then standardizes. Charge normalized reward 1−2d
to that move. For any scalar or vector terminal-payoff function
v of a survivor permutation, define its repeat closure
`Q=Φ(v)` componentwise as the maximum over all old-repeat
paths of accumulated normalized reward plus the terminal
v-value. The zero-step path is permitted. Every path is finite:
the earlier potential 2r−1−(right-to-left maxima) strictly
decreases under each old move. Thus no unbounded path reward
is involved.

For u>0 an optimal continuation has a first fresh label (if
none is taken, one can always append it to extend the path).
Normalize

```
F_u(p)=f(p,u)−2|p|−3u.
```

If an old prefix uses k repeats deleting total D ranks, ending
at q, appending a fresh largest rank contributes one ordinary
step and changes the base term by two. Therefore exactly

```
F_{u+1}(p)=Φ[q ↦ F_u(q max)](p).
```

The u=0 formula is already explicit, and F_0(q max)=−2
for every q: appending the maximum creates precisely one
right-to-left maximum. Hence F_1(p)=Φ(0)(p)−2.

## 2. A closed class of tropical tree representations

For a 312-avoiding permutation p write p=L 0 R for its
minimum-root decomposition, with all values of L below all
values of R. Write AB for direct sum (all A ranks below B).

A finite-dimensional vector representation v(p) in the
following class has:

* explicit values v(empty), v(singleton), and a permanent
  zero component, so constants can be represented linearly;
* when R is nonempty, a max-plus matrix B(v(L)) satisfying
  v(L 0 R)=B(v(L))⊗v(R);
* when R is empty and L nonempty, a constant matrix C
  satisfying v(L 0)=C⊗v(L);
* a direct-sum matrix D(v(A)) satisfying
  v(AB)=D(v(A))⊗v(B) for B nonempty, with
  D(v(empty))=I.

All entries of B(v) and D(v) are max-plus linear functions
of the coordinates of v. The constant-zero coordinate lets
us express affine constants as linear terms. Each of these
rules is a finite fixed-size tropical linear or matrix
operation when the dimension is fixed. The one-dimensional
constant-zero vector v_0(p)=0 belongs to the class.

We show that extending v by its repeat closure q=Φ(v) and
a matrix statistic E preserves this class exactly.

## 3. Minimum-deletion recurrence for arbitrary terminal payoff

Consider an old-repeat path from p=L 0 R.

If the minimum is deleted at some point, project the path
onto p' = LR with that minimum removed. Each retained
repeat has the same reward, except for the deletion move
whose reward in the projected sequence is either two
larger, or whose projected effect vanishes and whose
original reward is −1. The minimum can itself be repeated
at most once before it is deleted: if repeated, it is final,
and any further old repeat deletes it. Thus the projected
reward bounds the original reward, with an additional
one-unit deficit if the minimum was originally final
(in that case no initial minimum repeat is possible).
The final terminal state after deletion is literally the
same as in the projected path, so this argument is valid
for every terminal payoff component v_i, not only LIS or
a specific prior formula. Conversely, if the minimum is
nonfinal, repeat it then repeat the old last entry; these
two moves delete exactly the minimum, restore all other
entries, and have net reward 0. If the minimum is final
and there is another entry, repeat the penultimate entry,
deleting exactly the minimum with reward −1. Thus the
deleting branch attains q(LR) with deficit [R empty].
For a singleton the deletion is impossible and is handled
explicitly.

If the minimum remains throughout the path, no entry of
L can ever be repeated. The suffix R independently
evolves by old-repeat moves to S. If R is nonempty,
S is nonempty (no old-repeat move removes every live
entry). We can either stop with the minimum still in place,
giving terminal v(L 0 S), or make one final repeat of it,
with reward +1 and terminal v(L S 0).
The latter terminal is described by C because L S is
nonempty. If R is empty, no old repeat can retain the
minimum, so the only retaining payoff is v(L 0).

Define the following d×d max-plus matrix, with d the
dimension of v:

```
M(v(L)) = B(v(L)) ⊕ [1 + C⊗D(v(L))].
```

When R is nonempty, the two retaining terminal payoffs
are B(v(L))⊗v(S) and 1+C⊗D(v(L))⊗v(S).
The closure commutes with a fixed max-plus linear combination
because maxima over finitely many paths and over finitely
many coordinates may be interchanged. Hence we obtain the
vector equality

```
q(L 0 R)=q(LR) ⊕ M(v(L))⊗q(R)     if R is nonempty;
q(L 0)= (q(L)−1) ⊕ C⊗v(L)          if L nonempty.
```

For the two base trees q(empty)=v(empty) and
q(singleton)=v(singleton), since no old-repeat move is legal.

## 4. The direct-sum transfer of the closure

Define a matrix statistic on every tree:

```
E(empty)=I,
E(L 0 R)=[E(L)⊕M(v(L))]⊗E(R).
```

For any A,B (including B empty),

```
E(AB)=E(A)⊗E(B).
```

Proof by induction on |A|: for A=L 0 R the root of AB
has the same left subtree L and suffix R B. Apply the
induction hypothesis to R B, then associativity of
matrix multiplication. The base A empty is identity.

For B nonempty, a separate induction using the recurrence
in section 3 proves

```
q(AB)=E(A)⊗q(B).
```

Indeed for A=L 0 R the minimum has nonempty suffix R B.
The two terms in the recurrence are
q(LR B) and M(v(L))⊗q(RB). Apply induction to LR and R,
then use E(LR)=E(L)⊗E(R) and tropical distributivity.
The result is exactly E(A)⊗q(B).
Thus for a genuine nonempty right subtree,

```
q(L 0 R)=[E(L)⊕M(v(L))]⊗q(R).
```

This is the desired closed local tree rule, with no recursive
expansion over all old-repeat successors.

## 5. Preservation of the representation class

Set the new vector

```
v⁺(p)=(v(p),q(p),vec(E(p))).
```

It has dimension d⁺=2d+d² and retains a constant-zero
component from v. The empty and singleton values are explicit,
using q=v on those two trees and the formula for E.

For a nonempty right subtree its root rule is block-diagonal:
the old v block uses B(v(L)); q uses T=E(L)⊕M(v(L));
each column of E uses the same matrix T. Every matrix entry
is max-plus linear in the coordinates of v⁺(L).
For the terminal-root rule with L nonempty, the old v block
uses C, q uses (q(L)−1)⊕C v(L), and E uses
E(L)⊕M(v(L)). These are all max-plus linear in v⁺(L);
thus they define a constant matrix C⁺. The singleton was
handled explicitly and is not incorrectly given a deletion
branch.

Likewise its direct-sum rule for nonempty B is block-diagonal:
v uses D(v(A)), q uses E(A), and each column of E(B) is
multiplied by E(A). All entries are linear in the v⁺(A)
coordinates. At A empty it is the identity.
Consequently v⁺ satisfies every condition in section 2.

This construction is effective. A linear entry function's
coefficient vector can be obtained by evaluating it on the
tropical unit vectors (one zero and all other coordinates
−∞), as done in the independent generic checker.

## 6. Induction through an arbitrary fixed number of fresh labels

Starting with the one-dimensional zero representation, apply
the extension to obtain v_1 containing Φ(0). The normalized
F_1 is a fixed max-plus linear projection of v_1, namely
its closure component minus two.

Suppose F_u(p)=a_u⊗v_u(p) for some fixed row a_u. Then

```
F_u(q max)=a_u⊗D(v_u(q))⊗v_u(singleton)
```

is a max-plus linear function of v_u(q): the first and
last factors are fixed, and each matrix entry of D is
linear in that vector. The repeat closure of such a linear
combination is the same combination of the componentwise
closures. Therefore F_{u+1} is a fixed linear projection
of the newly extended v_{u+1}. The induction proves the
claim for every fixed u.

Once u is fixed, all finite matrices and rows can be
precompiled. Evaluate the entire representation by one
postorder pass over the Catalan minimum-root tree, whose
nodes can be found in linear time using the inverse permutation.
Each node needs a fixed finite number of finite-dimensional
max-plus operations. Recover f(p,u)=2r+3u+F_u(p).
The earlier explicit formulas for u≤3 are much smaller
specializations; the generic construction is intentionally
uncompressed and should not be confused with practical
complexity uniform in u.

## Independent control

The supplied generic JavaScript constructor builds the
entire tropical representation from scratch using only
the constant-zero base, with dimensions (1,3,15,255)
through u=3. It then compares the resulting f(p,u)
for each u=1,2,3 on all 626 Catalan permutations of sizes
0 through 7 against the original unrestricted-fresh and
old-repeat continuation DP, with 33,313 memoized states
and no closed-form shortcut. All 1,878 comparisons agree.
It also checks generic matrix direct-sum transfer on
65 states and root evaluation on 63 states componentwise
at dimension 255. All match. Run `node check.js`.

This is a mathematical structural algorithm theorem for the
finite DS3 survivor recurrence. It does not assert a general
closed extremal formula for λ₃(n), a uniform polytime
bound in n, or any further physical cubic realizability.
