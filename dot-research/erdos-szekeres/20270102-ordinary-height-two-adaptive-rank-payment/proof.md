# Adaptive rank-debt payment for ordinary height two and one nonloop

## Scope and known co-point formulas

This is a new original unit co-point sufficient subclass, not the
unrestricted plane-body or Erdős–Szekeres conjecture. The general
adaptive payment membership and pair-collision reduction below also
hold outside the closed subclass.

Use a strict actual score stock (a,c,d), a+c+d=0. Ordinary role0
comparability means both a and c increase. Opposite F0 comparability
means a increases and c decreases. Assume ordinary role0 maximum
chain length exactly two. Let A be the ordinary0 minima and B the
remaining roots (sinks). Each of A and B is a single F0 chain:
two distinct minima, or two distinct sinks, cannot be ordinary
comparable. Every ordinary comparable pair goes from A to B and
has d_i>d_j from the zero-sum scores.

Assume additionally role0 has exactly one nonloop critical arc
f=(a_x,c_y), where x is the final A root with an ordinary0 successor
and y the final B root in increasing a (smallest c). The previously
identified one-nonloop condition is x ordinary0-precedes y; every
ordinary source then has a_i<=a_x, every sink c_j>=c_y. We use the
established exact unit pair-cell decomposition for this case:

     V(S) = |D_12(S)| + |K_f|,

where D_12 is the role1/role2 degree pair body of the entire plane,
and K_f is the pair body of cuts satisfying a<=a_x,c>=c_y,
d=-a-c. At any such cut the actual role1 chain uses c_root>=c
and d_root<=d (both increasing in role1), and role2 uses
d_root>=d and a_root<=a (both increasing in role2).
These three simultaneous plane score constraints are ESSENTIAL.
Independent rectangular pair-chain bounds alone do not prove
membership in K_f.

## 1. True start-code injection with duplicate debt

For each root i let p_i be the longest cardinality of an actual
F0 chain starting at i on which d strictly decreases; let q_i
be the analogous strictly increasing d chain length. These are,
respectively, a true role1 chain read backwards and a true role2
chain read forwards. Equivalently p_i is the decreasing-start
rank in the entire c-descending word (because c and d both
decreasing force a increasing), and q_i the increasing-start
rank in the entire a-increasing word (a and d both increasing
force c decreasing). The cell (p_i,q_i) lies in D_12: use d=d_i,
take a large enough for the entire role2 chain, and then
c=-a-d small enough for the entire role1 chain.

For F0-comparable roots i before j, if d_i>d_j then p_i>p_j;
otherwise q_i>q_j. Consequently a repeated rank code can only
come from mutually F0-incomparable roots, an ordinary0 chain.
Height two implies the multiplicity is at most two. A double
code is represented by exactly one ordinary pair (i,j), i in A,
j in B, with p_i=p_j and q_i=q_j. The repeated pairs are disjoint
in both endpoint sets and pairwise have different ORIGINAL codes.

Let U be the set of these double-code pairs. We obtain

    n = |distinct original codes| + |U|,
    |distinct original codes| <= |D_12(S)|.

It suffices to inject U into K_f. This reframing is genuine
geometric rank debt, not a claim that a root is eligible for
a canonical pair slot at its own cut.

## 2. Adaptive payment always lies in the physical K_f

Write df=-a_x-c_y. For an ordinary double-code pair (i,j) set

    A_j = min(a_x, -c_y-d_j),
    C_i = max(c_y, -a_x-d_i),
    T_ij = -A_j-C_i.

As d_j<d_i, at most one of the two boundary truncations differs
from a_x or c_y. A direct three-case check gives
d_j<=T_ij<=d_i:
if df in the interval, T_ij=df; if df>d_i, T_ij=d_i;
if df<d_j, T_ij=d_j. Also A_j>=a_i and C_i<=c_j:
for the nontrivial a bound, -c_y-d_j=a_j+c_j-c_y>=a_j>a_i;
for the nontrivial c bound, -a_x-d_i=c_i+a_i-a_x<=c_i<c_j.

