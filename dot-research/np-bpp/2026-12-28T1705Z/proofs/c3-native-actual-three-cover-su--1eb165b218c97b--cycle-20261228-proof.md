# Shared quotient-cycle basis for paid raw homology acquisition

## 1. Motivation and notation

This is a strict extension of the actual paid-homology and joint mixed-face acquisition results. The physical inventory is as in those results: three verified row covers L,R,U of size W=N/3, with actual materials the edges of a cubic bipartite L/R graph and actual U owner colors. A proper three-factorization gives the canonical oriented triangle surface. Write

    Z = ordinary L/R-even material space,
    B = pair-cycle vertex coboundary span,
    V = Z/B.

Thus V is ordinary surface cohomology over F_2. A target-containing raw odd affine chart has homogeneous space K<=Z with all U parity constraints too, and its actual raw homology image is J=pi(K)<=V. This is a subspace in ordinary homology, not the full ordinary cycle space.

A bank of actual short ordinary bipartite cycles provides material support vectors z_c in Z, labels lambda_c=pi(z_c) in V, and safe additive physical payment costs w_c=P_U(c)+4(length(c)/2). Their supports can be paid and then the earlier exact target transfer and trim give legal defect D<=P_U+4 min(P_L,P_R), at most the sum of the chosen original cycle costs. The earlier simple linear-matroid rank acquisition kept only individual cycle labels belonging to J. It can miss useful combinations of ordinary cycles whose individual homology labels are outside J.

Here we give an exact **shared quotient basis** method. It handles a comparator using only a small rank of labels modulo J, without repeatedly paying their supports when eliminating quotient parts. This uses elementary quotient linear algebra and contracted matroid rank completion; no novelty claimed for those generic tools. The strict actual two-hard-cube chain below demonstrates failure of every individually useful short-cycle label but success with one shared quotient basis cycle. No universal bound on its required quotient rank or support cost is asserted.

## 2. Quotient bridge lemma

Let P be any subset of the actual cycle bank, and let Q=V/J. Put

    q(P) = rank {lambda_c + J : c in P}.

Choose a subset E subset P whose labels modulo J are an independent basis of this quotient image. Thus |E|=q(P). These are distinct **actual original cycle IDs**, each with its physical material support.

For every remaining candidate c whose quotient label lambda_c+J lies in span{lambda_e+J : e in E}, solve uniquely for binary coefficients alpha_ce such that

    lambda_c + J = sum_{e in E} alpha_ce (lambda_e + J).

Define its adjusted label and an actual representative by

    tilde lambda_c = lambda_c + sum_{e in E} alpha_ce lambda_e,     (1)
    tilde z_c = z_c + sum_{e in E} alpha_ce z_e.

Equation (1) belongs to J by construction. The representative tilde z_c is an ordinary even-edge word because Z is a linear space, and its support is contained in the union of the actual support of c and the actual supports of E. In general it need **not** satisfy U parity: its homology label lies in the raw homology image, but the particular representative was built from ordinary cycles and is not claimed to lie in raw K. This is why the previous actual paid transfer (which explicitly pays touched U rows) is the applicable backend.

The key exact identity is

    span{tilde lambda_c : c in P\E}
        = span{lambda_c : c in P} intersect J.             (2)

One inclusion is immediate. Conversely any linear combination of the original P labels lying in J has quotient sum zero. Since the quotient labels of E are independent, the coefficients of E in that combination are uniquely determined by the quotient contributions of the remaining selected labels, and are precisely their summed alpha coefficients. Eliminating them gives a combination of the adjusted labels. This proves (2), even if original P labels themselves were dependent or some adjusted labels vanish.

Thus once the actual E cycles have been paid, the adjusted label of any remaining eligible cycle can be acquired by paying **only that cycle's original support**. The basis supports are already in the paid material union. If many adjusted labels use the same basis cycles, we do not add their payments repeatedly. Charge only the original cycle IDs selected, once each. The physical actual support union of these original IDs contains every adjusted representative support, which is the needed certificate from the ordinary cocycle support theorem. In particular a rank-b set of adjusted labels certifies removal of at least b dimensions of J by the actually paid support (possibly more via other supported cycles discovered later).

