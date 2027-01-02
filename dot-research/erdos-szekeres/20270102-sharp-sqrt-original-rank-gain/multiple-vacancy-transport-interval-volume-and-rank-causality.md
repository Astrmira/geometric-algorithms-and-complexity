# Multiple vacancies: exact interval-volume bound for monotone rank transport, and causal firstheight gain

This is an independent generalization of the one-hole cover-step and original incoming pure-vertical results. It is a real-rank necessary condition, valid beyond the particular signed sector whenever the two actual type arrays have the stated order property. It does not claim transport patterns meeting the conditions are realizable, or settle the unrestricted larger-deficiency sector.

## 1. An abstract ordered transport lemma

Let L be a finite poset and let F,G be injective type maps from the same linearly ordered finite label set X into L, each missing exactly d types. Assume F(x)<=G(x) for each label. Assume further that both maps induce the same direction of actual label order on every nested pair: F(x)<F(y) implies x<y, and G(x)<G(y) implies x<y (or both implications have the reversed direction; reverse the label order once).

Draw strict arrows F(x)->G(x). Each vertex has at most one incoming and one outgoing strict arrow, and all arrows strictly increase. The nontrivial components are disjoint increasing paths ending at distinct types absent from the old map F: a terminal cannot be old-occupied and fixed, since G is injective. Every nontrivial arrow thus belongs to a path ending at an old vacancy.

**Theorem (interval volume).** For every actual strict arrow P->Q,

    | {Z in L : P<=Z<=Q} | <= d+1.

Equivalently the number of strictly intermediate types is at most d-1.

To prove, let x be its source label. Every strict intermediate Z, if old-occupied by z, has x<z by the old nested types. Its new type cannot be contained in Q: if G(z)<Q=G(x), the common new-order principle forces z<x; equality is forbidden by injection. Thus G(z) is not <=Q, so z is changing, and its whole increasing path after the arrow out of Z stays outside the lower ideal of Q. In particular this path cannot visit another intermediate Z' (all of those are <=Q), and its terminal old vacancy is also not <=Q.

Different occupied strict intermediates therefore lie on different changing paths, none on the path of P->Q (where P,Q are consecutive). Every missing strict intermediate Z is already a distinct old vacancy <=Q, and cannot be one of the terminal vacancies charged by occupied intermediates, which are not <=Q. It also cannot be the terminal vacancy of the path containing P->Q, since that terminal is >=Q. Hence every strict intermediate consumes a different old vacancy, disjoint from the old terminal vacancy of the path containing P->Q. There are at most d old vacancies in total, proving the theorem.

The statement does not assume the strict intermediate types form an antichain; even a totally ordered string of intermediate types requires distinct vacancies. At d=1 every strict arrow is a cover, recovering the earlier special proof.

The conclusion applies to actual ordinary incoming rank ideals I_T->I_P restricted to the same retained low labels and a common ideal lattice, as well as to actual outgoing-to-complement-incoming transport O_T->D_T in the same cup/cap rectangle where their standard complementary inclusion holds. The common nested order follows from true prescribed-edge rank separation (for the latter both outgoing and complementary-incoming ideals order labels in the decreasing direction). It also applies to higher ordinary cup budgets and their larger Young-ideal lattices, without any planarity assumption beyond what is needed to establish the actual rank/order hypotheses. One must not apply it to hybrid type arrays unless their common nested order is separately proved.

## 2. Exact two-column volume inequality

For the triangular two-column ideal lattice (i,j), 0<=j<=i<=B, take an actual strict arrow

    (i,j) -> (i+r,j+s),    r,s>=0, r+s>0.

Let g=i-j and t=max(0,s-g). Validity of the target gives t<=r. The number of intermediate ideals including both endpoints is exactly

    sum_(x=0)^r [min(s,g+x)+1]
       = (r+1)(s+1)-t(t+1)/2.

