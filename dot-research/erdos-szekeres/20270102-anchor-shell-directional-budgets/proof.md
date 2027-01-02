# Exact directional budget recovery across the canonical anchor shell

These formulas strengthen canonical-anchor-core-local-certificates.md by tracking actual pure-B and rotated cup budgets at every legal restoration of an anchor. They do not assume that restoration consumes at least one unit of the target sharp cardinality function: it can leave the two global maxima unchanged.

Use an actual signed-sector stock, with ordinary cup bound two edges and C-only cup bound one edge. An anchor is as in the preceding note. Let Q=P minus {v} at a legal deletion. Define:

* A(X): maximum ordinary cap cardinality (zero for empty).
* H(X): maximum convex-position cardinality.
* B(X): maximum pure-B cap edge length (zero if none).
* h_X(p): actual pure-B outgoing cap edge maximum.
* W(X): maximum rotated (-y,x) cup edge length.

The general signed identity is

    W(X)=max_{p in X} (h_X(p)+1[p has a C successor in X]),

with max-empty zero. Indeed a rotated cup has a sequence of negative-slope edges, corresponding in reverse to an original B-only cap, followed by at most one positive-slope edge. This last edge corresponds to an original C successor of the original Bcap's starting label. Two consecutive positive transformed edges would be an original C-only cup of length two, forbidden. Conversely each such actual Bcap and C successor concatenate in the rotated observation because negative slopes precede positive slopes.

## 1. Ordinary maxima

For an endpoint anchor, A(P)=A(Q)+1, since it can prepend/append any ordinary cap. For an internal anchor let L,R denote the two x-sided stocks. Then exactly

    A(P)=max(A(Q),1+A(L),1+A(R)).

A cap through an internal lower anchor cannot span both sides; each one-sided cap can append/prepend the anchor, which has no three-point cup starting or ending there. In every case H(P)=A(Q)+1 by the earlier exact anchor identity. Thus A increases by either zero or one at each restoration, whereas the actual convex excess H-A is always zero or one. For an endpoint restoration the excess becomes zero.

In a restoration sequence Q_0=core,Q_1,...,Q_r=P define e_i=A(Q_i)-A(Q_(i-1)), in {0,1}. If r>=1,

    A(P)=A(core)+sum_{i=1}^r e_i,
    H(P)=A(core)+1+sum_{i=1}^{r-1} e_i.

These identities are independent of the peel order and include the empty-core conventions.

## 2. Right endpoint and internal-anchor rotated budgets

In either case, let L be the labels before v and R those after it. For a right endpoint R is empty. Split L into L0={p in L:p.y<v.y} and L1={p in L:p.y>v.y}.

The substock L0 is an initial x-prefix of L, with all its own edges B. Indeed any earlier point p with y(p)>y(q) for a later q of L0 would give C->B cup p,q,v, against the absence of a two-edge cup ending at v. Thus all predecessors of every L0 point are in L0 and lower than it. If v is internal rather than rightmost, every point of R lies above v: choose an earlier point p and use the spanning cup p,v,q; its last edge must B because B->C and C->C cannot be cup turns. This also gives zero C successors from v. For the rightmost case zero successors is automatic.

Consequently every L0 point has no C successor anywhere in P, because subsequent L1 and R labels lie above v and the L0 labels are B-increasing. Every L1 point gains the C successor v. The old R points gain no outgoing edge.

An original Bcap containing v cannot have v internal if v is a lower anchor, since every spanning triple through it is cup. A rightmost v is of course not internal either. A Bcap ending v is a Bcap in L0 appended by v, and one starting v is a Bcap in R prepended by v. The joining turns are caps by the anchor property. Thus, with terms for empty groups omitted,

    B(P)=max(B(Q), 1+B(L0), 1+B(R)).

Moreover, exactly

    W(P)=max(W(Q),
             1+B(L0),
             1+B(R),
             1+max_{p in L1} h_Q(p)),

