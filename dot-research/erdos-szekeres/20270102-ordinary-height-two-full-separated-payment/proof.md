# Complete d-separated ordinary-height-two payment by rank compression

## Theorem

For an actual finite strict zero-sum score stock, assume ordinary
role0 has maximum chain length two and exactly one nonloop
critical arc f=(a_x,c_y). Let A consist of ordinary0 minima (a
single F0 chain) and B the remaining ordinary0 sinks (also a single
F0 chain). Assume every d value of A is strictly higher than
every d value of B. Then the actual unit co-point volume satisfies

                              V(S) >= |S|.

This removes the preceding no-isolated-A-tail assumption. The proof
is by reassigning the physically valid adaptive debt cells, not by
assuming that their default coordinates are injective. It does not
solve interleaving d ranges or multiple nonloop arcs.

## 1. Tools and notation

Use the preceding adaptive-rank-payment packet, manifest SHA256
c4312594c3ac3fe8f36db8b7e5f97976fbd4b4d914c743a81cb0004fd0a06d36.
Its §§1–2 give these facts, which we restate:

- V(S)=|D_12(S)|+|K_f|, with K_f the actual role1/role2 pair
  body at plane cuts a<=a_x,c>=c_y,d=-a-c.
- For every actual root i let p_i be decreasing-d starting rank in
  genuine F0 chains, q_i the increasing-d starting rank. Each code
  (p_i,q_i) is in D_12. Any two roots of the same code must be
  ordinary0 comparable; since the ordinary height is two, each
  repeated code has exactly one ordinary0 pair i→j with i in A,
  j in B. In particular d_i>d_j, a_i<=a_x, c_j>=c_y,
  and the paired roots are distinct across all repeated codes.
- For a repeated pair, put df=-a_x-c_y,
        A_j = min(a_x,-c_y-d_j),
        C_i = max(c_y,-a_x-d_i),
        T_ij = -A_j-C_i.
  Then d_j<=T_ij<=d_i, A_j>=a_i, C_i<=c_j.
  Let P_ij=p_j(c>=C_i) be the decreasing F0 start rank at j
  using the stated c cutoff and Q_ij=q_i(a<=A_j) the increasing
  F0 start rank at i using the stated a cutoff. The genuine
  role1/role2 chains at the plane cut (A_j,C_i,T_ij) show
        (P_ij,Q_ij) in K_f.
  Both coordinates are positive. Any cell componentwise no larger
  also belongs to K_f, since it is a downset.

The last step is important: (P,Q) need not preserve original
rank coordinates, and it was not shown injective by that packet.

We additionally use the following two elementary facts.
First, by d separation any decreasing F0 chain starting B
uses only B, and any increasing F0 chain starting A uses
only A. Their ranks may therefore be computed in their
respective single F0 chains.

Second, every A root t with a_t>a_x lies after EVERY B root
in the a-increasing order. Indeed x is the last source in A
having any ordinary successor. Since A is an F0 chain and
x ordinary-precedes y, one has c_t<c_x<c_y<=c_b for every
b in B. If some b had a_b>a_t, the root t would ordinarily
precede b, violating the definition of x. All scores are
distinct, so a_t>a_b for all B. Such an A root is also below
all B in c. We do not discard or assume absent this common
isolated A-tail.

It now suffices to pay each repeated code by a distinct actual
cell of K_f. We give a compression in TWO exhaustive cases.

## 2. Case df >= max d(B): compact each equal-Q group horizontally

Every repeated pair has d_j<=df, so its a cutoff is A_j=a_x.
Thus Q_ij is precisely the increasing start rank of i in
the A roots of a<=a_x (d separation prevents using B).

Group the repeated pairs by their common positive value Q.
Within one group, list pairs (i_s,j_s), s=1,...,m, in the
increasing a order of their distinct A endpoints i_s.
Their d_i_s strictly DECREASE: otherwise an increasing
pair of A roots within this same cutoff would give a strict
inequality of their increasing-start ranks Q. Hence their
FULL decreasing-start ranks p_i_s strictly decrease along
the group; these equal the respective p_j_s.

We claim

                       P_(i_s,j_s) >= p_i_s-p_i_m+1 >= m-s+1.
                                                                  (1)

If C_i_s=c_y, all B satisfy the cutoff, and by d separation
the decreasing start chain from j_s uses only B. Hence
P=p_j_s=p_i_s, which proves (1) because p_i_m>=1.

Otherwise C_i_s=-a_x-d_i_s>c_y. Take a maximum decreasing
start chain from j_s of length p_j_s, wholly inside B.
It has strictly increasing a and decreasing c,d. The cutoff
c>=C_i_s yields a (nonempty) initial part of length r.
If the remaining tail is empty, again P=p_j_s. In general
r<=P, as the initial part is a legal restricted chain.

Every tail root b has c_b<C_i_s, d_b<=d_j_s<d_i_s.
Consequently by the actual plane relation
   a_b=-c_b-d_b > a_x+d_i_s-d_b > a_x.
