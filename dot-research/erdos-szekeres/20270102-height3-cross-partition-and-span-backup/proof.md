# Complete cross-height-three partition and broad-span payment criterion

This is a rigorous new reduction of the original unit height-three
cross-permutation case to broad-span payment. It does NOT close
the unrestricted broad-span obligation. It incorporates ordinary
pairs not on a maximum chain, rather than requiring the preceding
rank-adjacent subclass. We also give a true six-root negative
control for an attractive but false unconditional monotonicity.

## 1. General compatible-chain payment lemma

Use any actual nonloop critical arc f=(x,y), let ax=a_x,cy=c_y,
df=-ax-cy, L={a<=ax}, U={c>=cy}. As in the preceding adaptive
payment and rank-adjacent packets, P,Q of an ordinary pair
i→j with a_i<=ax,c_j>=cy are the true decreasing-start rank at j
with c>=C_i=max(cy,-ax-d_i), and increasing-start rank at i
with a<=A_j=min(ax,-cy-d_j). The actual plane cut
(A_j,C_i,-A_j-C_i) supports them, d_j<=d*<=d_i.

The precise comparison needed from their FULL true F0 ranks is

                        p_j>=p_i, q_i>=q_j,                  (1)

not equality. The ordinary pair and the truncated Monge lemma
give p_j(c-cut)>=p_i(c-cut), q_i(a-cut)>=q_j(a-cut) whenever
the respective cut includes both endpoints, because their
full rank difference at the final horizon now has the correct
weak sign.

Let X,Y be two actual F0 chains satisfying all these conditions:

- X roots have a<=ax, and NO root in X has an ordinary0
  successor with c<cy anywhere in the full stock.
- Y roots have c>=cy, and NO root in Y has an ordinary0
  predecessor with a>ax anywhere in the full stock.
- There is no ordinary0 comparison directed from a root in Y
  to a root in X.

For any qualifying ordinary edge with source i in X, define
the source option A_i=(p_i^X,q_i^L); for a qualifying edge
with sink j in Y define B_j=(p_j^U,q_j^Y). These are positive
true F0 ranks in the indicated actual restricted stocks.
The "qualifying" condition always includes (1) and the
boundary bounds a_i<=ax,c_j>=cy. The other partner need not
belong to either option's own chain for that INDIVIDUAL
option's membership.

Low means d_i<df, high means d_j>df, neutral otherwise.
For low or neutral the source option lies in K_f, and for
high or neutral the sink option lies in K_f. For a neutral
edge with both endpoints in the indicated chains, additionally
A_i.p<=B_j.p and A_i.q>=B_j.q.

Proof: the low/high cases are immediate as in the rank-adjacent
lemma. In a low case, every decreasing X witness root has
a<=ax,d<=d_i, so c>=-ax-d_i=C_i; both i,j are included in
the cutoff, and comparison (1) with Monge gives P>=p_i^X.
Also Q=q_i^L. The high case uses increasing Y witnesses
c>=cy,d>=d_j, hence a<=A_j and Q>=q_j^Y, with P=p_j^U.

For neutral A, choose a longest decreasing chain within X
from i. If its final d<=df, that root has c>=cy; all earlier
members also have c>=cy, and Monge gives
p_j^U>=p_i^U>=p_i^X. Otherwise the entire chain has d>df.
In a maximum full decreasing start chain from j, the part
after leaving c>=cy has c<cy,d<=d_j<=df, hence a>ax.
Its first root t cannot be an ordinary successor of the
last chosen X root r, by the stated X boundary condition.
Since a_t>ax>=a_r, strict c therefore gives c_t<c_r.
Also d_t<=df<d_r, so r truly F0-precedes t with decreasing d.
Append the ENTIRE remaining chain to the chosen X chain.
If its length is b, then p_i>=p_i^X+b and
p_j<=p_j^U+b. Condition (1) gives p_i^X<=p_j^U=P.
Thus the A option lies in K_f regardless of whether j
itself lies in Y.

