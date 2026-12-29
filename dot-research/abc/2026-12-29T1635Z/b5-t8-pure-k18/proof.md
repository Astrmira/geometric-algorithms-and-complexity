# Pure-poset eight-pair bound improves to 17; exact K18 exclusion

For the actual planar free-placement B5 polar network with a pure implication sign bank (including a normalized actual hidden forest), no direct old-old wires, and t=8 paid pairs,

    c_pure(8) <= 17.

The general signed 13/5 bound already gives c(8)<=18. We exclude the remaining possible K18 pure case using its forced face structure and the independent residual-cut theorem b5-mixed-support-residual. This does not exclude K17, which remains the one gap above the known K16 realization for this budget. For general signed networks with no pure normalization, the K18 exclusion is not asserted.

## 1. Normalize and force the tight Euler budget

Use the old-word reductions and physical planar Q construction of b5-general-faces, the universal degree-minus-two pure-C corner theorem and 13/5 long-face weight bound of b5-thirteen-fifths, and the pure comparison-aware all-C hexagon saturation of b5-pure-five-halves. All auxiliary joining bridges connect actual hidden poles only. If a supposed t=8,n=18 clique admits a normalization that eliminates at least one paid pair, it loses at most two old vertices per eliminated pair and contradicts the already exact c(t)=2t for t<=7 (and the one-state zero-pair case). Thus its reduced t,n remain 8,18. Saturating permissible all-C hexagon contacts preserves these two values and physical planarity.

In the normalized Q, write m for suppressed degree-two olds and r=18−m for remaining olds. Let D be their total degree excess over three, b the number of auxiliary joining bridges, and X=(1/2)sum_faces(ell−4), where Q is simple and triangle-free. The exact Euler identity is

    n=3t−4−D−X−b.

And the universal joint-face inequality gives n<=2t+1.5X. Since t=8,n=18, these imply

    D+X+b=2,   X>=2,

because X is an integer. Hence X=2, D=b=0. All r remaining olds have degree exactly three, Q is connected without joining bridges, and the total face excess is four. If L denotes its number of faces of length at least five, L<=4. Its total number of faces is

    F=2−t+m+2r = 30−m.

There are at least 26−m quadrangles. At most floor(r/2) of them are pure-C quadrangles by the universal at-most-one such corner per degree-three old. Every other quadrangle uses at least one S side (a suppressed degree-two edge), of which there are 2m sides in total. Thus

    26−m <= (18−m)/2 + 2m,

forcing m>=7.

In fact m=7 is impossible. Then F=23, L<=4, the number of quadrangles is at least 19, while there are at most five pure-C quadrangles and fourteen other quadrangles. Equality is necessary: L=4, all four longer faces are five-faces, every one of the fourteen S sides is used in a separate nonpure quadrangle, and no long face has any S side. A five-face with no S side has weight w=S+O−2M<=0 (O<=2 and M=5−2O), whereas the sum of long-face weights must be at least 2n−4t=4 after the pure-C quadrangle corner bound. This is a contradiction. Therefore m>=8.

## 2. The sole remaining suppressed-word configuration

There are at most two homogeneous old words in any pure sign bank (one at each extreme assignment). So if m>=9, or if m=8 with fewer than two homogeneous suppressed old words, the number of **mixed** suppressed words is at least seven. The general residual-cut theorem b5-mixed-support-residual with m_mix>=t−1 then proves n<=2t=16, contradiction.

Thus the only remaining case is

    m=8, r=10,
    six mixed suppressed words, two homogeneous suppressed words,
    no homogeneous remaining old.

All ten remaining olds are mixed of degree three. Also the saturated Q cannot contain an all-C hexagon: the pure saturation bound H<=2D_mix+D_hom+3h_H gives H=0 since D=0 and h_H=0.

There are F=22 faces. Let a,b_1,c_0 be counts of the three quadrangle types, respectively pure-C (two old corners), type-one (one old, one S and one M side), and zero-old (two S and two M sides). Thus a<=5. Since m=t=8, their total S and M side counts agree; all quadrangle types have equal S and M counts, so put

    x = total S sides on long faces = total M sides on long faces.

Then b_1+2c_0=16−x and a+b_1+c_0=22−L. Consequently

    a=6−L+x+c_0 <=5,
    x+c_0 <= L−1.

The long-face old-corner count is all 30 old corners minus those of the quadrangles:

    O_long=30−2a−b_1=2+2L−x.

Their weight sum is therefore

    w_long=S_long+O_long−2M_long=2+2L−2x.

We exhaust the four possible values of L, whose face lengths have total excess four.

### L=4

All four long faces have length five. Each five-face has weight at most one by the general face theorem. Thus 10−2x<=4, so x>=3. The upper x<=L−1=3 forces x=3 and weight one on all four faces. But a five-face of weight one has exactly one old corner, one M side and two S sides (solve w=5−O−3M=1 with O<=2 and no bridges). This needs four M sides on the long faces, impossible since x=3.

### L=3

The lengths are five, five, six. The general weights are at most 1,1,3, respectively. Thus 8−2x<=5, giving x>=2, and x<=2 forces x=2 and total weight four. At least one five-face must have weight one (the six-face contributes at most three); this consumes both available long S sides. The other five-face with no S side has weight at most zero, and the six-face must attain weight three. A six-face of weight three either has all three old corners and no M/S side (the all-C hexagon), or one M and five S sides, which is forbidden by the S-run condition. The all-C hexagon is excluded by saturation. Thus impossible.

