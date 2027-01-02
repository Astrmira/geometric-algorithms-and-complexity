# Plane meet formula and rank-adjacent payment for arbitrary critical rank

The following are exact new structural/compositional results for
unit co-point geometry. They are not a proof of general height
three or of the unrestricted conjecture.

## 1. Exact plane meet and per-arc volume sum

For a fixed positive pair cell (p,q) in roles1,2, call a plane
cut supporting if both true partner chain heights are at least
p,q. Supporting cuts are closed under
    a*=min(a_1,a_2), c*=max(c_1,c_2), d*=-a*-c*.

If one original cut already has both specified endpoints, the
claim is immediate. Otherwise relabel so a_1<a_2,c_1<c_2.
Then d_2<d*<d_1. The role1 chain at cut2 is preserved
(c>=c_2,d<=d_2<=d*), and the role2 chain at cut1 is preserved
(a<=a_1,d>=d_1>=d*). No sum-zero constraint is lost.

For any actual unit critical role0 arc f=(x,y), define K_f
as the true role1/role2 pair body with the further two bounds
a<=a_x,c>=c_y, always retaining a+c+d=0. The preceding
critical mixed-difference theorem gives at every cut the
role0 height equal to the number of active critical arcs
(a<=a_x,c>=c_y). Each such active arc has its pair cell in K_f.

Conversely, for a fixed pair cell, choose one supporting
cut for every critical f whose K_f contains this cell. Take
their finite meet by the preceding closure theorem. The
result still supports both partners and simultaneously
activates every chosen arc (taking a smaller a and larger
c preserves the two arc inequalities). It follows that
the maximal attainable ordinary role0 height at the
given pair cell is EXACTLY the number of K_f containing it.
Summing over pair cells proves

                          V = sum_f |K_f|.

In particular overlapping K_f are counted with actual
multiplicity exactly, not approximated by a union. No
earlier canonical cut dominance theorem is needed for this
argument.

A critical loop at z uses W_z={a<=a_z,c>=c_z}. Any true
partner pair cell of a substock whose every root is
F0-dominated by z lies in K_z: if the role2 chain's largest
a is A and the role1 chain's smallest c is C, at d=d0
the interval [A+c_z,a_z+C] contains -d0 by the actual
endpoint roots (their d scores lie on the respective
required sides of d0). Choose a,c in [A,a_z],[c_z,C] with
that sum. Thus the loop admits its entire substock pair body.

This recovers the height-one bound and the two-loop
height-two bound directly (each F0 chain has distinct
true start codes, and its final root dominates it).
It also justifies the two nonloop budgets in the
height-three matching problem exactly.

## 2. Rank-adjacent payment theorem

Use the full-stock ordinary role0 starting rank s and ending
rank e (not ranks re-evaluated in a restricted subset).
For each critical arc f=(u_k,v_l), the preceding extremal rank
theorem defines u_k as the maximum input root with s=k, and
v_l as the minimum output root with e=l. For this section take
a nonloop arc with k,l>=2. Set ax=a_(u_k), cy=c_(v_l),
df=-ax-cy, L={a<=ax}, U={c>=cy}.

The following two actual F0 chains are defined using those
FULL-stock layer ranks:
       X={roots s=k,e=l-1},
       Y={roots s=k-1,e=l}.

Both are F0 chains (same ordinary starting rank, or same
ordinary ending rank, prevents comparability). Every X
root has a<=ax, every Y root has c>=cy. They may be empty.

Let R be ANY family of disjoint actual ordinary pairs i→j
whose source i is in X, sink j in Y, and whose full true
F0 start codes agree:
       p_i=p_j, q_i=q_j.
Here p is decreasing-d start rank in true F0, q increasing-d
start rank. Disjoint means that source endpoints are distinct
and sink endpoints distinct. It suffices for applications to
take adjacent edges in a full equal-code ordinary chain,
selected for this exact arc/rank type. The conclusion is:

       The family R has an injective payment into the ACTUAL K_f.

No ordinary height bound on the entire stock is made. In
particular this is a local multi-nonloop theorem.

### 2a. Adaptive cut and truncated Monge input

For each pair use the previously proved physical adaptive cut:
   A_j=min(ax,-cy-d_j), C_i=max(cy,-ax-d_i),
   d*=-A_j-C_i in [d_j,d_i].
The bounds are valid since i→j and the known source/sink
thresholds. The actual p_j restricted to c>=C_i and q_i
restricted to a<=A_j supply positive heights P,Q at this
cut, hence (P,Q) in K_f. This follows by reversal of the
genuine decreasing F0 chain and using a genuine increasing
F0 chain, as in the prior adaptive membership proof.