For neutral B, if the longest increasing Y chain's last
d>=df, all its a<=ax and Monge gives q_i^L>=q_j^Y.
Otherwise its entire d is <df. In a maximum full
increasing-start chain from i, the part beyond a>ax has
a>ax,d>=d_i>=df, hence c<cy. This first tail root t cannot
ordinarily precede the last selected Y root r by Y's
boundary condition. Since c_t<cy<=c_r, it follows a_t>a_r
(strict scores), and d_t>=df>d_r. Prepend the selected
Y chain to the whole real F0-increasing tail. If its
length is b, obtain q_j>=q_j^Y+b, q_i<=q_i^L+b.
Condition (1) gives q_j^Y<=q_i^L=Q. Thus B membership
holds regardless of whether i lies in X. These proofs
also establish the two coordinate inequalities for a
neutral edge with both options.

For any disjoint family of qualifying ordinary pairs with
source in X, sink in Y, one can pay them injectively in
K_f either by choosing A for low and B for neutral/high,
OR by choosing A for low/neutral and B for high.

Indeed both respective chain option maps are injective
within their own endpoint sets (strict p for decreasing
and strict q for increasing d along the F0 chain).
Across low source s and high sink t, their d_s<df<d_t
prevents ordinary s→t; the third boundary condition
prevents ordinary t→s. So they are F0 comparable and in
both cut stocks L,U. If s precedes t then q_s^L>q_t^L>=q_t^Y
(since a<=ax throughout d-increasing chains in Y starting
above df). If t precedes s then p_t^U>p_s^U>=p_s^X
(all decreasing X chains starting below df have c>=cy).
No collision. A neutral B option colliding with a low A
option would, by its unused A option's coordinate
inequalities, give p_X(i)<=p_X(s), q_L(i)>=q_L(s) for
neutral i, low s. But d_i>=df>d_s and they are in the
one chain X, contradicting one of these inequalities.
The exact dual argument rules out a neutral A option
against a high B option (compare the neutral unused B
and the high root inside Y). This proves either orientation.
The unused options can be used as comparisons without
reserving any actual payment slot for their endpoints.

This is a genuine generalization of the rank-adjacent
lemma. The latter's e=l-1 and s=k-1 conditions imply the
two boundary prohibitions by global endpoint-rank
extremality. No premise here uses recomputed ordinary
layer ranks in a restricted stock.

## 2. Cross ordinary height three: exhaustive chain partition

Suppose ordinary role0 height=3 and exactly one critical loop.
In the cross critical permutation the two nonloops are

  fA=(u_3,v_2), fB=(u_2,v_3).

Write axA=a_(u3), axB=a_(u2), cyA=c_(v2), cyB=c_(v3).
The full extremal rank theorem gives axA<axB, cyA<cyB,
and hence dfA=-axA-cyA > dfB=-axB-cyB.
All ranks in this section are original full-stock ordinary
starting s and ending e ranks. Each ordinary e-layer or
s-layer is an F0 chain.

**Every ordinary predecessor of any ending-rank-two root has
a<=axA.** Indeed such a predecessor r has e(r)=1. If a_r>axA,
then since r and u3 are both ending-rank-one roots, the
F0 chain order gives c_r<c_(u3)<cyA; the latter strict
inequality follows from the actual nonloop u3→v2.
The ending-rank-two chain has last root v2 (minimum c and
maximum a of that layer), so r precedes some member's a
and consequently a_r<a_(v2). Thus r ordinary precedes v2.
At the cut with input threshold a_r and output cyA
the ordinary height is at least two. But only the unique
loop can be active: fA fails a_r<=axA and fB has output
cyB>cyA. Contradiction by exact critical rectangle sum.

In particular this proves that the nonmaximum-chain ordinary
edges (s,e)=(2,1)→(1,2) are ALL covered by fA, not merely
that their entire extremal wedge is covered by at least
one arc. For comparison, their last source and last sink
would themselves be normally comparable if this set is
nonempty, since each relevant rank group is an F0 chain;
the above proof excludes the alternative where the full
wedge could be covered only by fB. No empirical orientation
choice is necessary.

Define four actual F0 chains:

  XA = {e=1, a<=axA},
  YA = {e=2},
  XB = {s=2 and no ordinary successor of ending rank 2},
  YB = {e=3}.

