# Actual carry ladders and arbitrarily long native tight-barrier delay

This is an all-size structural lemma plus an actual parameter family showing that mixed units of any fixed bounded length cannot suffice by early-witness activation alone. The weighted conjecture is not disproved.

## 1. Mandatory cup ladder of every physically carried point

Let p have backward row lambda_p=k, and suppose a zero-offset point h_l of a higher row l>k is physically before p. Then h_l→p is type2, so e_p>=l+1. In particular E_p>k, and the singleton recurrence attains lambda_p=k by some later edge A_pz=k+1. This edge cannot be type2 because A>=e_p+1>=l+2>k+1. Hence it is type1, yielding an actual later point z of row lambda_z=k+1. As z also follows h_l, its e_z>=l+1 (even when lambda_z=l, the same-row edge from h_l is type2). Iterate while its row is less than l. We obtain a sequence

    p_k=p < p_(k+1) < ... < p_l,

with lambda_(p_j)=j, e_(p_j)>=l+1 and exact A_(p_j,p_(j+1))=j+1, each edge type1. Entire path is cup because type1 forces every successor turn cup. Every intermediate row j=k,...,l-1 thus has a physically carried point beyond h_l. No disjointness between ladders from different starting points is assumed; they may share successors.

Individually the ladder points weigh at most 2^(-(l+1-j)), so this particular ladder's total weight is at most 1-2^(-(l-k+1)). This is a necessary structural constraint; it does not bound all other points in those rows or prove global amortization.

## 2. Arbitrarily long real delay family

Given integer l>=1, set B=l+1, D=l+3=B+2 and large integer K=100(l+2)^2, M=100(l+2)^3. Use increasing x:

- source native bank h_0,a_1,...,a_l at (i,i^2), i=0,...,l;
- low anchors h_r=(l+r,r^2-M), r=1,...,l;
- carried ladder c_j=(2l+1+j,(K-j)^2), j=0,...,l;
- h_B=(3l+2,(K-l-1)^2), the next point on that decreasing convex ladder;
- h_(B+1)=(3l+3,H), H=100 K^2(3l+4);
- final q=(3l+4,100H(3l+4)).

All triples have strict types. Each bank, low-anchor bank and decreasing high ladder (including h_B) internally cups. Two source-bank points then a low anchor cap, while a single source-bank point then two low anchors cup. Every pair of points before the ladder followed by a ladder point cups because all its y coordinates exceed every extrapolated prior pair line (all positive prior slopes <=2l, while K is much larger); a prior point followed by two ladder points caps because the first slope is positive and the second negative. Each triple ending in one of the last two high vertices cups by its dominating height. These classifications exhaust triples, give GP and prohibit a sequence of two consecutive cap turns: a cap into a low-anchor block is followed only by cups, and a cap into the decreasing ladder is followed by a ladder/terminal cup.

Legal labels:

    h0: E=t=1
    a_i: E=t=i (i>=1)
    low h_r: E=r+1,t=1
    c_0: E=t=B
    c_j (j>=1): E=B+1,t=B+1-j
    h_B: E=B+1,t=1
    h_(B+1): E=B+2,t=1
    q: E=B+2,t=1
    F=D+t-E.

Exact rank bounds follow from the triple classifications. Source-bank internal U is index difference, C=1. A source-bank point to low h_r has U<=r,C<=2, low anchor h_r to h_s has U=s-r,C=1. A source-bank point to any ladder point has U<=B: a cup cannot use two source-bank points then enter the low bank, or use a prior point then two ladder vertices. A low anchor h_r to the ladder has U<=B-r. C=1 when the target is c0 (all prior-pair turns into it cup), otherwise <=2. Ladder internal U is index difference and C=1, including h_B. Edges ending at the last two high vertices have C=1 and can add at most one or two edges to these respective previous maximum cup lengths. With S zero on source bank/c0, S=r on low anchors, S=j on c_j, S=B on h_B, S=B+1 on h_(B+1) and q, these bounds directly imply E_target-S_source>=U+C-1. Individual u<=E follows from the same rank bounds; v<=2 and F=D-S suffice except near the last anchors, where their outgoing chain is entirely cup and v<=1. Thus all labels truly legal.

The exact backward recurrence yields

    lambda_(h0,a_i)=0, e_(h0,a_i)=i (i=0,...,l);
    lambda_(h_r)=e_(h_r)=r (r=1,...,l);
    lambda_(c_j)=j, e_(c_j)=B (j=0,...,l);
    lambda_(h_B)=e_(h_B)=B,
    lambda_(h_(B+1))=e_(h_(B+1))=B+1,
    lambda_q=e_q=B+2=D.

To check this analytically, start with the high final pair and h_B: all incoming turns to their successors are cup, so these zero states are consecutive. For the decreasing convex ladder, incoming from earlier ladder points yields A=lambda_j=j, attained through the next ladder point (or h_B at the last). Incoming from any point before the ladder gives cap terms to its subsequent ladder points/h_B, at least B for c0 and B+1 for c_j (j>=1); the high h_(B+1) is a cup successor of state B+1, giving term B. Thus the incoming maximum is exactly e=B. Low-anchor incoming turns are cup, and their next anchor (or state B of c0 at the last low anchor) fixes their zero states. Finally source-bank incoming states at a_i equal i: subsequent source-bank cup terms >=i, low-anchor cap terms >=i with first low anchor attaining it, and ladder/high cup terms >=B-1=l. Its singleton row is zero owing to outgoing first low-anchor state one. This proves the stated table.

Every regular row contains a tight zero anchor. Source row zero's native tight-edge maximum is l, while its actual full maximum is B=l+1, uniquely requiring the delayed c0 (A_(a_l,c0)=B). This point occurs strictly after h_l and before h_B. For any proposed first unit with <=l rows, its right boundary anchor appears before c0, so the new maximum cannot be activated for that boundary by any earlier witness. Consequently no fixed finite maximum unit length can cover all such actual stocks by the native-source/early-endpoint activation conditions of the previous sufficient theorems: take l at least that maximum.

In rows 1..l each low anchor h_j has its genuine carried c_j beyond h_l; the mandatory witness ladder above is realized at every level, with A_(c_j,c_(j+1))=j+1. The total mass of rows 0,...,l is exactly

    (3/2-2^(-l-1)) + (l/2+1/2-2^(-l-1))
      = 2+l/2-2^-l,

which is <=l+1 for l>=1. Later anchors are light. Thus long delays here are paid by sparsity, not an actual conjecture violation.

## 3. Independent controls

The Node-compatible verify.js checks actual integer determinants, all legality and endpoint cup/cap ranks, full backward states and exact ladder edges on the explicit construction for l=1,...,40 (11,480 carried-ladder edge checks when every starting carried point is included). It also tests the general mandatory-ladder lemma on 1,820 actual random GP/no4cap stocks at three legal modes (5,460 tables), observing 305 delayed points and 311 actual ladder edges. All exact checks pass. The analytic arguments prove the family and lemma for arbitrary l.
