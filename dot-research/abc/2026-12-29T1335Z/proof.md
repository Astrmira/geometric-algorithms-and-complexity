# A forbidden cubic-envelope motif and two new genuine thirteen-run timing-dependence types

The twelve-run all-schedule forbidden word ABCDBDAEACED found in c7-shortest-language-obstruction is an instance of a reusable two-block obstruction. A one-letter modification of its first block changes the obstruction into an explicit necessary time inequality, which can be satisfied and violated; this identifies a new geometric mechanism of genuine schedule dependence. A separate thirteen-run self-reversal word has another positive/negative circuit certificate. These are additional to the Chapter 4 example ABACDADBEBCED and its reversal.

## 1. General forbidden motif

Consider any order-three word on any alphabet, with distinct labels A,B,C,D,E, left infinite tail A and right infinite tail D. Suppose it contains the contiguous block B C D B D and later the contiguous block A E A C E (other runs may occur between the blocks or outside them). Then the word is impossible for every increasing switch schedule.

Indeed, order three and these two blocks plus the tails already force the full contracted projections ACAC, CDCD, BDBD, AEAE. Thus, subtracting A=0 and naming switch times as follows,

* s=B→C, p=C→D, r1=D→B, h_L=B→D in the first block;
* h_R=A→E, e_2=E→A, q=A→C, z=C→E in the second,

we have h_L<h_R, and the polynomial differences must factor
\[
 C-A=\gamma(x-a)(x-b)(x-q),\quad
 D-C=\nu(x-p)(x-u)(x-d),\qquad \gamma,\nu>0,
\]
\[
 D-B=\lambda(x-r)(x-r_1)(x-h_L),\quad
 E-A=\mu(x-h_R)(x-e_2)(x-\sigma),\qquad\lambda,\mu>0.
\]
All four pairs are genuine cubics with three simple roots by four alternating signs. The exact switch roots and weak gap signs give
\(a\le s,\ b\le h_R,\ u\ge h_L,\ d\ge z\),
\(s<r\le p,\ q\le\sigma<z\).
For instance C>=A at s and C<=A at h_R; D>=C at h_L and D<=C at z; D-B(s)=D-C(s)<0, D-B(p)>=0; E-A(q)<=0 and E-A(z)=C-A(z)>0. These are the same elementary root-order deductions as in c7-shortest-language-obstruction. They allow nonincident ties at switch points. The tail coefficient order gives \(\lambda,\mu\le \gamma+\nu\).

At s the B,C equality gives
\[
 \frac{\lambda}{\nu}
 =\frac{(p-s)(u-s)(d-s)}
 {(r-s)(r_1-s)(h_L-s)}
 >\frac{d-s}{h_L-s}\ge\frac{d-a}{h_L-a}.
\]
The factor (p-s)/(r-s) is at least one and (u-s)/(r1-s)>1 because u>=h_L>r1. With the leading bound this implies
\(\gamma/\nu>(d-h_L)/(h_L-a)\).
At z the C,E equality gives
\[
 \frac{\mu}{\gamma}=
 \frac{(z-a)(z-b)(z-q)}
 {(z-h_R)(z-e_2)(z-\sigma)}
 >\frac{z-a}{z-h_R}\ge\frac{d-a}{d-h_R}.
\]
Here b<=h_R<e_2 and sigma>=q; the last inequality is monotonicity of (x-a)/(x-h_R) for x>h_R. Thus
\(\nu/\gamma>(h_R-a)/(d-h_R)\).
Multiplying the two inequalities gives
\[
 1>\frac{(d-h_L)(h_R-a)}{(h_L-a)(d-h_R)}>1,
\]
where the second strict inequality is precisely h_L<h_R (all other factors positive). Contradiction.

The reversed motif is equally impossible. In the exhaustive five-letter canonical distinct-tail DS3 family of 16823 words, the motif or its reversal occurs exactly twice: the earlier twelve-run ABCDBDAEACED and the new thirteen-run ABCDBDCAEACED. In the latter the extra central C separates the two blocks but leaves the two leading-ratio contradiction unaffected. This proves its impossibility at **every** schedule, not merely at unit times. With arbitrary alphabets the motif can forbid longer words as well; the proposition is a local block condition with given tail labels, not a claim that every supersequence of the twelve-run word is impossible.

## 2. A modified first block gives a timing inequality

Replace the first block by B C B D B D and keep the later block A E A C E and the infinite tails A,D. Let the first block's five switches be \(s=B\to C,\ p_0=C\to B,\ r_0=B\to D,\ r_1=D\to B,\ h_L=B\to D\); keep \(h_R,e_2,q,z\) for the second block. Any such order-three envelope necessarily satisfies
\[
 \boxed{(p_0-s)(h_R-s)<(r_0-s)(r_1-s).} \tag{*}
\]
To see this, the same alternating projections force \(C-A=\gamma[a,b,q]\),\(D-C=\nu[p,u,d]\) with positive leading coefficients. Now the first root p of D-C lies in [p0,r0], because at p0 the winning C,B tie implies D-C<=0, and at r0 the winning B,D tie implies D-C>=0. The polynomial D-B has all three roots **exactly** r0,r1,h_L; its leading coefficient lambda is at most gamma+nu by the negative A tail. Also u>=h_L and d>=z as before. At s,
\[
 \frac{\lambda}{\nu}=
 \frac{(p-s)(u-s)(d-s)}
 {(r_0-s)(r_1-s)(h_L-s)}
 \ge\frac{(p_0-s)(d-s)}{(r_0-s)(r_1-s)}.
\]
The last E/A argument is unchanged and gives
\[
 1+\frac{\gamma}{\nu}<\frac{d-a}{h_R-a}
 \le\frac{d-s}{h_R-s}.
\]
Because lambda/nu<=1+gamma/nu, cancel d-s>0 to obtain (*). Furthermore if there is a specified D-winning time h between h_L and the later C run, then u>=h and the stronger condition
\[
 (p_0-s)(h-s)(h_R-s)<(r_0-s)(r_1-s)(h_L-s) \tag{**}
\]
follows by using u>=h instead of u>=h_L in the previous quotient.

