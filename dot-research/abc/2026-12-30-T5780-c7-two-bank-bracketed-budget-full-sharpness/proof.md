# A sharp two-bank central-window budget for ordinary forward marks

## 1. Definitions and theorem

Use lower envelopes of \(N\) distinct labelled polynomials \(p_i(t)\) of degree at most three and of \(p_i(t)+\delta_i\). An ordinary strict run is a maximal open interval where one label uniquely wins, with endpoints that are simple changes between exactly two strict winners. Each forward mark consists of one bounded ordinary old run \((a,b)\) and one bounded ordinary new run \((c,d)\) of the same owner, with \(a<c<b<d\). The closed combined spans \([a,d]\) of the marked family are pairwise disjoint. Equality \(b-a=d-c\) is not assumed for the upper bound.

Consider a consecutive central window containing all \(M\ge1\) selected marks, with \(t\) distinct owner labels \(O\). Require that each owner has a strict win in each bank before all the selected marks and another strict win in each bank after all the selected marks. More precisely, these four sets of witnesses precede the earliest \(a\) and follow the latest \(d\), respectively. The result still holds under the weaker formulation that witnesses in each bank can be chosen on the appropriate side of all the finitely many donor samples used below. Other marks or other winning labels can occur anywhere.

Order the marks chronologically and write their owners \(i_1,\ldots,i_M\). Put
\[
 D=\#\{\,1\le r<M:\delta_{i_r}\ge\delta_{i_{r+1}}\,\}.
\]
Then
\[
 \boxed{M+t+1+D\le N.}                                      \tag{1}
\]
In particular \(M\le \lfloor(N-1)/2\rfloor\), even if the selected owners repeat and even without equality of widths. This is a central, doubly bracketed family bound, not a bound for arbitrary marked families without common outside occurrences.

With only one bank and no offset hypothesis, the corresponding ordinary separated run family satisfies \(M+t+1\le N\). The additional \(D\) charge and its two-bank proof are essential to the stronger \(M\le(N-1)/2\) when repeated owner groups are present.

## 2. Ordered owner groups

Choose one strict sample of each owner before the central window, one in the middle and one after, in the old bank. For any two distinct owners \(i,j\), their projection to these three two-label lists must have at most four alternating runs: five strictly alternating wins would require four distinct real roots of \(p_i-p_j\). Thus if the early pair order is \(i,j\), the middle pair order must be \(j,i\) and the late order must be \(i,j\). All opposite choices give at least five alternating runs after compressing repetitions at list boundaries.

Moreover every actual central strict occurrence of these two labels, not only the chosen middle samples, has order \(j\) before \(i\). If an actual \(i\) occurs before an actual \(j\) in the middle, take the early \(i,j\), these middle \(i,j\), and late \(i,j\), obtaining six alternating samples. Hence, throughout the middle interval between the common early and late witnesses, the compressed restriction of the actual winner sequence to \(O\) lists the owners exactly once, in the reversed early order; repetitions of an owner separated by outside labels are allowed inside its group. The same conclusion holds independently for the new bank, using its own outer witnesses. Since all selected marks have their old and new windows in the same chronological order and every owner has a selected mark, the compressed middle owner orders in the two banks agree.

In particular the selected owners form \(t\) consecutive groups, so the number of repeated-label adjacent pairs is exactly \(M-t\), and \(D\ge M-t\).

## 3. Every gap needs an outside donor

Choose one sample \(x_r\in(c_r,b_r)\) for each selected mark, so its owner strictly wins in both banks there. There are \(M+1\) gap indices: before \(x_1\), between successive \(x_r,x_{r+1}\), and after \(x_M\). We restrict samples in the first and last gaps to the middle window between the four sets of outer witnesses. Such samples can always be taken sufficiently close to ordinary run endpoints, because the outer witnesses strictly precede the first \(a\) and follow the last \(d\).

In the old bank, the strict predecessor of the first selected run must be outside \(O\). If it were a different owner, that owner would occur before the first marked owner but have its own selected mark later, contrary to the ordered middle groups. Similarly the strict successor of the last marked run must be outside \(O\).

Between two successive marked old runs, denote their owners by \(i,j\). The old outgoing neighbor of the first run occurs strictly after its right endpoint \(b_r\). If outside \(O\), it supplies the required gap witness. Otherwise the ordered groups force the outgoing neighbor to be exactly \(j\), distinct from \(i\): an earlier group cannot appear after \(i\), a later group cannot appear before \(j\), and an intervening distinct group would have a selected mark between the two consecutive selected marks. The strict \(j\) run beginning at \(b_r\) is then different from the selected next old \(j\) run, because the closed combined marked spans are disjoint, so \(b_r<a_{r+1}\). The predecessor of the latter ordinary run is different from \(j\) and can be sampled strictly between \(b_r\) and \(a_{r+1}\). It cannot belong to \(O\), because between the earlier strict \(j\) occurrence and this selected \(j\) run the middle owner order cannot leave and return to \(j\). This gives an outside strict winner in every internal gap. This argument uses ordinary endpoint switches, rather than assuming the lack of isolated ties in the rest of the bank.