Indeed their increments (x,y) lie in the rectangular ranges 0<=x<=r and 0<=y<=s, with y<=g+x. The omitted points have total sum_(x=0)^(t-1)(t-x)=t(t+1)/2.

Consequently every actual arrow satisfies

    (r+1)(s+1)-t(t+1)/2 <= d+1.

In particular r+s<=d, as a saturated chain across the arrow already uses r+s+1 ideals. Off the diagonal with s<=g this strengthens to the product (r+1)(s+1)<=d+1. For a diagonal arrow of equal increments r=s, the count is (r+1)(r+2)/2<=d+1.

At d=2 the only allowed mixed-coordinate arrow is

    (i,i) -> (i+1,i+1).

Indeed any mixed jump has both increments positive. If its starting ideal is off diagonal it contains both incomparable immediate horizontal and vertical intermediates, already requiring at least three vacancies. If it starts on the diagonal but the horizontal increase is at least two, it likewise has at least two distinct strict intermediates. The only remaining mixed jump adds one in both coordinates on the diagonal. Pure horizontal or vertical arrows can add at most two cells. This is a necessary classification of individual arrows, not of the entire geometry.

## 3. General firstheight gain requires a preceding actual secondheight gain

Now return to the signed a=2,d<=1 sector, original N={v:c(v)<=b}, and actual original incoming ideals I_N<=I_P restricted to N. No assumption on d2 is needed in this section except the common finite lattice and original low definition.

Suppose a label w has a strict increase in maximal incoming ordinary cap length. Choose an actual maximum original cap C ending w longer than any N cap ending w. It contains at least one external vertex; take its last external vertex p, and the next vertex u in N. All remaining tail labels are in N, with u<=w in x-order.

The actual edge p->u reverses original incoming c (p not in N, u in N), so it cannot universally append a cap ending p. Hence it supports an actual incoming two-edge cup, and the selected cap prefix ending u contributes to I_P(u).second. Let its length be ell, so ell<=I_P(u).second. Let k=I_N(u).second.

If k>0, choose a real N cap of length k ending u whose final edge supports an N incoming two-edge cup. That actual cup witness forces its last edge to form a cap turn with every later edge, by no-four-cup in P. Thus this replacement prefix concatenates with the untouched actual N tail from u to w. If k=0, use the singleton u and its untouched N tail (no joining turn is required). All these vertices lie in N in actual increasing order. In both cases, writing m for the tail edge length, I_N(w).first>=k+m and I_P(w).first=ell+m. Therefore

    I_P(w).first-I_N(w).first
       <= I_P(u).second-I_N(u).second.

In particular some preceding-or-self label u has positive secondheight gain, at least as large as the firstheight gain of w. This is a **specific actual causal witness** recovered from a maximal cap, not merely an aggregate inequality. It applies independently of whether multiple transport paths exist. It also proves that the earliest changing label cannot be a pure horizontal arrow (if it changed only firstheight, the required second gain could not yet exist).

For the two incoming arrays, a pure vertical arrow immediately followed in the same strict path by a pure horizontal arrow is impossible even when the arrows add several cells: on the actual edge between their source labels the old interval difference lies wholly in the second column, forcing old prescribed incoming cup rank two. The new difference lies wholly in the first column, forcing new prescribed incoming cup rank one, impossible because the old physical witness survives on enlarging the stock. This is independent of the interval-volume argument.

Together, §2 and §3 give a precise structural first restriction at d2=2: if the **globally earliest changing label changes both heights**, its actual arrow must be a consecutive diagonal jump, and its two-coordinate increase is exactly (1,1). If the earliest change is only vertical, later horizontal changes must satisfy the stated actual causal preceding gain and the path-order prohibition. It is not claimed that all firstheight gains at d2=2 are mixed arrows, or that the full two-vacancy case is classified. The six-point exact control original-incoming-transport-two-hole-sharp-control.md realizes the consecutive diagonal jump (1,1)->(2,2).