again omitting empty-group terms (and retaining zero if all are absent). To justify no missing mixed term: an L0 root may gain a Bcap ending v, but has no C successor anywhere. Vertex v similarly has no C successor. An L1 point cannot have a Bcap containing v, because its y-coordinate is above v, and so its Bheight stays fixed while it gains that one C successor. R retains all outgoing ranks. The displayed alternatives exhaust all possible pure or mixed rotated cups.

## 3. Left endpoint anchor

If v is leftmost and no three-point cup starts there, let R0 consist of later points below v and R1 later points above it. Every R0 point has no B successor: otherwise v,p,q is an actual C-B cup. In particular R0 is a terminal suffix in x, all its points C decreasing, and R1 precedes it. Every old Bcap of positive length lies in R1, since any edge involving R0 either has C slope or cannot come from a B successor of an R0 label. If R1 is nonempty, every Bcap in R1 may be prepended by v using the B edge and the anchor property.

Old outgoing ranks are unchanged. Therefore, putting

    h_new=1+B(R1) if R1 is nonempty, and 0 otherwise,

one has exactly

    B(P)=max(B(Q),h_new),
    W(P)=max(W(Q), h_new+1[R0 nonempty]).

These formulas also handle a one-point restoration. When Q has a positive-length Bcap, the pure Bcap maximum increases by exactly one under such a left endpoint restoration.

## 4. Rank control on the chronology of internal anchors

For any legal complete restoration sequence, consider just the internally placed anchors at their respective restoration times. At the restoration of u define c_*(u) to be the incoming ordinary cap cardinality of u in that current stock, and h_*(u) its B outgoing cap length there. An earlier restored label u remains present at any later restoration of v.

If v.x>u.x, append v to the witnessed incoming cap of u, using the no-cup-ending property of the newly restored internal anchor. Hence c_*(v)>=c_*(u)+1.

If v.x<u.x, then v.y<u.y because v is an internal lower anchor in its new stock and every point to its right has higher y as proved in section 2. Prepend v to the witnessed Bcap starting u, using no-cup-starting at v. Thus h_*(v)>=h_*(u)+1.

Consequently the chronology labels (h_*(u),c_*(u)) are pairwise distinct. At an internal restoration both x sides are nonempty, so h_*(u)>=1 and c_*(u)>=2. If the complete P has rotated budget b and convex maximum K, these rank pairs lie in [1,b] x [2,K]. Thus there are at most b(K-1) internal restorations by direct pairwise rank injection.

There is also a genuine chain interpretation. Any increasing-x subsequence of the internal-anchor restoration chronology is a true ordinary cap: each new rightmost anchor at its restoration has no ending cup. Prepend an earlier-x label already present at the restoration of the first anchor in the subsequence; every subsequent joining turn is again cap by the newly restored endpoint's property. Hence the subsequence has at most K-1 labels. Any decreasing-x subsequence, read in reverse to increase x, is a true Bcap: each next-in-time leftmost internal anchor is below all labels to its right present then, and can prepend to the previous suffix cap. Append a later-x label already present at the restoration of the first (rightmost) anchor in the chronological subsequence; that first anchor was below every later label, and the eventual preceding newly restored anchors prepend by their no-starting-cup property. This gives a Bcap on one more vertex than the subsequence, so its length has at most b labels. These actual chain bounds agree with the rank injection.

The exact directional formulas can be applied at every step together with the polynomial recurrences from canonical-anchor-core-local-certificates.md. They supply an actual rank/budget transfer from any anchor-free core to its full shell. They do not show each zero-increase internal restoration can be charged to a missing core rank type, and that compensation would be needed for a general numerical sharp proof based only on the core bound.

## Scope

All formulas use original geometric slopes and actual witness chains. In the signed sector a full stock with any anchor already satisfies the prior direct sharp theorem (internal lower anchor or either endpoint anchor). Thus a putatively overfull stock must itself be an irreducible core. The shell formulas give additional exact data for substocks produced by subsequent geometric deletions rather than presuming the difficult irreducible core is small.