We use the prefix Monge comparison already proved by
planar path tail interchange: for starts u<v with larger
scalar at u, the increasing-start rank difference from
u and v is nonincreasing as their common prefix cutoff
grows. Decreasing version follows by value negation.
For the ordinary paired endpoints with equal full ranks,
this implies p_j(c-cut)>=p_i(c-cut) whenever both are
included, using c-descending order and scalar -d; and
q_i(a-cut)>=q_j(a-cut) whenever both included, using a
increasing order and scalar d.

Define options
   A(i)=(p_i^X,q_i^L), B(j)=(p_j^U,q_j^Y),
where superscripts mean genuine F0 start ranks within the
specified stock. All are positive. Low pairs have d_i<df,
high pairs have d_j>df, neutral otherwise.

### 2b. Membership on the low/high sides

For low pairs C_i=-ax-d_i>cy and A_j=ax.
Every decreasing start chain in X from i has a<=ax,d<=d_i,
hence c>=C_i. Since C_i<=c_i<c_j, the c-prefix contains
both starting roots, and
      P=p_j(c>=C_i)>=p_i(c>=C_i)>=p_i^X.
Also Q=q_i^L. Thus low A option lies in K_f.

For high pairs the dual argument has A_j=-cy-d_j<ax,
C_i=cy. Every increasing start chain from j within Y
has c>=cy,d>=d_j hence a<=A_j. The a-prefix includes both
roots, Monge gives Q>=q_j^Y, and P=p_j^U. High B option
lies in K_f.

### 2c. Neutral option membership using full-stock rank extremality

For neutral pairs P=p_j^U,Q=q_i^L. Take a longest decreasing
chain within X from i, of length p_i^X.

If its last d<=df, that last root has c>=cy since its
a<=ax, and earlier roots along the F0 chain have still
larger c. Thus the whole chain lies in U. Monge gives
p_j^U>=p_i^U>=p_i^X.

Otherwise the whole chosen X chain has d>df. Take a
maximum full decreasing start chain from j. Its initial
part with c>=cy has length at most p_j^U. Every root t
of the remaining tail has c_t<cy,d_t<=d_j<=df, hence
a_t=-c_t-d_t>ax. Furthermore TRUE FULL-STOCK e(t)<l:
the extremal minimum output in ending layer l is v_l,
and all higher ending-layer minimum outputs are larger.
This strict global-rank conclusion is not about a
restricted subset. Let r be the final root of the
chosen X chain. It has e(r)=l-1, a_r<=ax. If c_r<c_t
then r ordinarily precedes t (their a already strictly
increases), which would force e(t)>=e(r)+1=l, a
contradiction. Distinct c therefore implies c_r>c_t.
Together with d_r>df>=d_t this is the actual F0 decreasing
transition. Append the entire existing tail to the chosen
X chain. If its length is b, p_i>=p_i^X+b, while
p_j<=p_j^U+b. The original full equality p_i=p_j proves
p_i^X<=p_j^U.

This proves neutral A membership.

For neutral B, take a longest increasing start chain in
Y from j of length q_j^Y. If its last d>=df, that last
root has a<=ax from c>=cy, and earlier a values are
smaller, so the whole Y chain lies in L. Monge gives
q_i^L>=q_j^L>=q_j^Y.

Otherwise every d in that Y chain is <df. A maximal full
increasing start chain from i has initial part a<=ax of
length at most q_i^L; every t in its remaining tail
satisfies a_t>ax,d_t>=d_i>=df, so c_t<cy. Crucially,
TRUE FULL-STOCK s(t)<k by u_k's extremal definition
(and the larger start rank extrema having smaller input).
Let r be the last root of the chosen Y chain, so
s(r)=k-1,c_r>=cy>c_t. If a_t<a_r, then t ordinarily
precedes r and s(t)>=s(r)+1=k, contradiction.
Consequently a_t>a_r. Thus r F0-precedes t and d_r<df<=d_t
gives a true increasing transition. Append the entire tail.
Writing b for its length, q_j>=q_j^Y+b and q_i<=q_i^L+b.
The original equality q_i=q_j yields q_j^Y<=q_i^L.

Consequently both neutral options lie in K_f and satisfy
the coordinate inequalities
          A.p <= B.p,   A.q >= B.q.

### 2d. Direct injection for this whole arc group

Choose A for low pairs and B for neutral/high. A options
are distinct within X, since every distinct pair of roots
in X is an F0 comparison, strict in p^X for decreasing d
and strict in q^L for increasing d (all X a<=ax). B options
are distinct within Y by the analogous argument.