### L=2

The lengths are six, six or five, seven. In this pure setting and with no all-C hexagon, six-faces have weight at most ell−4=2 and seven-faces at most ell−4=3. This is exactly the small-face part of b5-pure-five-halves: any positive excess over ell−4 would require three old corners, no M/bridge and either an all-C hexagon or a homogeneous S side in the permitted longer three-old cases; the three-old one-S/seven-face and three-old two-S/eight-face are independently excluded. Thus in either length pattern w_long<=4. As w_long=6−2x and x<=1, this forces x=1 and both faces individually at their maximal weights.

For lengths six,six, a six-face of weight two has O+3M=4, and with O<=3 the only possibility is O=1,M=1,S=3, demanding more than one total S side. For lengths five,seven, the five-face must have weight one and needs two S sides, again more than the total x=1. Impossible.

### L=1

The lone long face has length eight. Since x+c_0<=0, x=c_0=0, a=5, b_1=16. Thus every S side lies in a type-one quadrangle.

A type-one quadrangle has an old corner joined along its other two hidden vertices by one matching side and one suppressed S side. If that S side is mixed in normalized pole types, both hidden transitions flip type, so the two boundary contacts of the old have the **same** normalized type. Every one of the six mixed suppressed edges contributes two such type-one sides, yielding twelve distinct same-type old corners over the quadrangles.

But ten mixed degree-three olds have at most one same-type corner each in cyclic order (their three types are not all equal, so precisely one same-type pair and two mixed pairs). The total same-type old-corner budget is ten, less than twelve. This is the final contradiction.

All cases are impossible, proving c_pure(8)<=17.

## 3. Independent exact necessary-face replay and the remaining K17 frontier

The companion replay independently enumerates **integer necessary face-count profiles**, not physical drawings, for n=17 and n=18 at t=8. It applies the following previously proved conditions:

- exact Euler and 13/5 bound, using D+b+X=3t−4−n and n−2t<=1.5X; m<=8 from m_mix<=6 and at most two homogeneous words, the latter following because m_mix>=7 would already give n<=16;
- all older long-face S-run, triangle-free, two-old no-M, three-old small-face and normalized pure weight restrictions, including the requirement that a positive long-face excess over ell−4 is an all-C hexagon or has at least one homogeneous S side;
- each degree-two S run requires one homogeneous S occurrence; the number of length-two runs is at least S−(O+M+B), where O old corners each count as one C-pair separator, M and B are matching/bridge sides; using this as a lower bound on homogeneous sides is safe even if consecutive separators reduce runs;
- all-C hexagon saturation H<=2D+3h_H (the weaker D form suffices), with h_S+h_H<=2;
- the exact quadrangle side equalities, pure-C corner capacity 2a<=r+D, and the split of type-one quadrangles by mixed/homogeneous S word. A zero-old quadrangle contains either two mixed S words or two homogeneous S words, because its two matching sides contribute two type flips. A mixed pair of S words in such a quadrangle forms a two-cycle of the support digraph, so at most floor(m_mix/2) such faces occur; each support two-cycle gives one specific physical four-cycle, facial on at most one side because Q is connected with more than four vertices. Two homogeneous suppressed words can give at most one such face by the same reasoning, and none if fewer than two;
- total same-type high-old corners at most r+D+2h_H. Every type-one quadrangle with mixed S contributes one, and each long face contributes at least zero or one same-type old corner according to parity: after collapsing the two C sides at each old corner, the number of type flips around the walk is even; matching and mixed S sides each flip, and the two sides of each auxiliary bridge cancel in parity. Thus min_same is one exactly when O and M+S_mix have different parity;
- if the pure-C corner capacity leaves Hmiss=r+D−2a unused slots, at least max(0,h_H−Hmiss) homogeneous remaining olds must occur in some pure-C face. Such a face contributes two same-type corners, and two homogeneous olds could not share that face because the shared pole contacts would give them the same homogeneous type and their traces would intersect. Thus there are at least twice this number of additional same-type corners.

Enumerating all long-face tuples of lengths 5,...,10 (at most six total excess steps for n=17) yields respectively 11,37,49,89,119,187 necessary tuple options. There are **zero K18 profiles**, independently confirming the analytical exclusion above.

For K17, 49 profiles pass the other inequalities and 27 survive the final homogeneous pure-C corner charge. The surviving profiles have only the following three aggregate forms, nine each:

    m=7, h_S=2, h_H=0, D=0, b=0, X=3;
    m=8, h_S=2, h_H=0, D=0, b=0, X=3;
    m=8, h_S=2, h_H=0, D=1, b=0, X=2.

Their full necessary count profiles are stored in the companion control output. These profiles are **not** asserted physically realizable. In particular they narrow the unresolved pure K17 case to two homogeneous suppressed words and five or six mixed support arcs with k=3 or 2 residual directed support paths. A separate relaxed residual-preorder control can still supply enough residual states for some of those shapes, so the present count method is not a proof of K17 impossibility. The next step would require further physical comparison-routing or support geometry, not merely claiming that the count profiles are contradictory.

**Scope.** Pure c(8) is now bracketed by 16 and 17. The general arbitrary signed c(8) remains bracketed by 16 and 18 with earlier results. The exact small budgets through seven and all prior normalization/physical-routing qualifications are unchanged.
