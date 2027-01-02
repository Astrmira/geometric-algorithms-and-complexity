# Full unit co-point count when an ordinary role has height two

## Main theorem and scope

For a finite strict planar score stock S=(a,c,d), a+c+d=0,
suppose the maximum chain height in at least one ordinary role
is at most two. Then its actual positive unit co-point volume
satisfies

                           V(S) >= |S|.

The new proof below establishes the full mixed-d height-two
one-loop branch. Combined with the already established all-loop
branch (or the canonical argument in §7), it closes the entire
unit height-two subclass. By cyclically relabeling roles it
holds whenever ANY ordinary role has height at most two. This
does not claim the unrestricted co-point conjecture, the weighted
version in unrestricted supports, or the general Erdős–Szekeres
conjecture.

This proof replaces the earlier separated-d, no-tail, and
separated-d compression results by a single short choice of
payments. In particular its success does not assume the raw
adaptive rank labels are injective, nor any statistical claim.

## 1. Actual two-chain structure, full pair body and second layer

Work in role0, with ordinary order a,c both strictly increasing
and opposite F0 order a increasing, c decreasing. In height
exactly two let A be its ordinary minima, B the non-minima
(sinks). A and B are each a single F0 chain, since two minima
cannot be ordinary comparable and two sinks cannot be ordinary
comparable (the latter would give a chain of length three).
Every ordinary pair goes from A to B.

Let x be the A root of maximum a that has any ordinary successor;
let y be the B root of maximum a (equivalently minimum c in B).
Every ordinary predecessor of y lies in A and has a no larger
than a_x. Since A is an F0 chain, c_x is no larger than the
c of that predecessor, thus c_x<c_y. Some B successor of x has
a>a_x, so a_y>a_x. Therefore x ordinarily precedes y. This
argument shows the full height-two cut region is the single
wedge a<=a_x,c>=c_y: any admissible two-root ordinary chain
implies these inequalities because its source a<=a_x and its
sink c>=c_y. Conversely both x,y are admitted by every such
cut. Write df=-a_x-c_y.

Let D=D_12(S) denote the unrestricted pair body of actual positive
unit heights in role1 (c,d ordinary increasing) and role2
(d,a ordinary increasing) at any plane cut. At a cut (a,c,d)
role1 uses roots with c_root>=c,d_root<=d, and role2 uses
d_root>=d,a_root<=a. Write K=K_f for this same genuine pair body
restricted to a<=a_x,c>=c_y. Both D and K are Young downsets.
By the preceding wedge identification, K is exactly the actual
projection of the height-two layer of the co-point body (not a
sum of independent d-threshold rectangles with the plane
constraint forgotten).

At any height-one supporting pair cell, let E be the actual
positive first-layer projection. Then V=|E|+|K|, since the role0
height is at most two. We will prove the unconditional inequality

                            |S| <= |D|+|K|.                 (1)

When the F0 poset has one maximal root z, which dominates every
root, E=D. This can also be seen directly, without using a critical
arc formula. Given supporting role1/role2 chains at d=d0, set
A0=max a of the role2 chain, C0=min c of the role1 chain.
We may choose a in [A0,a_z] and c in [c_z,C0] with a+c=-d0:
the endpoint of the role2 chain attaining a=A0 has d>=d0,
c>=c_z, hence A0+c_z<=-d0. The endpoint of the role1 chain
attaining c=C0 has d<=d0,a<=a_z, hence a_z+C0>=-d0.
The two interval sums therefore contain -d0. This adjusted
cut preserves both partner chains and admits z in role0.
It follows that (1) is the desired original count in that
branch. For two maximal roots, see §7.

Partition A further into X={i in A:a_i<=a_x}, and
T={i in A:a_i>a_x}. All roots of T are in a common F0 suffix
AFTER EVERY B root, as well as after all of X. Indeed A is
an F0 chain and any t in T has c_t<c_x<c_y<=c_b for every
b in B. Since t is after the last A source, it cannot
ordinarily precede any b. The displayed strict c inequality
then forces a_t>a_b for all b. In particular T lies below every
B in c as well. Some roots in X can themselves be isolated;
we do not require X to consist exclusively of sources.

