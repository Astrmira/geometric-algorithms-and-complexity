# C7: sharp number of marks with one prescribed lowest-leading owner

## Statement and scope

Use the whole-axis paired-run definition of 04-paired-times.tex: the old scores \(p_i(t)\) and new scores \(p_i(t)+d_i\) are real polynomials of degree at most three with distinct constant offsets. A mark is two finite maximal open intervals on which the same label is the unique strict winner, with endpoints \(a<c<b<d\), \(b-a=d-c\). The closed spans \([a,d]\) of all marks must be pairwise disjoint.

Suppose a prescribed label \(B\) has strictly smaller cubic coefficient than each of the other \(k=N-1\) foreground labels. Let \(m_B\) count *only* marked pairs whose owner in both envelopes is \(B\). Then
\[
\boxed{m_B\le\left\lfloor (k+1)/2\right\rfloor.}
\]
For every \(k\ge2\) this is sharp with rational cubic scores and distinct real algebraic offsets (all rational for even \(k\)). For \(k=0,1\), \(m_B=0\). This is a per-owner extremum, not the total number of marks over all labels. It does not require all foreground leading coefficients to differ from each other, transversal switches, or generic endpoint times.

A symmetric theorem holds if B has strictly largest cubic coefficient: reversing time and interchanging the old and new envelopes preserves the ordered pair definition, negates the offsets, and changes the sign of the cubic coefficients.

## 1. Upper bound

Subtract B's old polynomial and offset from every score and offset respectively, preserving both envelopes and giving \(p_B=d_B=0\). All foreground differences \(q_i=p_i-p_B\) now have positive leading cubic coefficient.

Let \(U=\{i:d_i>0\}\) denote raised labels and \(D=\{i:d_i<0\}\) lowered labels, with \(u+v=k\). At the old right endpoint \(b\) of a marked run of B, B is old maximal and ties at least one other label \(j\), by continuity and maximality of its finite strict winning interval. Because \(c<b<d\), B is the unique new winner at \(b\), implying \(d_j<0\). Moreover \(b\) is a finite right endpoint of an open component of \(\{t:q_j(t)<0\}\), since B strictly wins just to its left. At the new left endpoint \(c\), the new envelope ties at least one competitor \(i\), while B uniquely wins in the old envelope. Hence \(d_i>0\), and \(c\) is a finite left endpoint of a component of \(\{t:q_i(t)+d_i<0\}\). This includes tangencies and simultaneous top ties: any tied competitor satisfies the required inequality.

For a positive-leading cubic, the negative set begins with a left-unbounded component and has at most one finite-start component. This holds with multiplicities: three simple roots give the negative tail and one bounded negative interval; a double root in the negative part splits the tail into two components, and a triple root or only one real root gives just the negative tail. There are at most two finite right endpoints, at most one of which is not the final exit from the negative set.

Charge each marked new left endpoint \(c\) to one raised label. Distinct marked spans have distinct endpoints. Each raised label receives at most one charge, hence \(m_B\le u\).

Charge each marked old right endpoint \(b\) to one lowered label. Each lowered label receives at most one *nonfinal* exit charge. Across all lowered labels combined at most one *final* exit can be charged: after this time B cannot strictly win again in the old envelope, since that competitor never again has negative difference. Consequently \(m_B\le v+1\), and
\[
m_B\le\min(u,v+1)\le\lfloor(k+1)/2\rfloor.
\]
When \(k=1\), the need for both raised and lowered tied competitors forces zero.

The same argument gives a general per-owner bound without the extremal leading-coefficient assumption. For owner \(i\), define \(U_i,D_i\) by comparing offsets to \(d_i\). A difference of degree at most two has at most one finite right and at most one finite left negative-component endpoint (including double-root isolated zero interruptions). For a negative-leading cubic the preceding left/right statements reverse. Each raised label supplies at most one ordinary finite left charge and at most one *first* entrance extra charge; each lowered label supplies at most one ordinary finite right charge and at most one *final* exit extra charge. A first entrance prohibits any earlier strict winning run of the new owner, just as a final exit prohibits any later old one. Thus
\[
m_i\le\min\left(|U_i|+\mathbf1\{\exists j\in U_i:a_j<a_i\},
 |D_i|+\mathbf1\{\exists j\in D_i:a_j>a_i\}\right),
\]
where \(a_j\) is the cubic coefficient. Also \(m_i=0\) if either offset class is empty. This bound permits many different owners and does not yield a global linear estimate by itself.

## 2. Sharp explicit construction

