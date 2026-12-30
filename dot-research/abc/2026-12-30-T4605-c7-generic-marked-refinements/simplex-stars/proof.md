# Generic independent transfer graphs have translated-simplex stars

This is a structural consequence of the genuine translation and
swapped-reflection mechanisms in the generic marked-pair analysis.
It does not by itself improve the unrestricted DS3-length bound.

## 1. The normalized incidence map

Use fixed leading triples, and old constants D algebraically
independent over the fixed leading field K_0. Suppose a subfamily
of endpoint-uncharged marked pairs uses the independent-field
transfer branches of the preceding proof. In each such mark the
two old colors remain independent degree-three cyclic fields over
the common offset field; the corresponding new colors have
translated or reflected root lists. All old colors of this
subfamily are globally distinct.

For each corresponding old/new endpoint color pair, write
old e={i,j}, new g={i,k}, with the same marked owner i.
Let X=D+d be the new constants. The monic translated polynomial
identity (preserved field order) or monic negative-reflection
identity (swapped field order) gives exactly

$$b_g\cdot X=\sigma_e b_e\cdot D+c_e,$$

where

$$b_{\{i,j\}}=(\mathbf e_i-\mathbf e_j)/(A_i-A_j),$$

the sign σ_e is +1 for translation, −1 for reflection, and
c_e belongs to K_0. Indeed the relevant translation h is a
difference of normalized means, and the reflection parameter
is their sum, both fixed-leading quantities. Comparing constant
coefficients of the monic identities gives the displayed equation.

No new color can be reused by two different old colors in these
transfers. If it were, subtracting its two displayed equations
would give a nontrivial affine linear relation in the algebraically
independent D, since the normalized incidence vectors of different
old unordered colors have different supports and cannot equal
even up to sign.

For any relation over K_0 among the new b_g vectors, applying
the equations and using algebraic independence of D gives the
same relation among the corresponding signed old b_e vectors
(and zero sum of the constant terms). Thus there is a well-defined
linear map from the span of the new normalized incidence rows
to the old rows, taking b_g to σ_e b_e. In particular every edge
subset's old graphic rank is at most its corresponding new
graphic rank. The row map can be extended linearly to the ambient
coefficient-label vector space. Write y_v for the image of its
coordinate basis vector at label v. Then each transfer edge has

$$
y_i-y_k=\alpha_e(\mathbf e_i-\mathbf e_j),\qquad
\alpha_e=\sigma_e\,\frac{A_i-A_k}{A_i-A_j}>0 .
$$

The strict positivity of α_e follows from the new midpoint
margin: same leading sign for a translation, opposite leading
sign for a reflection, exactly as in the dangerous-signature
proof. These vectors are an algebraic potential representation
of the actual transfer equations, not original polynomial
coefficient points.

## 2. Disjoint owner/donor role reduction

Consider any subfamily in which its marked owner labels form
a set I disjoint from all its old and new donor labels.
This is not an automatic property of the whole family.
However a random bipartition of labels, retaining a mark only
when its owner is in I and its four old/new donor labels all
outside I, retains each mark with probability at least 1/32.
All donors differ from the owner; repetitions among the
four only improve the probability. Thus some such subfamily
has at least a constant fraction of any original family.

Form the simple bipartite new transfer graph with edges i-k
(the marked owner and its new corresponding donor) and remember
the old donor j on each edge. Edges at each owner have distinct
old donor labels since old colors are globally distinct. The
new graph is simple by the injectivity of new colors just proved.

## 3. Translated simplex stars in each biconnected block

Take any biconnected block B of the new transfer graph, and
an owner i in it. For every edge of B not incident to i,
the i-coordinate of its potential difference is zero:
its designated owner is another owner, and its old donor is
not in I. Since B−i is connected, all neighbors k of i
in B have the same i-coordinate y_{k,i}. On each edge i-k
the displayed potential difference then shows α_e is the
same positive scalar α_i, independent of its incident
edge in B.

Set z_i=y_i−α_i e_i for owners of this block, and z_k=y_k
for its new donors. The potential identities become