Set L={roots a<=a_x} and U={roots c>=c_y}, inclusive.

## 2. Full true start codes and their duplicate debt

For each root i let p_i be the length of the longest actual
F0 chain starting at i with strictly decreasing d, and q_i
the analogous increasing-d start rank. These can equivalently
be computed as the decreasing-start rank of d in the entire
c-descending word, and increasing-start rank in the entire
a-increasing word: c,d strictly decreasing force a strictly
increasing by zero sum, and a,d increasing force c decreasing.

The code (p_i,q_i) belongs to D. Reverse the first witness chain
to get an actual role1 increasing c,d chain with all d<=d_i;
the second is a role2 increasing a,d chain with d>=d_i.
Choose d=d_i and a large enough (c=-a-d_i correspondingly
small) to fit both partners. This uses the unrestricted pair
body, not the cut at root i itself.

For two F0-comparable roots i before j:
if d_i>d_j then p_i>p_j; otherwise q_i>q_j. Thus a double
code must be an ordinary0 comparable pair i→j, i in A and
j in B; by height two every code has multiplicity at most two.
Each repeated pair has p_i=p_j, q_i=q_j, and both endpoint
lists of repeated pairs contain no repeats.

Writing R for these double-code pairs, we have

    |S| = |distinct full codes| + |R|,
    |distinct full codes| <= |D|.

It remains to pay every repeated pair by a distinct cell of K.

## 3. Exact elementary Monge rule for rank truncation

For a word of distinct scalars, positions u<v with scalar
at u larger than at v, let L_u(t),L_v(t) be their increasing
start ranks in the prefix ending at t>=v. Then

               L_u(t)-L_v(t) is nonincreasing in t.          (2)

Proof. Represent increasing chains by northeast lattice paths
through distinct-position, distinct-value grid points, earning
one at each word point. The maximal path weight from a specified
word point to the top boundary at position t is its start rank:
no two weighted points have the same coordinate in either
direction, and the starting point itself is included.