An outside donor \(g\) cannot supply two different gaps in the old bank. Between its two negative comparison samples to any intervening marked owner \(i\) lies that owner's positive strict win, and the two exterior \(i\) wins provide positive endpoints. The signs of \(p_g-p_i\) would be \(+,-,+,-,+\) at five ordered strict samples, impossible for a cubic. Thus already \(M+1\le N-t\) in a single bank.

## 4. New crucial gap exclusivity under constant offsets

In fact every outside donor that supplies a strict winner sample in any gap, in either bank, is confined to one common gap index across the two banks. Suppose \(g\) wins in two different gap indices. If both samples come from one bank, the preceding five-sign argument applies in that bank. Otherwise take the intervening mark's owner \(i\), with common strict overlap sample \(x_r\). Let \(\Delta=\delta_g-\delta_i\). If \(\Delta\ge0\), any negative comparison \(p_g+\delta_g-p_i-\delta_i<0\) in the new bank implies \(p_g-p_i<0\) in the old bank. Thus both strict \(g\) samples give negative signs in the old bank. If \(\Delta\le0\), both give negative signs in the new bank instead, by transferring the old comparison. In the selected bank we have positive signs at the same intervening overlap sample and at its own early and late strict \(i\) witnesses. This is again the forbidden \(+,-,+,-,+\). Importantly, transfer of the sign is sufficient: we do not claim that the transferred donor is itself a global winner in the other bank.

Now consider an internal gap between consecutive marks of owners \(i,j\) with \(\delta_i\ge\delta_j\). Let \(A\) be the old outgoing donor of the first and \(B\) the new incoming donor of the second. The forward overlap has the following strict consequences:
\[
 \delta_A>\delta_i,\qquad \delta_B<\delta_j .
\]
For the first, at \(b_r\) the old owner and \(A\) tie, whereas the new owner strictly beats \(A\). For the second, at \(c_{r+1}\) the new owner and \(B\) tie, whereas the old owner strictly beats \(B\). Hence \(A\ne B\). Both actual strict donor samples can be taken in the specified internal gap: \(A\) immediately after \(b_r>x_r\) and \(B\) immediately before \(c_{r+1}<x_{r+1}\), using disjoint combined spans.

If \(A\in O\), ordered groups force \(A=j\), contradicting \(\delta_A>\delta_i\ge\delta_j\). If \(B\in O\), the symmetric preceding-group argument in the new bank forces \(B=i\), contradicting \(\delta_B<\delta_j\le\delta_i\). Both donors are outside \(O\). Thus each of these \(D\) internal gaps needs at least two distinct outside donors, while every other gap needs at least one by Section 3. Section 4's cross-bank exclusivity means that no outside label pays twice in distinct gaps. This proves (1). Since \(D\ge M-t\), it also gives \(2M+1\le N\).

The proof permits arbitrary real offsets, non-generic unselected switches, unequal widths and arbitrary forward shifts. It does not presume any endpoint donor is retained across banks.

## 5. Sharp physical equality for every \(M=t\ge1\)

There are true rational cubic banks with \(N=2t+1\), \(M=t\) exact equal-width ordinary forward marks, a single common positive shift, and all the above hypotheses. They saturate (1) with \(D=0\). The construction and exact verification follow.

Let \(f(x)=x^3-3x\). On \((-1,1)\) it is strictly decreasing, and on \((-2,-1),(1,2)\) it is strictly increasing; each of these three open monotone branches has range \((-2,2)\). For \(1\le j<t\) set
\[
 c_j=-\tfrac12+j/t,\qquad
 \beta_0=0,\quad\beta_j=\beta_{j-1}-f(c_j),\qquad
 r_j(x)=j f(x)+\beta_j\quad(0\le j<t).
\]
The affine lines \(jz+\beta_j\) have strictly ordered successive lower-envelope thresholds \(f(c_j)\), because these thresholds decrease with \(j\). More explicitly, every difference of two nonconsecutive line values is the sum of the successive differences \(z-f(c_j)\); this proves the claimed line winners on each threshold interval. Thus the \(t\) owners appear \(0,1,\ldots,t-1\) on the middle branch and in reverse order on both outside branches, with simple switches \(c_j\) in the middle. Every owner has strict samples on each outside branch.

Insert one private donor on each middle switch, and two more private end donors inside the first and last owner's middle run. Choose the end donor windows \((-3/4,-2/3)\) and \((2/3,3/4)\), and at each middle switch \(c_j\) the rational window \((a,b)=(c_j-1/(10t),c_j+1/(10t))\). All donor windows have disjoint closures. For an end donor copying its owner \(P\), take \(P+(x-a)(x-b)\). This beats the owner's polynomial precisely on its prescribed window, where that owner is the base winner, and hence wins the entire base bank there and nowhere else.