If low A at s and high B at j collided, d_s<df<d_j.
They cannot be ordinary A→B by d direction, or ordinary
B→A since e(j)=l>e(s)=l-1. Thus F0 comparable. Both are
in L,U (low A gives c_s>cy, high B gives a_j<ax).
If s precedes j, q_s^L>q_j^L>=q_j^Y, the last inequality
because all increasing Y chains from the high j stay
in L. If j precedes s, p_j^U>p_s^U>=p_s^X, since all
decreasing X chains from the low s stay in U. Either
contradicts collision.

If low A(s) collided with neutral B(j) for i→j, the
unchosen neutral A(i) satisfies
    p_i^X<=p_j^U=p_s^X,
    q_i^L>=q_j^Y=q_s^L.
But i,s in the single chain X have d_i>=df>d_s.
Either i precedes s, giving p_i^X>p_s^X, or s precedes i,
giving q_s^L>q_i^L. Each contradicts the displayed
inequalities. This is the same short rank-adjacent
two-option argument, with no assumption on other
unassigned pairs in the stock.

Thus the chosen actual K_f cell labels are all distinct,
proving the claimed per-arc injection. QED.

## 3. Consequence for height three and beyond

The exact critical rank permutation from the preceding
packet says that a height-three stock with one loop and
two CROSS nonloops has arcs (u_3,v_2) and (u_2,v_3).
Every equal full-code group is an ordinary chain of
size at most three. A triple equal-code group necessarily
has exact full ranks

       (s,e)=(3,1) -> (2,2) -> (1,3).

Its two adjacent debts therefore have precisely the two
rank-adjacent types compatible with those respective
arcs. All such triple debts in the stock can be paid
simultaneously, together with all double codes that have
one of these two adjacent rank types. The group for each
arc has distinct sources/sinks; per-arc payments are
different labels even when their numeric pair coordinates
coincide across the two arcs.

If every double-code group is of an indicated adjacent
type, ALL duplicate debts are paid. Along with distinct
true full codes in the unrestricted pair body, and the
unique loop at the global F0 maximum supplying that entire
pair body (as proved in §1), the exact plane meet volume
sum proves the original unit count. This is a complete
one-loop height-three CROSS subclass. It allows arbitrary
mixed d values, and any number of triple equal-code groups.
It does not handle skipped-rank span doubles, other
nonmaximum double types, or the nested permutation.

More generally, for any g and one-loop critical rank
permutation, suppose every full-code chain's adjacent
debts admit allocation by their exact rank-adjacent types
to existing critical arcs. A given arc's source/sink
groups are as in §2, and each adjacent debt has distinct
source/sink within its arc because of the exact ranks.
Hence all such groups pay simultaneously. If all debts
are covered, the same V>=n proof holds.

For example, pi(1)=1 and nonloop pi(k)=g-k+2 (complete
nonloop rank reversal) pays every debt whose equal-code
chain is consecutive in the ordinary rank sequence of
a full length-g chain. This is a sufficient class, not
a classification of all possible equal-code chains.

## 4. Native exact controls

The checker generates actual distinct integer zero-sum stocks,
computes the full ordinary start/end layers, true F0 ranks,
critical arcs, and all eligible adjacent double-code debts.
For each arc, both neutral options and the low/high options
are tested against the adaptive integer rank bounds AND
the actual independently enumerated K_f plane cuts.
The chosen payment uniqueness is checked per arc.
For the fully covered g3 cross subclass it also checks
the complete pair-body-plus-nonloop-sum lower bound.

77,691 actual stocks of ordinary heights 3 through 11,
336,223 total adjacent debts, 57,202 specifically aligned
payments (1,567 low, 54,103 neutral, 1,532 high), 8,325,349
actual K_f cut tests. Of the 2,923 g3 cross stocks in this
bank, 2,675 have all debts covered by the rank-adjacent
condition (2,422 with nonzero debts); 119 observed triple
groups. All exact replay checks pass. This is validation
of the stated sufficient class, not a claim that the
other cross or nested stocks satisfy its rank condition.

Dependencies: critical rank permutation packet
e14256aadbcb0838ec35ab0be9693c222939d3dd84a00bcf8f54d4ff0efb1e56;
full height-two unit payment packet
523e274d54df992ce2f8e6aec981b68772f07f5722acae3e693f177d7cb727cb
(in particular its independent prefix Monge and adaptive
physical membership). The meet formula and general
rank-adjacent extension here are proved directly.
