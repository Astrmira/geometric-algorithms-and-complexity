# Addendum: the sharp arbitrary prescribed-owner extremum, attained even with one common rational translation

Without the lowest-leading assumption in proof.md, any specified owner \(B\) among \(k+1\) cubic labels has at most
\[
\boxed{m_B\le \lfloor(k+2)/2\rfloor}
\]
marked pairs, with the \(k=0,1\) exceptions \(m_B=0\). For every \(k\ge2\) this bound is sharp even when all scores, offsets, endpoints of marked runs and their common strictly positive translation are rational. The strict extreme-leading bound in proof.md improves this by one for even \(k\); the present two-tail construction demonstrates precisely why the improvement cannot hold for general owners. This is again a per-owner, not a total count.

## 1. Upper bound

Apply the general-owner charging argument of proof.md, giving \(m_B\le \min(u+1,v+1)\), where \(u,v\) are numbers of raised and lowered foreground offsets relative to B. Their sum is \(k\). The \(+1\) in each direction is permitted only for a global first left entrance in the new envelope or a global final right exit in the old envelope, respectively. This proves the result even with all tangencies. Having no raised or no lowered label precludes a mark entirely.

## 2. Two foreground cubics with two simultaneous reusable endpoints

Take even \(k=2m\), \(m\ge1\), fix \(h=1/64\), \(\Delta=6m-1\), \(A=\Delta+10\), \(B_0=A-3h\), \(s=A+B_0\). Let the prescribed background score be zero and set
\[
p(t)=-\frac{t(t-A)(t-s)}{As},\qquad q(t)=-p(t-\Delta).
\]
Both are rational cubics, of opposite leading signs. Put \(d=-p(h)>0\); assign offsets \(d\) to p and \(-d\) to q.

The three roots of \(p+d\) are exactly \(h,A-2h,s+h\). Indeed the three new numbers have the same sum as \(0,A,s\), and the second elementary sum changes by \((A-B_0)h-3h^2=0\). Their monic root polynomial therefore differs from the old monic root polynomial only by a constant, and evaluation at h fixes that constant to be the required offset under the common factor \(-1/(As)\). All roots are simple and strictly ordered. Roots of \(q-d\) are their translates by \(\Delta\).

The old p score is positive on the first unbounded interval and on \((A,s)\), negative on \((0,A)\) and the right tail. The old q is positive on \((\Delta,A+\Delta)\) and the right tail after \(s+\Delta\), negative before the first root and on \((A+\Delta,s+\Delta)\). Since \(0<\Delta<A<A+\Delta<s<s+\Delta\), the only finite open intervals where both scores are negative are \((0,\Delta)\) and \((s,s+\Delta)\). The new root orders satisfy
\[
h<\Delta+h<A-2h<A+\Delta-2h<s+h<s+\Delta+h.
\]
The corresponding intervals are exactly their translates by h. Thus for \(k=2\), both intervals are marked by the same zero background. The first and last entrance/exit charges respectively reuse the same raised and lowered labels.

## 3. Insert arbitrarily many bump pairs in the first interval

For \(1\le i\le 2m-2\) set
\[
\ell_i=3i-\tfrac12,\qquad r_i=3i+\tfrac12,\qquad
T_*=2s+\Delta+100,\quad
f_i(t)=\frac{(t-\ell_i)(t-r_i)(t-T_*)}{T_*}.
\]
Label i is lowered when i is odd, raised when even. In the odd case take \(e_i=-f_i(\ell_i+h)<0\); in the even case \(e_i=-f_i(r_i+h)>0\). Choose a positive rational scale \(c_i\) so that \(c_i e_i=(-1)^i d/(i+1)\). The score of that foreground is \(c_i f_i\), its offset \(c_i e_i\).

All \(2m+1\) offsets, including zero and the base offsets \(\pm d\), are pairwise distinct. The old and new positive bump intervals are isolated inside both initial gaps (endpoints of every shifted root lie within 1/8 of the original root); the positive tails are all strictly after \(s+\Delta+h\). Indeed \(|e_i|\le 1.1h<1/50\) by its product formula. At each of the six endpoints of the root brackets with radius 1/8, \(|f_i|\) exceeds \(1/50\): at early brackets the two-small-factor product is at least 7/64, and the remaining normalized absolute factor exceeds \(1/2\); the tail brackets have magnitude at least \((T_*-r_i-1/8)^2/(8T_*)\). The shifted and old signs agree at all bracket endpoints, so each shifted cubic has precisely three simple real roots, one in each bracket; positive scaling preserves these signs. Its prescribed relevant endpoint is exactly moved by h through direct substitution.

Now the first base gap is subdivided into m marked gaps:
* from 0 to the first lowered bump left endpoint \(\ell_1\);
* from each even (raised) bump right endpoint \(r_i\) to the following odd (lowered) bump left endpoint \(\ell_{i+1}\);
* from the last even bump right endpoint \(r_{2m-2}\) to \(\Delta\).

For \(m=1\), the list simply consists of \((0,\Delta)\). In every case the corresponding new strict B interval is exactly its translate by h. All such marked spans are disjoint, since consecutive marked gaps are separated in the old and new envelopes by actual intervening positive bumps and their intervening gaps, of lengths much larger than h. The second base gap \((s,s+\Delta)\) is still undisturbed and paired with its translate. This gives m+1 marks, all of common rational shift h. The same rational scores and offsets may be sorted by offset order and shifted by a common constant without changing any comparison.

For odd \(k=2m+1\ge3\), use the even \(2m\) construction and add a new strictly negative old constant score with strictly negative new value, with an arbitrary distinct rational offset (for example offset \(2d\), old value \(-1-2d\)). It can never win because the background score is identically zero. The m+1 marks remain, precisely the upper bound. If every score is required to be literally of degree three rather than at most three, add a common rational cubic to all old and new scores, avoiding the finitely many leading-coefficient cancellations.

## 4. Independent exact control

The replay for \(k=2,\ldots,60\) verifies the base polynomial root and coefficient identities, real root orders in both envelopes, all added bump root signs and fixed endpoint equalities, separation from other bump intervals and tails, complete offset distinctness, and all common-shift equalities and disjoint spans. Since each base or added cubic has exactly three explicitly certified ordered real roots, no additional hidden sign transition can split the listed old/new maximal strict intervals. All operations are exact rational; no optimization, floating approximation, or genericity assumption is needed.