Apply this to the thirteen-run word \(U=\mathrm{ABCBDBDAEACED}\). Its named first block switches are t2,t3,t4,t5,t6, the later h_R=t8, and the D-to-A switch gives h=t7. At t_i=i the basic necessary inequality reads 1*6<2*3, a false strict equality; the stronger inequality reads 1*5*6<2*3*4, also false with margin. Hence the unit schedule is impossible, and the open region violating (**) is impossible. This is a direct time inequality explaining why the extra B between C and D relaxes the earlier forbidden motif: the first leading-ratio factor can now be smaller than one, but not arbitrarily small for a given schedule.

A positive schedule for U is given by successive switch gaps
\[
 (1,1,12,1,1,1,1,1,3,6,1)
\]
starting at 0, affinely normalized to [-1,1]. The attached integer-coefficient certificate gives a whole-axis realization, not merely the inequality (*) (which is only necessary). It has strict/simple switches, full switch rank 12, and strict cubic tail-leading gaps, so the positive schedule has an open feasible neighborhood. It uses no coefficient exceeding 52 bits. Thus U is genuinely schedule-dependent. Its canonical reverse ABCDBDAEAECED gives the same mechanism under reversed time.

As a wholly independent control at unit times, with \(L_i=p_{U_i}(i)-p_{U_{i+1}}(i)\), the five nonnegative quantities
\[
 (B_3-A_3,\ D_3-B_3,\ D_3-E_3,\ DC(7),\ AE(10))
\]
have strictly positive weights (4602,2796,918,126,387) whose sum is the combination of L rows with coefficients
\[
 (10,-84,-135,199,417,177,73,-141,-411,180,105,-12).
\]
The latter is zero. Exact row rank is 12 for L and 16 for the stacked L and five gap rows, after omitting the common polynomial. This forces all scores identical. Both the circuit and the direct ratio inequality exclude the unit schedule.

## 3. A second new genuine thirteen-run word

Let \(V=\mathrm{ABCADACEBECDE}\). This word is canonical under reversal. Its successive pair projections in lexicographic order are ABAB, ACAC, ADAD, AE, BCBC, BDBD, BEBE, CDCD, CECE, DEDE, so it is order three with distinct tails.

At unit times \(L_i=p_{V_i}(i)-p_{V_{i+1}}(i)\), the five known nonnegative gaps are
\[
 G=(BA(2),\ AB(6),\ CD(7),\ EC(8),\ CE(11)).
\]
They are at the exact switches where the named first label is an envelope winner. The following exact identity holds, coefficient by coefficient:
\[
 225G_1+168G_2+126G_3+70G_4+160G_5
 =(-72,105,180,-90,-180,105,56,240,120,-100,90,54)\cdot L.
\]
All weights are positive. Thus all gaps vanish. The exact rank of the switch rows is 12 and of the augmented rows is 16, so again every score equals the common polynomial, incompatible with five active labels. This certificate does not assume strictness of the five nonincident gaps.

There is an open infeasible neighborhood of the unit schedule: let the five gap evaluations move with their indicated switches; subtract the common polynomial. The switch rows retain rank 12, the five quotient gap rows retain rank 4, and the unique projected dependence keeps all five entries strictly positive by continuity (e.g. signed four-by-four minors). The stacked rank remains 16. Thus the same contradiction holds under small timing changes.

A positive schedule has successive gaps
\[
 (14,1,1,1,15,1,1,1,1,3,1),
\]
starting at 0 and normalized affinely to [-1,1]. Its certificate uses coefficients of at most 55 bits. The checker verifies exact switch ties and positive crossing derivatives, strict gaps against nonincident competitors, full switch rank 12, strict leading gaps on both tails, and strict winners everywhere on the whole line by exact rational Sturm root exclusion. It is therefore an open feasible schedule, by the full-rank perturbation argument in c7-twelve-language-classification. This gives a second new genuinely schedule-dependent word of length thirteen, with no relabeling/time-reversal equivalence to U or the monograph's known example.

## 4. Scope, independent finite diagnostics

These two positive/negative schedule types, both new thirteen-run minimum-length examples, and the new all-schedule negative thirteen-run word are exact results. Together with the earlier complete <=12 classification they sharpen the onset of genuine timing dependence and forbidden-language behavior. The ratio motifs offer sufficient criteria for impossibility and recognizable **necessary** time conditions; no claim of sufficiency of (*) or (**) is made. The entire thirteen-run word classification is not asserted here.

An exact checker verifies both unit-time identities on 20 coefficient coordinates, both full stacked ranks, the two positive banks and their reversals by exact Sturm tests, full switch rank and strict tail leading gaps. It independently enumerates the five-letter family and checks that the forbidden two-block motif occurs exactly in the two named words. Additional rational controls of the ratio inequalities use varied gaps and weak boundary equalities; these simply audit the algebra, while the general proofs in Sections 1–2 are symbolic.