For v<=t<t', choose optimal paths from u to (t',top) and from
v to (t,top), using a top row strictly above all word points.
At position v the first path is strictly above v (its start
value was higher); at position t the second path is at top.
The two northeast paths intersect, including when the
intersection lies on a boundary segment. Exchange their
tails at a common grid vertex. The resulting paths run from
u to (t,top) and v to (t',top); the sum of weights is
unchanged (a shared weighted vertex is counted once in each
path both before and after the exchange). Hence
L_u(t)+L_v(t')>=L_u(t')+L_v(t), proving (2).
Negating values proves the decreasing-start version.

In our actual stock, for an ordinary repeated pair i→j,
i precedes j in a-order with d_i>d_j. By (2) and q_i=q_j
at the final horizon, whenever the a-prefix contains both
roots, q_i(prefix)>=q_j(prefix). Similarly j precedes i
in c-descending order with -d_j>-d_i, and p_j=p_i
gives p_j(c-prefix)>=p_i(c-prefix) whenever that prefix
contains both roots. These are the exact Monge comparisons
used below. The prefixes include the actual cut boundaries.

## 4. Adaptive cut membership

For a repeated pair i→j put

    A_j = min(a_x,-c_y-d_j),
    C_i = max(c_y,-a_x-d_i),
    t_ij = -A_j-C_i.

As d_j<d_i, at most one of the two boundary truncations is
active. If df lies in [d_j,d_i], t_ij=df; if df>d_i, t_ij=d_i;
if df<d_j, t_ij=d_j. Thus d_j<=t_ij<=d_i. Furthermore A_j>=a_i
and C_i<=c_j because the nontrivial a bound is
-c_y-d_j=a_j+c_j-c_y>=a_j>a_i, and the nontrivial c bound is
-a_x-d_i=c_i+a_i-a_x<=c_i<c_j.

Let P=p_j restricted to roots with c>=C_i and Q=q_i restricted
to roots with a<=A_j. Their two actual start chains have,
respectively, decreasing d<=d_j and increasing d>=d_i.
Reverse the first to make a genuine role1 chain; the second
already is role2. Both are admissible at the ACTUAL plane
cut (A_j,C_i,t_ij). Hence (P,Q) belongs to K, with both positive.
Every pair of positive integer coordinates no larger than P,Q
also belongs to K.

Classify the repeated pair as low if d_i<df, high if d_j>df,
and neutral otherwise (d_j<=df<=d_i).

## 5. Two options and their membership

Write p_i^X for decreasing start rank within the F0 chain X,
q_i^L for increasing start rank in stock L, p_j^U for decreasing
start rank in stock U, and q_j^B for increasing start rank
within chain B. For any repeated pair i→j define formal options

       Acode(i) = (p_i^X, q_i^L),
       Bcode(j) = (p_j^U, q_j^B).

They are positive because i is a source with i in X⊂L and
j in B⊂U. We prove:
- low and neutral pairs may use Acode in K;
- high and neutral pairs may use Bcode in K;
- for neutral pairs the A option is weakly northwest in its
  coordinates, namely Acode.p<=Bcode.p and Acode.q>=Bcode.q.

### 5a. Low and high

For a low pair, C_i=-a_x-d_i>c_y and A_j=a_x. Every member
of a decreasing witness chain from i within X has a<=a_x
and d<=d_i, hence c=-a-d>=C_i. Both i,j are included in this
c cutoff (C_i<=c_i<c_j). By (2),
    P=p_j(c>=C_i) >= p_i(c>=C_i) >= p_i^X.
Also Q=q_i^L. So Acode is in the downset K.

For a high pair, A_j=-c_y-d_j<a_x and C_i=c_y. Every member
of an increasing witness chain from j within B has c>=c_y
and d>=d_j, hence a=-c-d<=A_j. Both i,j are included in this
a cutoff (A_j>=a_j>a_i). By (2),
    Q=q_i(a<=A_j) >= q_j(a<=A_j) >= q_j^B.
Also P=p_j^U. Thus Bcode is in K.

### 5b. Neutral A option

For a neutral pair, adaptive (P,Q)=(p_j^U,q_i^L).
Take a longest decreasing chain from its A endpoint i
within X, of length p_i^X.

If its last d<=df, that last root has c=-a-d>=-a_x-df=c_y.
Since c decreases along the chain, every member has c>=c_y;
so i,j both belong to U and by (2)
    p_j^U >= p_i^U >= p_i^X.

Otherwise every d on the chosen X chain is strictly >df.
Let h be the length of the longest decreasing subsequence
within the common F0 tail T using roots d<=df (zero if empty).
Append such a subsequence to the whole chosen X chain:
all T follows X in F0 and the crossing d inequality is
strict. Therefore
    p_i >= p_i^X+h.

On the other hand any maximum decreasing start chain from j
has d<=d_j<=df. Its initial part with c>=c_y is legal for p_j^U.
Every remaining root (c<c_y) belongs to A, since no B has
c<c_y. It cannot be within X: a<=a_x and c<c_y would give
d=-a-c>df. Hence it belongs to T and has d<=df. The remaining
tail has length at most h, and
    p_j <= p_j^U+h.
Equality of the full paired p codes implies p_i^X<=p_j^U.
This argument does not assume the full A and B d ranges
are separated; only the rank witness and its stated df side
are relevant.

Thus in either case p_i^X<=P and q_i^L=Q, proving A membership.

### 5c. Neutral B option

Take a longest increasing start chain from j within B,
of length q_j^B. If its last d>=df, its last root has
a=-c-d<=-c_y-df=a_x. All earlier roots of the chain also
have a<=a_x, so i,j are included in L, and by (2)
    q_i^L >= q_j^L >= q_j^B.

Otherwise all d in the chosen B chain are strictly below df.
Let h be the length of a longest increasing subsequence in T
using d>=df. Because every T is after EVERY B in F0, append
that entire subsequence to the chosen B chain, giving
    q_j >= q_j^B+h.

Any full increasing start chain from i has d>=d_i>=df.
Its prefix with a<=a_x has length at most q_i^L. A remaining
root with a>a_x cannot be in B (c>=c_y would imply d<df),
so lies in the same common tail T, with d>=df. Its length
is at most h:
    q_i <= q_i^L+h.
The full paired q equality gives q_j^B<=q_i^L. Thus B belongs
to K. Together §§5b–c establish the two asserted neutral
coordinate inequalities, including boundary equalities at df.

## 6. The single payment choice is injective for arbitrary mixed d

Choose Acode for every LOW repeated pair, and Bcode for
every NEUTRAL or HIGH repeated pair. No optimization or
matching algorithm is needed.

All A options at distinct A endpoints are distinct:
X is one F0 chain, so if an earlier root has larger d,
its p_i^X strictly exceeds that of the later root; otherwise
its q_i^L strictly exceeds the later root's. All endpoints
are in X⊂L. Similarly all B options at distinct B endpoints
are distinct by the F0 chain B, with p_j^U computed on a stock
containing all B and q_j^B on B. Consequently a collision
can only be between a chosen low A option and a chosen
neutral or high B option.

First take a low chosen A root s (d_s<df) and a high chosen
B root j (d_j>df). They are F0 comparable, since ordinary
comparability could only go A→B and would force d_s>d_j.
Both belong to both cut stocks L,U:
low A is a source with d_s<df, so c_s=-a_s-d_s>c_y;
high B has c_j>=c_y,d_j>df, so a_j<a_x.

If s precedes j in F0, their d increases and q_s^L>q_j^L.
Every increasing chain from this high j within B lies in
L, since c>=c_y,d>=d_j>df implies a<a_x. Hence
q_s^L>q_j^L>=q_j^B, and the two chosen Q coordinates differ.
If j precedes s, d decreases, giving p_j^U>p_s^U.
Every decreasing chain starting at this low s inside X lies
in U, as a<=a_x,d<=d_s<df implies c>c_y. Thus
p_j^U>p_s^U>=p_s^X, so their P coordinates differ.

Now suppose a low A option Acode(s) equals the chosen
Bcode(j) of a neutral pair i→j. Its unchosen A option
has by §§5b–c
       p_i^X <= p_j^U = p_s^X,
       q_i^L >= q_j^B = q_s^L.
But i and s are both in the F0 chain X, with d_i>=df>d_s.
If i precedes s, their decreasing comparison makes
p_i^X>p_s^X, a contradiction. If s precedes i, their increasing
comparison makes q_s^L>q_i^L, again a contradiction.
The endpoints are distinct, so these exhaust the possibilities.
This is the crucial simple neutral option argument; no
multigroup collision assumption is needed.

Every repeated pair is therefore paid by a distinct actual
cell of K. Combining with §2 proves (1) and, whenever there
is a single F0 maximum, the actual original V>=|S| count.
This is the complete arbitrary mixed-d one-loop height-two
case, strictly stronger than the previous separated-d proofs.

## 7. Completion of the entire height-at-most-two class

The F0 poset has width equal to ordinary role0 height,
because incomparable distinct roots in F0 form exactly an
ordinary comparable pair. Thus in height two it has at most
two maximal roots. A unique maximal root dominates every
root of the finite F0 poset, so §1 applies and proves V>=n.

If there are two maximal roots, they form one ordinary pair
and are the last roots of the chains A and B. This is precisely
the previously established all-loop case. For clarity its
unit count also follows directly from the earlier actual
canonical pair-cell theorem (used here as an established
tool): for each positive role1/role2 degree pair cell there
is a canonical role0 rectangle whose height equals the
maximum plane height at this cell and which dominates all
actual supporting cuts' admissible role0 root sets.

Within A alone the true pair ranks of its F0 chain are
all distinct and give at least |A| pair cells. Each such
cell has an actual supporting cut admitting the last A
root as a role0 root, by the same two interval-sum argument
in §1 applied within A. The same holds for at least |B|
cells of B admitting its last root. Each cell appearing in
both sets has BOTH distinct last roots in the full stock
canonical rectangle, and they are ordinarily comparable.
Its canonical role0 height is therefore at least two.
A cell appearing in only one set has height at least one.
Summation proves V>=|A|+|B| directly, which is the known
two-loop branch. This use of the canonical maximum-height
theorem is the only previously proved non-elementary
co-point ingredient of the full height-two result. It is
NOT the unrestricted Hall conjecture or an assumed count.

For height one, the entire stock is one F0 chain with one
maximum, all true p/q codes are distinct, and §1's interval
sum adjustment makes all n codes positive first-layer
cells. Hence V>=n there as well.

Since roles may be cyclically permuted, the original
positive unit volume count is now closed whenever at least
one ordinary chain height is at most two. General height
three or larger is not covered.

## 8. Exact replay, provenance, and limitations

The native controls compute actual integer (a,c,d) stocks,
their ordinary-height-two minima and sinks, the exact plane
rank chains, and each actual cut intersection of two lines of
different directions from a=a_z,c=c_z,d=d_z. Each arrangement
cell closure is pointed (there are lines in both a and c
directions) and has a vertex. Weak cut membership persists
on taking its closure, so the finite intersection enumeration
gives the exact full positive plane volume and true K.
The controls independently verify the one-maximum D+K formula,
the actual second-layer equality, the individual option
membership and coordinate inequalities, and the simple
low-A/neutral-high-B payment injection. The neutral tail
inequalities are also checked numerically as exact integer
ranks, in both possible threshold cases.

6,000 real strict height-two stocks (5,000 with one maximum,
including 3,554 mixed d; 1,000 with two maxima), 68,169 roots,
5,332 repeated payments (984 low, 3,557 neutral, 791 high),
5,000 stocks with nonempty isolated A-tail, and 58 with all
three pair types. The controls evaluate 843,513 genuine K
cuts and 2,526,715 full plane cuts. They separately certify
20 neutral-A Monge, 3,537 neutral-A tail, 9 neutral-B Monge,
and 3,548 neutral-B tail cases. Actual total volume 147,211;
all checked memberships, full-volume counts and injections
pass. C67's explicit five-point counterexample to the previous
nonadaptive rank payment is included and corrected. No
statistical assumption enters the proof.

A/B ordinary height-two decomposition, the role0 second-layer
geometry, and the canonical pair-cell theorem are from C67's
earlier co-point toolkit; the root has previously audited
those. C67 also identified the essential actual plane sum
condition and supplied the five-root counterexample.
New in this proof are the true duplicate-code payment,
plane-adaptive membership, prefix Monge comparison,
neutral shared-tail comparison, and simple two-option
payment injection. This packet subsumes the earlier
adaptive no-tail packet
c4312594c3ac3fe8f36db8b7e5f97976fbd4b4d914c743a81cb0004fd0a06d36
and complete separated-d packet
584bf46b8b351b4f950262ebf11fdf8e93a3f24a412f6c30cd45f5948d38dba4
in the indicated height-two scope, but does not overwrite
their historical evidence.

The proof is unit-weight throughout. It does not establish a
weighted arbitrary-coefficient analogue at fixed support
height two, since clone replication can change the height.
It does not claim the unrestricted co-point count, any
general ES7 proof, or applicability to greater height with
several nonloop critical arcs.
