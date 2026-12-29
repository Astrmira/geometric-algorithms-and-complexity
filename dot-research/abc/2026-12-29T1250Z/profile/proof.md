# Sharp local language classification around the twelve-run forbidden word

Let the two tail labels be A,D. Consider twelve-run DS3 words with three occurrences of each tail, two occurrences of each of three internal labels, whose retained A,D subsequence (without contracting) is ADDAAD, and whose three internal letters have their occurrences in tail gaps numbered respectively (1,2), (1,5), (4,5). Here gap i is the region after the ith tail occurrence and before the next tail occurrence. Denote the middle-D-pocket letter B, the shared first/last letter C, and the middle-A-pocket letter E. Canonical relabeling yields exactly four words, corresponding to the two possible orders of the letters in each of the two shared gaps:

* ABCDBDAEACED: forbidden for **every** switch schedule, proved in c7-shortest-language-obstruction.
* ABCDBDAEAECD: feasible for **every** strictly increasing schedule.
* ABCDCDAEABED: the renaming of the reverse of the previous; hence universally feasible.
* ABCDCDAEAEBD: universally feasible.

These are all four words of the specified tail-gap profile, so the local obstruction is sharp in a family that differs only in the order of the two pairs. We establish the positive statements explicitly. Switch times are t1<...<t11 throughout, and h=t6. Use [a,b,c] to denote the monic cubic with those three real roots.

## 1. The two-bridge construction

This supplements the attached- and middle-pocket lemmas from c7-four-universal. Let A=0, D=[rho1,h,rho3], and suppose a<rho1<e<h<c<rho3<d. Choose rho1 sufficiently close to e from the left. Set
\[
 R=K(x-a)(x-b)(x-c),\qquad
 K=\frac{D(d)}{(d-a)(d-b)(d-c)}.
\]
Choose b>e with R(e)=D(e). Explicitly, putting
\[
 k=\frac{D(e)(d-a)(d-c)}{D(d)(e-a)(e-c)}<0,
 \qquad b=\frac{e-kd}{1-k}
\]
does this. As rho1 tends to e, k tends to0 from below, b tends to e from above; thus b<h and K>0. Now D-R has three distinct real roots: e, a root j strictly in (h,c), and d. To see the second, D-R(h)=-R(h)>0, D-R(c)=D(c)<0 (since h<c<rho3). Along with the known e,d zeros, these exhaust degree three and prove simplicity. Its sign is positive on (e,j) and negative on (j,d), so its leading coefficient is positive. The signs of R relative to A are immediate from its three roots a,b,c. R beats max(A,D) precisely on (a,e) and (c,d) and nowhere else: before rho1 and before h use R-A and the early D-R sign as appropriate; on (h,c) R<0=A; on (c,rho3) R>0>=D, and after rho3 D-R controls. Before a both base scores and R give A as winner, and after d D wins. More explicitly x< a gives R<0; a<x<e gives R>0 and D-R<0; e<x<b gives D>R; b<=x<=c gives R<=0 apart from equality at b,c, and D is strictly positive at b; c<x<d gives R>0 and D-R<0 because j<c. After d D-R>0. The only equality at c with A is the intended boundary, and at b the R=A equality is below D. All intended boundary ties are simple: e,d via the distinct roots of D-R, a,c via those of R. This gives two windows bridging the first and last transitions of the base ADAD word.

The construction extends continuously to the limit rho1=e,b=e, holding a<e<h<c<rho3<d fixed. In this limit D-R has distinct roots e,j,d just as above (with j strictly between h and rho3), and R-A has distinct roots a,e,c. In particular the middle-pocket lemma can be applied to these pair differences using small perturbations of their first roots, with uniform thresholds in this joint parameter neighborhood.

## 2. Both-end complementary word ABCDCDAEAEBD

Start with A=0 and D=[rho1,h,rho3]. Use the preceding construction for B, with a=t1, e hidden just above t2 but below t3, c hidden just below t10 but above t9, d=t11, rho3 any fixed point in (t10,t11), and rho1 close enough to e from below. Thus the base envelope is A B D A B D, with the two B bridges at (t1,e),(c,t11). The difference D-B has three roots e,j,t11, with h<j<c. The difference B-A has three roots t1,b,c, with e<b<h.

Insert C using the middle-pocket-with-first-bridge lemma relative to Q=B, P=D: its first bridge is (t2,t3), its middle D pocket (t4,t5). The first root e of P-Q is arbitrarily close to the start t2 from above; its other two roots follow t5. The old winner on the intended first added C interval is B then D, and on the middle pocket is D. Because C is below max(B,D) outside these windows, it does not affect any old run elsewhere.

Insert E in reversed time, using the same middle-pocket lemma relative to Q=B(-x), P=A(-x)=0. In original time its ordinary A pocket is (t7,t8) and its last bridge is (t9,t10); the first root of the reversed P-Q is -c, close to -t10 from above as required. The second and third reversed roots -b,-t1 both follow the reversed middle-pocket endpoint -t7, since b<h<t7. Its intended windows are disjoint from C's. The joint parameter limit e→t2, c→t10, rho1→e, b→e keeps every relevant remaining root strict and separated, as in Section 1. Thus e and c can be chosen sufficiently close to their prescribed transition times simultaneously, and rho1 sufficiently close to e, to meet both middle-pocket thresholds. The resulting exact word is A B C D C D A E A E B D, with all prescribed switches simple.

