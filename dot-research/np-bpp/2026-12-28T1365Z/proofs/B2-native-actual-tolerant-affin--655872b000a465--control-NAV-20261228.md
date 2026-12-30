# Tolerant actual affine readouts: projected forbidden scopes and exact bit-gap acquisition

NAV, frozen 2026-12-28. Analytic, no new raw inventory. A continuation of the actual support-hypergraph bounded-VC prefix theorem and the actual tolerant cap2/common-center truncation theorems. This removes an input requirement for a verified tolerant local menu, not for arbitrary raw B2.

## 1. Exact forbidden-pattern test at tolerance less than one quarter

Consider an exact rational affine readout
\[
y(x)=c+\sum_{j=1}^k a_jx_j,\quad x_j\in\{0,1\},
\]
with designated necessary condition \(\operatorname{dist}(y(x),\{0,1\})\le\epsilon\). The condition may be exact (\(\epsilon=0\)) or an expressly permitted relaxation or necessary tolerant surrogate. The two closed acceptable intervals are
\[
I_0=[-\epsilon,\epsilon],\quad I_1=[1-\epsilon,1+\epsilon].
\]
Assume \(0\le\epsilon<1/4\).

Complement each variable with negative coefficient, modifying the constant accordingly; delete zero coefficients. This is an invertible coordinatewise change of the Boolean parameter bits, used only for analysis and translated back in every returned witness. Write the resulting function as
\[
y=m+\sum_j w_jt_j,\quad w_j>0.
\]
Its exact minimum and maximum on the Boolean cube are \(m\) and \(M=m+\sum_j w_j\). If either endpoint is outside \(I_0\cup I_1\), its assignment is a forbidden witness. If both are in the same interval, every value is in that interval, hence every assignment passes. Otherwise \(m\in I_0\), \(M\in I_1\).

Call a coefficient large if \(w_j>2\epsilon\). If two coefficients are large, fix every other bit to zero and check the resulting four values. They cannot all pass. Along either selected direction an increment exceeds the diameter of either interval, so if both endpoints pass the smaller must lie in \(I_0\) and the larger in \(I_1\). The square with two positive large increments would require its mixed corner reached after one increment to be both in \(I_1\) (from the bottom corner) and \(I_0\) (to its top neighbor). Contradiction. This two-large-coefficient obstruction is actually valid for every \(0\le\epsilon<1/2\), when the intervals are disjoint; it does not on its own forbid a projection onto just those two coordinates with arbitrary other bits varying.

If there is exactly one large coefficient \(w_j\), evaluate the minimum and maximum in each of its two fixed-bit branches. Concretely the four numbers are \(m,M-w_j,m+w_j,M\). If any fails, return its actual assignment. If all pass, the two large-step endpoint pairs \((m,m+w_j)\) and \((M-w_j,M)\) force the lower-branch endpoints into \(I_0\) and upper-branch endpoints into \(I_1\). Every value in each branch lies between its branch extrema, so all pass.

If there is no large coefficient, start from the minimum assignment and turn bits on one at a time in any fixed order. Each increment is at most \(2\epsilon<1-2\epsilon\), the strict gap between \(I_0\) and \(I_1\). The path starts in \(I_0\) and ends in \(I_1\). If every vertex passed, some consecutive vertices would cross the gap in a single increment of at least \(1-2\epsilon\), impossible. Evaluate the at most \(k+1\) values to return a forbidden assignment.

This is an exhaustive exact test: either construct an actual forbidden pattern or prove that all assignments pass. All decisions are rational comparisons; no subset-sum oracle or rounding ambiguity at interval endpoints is used. Arithmetic bit size is polynomial in the input. The strict cutoff \(\epsilon<1/4\) matters for the no-large case: for \(\epsilon=1/4\), \(y=-1/4+(x_1+x_2)/2\) has no large coefficient, both extrema in different acceptable intervals, yet all four choices pass.

For an arbitrary wider tolerance one can still use the proven two-large test, direct endpoint violations, or exhaustive checks on a small scope, but we make no claim that the entire exact test above extends to \(\epsilon\ge1/4\).

## 2. Projected forbidden patterns from actual omitted-tail radii