Let \(k\ge2\), \(m=\lfloor(k+1)/2\rfloor\), \(T=2^{m+20}\), and set
\[
 \ell_i=3i-1/2,\quad r_i=3i+1/2,\quad
 T_i=\begin{cases}T,&i=2,\\2T+i,&i\ne2.\end{cases}
\]
Use \(p_B=0\) and \(p_i(t)=(t-\ell_i)(t-r_i)(t-T_i)/T_i\). These are rational cubics with positive leading coefficients and three distinct exact old simple roots. Their positive lobes are \((\ell_i,r_i)\) and tails start at \(T_i\). Until the earliest tail at \(T=T_2\), these lobes are isolated; B wins strictly in each gap \((r_i,\ell_{i+1})\) and the last gap \((r_k,T)\).

For \(1\le j\le \lfloor k/2\rfloor\), set \(h_j=2^{-j-8}\), and choose
\[
 d_{2j-1}=-p_{2j-1}(r_{2j-1}+h_j)>0,\qquad
 d_{2j}=-p_{2j}(\ell_{2j}+h_j)<0.
\]
The shifted right bump boundary of raised odd label is exactly \(r_{2j-1}+h_j\); shifted left bump boundary of lowered even label is exactly \(\ell_{2j}+h_j\). These are actual envelope-gap boundaries, by signs below. Pair the old B gap \((r_{2j-1},\ell_{2j})\) with its translated new gap. Their common length is two, and \(h_j<1/8\); their closed spans are strictly separated.

For even \(k\), this gives \(m=k/2\) marks and all offsets. For odd \(k=2m-1\), let \(v=-d_2>0\) be the previous lowered offset. Define \(\tau>0\) by the unique root
\[
p_2(T+\tau)=v .
\]
On \(t>T\), all three factors are positive and strictly increasing; the product increases from zero to infinity. Also \(p_2(T+s)\ge (T-\ell_2)(T-r_2)s/T>(T/2)s\) for \(s>0\). Therefore
\[
0<\tau<2v/T<\tfrac14\min_j h_j.
\]
Choose the final odd label offset \(d_k=-p_k(r_k+\tau)>0\). Its new right bump endpoint is \(r_k+\tau\), and the earliest new positive tail starts at \(T+\tau\). Thus old gap \((r_k,T)\) and new gap \((r_k+\tau,T+\tau)\) are an additional mark. This reuses the final exit of the same lowered label 2 which already donated a positive bump entrance. The shift is a unique real algebraic number; the final raised offset is algebraic as well. This last span is strictly disjoint from earlier marks.

### Exact sign and distinctness checks for every k

Here \(T\ge100k+100\), and every \(h_j\le1/512\). For \(0<s\le1/512\), the magnitudes of \(-p_i(r_i+s)\) and \(-p_i(\ell_i+s)\) are respectively
\(s(1+s)(1-(r_i+s)/T_i)\) and \(s(1-s)(1-(\ell_i+s)/T_i)\).
Both are between \(0.9s\) and \(1.1s\), with respective positive and negative signs. Since the shifts \(h_j\) are separated by factors at least two, offsets of each sign are distinct. In the odd construction \(v<1.1h_1\), and \(\tau<2.2h_1/T\); the ratio \(h_1/\min h_j=2^{m-2}\) proves the displayed strict quarter bound. The last positive offset is smaller than all other positive offsets by the same estimates. All offsets are therefore distinct (none zero aside from B). They may be sorted by relabeling or translated by a common constant without changing envelopes.

Every offset has magnitude less than \(1/100\). At all six bracket endpoints \(\ell_i\pm1/8,r_i\pm1/8,T_i\pm1/8\), the old polynomial magnitude is greater than \(1/100\), by the product formula. At early roots the two small factors multiply in magnitude to at least \(7/64\), and the third normalized factor is at least \(0.9\); at the tail root the magnitude is at least \((T_i-r_i-1/8)^2/(8T_i)\). Thus old and new signs at all brackets are identical. Each shifted cubic has exactly three simple roots, one in each bracket by IVT and degree. Bump intervals remain separated, all tails remain later than every bump, and label 2's tail remains earliest. These facts establish that all listed gaps are maximal strict winning intervals of B in the full envelopes, with no hidden competitor interruptions. The odd last gap endpoints use the same \(\tau\), so equality of widths is exact.

## 3. Independent replay

The replay verifies all old/new root bracket signs using exact Fraction arithmetic for \(k=2,\ldots,50\). Rational shifted endpoints are substituted literally. In odd banks the reused-tail algebraic root is isolated with rational sign bisection; the last raised offset is enclosed using monotonicity (the product \(s(1+s)(T_k-r_k-s)/T_k\) has strictly positive derivative for \(0<s<1/8\), since \(T_k-r_k>1\)). Both final endpoint identities use the same defining root. It checks pairwise offset interval disjointness, complete positive-lobe and tail ordering, overlap, widths, and disjoint spans. Since each cubic has three disjoint sign-change brackets, no unchecked fourth root or intervening sign change can occur.

These examples do not disprove the v5 unrestricted linear marked-pair conjecture. They quantify the maximum contribution concentrated on a single frequently alternating extremal-leading background. The additional reuse at odd k is exactly the tail exception in the upper bound.