Define P_ij to be the actual decreasing F0 start rank at j
restricted to roots with c>=C_i, and Q_ij the increasing F0
start rank at i restricted to roots with a<=A_j. Both are
positive because they include their starting root. At the
actual cut (A_j,C_i,T_ij), reverse the first chosen chain:
it is role1 increasing c,d, with all d<=d_j<=T_ij and
c>=C_i. The second is role2 increasing a,d, with all
d>=d_i>=T_ij and a<=A_j. The cut is in the actual W_f.
Hence

                    (P_ij,Q_ij) in K_f

for EVERY repeated pair in the full one-nonloop setting, even
if A and B scalar d ranges interleave. This fixes the missing
sum-zero constraint in the earlier nonadaptive payment.

## 3. Prefix Monge inequality for increasing-start ranks

Let a finite scalar word have distinct values. Take two positions
u<v with scalar value at u larger than at v. Let L_u(t),L_v(t)
be their increasing-start ranks using positions no later than
t, defined for t>=v. Then

              L_u(t)-L_v(t) is nonincreasing in t.           (1)

Proof by planar weighted monotone-path exchange. Draw the word
as a distinct-position, distinct-value grid, and allow increasing
lattice paths using each coordinate nondecreasing. A path earns
one at a word point, zero elsewhere. Because all occupied rows
and columns are distinct, its positive points form a strictly
increasing chain. The maximal path weight from the given word
point to the top-right boundary at time t equals the required
start rank; the starting point itself is included and contributes
one. For v<=t<t', choose optimal paths from u to (t',top) and
from v to (t,top). At the time position of v the former path
has value at least that of u, strictly above v. At boundary t
the latter path arrives at top, at or above the other path.
The two northeast paths therefore intersect (if a path has a
vertical segment at an endpoint, count the segment in the
closed paths). Swap their tails at a common vertex. Paths from
u to (t,top) and v to (t',top) result. The sum of weights is
unchanged, including any shared weighted vertex, counted once
on each of the two paths both before and after swapping.
Thus L_u(t)+L_v(t')>=L_u(t')+L_v(t), proving (1).
Choose the top row strictly above all points. The argument also
shows the statement for real score cutoffs by their induced
integer prefix lengths. The decreasing-start version follows
by negating values. We apply it to q in a-order and to p in
c-descending order with values -d.

## 4. The only remaining form of an adaptive collision

Suppose pairs (i,j) and (k,l) have equal adaptive label (P,Q),
with i before k in the A F0 chain, so a_i<a_k and c_i>c_k.
All roots have distinct d values. The four endpoints are
different. Use q_i(T) for q-start rank restricted to a<=T,
and p_j(C) for p-start rank restricted to c>=C.

First d_i<d_k is impossible. If A_j>=A_l, the true
increasing pair i,k gives
q_i(A_j)>=q_i(A_l)>q_k(A_l), contrary to equal Q.
Therefore A_j<A_l, so d_j>d_l, d_j>df and d_i,d_k>df.
Both c cutoffs equal c_y. If j before l in B, then their
true decreasing comparison gives p_j(c_y)>p_l(c_y),
contrary to equal P. Hence l before j and d_l<d_j,
so q_l>q_j. Yet d_i<d_k implies q_i>q_k,
contrary to the two original equal-code identities.
We have proved d_i>d_k, so p_i>p_k and p_j>p_l.

Second d_j<d_l is impossible. If l before j, its true
decreasing comparison would give p_l>p_j; hence j before l,
and their increasing comparison gives q_j>q_l.
Here A_j>=A_l, so equal Q gives q_i(A_l)<=q_k(A_l)
(by monotonic enlargement in the cutoff). Both i and k are
included at A_l, since k is included and i precedes k.
Apply (1) in the a-increasing word to the opposite starts
i,k (d_i>d_k). It follows q_i<=q_k at the final horizon,
contrary to q_j>q_l and the two original equal-code identities.

We have d_j>d_l. Since C_i<=C_k, if j before l,
the decreasing comparison gives
p_j(C_i)>=p_j(C_k)>p_l(C_k), again a contradiction.
Thus l before j. Consequently q_l>q_j and q_k>q_i.

We conclude that the ONLY unfinished collision geometry is

     a_i<a_k<a_l<a_j,
     c_l>c_j>c_i>c_k,
     d_i>d_k>d_j>d_l,
     p_i=p_j>p_k=p_l,
     q_i=q_j<q_k=q_l.                                    (2)

Indeed the two ordinary edges give the displayed a,c
inequalities from the F0 chain orders. Therefore all four
cross pairs between {i,k} and {j,l} are ordinary comparable.
In particular d_k>d_j by their ordinary comparison. This is
an actual reverse-matching K2,2 configuration.

Equal payment P for (2) necessarily has P<p_j (the larger
of the two original p ranks), and equal Q necessarily has
Q<q_k (the larger original q rank). This supplies useful
sufficient criteria for injectivity, and is the precise
remaining obstacle in the general one-nonloop case. It is
NOT proved impossible in general, notwithstanding extensive
finite controls.

## 5. Closed original subclass: separated d and no isolated A-tail

Assume the two actual d ranges are separated with every
A scalar strictly higher than every B scalar, and x is the
last root of A (equivalently all A minima actually have
ordinary successors). In this subclass the adaptive map is
injective and consequently V(S)>=n.

Indeed for any presumed collision (2), the decreasing
start rank p_j uses only B because all A values are higher.
All B roots have c>=c_y. Thus if C_i=c_y, then P=p_j,
which we just proved impossible in a collision. Hence
C_i>c_y, so d_i<df. The four d values in (2) are all
below df, and both A cutoffs are a_x. The actual increasing
start rank q_k uses only A by d separation, and all A
have a<=a_x by the no-tail assumption. Consequently
Q=q_k, contradiction. The adaptive payment map is injective.
Combining Sections 1 and 2 with V=|D_12|+|K_f| proves V>=n.

The d separation assumption is only for this final sufficient
case, not Sections 1 through 4. If actual A-tail roots exist,
or the d ranges interleave, the last contradiction is not
yet established. Also no assertion is made for multiple
nonloop critical arcs.

## 6. Exact controls and credits

The checker computes strict actual integer score stocks.
For D_12 it enumerates all d-root boundary thresholds and
actual role1 and role2 chain heights; one may choose an
unrestricted a large enough and c accordingly small enough.
For K_f it enumerates every intersection of two nonparallel
lines from a=a_z,c=c_z,d=d_z in the closed plane wedge
a<=a_x,c>=c_y and computes both true chain heights at the
actual cut. Such intersections suffice: every cut lies in a
closed arrangement cell, whose closure contains a vertex
(the wedge is pointed), and passing to closure cannot destroy
a root previously admitted by these weak cut bounds. The
root boundaries give all the indicated height thresholds.

1,000 closed actual stocks including 663 with incomplete
ordinary cross adjacency, 5,776 roots, 1,233 closed duplicate
payments, 4,543 distinct true codes, 500 further general
one-nonloop controls, 94,734 exact actual cut evaluations and
1,423 membership checks: all pass. The closed stock total V
is 12,785. The controls outside the closed subclass test
membership only, not the general theorem. Large exploratory
random trials also found no adaptive collision but are not
used as a proof.

The one-nonloop decomposition and initial g0=2 split are C67
tools. C67 identified the essential sum-zero compatibility and
provided two concrete counterexamples to the premature fixed
cut payment. This adaptive replacement and final no-A-tail
subclass proof are developed jointly with the root/C67
research direction. No claim of unrestricted closure.