## 3. Mechanical acquisition, exact rank completion, and joint phase cover

Given a cap q on the comparator quotient rank, enumerate all subsets E of bank cycles of size at most q whose quotient labels in V/J are independent. Compute the quotient by J by ordinary GF2 elimination from the actual raw chart. Empty E is included and recovers the earlier individually-in-J bank. For each E:

1. Pay its original material supports upfront, retaining their measured row coverage and additive cycle costs.
2. Retain every remaining bank cycle whose quotient label belongs to the span of those E quotient labels, compute (1) by exact binary elimination, and use the adjusted label in J in the rank bookkeeping. Cycles outside the span cannot be adjusted using this E and are not falsely counted.
3. For cover and payment use the **original cycle** material support and original cycle cost of each item. Coverage of a triangle means an actual paid material touches it (either in the base E or in the original remaining cycles), or an actual chosen surface vertex lies in it. We never count a triangle solely because a formal adjusted vector could alter it outside the actual paid union. The support containment already proves no such outside alteration occurs.

If a hidden comparator P achieves raw homology-intersection rank b and has quotient rank at most q, some enumerated E is a quotient basis drawn from P. By (2) its remaining adjusted labels have rank exactly the comparator's raw intersection dimension, so all b desired directions can be reached from them. Every selected independent adjusted set has actual supported representatives. Enumeration of E costs bank_size^{O(q)}, polynomial for constant q in a polynomial bank, quasipolynomial for q=O(log N). No universal small q or short-cycle bank sufficiency is asserted.

### Exact rank completion with actual shared payment

For a fixed E, weighted linear-matroid greedy on the adjusted labels finds the minimum additional **original cycle cost** of an independent b-direction set, if available. The E cost is paid once. On the comparator E subset P branch, (2) ensures the minimum extra cost is at most the cost of P\E, not the sum of costs of all the adjusted representative expansions. Thus the total additive payment is at most the comparator's original payment. Extra labels with zero adjusted value cannot help the rank but can be kept as cover-only choices if desired. If rank b is not reached this E branch fails; it is not a target infeasibility certificate.

For the prior exact coverage-essential method, suppose a comparator also includes a mixed phase vertex cover of size k, and at most p_0 of its remaining cycles (besides E) are needed along with E and those k faces to meet every actual L/R triangle. Start from the base E's actual covered rows. Branch on an uncovered triangle, choosing one of its actual three surface vertices or one of the remaining eligible *original bank cycles* touching that graph vertex, with measured caps k,p_0 on these coverage choices. Along E subset P and a path inside the comparator's cover-essential choices, complete coverage is reached. Then greedily complete the rank of the already selected adjusted labels to b, in the contracted labeled linear matroid. The comparator's remaining adjusted labels provide an extension by (2); greedy additional cost is at most that remaining original cycle cost. Thus total paid cost is at most the comparator's original costs even if its basis cycles occur in many adjusted combinations, and the number of phase vertices is at most k. Additional rank-completion cycles only remove more triangles. This is the same exact branch/completion logic as before, but with nonzero quotient basis cost and shared-support representatives.

For the prior weighted submodular joint acquisition, fix E and initialize its material support coverage. On the remaining cycle and phase items the function

    min(b, rank of selected adjusted labels)
       + number of actual triangle covers in base E or selected items

is monotone integer submodular. The constant base coverage is harmless. The previous weighted greedy/Pareto guarantee therefore applies to the remaining items, relative to the comparator P\E and its phase choices. Adding the nonnegative cost of E once keeps the same harmonic approximation factor relative to the original total weighted comparator cost. The physical support union, not the adjusted formal representations, determines the legal trim payment bound. This does not optimize true union cost, and no new universal comparator guarantee is asserted.