A full-support forbidden assignment need not restrict a small subset of the coordinates under arbitrary completions. Instead let \(T\) be a subset of the actual readout scope and use the common midpoint of all omitted binary coordinates:
\[
\bar y_T(x_T)=c+\sum_{j\in T}a_jx_j+\tfrac12\sum_{j\notin T}a_j,\qquad
r_T=\tfrac12\sum_{j\notin T}|a_j|.
\]
Every actual completion satisfies
\[
|y(x)-\bar y_T(x_T)|\le r_T.
\]
Since distance to the set \(\{0,1\}\) is 1-Lipschitz, every completion satisfying the actual designated tolerant condition must satisfy
\[
\operatorname{dist}(\bar y_T(x_T),\{0,1\})\le \epsilon+r_T.
\]
In particular a pattern on \(T\) excluded by this widened interval condition is excluded for EVERY completion. The inequality is strict on a rejected pattern; equality to the tolerance boundary is not rejected.

Apply Section 1 with tolerance \(\epsilon+r_T<1/4\), or its two-large-coefficient witness if \(\epsilon+r_T<1/2\), to the reduced actual affine expression. These provide exact projected forbidden patterns. Alternatively if \(|T|\) is small, simply enumerate its \(2^{|T|}\) assignments and keep every excluded pattern, for any rational widened tolerance. Each such pattern certifies a true necessary finite table restriction on these very basis coordinates. The coefficients and radius are computed from the full actual affine readout, not from the support graph alone.

For any chosen width \(h\), enumerate all subsets of the scope of size at most \(h\) and all patterns on them (or invoke the polynomial test where applicable). This costs \(k^{O(h+1)}\operatorname{poly}(\mathrm{input})\) including the explicit pattern tables. If only one witness per projected scope is needed, the exact bit-gap test can replace full enumeration and works on large T as well. For each valid witness add the finite clause banning that exact pattern and an edge \(T\) to the actual support hypergraph. An empty-scope forbidden pattern certifies an empty menu outright.

Keep the ORIGINAL full local conditions, in addition to these derived necessary clauses. Thus the exact designated local menu is unchanged. During prefix enumeration, however, test a derived clause as soon as its own actual scope has been exposed, even if the underlying readout is not yet complete. These tests are necessary by the radius proof. Consequently Section 2 of the earlier support-hypergraph VC prefix theorem applies verbatim to the strengthened support bank: every shattered set at any prefix contains no certified projected forbidden edge; the number of retained prefixes is at most the number of independent subsets of this actual hypergraph.

Compute that count under a measured cap, or certify independence number at most \(d\) by checking all \((d+1)\)-subsets. Exact local menu acquisition costs the previous \(k^{O(d+1)}\operatorname{poly}(\mathrm{input})\) plus scope acquisition. In particular it is polynomial for fixed \(h,d\), quasipolynomial for \(h,d=O(\log N)\) at polynomial input size. Failure of these measured caps is UNKNOWN, not an infeasibility statement. There is no general lower bound on the number of projected edges.

The essential distinction from naively treating a large coefficient pair as a forbidden edge is that the *entire* omitted tail is accounted for in \(r_T\). A square with other bits fixed can exclude a different corner for different choices of those other bits; this does not by itself forbid any projected pattern. Formula above provides the all-completions certificate that the prefix method actually needs.

## 3. Strict high-support tiny-tail control realized by positive logical rows

For \(k\ge4\), choose an integer \(t\ge1\) with \(\delta=3^{-t}\) and \(\epsilon=(k-2)\delta\le1/16\). Use independent actual Boolean basis readouts \(x_1,\ldots,x_k\). For every pair \(i<j\), designate tolerant readout
\[
y_{ij}=x_i+x_j+\delta\sum_{\ell\ne i,j}x_\ell
\]
with tolerance \(\epsilon\). Every \(y_{ij}\) has full support \(k\), no nonzero coefficient is ignored. If at most one bit is 1, every pair readout passes: it is 0, 1, or \(\delta\). If two or more bits are 1, select a pair of selected bits; its \(y_{ij}\ge2\) fails. Thus the complete projected tolerant menu is exactly the zero vector and \(k\) unit vectors.

Using only these full-support forbidden edges, the support hypergraph has independence number \(k-1\) and \(2^k-1\) independent subsets. Yet for \(T=\{i,j\}\) the midpoint radius is \(r_T=\epsilon/2\), the reduced readout is \(x_i+x_j+\epsilon/2\), and its effective tolerance is \(3\epsilon/2\le3/32<1/4\). Pattern 11 is forbidden for every completion. The mechanical projected width-two test therefore acquires the complete pair graph. The strengthened support hypergraph has independent-set count \(k+1\) and VC dimension bound 1, exactly the true projected menu size. Prefix acquisition now uses only polynomially many attempted prefixes. This is strict even though there is no two-coordinate support among the final readouts.