For an internal donor let the two adjacent base owners be \(P,Q\) in temporal order, and let \(q=Q-P\). Then \(q(b)<0\). Put
\[
 L=q(b)/(b-a)<0,\quad
 S(x)=\frac{L(x-a)-q(x)}{x-b},\quad
 d(x)=P(x)+(x-a)(K(x-b)+L).
\]
Here \(S\) is a polynomial of degree at most two, since the numerator vanishes at \(b\), with rational coefficients. Choose rational \(K>0\) with \(K>-L\) and \(K(c_j-a)>\sup_{[c_j,b+1]}|S|\). Then for \(x<a\) or \(x\ge b+1\), \(d-P>0\); for \(b<x<b+1\),
\[
 d-Q=(x-b)\big(K(x-a)+S(x)\big)>0 .
\]
Consequently the donor is above the base minimum outside \([a,b]\). On \((a,c_j]\), \(d-P<0\) and \(P\) is the base winner, whereas on \([c_j,b)\), \(d-Q<0\) and \(Q\) is the base winner. At \(a,b\) the donor meets precisely the respective base owner, with simple derivatives of the stipulated signs: \(d-P\) has negative derivative at \(a\) and \(d-Q\) positive derivative at \(b\). All other base labels are strictly above at these points. Since the donor windows are disjoint, no other added donor changes these facts. All coefficients are rational and degree at most three.

The \(t\) designated middle owner runs are the intervals between these successive \(t+1\) donor windows. Their \(2t\) ordinary endpoint switches form the simple directed path
\[
 D_0,0,D_1,1,\ldots,t-1,D_t.
\]
Assign scalar rates \(C_i\) to the entire enlarged bank along this path. Start \(C_{D_0}=0\); at a designated switch from \(u\) to \(v\) at rational \(\tau\), set
\[
 C_v=C_u+r_u'(\tau)-r_v'(\tau).
\]
The increment is strictly positive because the switch is an ordinary lower-envelope switch, and every label is encountered exactly once along this path. In particular the rates of the middle owners strictly increase, and at every designated endpoint both \(r_u=r_v\) and \(r_u'+C_u=r_v'+C_v\) hold exactly. There is no assertion about the other two endpoint switches of the end donors.

Let \(g_i=r_i'+C_i\), and let \(A_i\) denote the cubic coefficient of \(r_i\). Define the actual old bank and offsets, for small rational \(h>0\), by
\[
 p_i(x)=r_i(x)-(h/2)g_i(x),\qquad
 \delta_i=h C_i+(h^3/2)A_i.
\]
The cubic Taylor identity gives \(p_i(x+h)+\delta_i=r_i(x)+(h/2)g_i(x)\) exactly. At every designated switch both differences vanish in \(r\) and \(g\). All original simple neighboring switches and strict interior winner comparisons on the finitely many designated runs therefore persist in the two aligned banks \(r\mp(h/2)g\) for sufficiently small \(h\): on compact intervals away from the ties use strict positive margins, and at the simple endpoint ties use the strictly signed derivatives and positive outsider margins. Choosing \(h\) smaller than every designated width and gap gives genuine forward overlaps and disjoint closed combined spans. The fixed strict outside samples in the stationary bank also persist under both small perturbations, and their actual shifted times in the new bank remain exterior to all marked combined spans. Since both \(C_i\) and the owner cubic coefficients \(A_i=i\) increase in the middle owner order, their \(\delta_i\) increase for \(h>0\), so \(D=0\).

Thus this is a family of physical ordinary equal-width marks, not a sample-word relaxation; the theorem's central-window upper is sharp for every integer \(t\). The construction does not claim sharpness of the stronger non-increasing-offset charge when there are repeated owners, nor a universal upper for all unbracketed marks.

## 6. Independent exact replay

The supplied Python 3 replay uses only exact fractions. It directly constructs the bank and donor polynomials, chooses rational outside strict samples on each monotone branch, assigns the stationary rates by exact derivative drops, and computes an explicit positive rational \(h\) from finite Bernstein subdivisions of every original full designated interval comparison. All positive Bernstein margins are preserved in both perturbations; the only zero endpoint entries correspond to stationary tied comparisons. The checker then recomputes the resulting actual old and translated-new polynomials from the explicit coefficients, verifies the coefficient identity, verifies strict winner on every full marked open interval from both actual banks (Bernstein signs), checks precisely the two designated ordinary neighboring labels at each endpoint, and checks all outside strict samples at their actual times, and all exact width, shift and separation inequalities. For each tested \(t\), it reports \(N=2t+1\), \(M=t\), \(D=0\), and equality in (1). No floating point test is needed.