With an explicit polynomial bank, small q and the previously measured phase/coverage/rank/solver parameters give a conditional quasipolynomial acquisition/backend. The exact choice among acquired candidates uses their measured raw intersection removal, actual physical support union bound and remaining phase solver parameters. In particular if adjusted labels capture b raw dimensions, the paid ordinary quotient leaves at most h-b raw homology dimensions (and may do better if the total supported space is larger). The existence transfer of a true target to some residual quotient coset uses ordinary paid representatives; no requirement that the chosen quotient-basis cycles themselves represent true-target parity words is made. Failing the q cap or a residual certificate is not a fixed-gap NO claim.

## 4. Strict actual carrier: no individual four-cycle label in J, but one quotient basis succeeds

### 4.1 Two hard cubes and optional neutral extensions

Use exactly the hard and neutral fixed cube blocks of the paid-homology mother result. The underlying cube is K_{4,4} minus the diagonal, with local material ID e=3l+c, factor c=0,1,2 and right endpoint l+c+1 modulo4.

A hard cube has physical U classes

    {0,3,6}, {1,5,10}, {2,8,9}, {4,7,11},

all matching triples. Its raw homogeneous kernel is span{g=0x145, eta=0xa36}, where g is the even-left type02 cycle coboundary and eta is not a local vertex coboundary. Its unique actual exact target is x^*=0x48c, with local homology difference g+eta relative to all-one. The actual ordinary four-cycle r=0x780 (edges7,8,9,10) has local homology eta since eta+r=0xdb6, the local pair12 (D) coboundary. It is not U-neutral, touches 2 L, 2 R and 3 U rows, and XORing it into the target gives actual PM0x30c of defect2.

A neutral cube has physical U colors for shifts +1,+2,+3 respectively l,l+2,l+1 modulo4, as before. Its entire raw homogeneous kernel consists of the two independent whole-factor-pair coboundary directions. Local raw odd words have constant bits on each factor, with their three constants summing to one. The three true local PMs are the three factors.

Make a chain of two hard cubes followed by m>=0 neutral cubes. Connect every adjacent pair by swapping the right endpoints of old factor1 local material ID4 of the departing block and ID1 of the next. Both switches have the same factor label; original left endpoints and actual block U owner identities are unchanged. All connectors are distinct within any block, and r in each hard cube avoids both its connectors. The local hard and neutral U classes are matching triples (the connector classes also remain proper after the rewiring); if two members of one physical group are moved their new right endpoints are in different neighboring blocks. The graph is simple, connected, cubic bipartite; deleting its two local connector edges leaves each cube connected. Consequently the actual original rows form a proper square cubic inventory with N=12(m+2), exactly three supplied dual covers, and the original factorization preserved. No high-girth construction is used.

For any raw odd global word, every two-edge prefix cut has even parity because the corresponding prefix L/R row system has equal numbers of left and right vertices. Its two crossed bits are equal, and restoring the original connectors therefore restores local L/R parity separately in each cube. Physical U groups retain their original material IDs and parity. Conversely compatible local raw words glue to the actual global raw word. At hard connector IDs1 and4, g has bit zero and eta bit one, so the two hard cubes must share their eta coefficient y. The neutral cube connector bits all equal their factor1 constant, which is consequently tied to the same hard connector bit. Each hard g direction and one remaining local neutral pure-pair direction are independent, so the global raw nullity is exactly m+3.

As in the earlier paid theorem, each factor1 switch merges the two local Hamilton cycle-vertex types 01 and 12 across previously different components, and never splits them. All local type02 cycles remain untouched. Every original local face-node therefore maps to its actual merged global face, and global vertex coboundaries restrict to local vertex coboundaries under restoration. The two independent hard g directions and the m remaining local neutral directions are actual global coboundaries. A global raw word in the variation with shared eta bit y=1 has nonzero local homology in **both** hard cubes, so is not a global coboundary. The raw homology image J has dimension exactly one, nonzero on both hard blocks under this restriction.