They have the compatible-chain conditions for their respective
arcs:
XA roots have a<=axA and any ordinary successor has e>=2,
hence c>=cyA. All YA roots have c>=cyA and by the proved
claim every ordinary predecessor has a<=axA. No YA can
ordinarily precede an XA root because ending rank would
have to increase.
XB roots have a<=axB by s=2; their ordinary successors
must have e=3 because ending-rank-two successors were
excluded (and an ordinary successor cannot have e=1).
Thus all their successor c>=cyB. YB roots have c>=cyB and
any ordinary predecessor has s>=2, hence a<=axB.
No YB can ordinarily precede an XB root, since YB already
has ending rank3.

Every ordinary edge i→j belongs to at least one of these
three classes:

(i) i in XA,j in YA (local fA);
(ii) i in XB,j in YB (local fB);
(iii) i in XA,j in YB (span).

For e(j)=2, its predecessor has e=1 and by the claim a<=axA,
so this is local fA. For e(j)=3, if s(i)=2 and i has no
ending-rank-two successor, it is local fB. If s(i)=3 then
i has e=1,a<=axA, so it is a span. The only remaining
possibility is s(i)=2 with some ending-rank-two successor;
then e(i)=1 and the claim a<=axA applies via that successor,
again giving a span. These are exhaustive because a
nontrivial ordinary predecessor has starting rank at least
two and its ending rank is at most two. No ordinary edge
can terminate at e=1. This classification covers all
actual ordinary edges, not just debt edges on maximum
ordinary chains.

For each double-code ordinary chain split it into its
adjacent pairs, and classify each such pair in this order
(local A, local B, span). A group of size three has ranks
(3,1)->(2,2)->(1,3), so neither adjacent edge is a span.
Consequently every span debt belongs to a double group;
every used source/sink endpoint of any one group of options
is distinct. This includes all earlier nonmaximum double
types.

## 3. Local payments and the exact remaining broad span criterion

Use option functions with each arc's X,Y,L,U, writing
alpha(i)=A_XA(i), beta(j)=B_YA(j),
gamma(i)=A_XB(i), delta(j)=B_YB(j).

For local fA debts choose A for low/neutral, B for high.
For local fB choose A for low, B for neutral/high.
By §1 these are all valid and internally collision-free.

For a span i in XA -> j in YB, both arc bounds for the
pair hold: its source a<=axA<axB and sink c>=cyB>cyA.
If d_i<dfA choose alpha in fA; low membership holds
regardless of the sink not being in YA. If d_j>dfB
choose delta in fB by high membership regardless of
source. If both criteria hold use either. These safe
span choices do not collide with local payments: they
share the A-XA or B-YB chain respectively, and against
the opposite-side high (at fA) or low (at fB) choice the
same F0/d comparison works because no ordinary
YA->XA or YB->XB edge exists. In particular all currently
chosen payments within each arc are injective.

The exact unresolved kind of span is BROAD:

                          d_i>=dfA>dfB>=d_j.

It is neutral with respect to each arc, so by §1 its
alpha option is in the actual K_fA and its delta option
in the actual K_fB, independently of the opposite
endpoint's chain. This actual membership is proved, not
inferred merely from lack of collisions.

A broad span has no conflict with choices from the same
endpoint chain: alpha is distinct from every other XA
choice, and delta from all other YB choices, including
choices for other broad spans. Its alpha can be blocked
only by a high local fA sink payment beta(r), r in YA,
d_r>dfA. Its delta can be blocked only by a low local
fB source payment gamma(t), t in XB,d_t<dfB. These are
the only possible fixed blockers.

We record two sufficient criteria guaranteeing a broad
span has a free option:

(a) Cross option order:
        alpha.p<=delta.p, alpha.q>=delta.q.
If both choices were blocked by the just-described
r,t, these are F0-comparable: ordinary r->t is impossible
as e(r)=2>=e(t) (t has s=2 so e<=2); ordinary t->r is
impossible by d_t<d_r. If r precedes t with decreasing d,
p_r^UA>p_t^UA>=p_t^XB (every decreasing XB chain from this
low t has c>=cyB>cyA). This contradicts alpha.p<=delta.p.
If t precedes r with increasing d,
q_t^LB>q_r^LB>=q_r^YA (every increasing YA chain from
this high r has a<=axA<axB), contradicting alpha.q>=delta.q.