The LAST A root of THIS SAME Q GROUP, i_m, satisfies
a_i_m<=a_x and d_i_m<=d_i_s. Therefore
   c_i_m=-a_i_m-d_i_m >= -a_x-d_i_s=C_i_s.
Every tail root b also has d_b<d_i_m by d separation.
Thus i_m strictly F0-precedes the first tail root and has
strictly higher d. Prepending i_m to the ENTIRE existing
tail yields a genuine decreasing chain from i_m. Tail
length is at most p_i_m-1. It follows
   p_j_s <= P_(i_s,j_s) + p_i_m - 1,
as claimed. Different groups have independent K_f cell
coordinates; no global A-last-root substitution has occurred.

Pay the repeated pair (i_s,j_s) by the cell (m-s+1,Q).
Inequality (1) and adaptive membership imply it is in K_f.
Within a group these first coordinates are all distinct;
between groups the second coordinates differ. This is the
desired injection for the first case.

## 3. Case df < max d(B): compact each equal-P group vertically

D separation gives df<min d(A). Thus for every repeated
pair its c cutoff is C_i=c_y. Because every B root has
c>=c_y and decreasing chains starting B use only B, it
follows P_ij=p_j=p_i without any truncation.

Group the repeated pairs by their common value P. In one
group list pairs (i_s,j_s), s=1,...,m, in the increasing a
order of their distinct B endpoints. The d_j_s strictly
INCREASE: otherwise their true decreasing-start ranks
would strictly decrease. Their FULL increasing-start
ranks q_j_s strictly decrease along the group, and
q_j_s=q_i_s.

We claim

                       Q_(i_s,j_s) >= q_j_s-q_j_m+1 >= m-s+1.
                                                                  (2)

Take a maximum increasing-start chain from i_s, wholly
inside A, of length q_i_s. Restriction to a<=A_j_s retains
an initial part of length r<=Q. It is nonempty. If the
tail is empty, (2) is immediate. Otherwise each tail root
t has a_t>A_j_s and d_t>d_j_m, the latter by global
d separation.

If A_j_s<a_x, this cut equals -c_y-d_j_s and d_j_s>df.
Since d_j_m>=d_j_s, the last B root of the SAME P GROUP
satisfies
  a_j_m = -c_j_m-d_j_m <= -c_y-d_j_m <= -c_y-d_j_s=A_j_s.
Thus every tail root has a_t>a_j_m. If A_j_s=a_x instead,
all the tail roots belong to the isolated A-tail beyond
x, and the preliminary observation proves they lie after
every B in a, again a_t>a_j_m. Since in either case both
a_t and d_t exceed those of the last B root, the zero-sum
relation gives c_t<c_j_m and that B root genuinely
F0-precedes the first tail root. Prepending j_m to the
whole existing increasing tail makes a true increasing
start chain from j_m. Its length bounds the tail by
q_j_m-1. We conclude
   q_i_s <= Q_(i_s,j_s) + q_j_m - 1,
proving (2).

Pay (i_s,j_s) with the cell (P,m-s+1). This is dominated by
its actual adaptive K_f cell. Within groups and between
groups the assigned cells are distinct. The second case
also yields the required injection.

## 4. Conclusion

For the whole stock, the number of roots is the number of
distinct true (p,q) codes plus the number of double codes.
The first is bounded by the real D_12 pair area, the second
by the K_f area by either case above. Thus

  |S| <= |D_12(S)|+|K_f| = V(S).

QED. This proof permits multiple roots in the same compressed
group, permits incomplete ordinary A/B cross adjacency, and
does not require that the uncompressed adaptive labels are
injective. The two cases depend on the global d separation;
they cannot be transferred without further work to interleaved
d ranges (accessibility of the true tail would fail).

## 5. Exact controls

The native checker uses actual integer coordinates, true
ordinary-height-two/one-nonloop stock identification, all
full F0 start ranks, and real D_12 and K_f plane cut bodies.
For K_f every intersection of two nonparallel lines from the
actual a,c,d thresholds is checked in the actual wedge;
the closure of each arrangement region has a vertex and
weak cut membership persists in closure, so this covers
all true pair cells. The checker tests inequalities (1),(2)
directly as integers rather than merely verifying final
membership. It verifies the compressed coordinates are
distinct, are dominated by their adaptive cells, and belong
to the full independently enumerated actual K_f.

3,000 true separated stocks, including 1,681 with isolated
A-tail and 2,561 without complete cross adjacency, 23,232
roots, 1,854 repeated-code payments, 2,749 first-case and
251 second-case stocks, 70 stocks with multi-payment groups,
205 strict coordinate compressions, 207,957 actual plane
cut evaluations: all checks pass. Total actual V=47,829.

The controls include C67's explicit 5-root B-right witness
where the original fixed payment (2,2) is NOT in K_f.
The new adaptive compressed payment is verified in its
genuine K_f. This is a corrected proof, not a claim the
former faulty payment ever held. C67 identified the essential
plane constraint and the common-tail geometry. The present
rank compression is the new proof mechanism. The unrestricted
co-point count, arbitrary mixed d ranges, and general ES
all remain open.