A true global target selects the unique hard word 0x48c in each hard cube, and independently old factor0 or old factor2 in each neutral cube, with all cut connector bits zero. These choices all glue and all local U counts remain exact; there are exactly 2^m true targets. Every one has the above nonzero shared raw homology, since hard unique targets have eta coefficient one. Thus the zero-homology coset contains no actual exact target.

### 4.2 Why every individual four-cycle label fails the old bank restriction

Take the explicit bank of all ordinary simple L/R cycles of length at most four. There are no parallel edges and no odd cycles, so this is exactly the list of actual four-cycles. Any such cycle is wholly inside one original cube block. In fact any simple cycle crossing a prefix cut must cross both of its two edges. On each side, the two traversed cross-edge endpoints correspond to the old removed connector's left and right endpoints, which lie in opposite shores. The within-side path between them cannot be the removed old connector (absent from the actual graph), and simplicity precludes a substitute parallel edge. It has odd length at least three. Thus the full crossing cycle has length at least 3+3+2=8.

For a material cycle entirely supported in one block, its restored local ordinary cohomology labels are zero in all other blocks. As shown, restoration sends every global coboundary to local coboundaries. If such an individual cycle represented the global nonzero raw homology J direction, it would have the nonzero eta local homology in both hard cubes, which is impossible for support inside a single block. Thus

    every individual four-cycle label that lies in J is zero.

The previous individually-in-J ordinary short-cycle bank cannot remove even the one raw homology dimension, for any m. This is a strict obstruction to that bank acquisition rule, not to choosing longer cycles or a span of several labels.

### 4.3 Shared basis rank one and constant payment

Let r_1 and r_2 be the two local actual cycles r=0x780, one in each hard cube. Both are still four-cycles (their support avoids all switches). Each has nonzero local homology solely in its own hard cube, hence each global label is outside J. However their XOR represents the nonzero global raw homology J direction. To see this, choose the explicit global target from above with every neutral cube in old factor0. Its difference from all-one is g+eta in each hard and the whole local pair12 coboundary in each neutral. XOR r_1+r_2 turns each hard contribution into g plus local pair12 (because eta+r=local pair12). Globally the pair12 cycles all merge into one surface vertex, and the two hard g faces are untouched. The remaining difference is exactly a global coboundary. Thus pi(r_1+r_2) is precisely the global raw target's nonzero homology.

It follows that the two outside-J labels have identical nonzero image in V/J. Selecting the actual singleton basis E={r_1} is a quotient basis of rank one for the comparator {r_1,r_2}. The candidate r_2 has adjusted label pi(r_2)+pi(r_1), which is the nonzero raw J direction. Its actual adjusted representative is r_1+r_2, supported in the two original four-cycles; we do not pay the basis cycle twice.

Their original additive payments are 11 each. The physical support union contains eight distinct material IDs in the two hard cubes, and touches precisely P_L=4,P_R=4,P_U=6 original physical rows, with actual guaranteed legal trim bound22. The selected homology image contains all of J, so residual raw homology modulo the payment is zero. The support is constant as neutral cubes are appended. Within the length-four bank the original additive cost22 is also minimum for this single quotient-basis bridge: any two-cycle combination with raw label J must have nonzero eta homology in each hard cube under local restriction, requiring one local four-cycle of that homology in each hard. The only local length-four representative masks of that class are 0x780 (cost11) and 0x1e (cost12), the latter using connector IDs1,4 and thus unavailable in a hard block where at least one was switched. The earlier local cube enumeration or direct examination of its six four-cycles verifies this list. The fixed growing controls below explicitly recompute all cycles and cheapest qualifying ordered pair.

### 4.4 Actual relaxed solution in zero homology