(b) Backup dominance: either some actual r' in YA with
d_r'<=dfA satisfies alpha.p<=beta(r').p and
alpha.q>=beta(r').q, or some t' in XB with d_t'>=dfB
satisfies gamma(t').p<=delta.p and gamma(t').q>=delta.q.
The first makes alpha impossible to collide with any
high beta(r): if equality held, the displayed order
would compare the high and low actual d roots r and r'
in the same YA F0 chain in an impossible direction
(one strict p or q inequality is reversed).
The dual comparison inside XB makes delta unblocked
in the second case. Backup roots are used only as
comparisons, need not be paid, and may be reused.

A concrete sufficient way to get the first backup is an
ordinary successor r' of i in YA with d_r'<=dfA and
full ranks p_r'>=p_i,q_i>=q_r'. Apply the neutral
option theorem to that edge (in broad case i high with
respect to fA). The second has the analogous ordinary
predecessor t' of j with d_t'>=dfB and
p_t'<=p_j,q_t'>=q_j. Exact full rank equality is NOT
required for these backup Monge arguments.

Hence if each broad span admits at least one of (a),(b),
choose its unblocked alpha or delta. Since all broad
choices within each endpoint chain are distinct, their
individual choices do not block each other. All original
duplicate debts are paid, and together with the unique
loop supplying the unrestricted full distinct-code
pair body, the exact plane-meet sum yields V>=n.

This is a precise CONDITIONAL full cross-height3
consequence, including every nonmaximum double type.
The existence of a backup or the broader free-option
criterion for a general broad span is STILL OPEN.

## 4. True six-root failure of unconditional cross option order

The following actual integer stock is a rigorous negative
control for criterion (a) as a claimed universal theorem:

    i = ( 0,   2,  -2)
    r = ( 5,   1,  -6)
    m = ( 6,   4, -10)
    j = ( 7,   5, -12)
    t = (10,   3, -13)
    z = (11, -20,   9)

All a,c,d are distinct, with zero sum for each root.
The actual ordinary height is three, with cross critical
arcs fA=(r,t), fB=(m,j) and loop z. dfA=-8, dfB=-11.
The full true rank code of i,j is (2,2):
p_i from i,r and p_j from j,t, while both q may use z.
Their ordinary pair is a broad span in the partition.
Its alpha option is (2,1) and delta is (1,1). Thus alpha.p
<=delta.p is FALSE. Nevertheless there IS a valid backup:
middle m has gamma=(1,1), d_m=-10>=dfB and so delta
is unblocked. Both options are genuine respective
K cells. The separate six-root-check output gives the
exact actual K sets, actual pair area and volume by the
proved meet sum. This refutes only universal monotonicity,
NOT the backup criterion, not broad span existence of a
free option, and not the original co-point count.

## 5. Exact controls and remaining scope

The main deterministic native control computes the entire
cross partition from full rank layers and verifies the
three-way edge coverage on EVERY ordinary pair, the
no-ordinary-boundary conditions, F0 chain conditions,
and per-debt actual K membership/injectivity. Its random
bank contains 10,783 actual cross height-three stocks;
the result file records the complete count of local/safe/
broad payments, every actual K cut check, and tests all
broad span sufficient conditions. The separate exact
six-root witness is an intentionally adversarial test
outside the positive random monotonicity observations.
All random outcomes are controls only: they do not prove
that the remaining broad spans always admit backups or
a free option. Nested height three is also not covered
by this cross partition theorem.

Dependencies: general critical rank permutation
e14256aadbcb0838ec35ab0be9693c222939d3dd84a00bcf8f54d4ff0efb1e56;
prefix Monge/adaptive physical membership
523e274d54df992ce2f8e6aec981b68772f07f5722acae3e693f177d7cb727cb;
plane meet and rank-adjacent lemma
d0a0f462b9224bed6b089a15c6f4d14abaaf8bff80ddceee654cddc6878db115.
No general-height count, height-three nested count, or
unconditional full cross-height-three count is claimed.