## 3. One-end complementary word ABCDBDAEAECD

Here we directly construct a central C, then early B and last E. Choose a hidden q in (t9,t10) sufficiently close to t10 from below (to be used by the last E insertion). Choose u in (h,q), e.g. their midpoint. Choose a in (t1,t2) so close to t1 from above that
\[
 K_0=\frac{(a-t_1)(h-t_1)(q-t_1)}
                 {(t_2-t_1)(t_4-t_1)(t_5-t_1)}<1.
\]
For b in (t3,h) sufficiently close to h from below, set
\[
 A=0,\quad C_0=[a,b,q],\quad V=[t_3,u,t_{11}],\quad
 \gamma=\frac{V(h)}{-C_0(h)}>0,\quad C=\gamma C_0,\quad D=C+V.
\]
Then gamma tends to infinity as b tends to h. The polynomial D has three distinct real roots: a root in (a,t3), h, and a root in (q,t11), since D(a)=V(a)<0, D(t3)=C(t3)>0, D(h)=0, D(q)=V(q)<0, D(t11)=C(t11)>0. Its leading coefficient is gamma+1. Thus the bank A,C,D has word A C D A C D, with first C bridge (a,t3) and last C bridge (q,t11), and middle D-to-A switch h: before t3 V<0 gives C>D; on (t3,h), V>0 and D>0; on (h,q), both C,D are negative; on (q,t11), C>0 and V<0; after t11 D>C>0. On the early interval x<a both C,D are negative.

Define
\[
 G=\lambda(x-r)(x-t_4)(x-t_5),\qquad B=D-G.
\]
Determine r and lambda by B(t1)=0, B(t2)=C(t2), equivalently G(t1)=D(t1), G(t2)=V(t2). Put
\[
 M=\frac{D(t_1)}{V(t_2)}
       \frac{(t_4-t_2)(t_5-t_2)}{(t_4-t_1)(t_5-t_1)},\quad
 r=\frac{Mt_2-t_1}{M-1},\quad
 \lambda=\frac{V(t_2)}{(t_2-r)(t_2-t_4)(t_2-t_5)}.
\]
D(t1)=gamma C0(t1)+V(t1) tends to negative infinity as gamma tends to infinity (a>t1), while V(t2)<0 is fixed. Thus M tends to positive infinity, r tends to t2 from above, and for b sufficiently close to h we have t2<r<t3, lambda>0. Also
\[
 \frac{\lambda}{\gamma}
 = \frac{-D(t_1)/\gamma}{(r-t_1)(t_4-t_1)(t_5-t_1)}
 \longrightarrow K_0,
\]
which lies strictly between zero and one. Therefore lambda>1 and B has strictly positive leading coefficient gamma+1-lambda.

Now C-B=G-V has its exact root t2; it is positive at t3 (G(t3)>0, V(t3)=0), negative at t4 and t5 (G=0,V>0), positive at h (G(h) grows without bound, V(h) fixed). These signs force two additional distinct roots in (t3,t4) and (t5,h), exhaust degree three, and prove C-B<0 for x<t2, positive for t2<x<t3. B-A has its exact root t1, is positive at a since B(a)>C(a)=0, is negative at h since D(h)=0 and G(h)>0, and is positive at large positive x by its positive leading coefficient. It therefore has exactly three simple roots, the first t1, the next in (a,h), the last after h. In particular B<A before t1, B>A on (t1,a), and B>C>0 on (a,t2). Since D<C for x<t3, the new bank begins A B C D at t1,t2,t3. D-B=G gives its other B pocket precisely (t4,t5), where D>0 and D>C, and outside the two intended B windows it loses to some old winner: before t1 to A, on (t2,t3) to C, on (t3,t4) and after t5 to D. Hence we obtain A B C D B D A C D, with hidden last C start q.

Finally insert E by the reversed middle-pocket lemma relative to Q=C(-x), P=A(-x)=0. The first root of P-Q in reversed time is -q, chosen close to the first bridge start -t10 from above, and its other two roots are -b and -a, both after -t7. Its bridge is (-t10,-t9) and middle P pocket (-t8,-t7), namely in original time the bridge (t9,t10) from A to C and pocket (t7,t8) in A. Its middle-pocket formula is homogeneous in the positive leading coefficient gamma, so the smallness required for q's proximity depends only on root locations a,b,q and the fixed boundaries, not on gamma. We can choose a sufficiently near t1, q sufficiently near t10, b sufficiently near h simultaneously: the relevant root-neighborhood conditions hold uniformly as a→t1 and b→h because -t10,-h,-t1 remain separated from each other and from all the inserted window boundaries except its intended first root. Choose positive a-t1 small enough for K0<1 and keep it fixed, then q near t10 and b near h sufficiently close for all conditions. There is no requirement that a itself coincide with t1. This insertion gives the exact word A B C D B D A E A E C D, as required.

All choices can be rational for rational times because every strict condition occurs in an open parameter set and all formulas here involve rational operations. The reversed canonical renaming gives the third positive word. Independent exact-rational replays check all transitions, strict nonincident values and derivative signs, and absence of any unprescribed owner/competitor equality on each open run with full-axis Sturm counts. This family provides a sharp positive/negative control for the ratio obstruction, not a classification of all twelve-run words.