$$z_k-z_i=\alpha_i\mathbf e_j.$$

Thus the donor points adjacent to a fixed owner are a subset
of vertices of a translated simplex of edge-coordinate
directions, with different coordinate labels j. Along any
two-step path through an owner, the two donor points have
the same sum of coordinates; all donor points in the block
therefore lie in a common affine sum hyperplane.

If two owners i,i' share two distinct new donors k,l in
this block, subtract their two simplex-star identities:

$$
z_k-z_l=\alpha_i(\mathbf e_j-\mathbf e_{j'})
=\alpha_{i'}(\mathbf e_{\tilde j}-\mathbf e_{\tilde j'}).
$$

Both scalars are positive, and each difference is of two
distinct basis coordinates. Thus α_i=α_{i'}=α,
j=tilde j, j'=tilde j', and z_i=z_{i'}.
In particular a common donor vertex k has the same old
mapped coordinate label for both owners, and similarly
all other common donors. This is an exact rigidity
condition even if the original overall row map is
not injective.

## 4. Distinct leading values: forbidden common-neighbor patterns

Assume now additionally that all the relevant leading
coefficients A_v are pairwise distinct for distinct labels.
At a shared new donor k with corresponding old donor j
and the two owners i,i' above, the leading relation is

$$
A_k=A_i+\sigma\,\alpha(A_j-A_i)
=A_{i'}+\sigma'\,\alpha(A_j-A_{i'}).
$$

The signs must be different. If both σ=σ'=-1,
subtraction gives (1+α)(A_i-A_{i'})=0, impossible.
If both are +1, subtraction gives α=1 since the
owners have distinct leading values. Then A_k=A_j,
which by distinctness implies k=j. But a genuine
positive translation cannot use the same old and
new color, because its mean would be unchanged and
the shift would be zero. Thus equal positive signs
are also impossible.

With opposite signs, if σ=+1,σ'=-1 the old donor's
leading value is determined uniquely by

$$
2\alpha A_j=(1+\alpha)A_{i'}-(1-\alpha)A_i.
$$

For σ=-1,σ'=+1 the analogous formula interchanges
i,i'. Consequently two distinct common donors cannot
have the same sign orientation at owner i: their
corresponding old donor labels are distinct, whereas
that formula would force equal old leading values.

Every pair of owners with at least two common donors
lies in a single biconnected block (the 4-cycle).
If there are three common donors, the K_{2,3} subgraph
likewise lies in a single block, and two of its common
donors must have the same sign orientation, impossible.
Thus the mixed translation/reflection new transfer
graph is K_{2,3}-free on its owner side; if two common
donors exist their four transfer signs alternate around
the square. In a wholly translation or wholly reflection
subfamily no 4-cycle can occur at all.

The qualification of distinct leading values matters.
This is a constraint on a subfamily of independent-field
transfers with disjoint owner/donor roles, not on
arbitrary marked-pair geometry. It does not yet give
the desired unrestricted **linear** mark count:
even C4-free incidence graphs can have superlinear
edge counts. It is nevertheless a concrete restriction
on possible exceptional transfer constructions.

## 5. Independent exact algebraic controls

Run python3 check.py. It gives an explicit normalized
incidence potential square with alternating signs and
all six leading values distinct:
owners 0,10, old donors 15/2,5/2, new donors 15,−5,
common α=2 and signs (+,-,-,+) in row-major order.
It gives another square with all positive signs and
repeated leading values (α=1), showing why the
distinctness hypothesis is necessary for the algebraic
obstruction. These are **potential-equation controls**,
not asserted physical marked-pair witnesses.

An exact rational enumeration over distinct small
owner leading values, small positive rational α,
rational old donor leading candidates and both
signs independently checks the common-donor relation.
There are 498 single-shared-donor solutions and
244 admissible pairs with all involved leading
values distinct; each pair has precisely alternating
signs. There is no admissible triple with all values
distinct. This checks the algebra, not a substitute
for the uniform proof. The genuine small translation
and reflection physical witnesses are in the preceding
dangerous-signature matching packet.