XOR the actual global target with r_1+r_2, retaining all material bits outside these supports. The two hard local PMs become 0x30c (each actual U defect2), and neutral factors can remain chosen. Connector bits remain zero. This is a global actual PM of weight W with original parity defect exactly4, far better than the safe payment bound22.

The full relaxed zero-homology phase problem is also elementary on this strict family. Choose all-one as baseline and anchor global A=0. In each hard cube, its paid support touches L2,L3,R0,R1 and U1,U2,U3; the retained U0 boundary is {A,C_hard}, fixing C_hard=0. A retained C_hard triangle has (A,C_hard,D)=(0,0,D), so NAE forces the common global D=1. Every retained other hard triangle contains the now opposite A,D and is true. Each neutral cube's retained U boundaries equate its B,C phases; every neutral triangle contains the opposite A,D, so imposes no further constraint. There is one free hard B phase per hard cube, and one free neutral B=C alias per neutral cube. Hence exactly 2^(m+2) relaxed zero-coset phase words, all actual L/R PMs. In either hard block its choices are 0x249 or 0x30c, both of physical U defect two; all neutral choices are exact. The full relaxed backend can be solved using the actual boundary aliases and NAE simplifications, without enumerating these independent assignments. All its words give actual legal defect4, with no trim necessary (though the payment bound still valid).

This growing actual YES control has D/N=4/[12(m+2)] tending to zero, zero exact target in the unpaid zero coset, no single qualifying nonzero four-cycle label in raw J, and a shared quotient acquisition of rank1 with constant payment22. It is a strict new applicability witness of the shared-basis mechanism. There is no assertion of high-girth transfer, general favorable quotient rank, or preservation of source hardness by neutral padding.

## 5. Fixed independent controls

The companion script constructs only the seven predeclared two-hard-plus-neutral chains m=0,...,6. It recomputes their actual material incidence RREF, canonical pair-cycle surface, raw homology rank, and all actual simple four-cycles. It checks the old individually-J bank contains no nonzero qualifying cycle. It enumerates the candidate rank-one shared basis and remaining adjusted cycle choices, verifying quotient membership and nonzero adjusted raw label, and checks the exact minimum original additive cycle cost. It also enumerates every actual raw odd word and verifies all true targets' paid homology transfer, all retained row constraints, and physical legality. Finally every anchored relaxed zero-coset word is verified on the actual original rows with the deterministic legal trim.

| m | N | raw dim | actual four-cycles | old nonzero qualifying | qualifying ordered adjusted pairs | min shared payment | exact targets | zero-coset exact | relaxed zero-coset | verified near D |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 0 | 24 | 3 | 8 | 0 | 2 | 22 | 1 | 0 | 4 | 4 |
| 1 | 36 | 4 | 11 | 0 | 2 | 22 | 2 | 0 | 8 | 4 |
| 2 | 48 | 5 | 14 | 0 | 2 | 22 | 4 | 0 | 16 | 4 |
| 3 | 60 | 6 | 17 | 0 | 2 | 22 | 8 | 0 | 32 | 4 |
| 4 | 72 | 7 | 20 | 0 | 2 | 22 | 16 | 0 | 64 | 4 |
| 5 | 84 | 8 | 23 | 0 | 2 | 22 | 32 | 0 | 128 | 4 |
| 6 | 96 | 9 | 26 | 0 | 2 | 22 | 64 | 0 | 256 | 4 |

Each selected pair consists of actual masks 0x780 and 0x780000 (the first and second hard blocks). In every case raw homology dimension is one, the selected quotient rank one, the actual support eight and P=(4,4,6). There are 1,016 raw words,127 true target transfers,119 fixed actual four-cycles,868 quotient candidate-pair checks,14 qualifying adjusted pair checks,508 relaxed physical words and508 trim checks. All verify the stated exact relations. These finite checks support the analytically growing strict construction and shared-quotient arithmetic; they do not imply any unmeasured structural parameter on other instances. No raw inventory or new log-girth lift was accessed.