For clarity these affine formulas can be obtained from an exact positive logical row inventory; the example need not assume an arbitrary affine matrix. Use the three-row common forcezero sector
\[
(f,u,v),\quad(u,v,w),\quad(f,w,z)
\]
of proper exact-one rows. As in the prior actual logical controls, Boolean feasibility forces \(f=w=0,z=1,u+v=1\); pin the necessary \(f=0\), and retain the independent private force choice or fix a canonical value for it. Add \((x_i,\bar x_i,f)\) for each basis bit. To produce \(p_{i,r}=x_i/3^r\) for \(1\le r\le t\), start from \(z'=x_i\) for the first stage and \(z'=p_{i,r-1}\) subsequently, with its actual complement already present. At each stage use fresh \(p,q,\bar p,s,\bar s\) and actual rows
\[
(p,\bar p,f),\quad(q,\bar p,f),\quad(p,q,\bar s),
\quad(s,\bar s,f),\quad(s,p,\bar z').
\]
After pinning \(f=0\) they give \(p=q\), \(s=2p\), and \(3p=z'\), exactly. All complements are true affine complements. The five equations uniquely solve their five fresh variables over the reals and also over GF(2), because the final scalar coefficient 3 is invertible in both fields. This is the previously used attenuation motif; the real and parity readouts are not presumed identical.

For pair \(i,j\), sum the \(k-2\) attenuated labels \(p_{\ell,t}\), then add \(x_i\), then \(x_j\). Every addition uses new labels \(s',\bar s'\) with actual rows \((a,b,\bar s'),(s',\bar s',f)\), giving \(s'=a+b\) at \(f=0\). Use one chain per pair with private fresh intermediate sum labels. This produces exactly the displayed \(y_{ij}\) and its complement. Because \(k\ge4\), the tail has at least two distinct labels; all inputs to each sum row are distinct labels. Every logical row is proper and distinct, and the inventory is connected through \(f\). Counting labels and rows:
\[
V=5+2k+5tk+2(k-1)\binom{k}{2},\qquad
R=3+k+5tk+2(k-1)\binom{k}{2}.
\]
Indeed each pair chain uses \(k-3\) tail additions and two final additions. Every complement/sum stage has its explicit fresh pivots. The three force rows are independent over both fields; the complement, attenuation and addition rows have the stated fresh full-rank blocks. Hence the complete unpinned chart has nullity \(k+2\) in both fields, and real \(f=0\) pin and canonical force choice leave exactly the \(k\) independent \(x_i\) for the real chart.

The actual designation of tolerances is important. Retain exact \(x_i,\bar x_i\) and force-sector bits. For attenuation labels and their complements use tolerance \(1/3\): \(p=q\le1/3,\ s\le2/3\), all have distance at most \(1/3\) to a bit for every Boolean basis assignment. For the subsequent private tail sums, their complements, and tail plus \(x_i\), use tolerance \(\epsilon\); each tail lies in \([0,\epsilon]\), and adding a single basis bit remains within \(\epsilon\) of that bit. All these intermediate tolerant conditions hold for every assignment. The final pair-sum labels and complements have tolerance \(\epsilon\) and impose exactly the \(y_{ij}\) conditions above. Thus even on the full designated logical tolerant bank, no intermediate condition creates an additional full-support forbidden edge. Passing local menus are precisely the zero and unit states after the canonical force choice.

This is an analytic positive logical *tolerant* control; it does not claim that all these states are exact 0/1 solutions of the original integer rows (the attenuation labels generally are not). Exact zero does extend to a Boolean solution. No small physical defect, bounded occurrence, or high-girth raw transfer is asserted for this example. The purpose is to demonstrate a strict mechanical projected-menu cap from actual affine expressions. Any physical truncation error and legal trim must be established separately by the earlier actual slot-load theorems.

## 4. Boundary

The result can feed acquired actual local menus to the verified two-state projection, majority-closure, tolerant cap2 and common-center row-risk solvers. Global shared-variable consistency, cross-owner scopes and physical gap conversion retain all their original hypotheses. This theorem does not solve those globally coupled problems, provide a universally low tail radius, or show that an arbitrary high-girth instance has a small projected support independence number.
