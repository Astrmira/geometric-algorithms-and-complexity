# A1: sharp mixed relative/additive planar exact-call threshold for arbitrary possible-winner inventories

## Status and main theorem

This advances the previous three-possible-winner theorem to the full arbitrary finite station inventory. The proof uses a new short-edge/rank descent rather than the closest-pair method or the smallest-minimum-distance ranking alone, both of which have exact counterexamples below this threshold.

Normalize the site separation lower bound \(h>0\) to one and the additive error to \(d=\delta/h\). Let a hidden planar query be in a known region covered to distance one by a finite nonempty 1-separated station inventory. The noisy distance reports may be arbitrarily adversarial and adaptive subject to
\[
|\hat r-r|\le\epsilon r+d,\quad 0\le\epsilon<1,\quad d\ge0.
\]
An exact call measures distance to one actual station; noisy readings and exact geometric computation are otherwise unrestricted. The winning label is nearest according to fixed total tie priority; alternatively a unique nearest station can be promised. Set
\[
\rho=\frac{1+\epsilon}{1-\epsilon},\qquad
b=\frac{2d}{1-\epsilon},\qquad L_0=2\sin50^\circ .
\]
Then the full worst-case hard exact-call cap is

\[
\begin{array}{c|cc}
&\text{ordinary fixed tie priority}&\text{unique-nearest promise}\\\hline
\epsilon=d=0&0&0\\
0<\epsilon+d,\ \rho+b<L_0&2&2\\
\rho+b=L_0&3&2\\
\rho+b>L_0&3&3.
\end{array}
\tag{T}
\]
The threshold line is \((L_0+1)\epsilon+2d=L_0-1\). This is an exact mathematical two-dimensional separation result, not a running-time guarantee for processing noisy measurements. The hard cap three above the line and ordinary-priority boundary lower are the literal Euclidean three-site adaptive constructions already proved in the companion files. The new part is the unrestricted two-call upper below the line (and at equality with unique nearest).

The argument below packages the exterior bound in an elementary analytic reduction and a small exact rational interval certificate: 111 binary-subdivision nodes, 56 terminal rectangles, complete exact rectangle cover, all pruned. No numerical optimization, floating-point signs, heuristic sampling or unverified root-solving is used for the claimed exterior bound.

## 1. Common transcript, possible winners, and rescaling

Read all sites noisily once and ignore subsequent noisy reports. The true query is in the resulting feasible set \(F\), the simultaneous annulus inequalities intersected with the covered region. It is always safe to use the enlarged set obtained by intersecting those annulus inequalities with the union of all closed unit coverage balls. For the unique-nearest variant restrict that set to positions with unique nearest label. Let \(S\) be all possible winning sites there (using all co-minimizers in the ordinary-priority case is also valid). It contains the winner at every feasible query, and each \(p\in S\) has a feasible witness with distance to \(p\) at most one. These are finite geometric feasibility questions. Using the enlarged union of balls makes no assumption that an otherwise given covered region has a particular finite analytic description.

The common noisy reading at a site implies for true distances of any two feasible queries
\[
 r'\le\rho r+b,\qquad r\le\rho r'+b.
\tag{1}
\]
Define the feasible distance minimum \(m_P=\inf_{q\in F}|q-P|\) for each site \(P\in S\). It does not need to be attained. All \(m_P\le1\) by the witness property. We may choose finite ties of these minima by any fixed order.

If \(|S|\le2\), at most two exact calls suffice immediately. Otherwise let \(a_*=\min_{P\ne Q\in S}|P-Q|\ge1\) and scale every position by \(1/a_*\). From now on the relevant possible-winner stock \(S\) has minimum separation exactly one. The actual nearest distance is at most \(1/a_*\le1\); the scaled additive bound is \(d/a_*\), so its \(b\) weakly decreases with \(\rho\) unchanged. Annular feasibility, mirror identities, nearest labels and ranks of \(m_P\) are preserved under this change of lengths. Sites outside \(S\) need not remain 1-separated after this artificial rescaling, but are never used in the geometry below: only station pairs inside \(S\), actual winning distances and constraints at those stations enter it. Equivalently keep original units and interpret every length below in units of \(a_*\). In particular the sharp mixed-line condition is not weakened by the rescaling. In the equality/unique-nearest case the scaled parameters either become strictly subcritical or still lie on the same equality line with the same uniqueness promise.

We now work in these units with \(\rho+b\le L_0\), explicitly assuming either strict inequality or the uniqueness promise as in the upper half of (T). Put
\[
 \nu=8/15,\qquad K_0=27/20,\qquad C_0=107/100 .
\tag{2}
\]
The simple rational bounds \(L_0<23/15\), \(L_0^2<47/20=1+K_0\) follow from \(L_0^3-3L_0+1=0\), \(L_0\in(3/2,8/5)\), and the explicit rational root bracket \((1.532088886237,1.532088886238)\) certified in the three-site companion. In particular, for \(0\le r\le1\),
\[
                      \rho r+b\le r+(L_0-1)<r+\nu.
\tag{3}
\]
This uniform additive-width relaxation is all we use in the length bound. It is legitimate whenever the smaller comparison distance is at most one (the applications below always have a nearest or clamped unit-bounded distance); it does not assert a common width for arbitrary much larger distances.

## 2. Bad reflections and the two kinds of upper bounds

For two distinct sites \(A,B\) exact distances determine at most two compatible positions, reflected in their line. Call \(AB\) bad if there exist feasible reflected positions \(q,q'\) with different required winners. At least one winner \(C\) is outside \(\{A,B\}\) because the two probe distances are unchanged and the fixed tie rule cannot change the relative order of \(A,B\). Choose that position as \(q\); \(R=|q-C|\le1\).

At this feasible query, by the possible-winner witnesses and (1), every \(P\in S\) satisfies
\[
 R\le |q-P|\le\min(\rho+b,\ \rho^2R+(\rho+1)b).
\tag{4}
\]
For the first upper bound use a witness for \(P\) with distance at most one. For the second apply the shared report at \(C\) from \(q\) to that witness; its distance to \(P\) is no larger than its distance to \(C\), then apply the shared report back at \(P\).

Write midpoint probe coordinates \(A=(-a/2,0),B=(a/2,0),q=(x,y),C=(w,z)\), \(a\ge1\). Their squared distance difference gives
\[
|x|\le \frac{\min(\rho+b,\rho^2R+(\rho+1)b)^2-R^2}{2a}
      \le\frac{47/20-R^2}{2a}.
\tag{5}
\]
Also both true distances to \(C\), at \(q,q'\), satisfy shared-report compatibility. If its mirrored distance is larger than \(R\), bound it above by \(\rho R+b\le R+\nu\). If it is smaller, instead use (1) in the reverse direction: both the smaller true distance and \(R\) are at most one, and the squared difference is bounded by \((R+\nu)^2-R^2\) because \(r\mapsto 2\nu r+\nu^2\) is increasing for \(r\ge0\). Thus **even if the other winning label is a different nonprobe site and its distance to \(C\) is smaller**, we have
\[
              4|yz|\le2\nu R+\nu^2.
\tag{6}
\]
We use two complementary structural lemmas:

* **Interior lemma:** If \(a^2\le C_0\), a third winning site projecting between \(A\) and \(B\) is impossible for a bad reflection.
* **Exterior lemma:** If \(C\) projects beyond \(B\), then
  \[
                        m_A>\max(m_B,m_C),\qquad |BC|^2<C_0.
  \tag{7}
  \]
  This second conclusion holds for any probe length \(a\ge1\), not just a shortest pair.

Their proofs follow. The constants are chosen so that the new short edge in (7) is still in the interior-safe class.

## 3. Interior lemma for all edges of squared length at most 107/100

Suppose \(|w|\le a/2\), \(a^2\le C_0\). Because the closer probe to \(C\) in horizontal coordinate differs by at most \(a/2\), and its true separation is at least 1, we have
\[
 |z|\ge z_0:=\sqrt{293}/20,\qquad
 H_0:=\sqrt{107}/20,\qquad z_0^2+H_0^2=1 .
\]
Also \(|y|\ge |z|-R\) by its actual distance to \(C\). Let \(R_*=1/(2z_0)>29/50\); note \(R_*<z_0\). For all \(R\ge29/50\), (5) implies the nearest probe's horizontal distance
\[
 h_q=\big||x|-a/2\big|
 \le\max\{a/2,(47/20-R^2-a^2)/(2a)\}\le H_0.
\tag{8}
\]
Indeed the second term is at most \((47/20-(29/50)^2-1)/2<H_0\) using \(a\ge1\) when its numerator is nonnegative (if negative it is irrelevant). Therefore \(R^2\le y^2+H_0^2\) for \(R\ge R_*\), since \(R\) is the nearest distance.

For \(R\le R_*\), 
\[
 4|yz|\ge4z_0(z_0-R)\ge4z_0^2-2=93/100 .
\]
But \(2\nu R+\nu^2\le \nu/z_0+\nu^2<32/51+64/225=3488/3825<93/100\), using \(z_0>17/20\). Contradiction to (6).

For \(R\ge R_*\), (8) gives \(4|yz|\ge4z_0\sqrt{R^2-H_0^2}\). At \(R_*\) this lower bound is \(4z_0(z_0-R_*)=93/100\), since \(z_0^2+H_0^2=1=2z_0R_*\). Its derivative for this whole range is larger than \(4z_0>2\nu\), the derivative of the right side of (6). The strict contradiction remains. This proves the interior lemma without a closest-pair assumption, also strictly on the boundary regardless of tie priority.

The rational checks of \(z_0>17/20\), \(z_0<25/29\) (equivalent to \(R_*>29/50\)), (8), and the positive switching-radius margin
\(93/100-3488/3825=277/15300\)
are independently included in the replay.

## 4. First half of exterior lemma: strict rank descent

Suppose \(C\) projects beyond \(B\). Use polar coordinates centered at \(B\), \(A\) on the \(180^\circ\) ray, \(C\) on the ray of angle \(\psi\in[0,90^\circ)\) after an optional vertical reflection. Let \(s'\) be the true radius of the original query where \(C\) wins, its direction \(\phi\), and \(s=\min(1,s')\). Since \(R\le s\), both station radii are at least 1, and \(BC\ge1\), the triangle inequality gives \(s\ge1/2\). Define
\[
 \alpha(s)=\arccos(1/(2s)),\qquad
 \gamma(s)=\arccos\frac{1+s^2-(\rho s+b)^2}{2s}\quad(1/2\le s\le1).
\]
Both are increasing: the cosine for \(\gamma\) is
\((1-b^2)/(2s)-\rho b-(\rho^2-1)s/2\), strictly decreasing as \(b<1\).
In particular \(\alpha(s)\le60^\circ\), \(\alpha(s)\le\gamma(s)\le100^\circ\), with the last strictly below \(100^\circ\) when \(\rho+b<L_0\). All arccos arguments are in range since \(\rho s+b\ge s\) and the lower endpoint of the cosine range is bounded by \(1-L_0^2/2>-1\).

For a station of radius \(k\ge1\), query actual radius \(s'\) and circular angular difference \(\omega\), its squared distance is at least \(1+s^2-2s\cos\omega\). If \(s'\le1\), this follows by increasing \(k\) from one in the squared-distance formula (the derivative is nonnegative). If \(s'\ge1\), use \((k-s')^2+2ks'(1-\cos\omega)\ge2(1-\cos\omega)\). Apply this to \(C\) for the original query (distance at most \(s\)) and its reflected query (distance at most \(\rho R+b\le\rho s+b\) by (1)); this latter upper bound is valid regardless of whether the reflected query gets closer or farther from \(C\). Choose \(\phi\in[\psi-\alpha(s),\psi+\alpha(s)]\subset[-60^\circ,150^\circ]\). The reflected angular difference from \(C\) is at most \(\gamma(s)\); there is no wrap-around issue since \(\phi+\psi\in[-60^\circ,240^\circ]\) and a wrapped allowed positive interval would start at \(260^\circ\). Consequently
\[
|\phi|+\psi\le\gamma(s),\quad |\phi|-\psi\le\alpha(s),\quad
|\phi|\le\frac{\alpha(s)+\gamma(s)}2.
\tag{9}
\]
For negative \(\phi\), the first inequality even follows from the original near-\(C\) comparison with \(\alpha\) in place of \(\gamma\).

Below the mixed line, (9) gives \(|\phi|<180^\circ-\gamma(s)\), because \(\alpha(s)+3\gamma(s)<360^\circ\). At the exact mixed line under the unique-winner promise this inequality is still strict: the only candidate for equality forces \(s=1,\alpha(s)=60^\circ,\gamma(s)=100^\circ,|\phi|=80^\circ,\psi=20^\circ\), and \(\phi>0\) (negative would give \(|\phi|+\psi\le\alpha\)). In that case the original third-winning query and \(C\) make angle \(60^\circ\) at \(B\), with both true radii \(s',k_C\ge1\). Hence \(R^2=(k_C-s')^2+k_Cs'\ge1\) while \(R\le1\), forcing \(k_C=s'=R=1\). The original winning query is tied between \(B,C\), contrary to the uniqueness promise. This is precisely why ordinary-priority equality cannot use strict rank descent and has the earlier three-call lower.

Thus \(\cos|\phi|>-\cos\gamma(s)\). The clamped distance bound at \(A\) now yields
\[
 |q-A|^2\ge1+s^2+2s\cos|\phi|>
 1+s^2-2s\cos\gamma(s)=(\rho s+b)^2.
\]
By (1) each feasible point \(p\) satisfies
\[
 |p-A|\ge (|q-A|-b)/\rho>s .
\]
This uniform strict margin implies \(m_A>s\ge m_C,m_B\): \(m_C\le R\le s\); \(m_B\le s'\) if \(s'\le1\), and \(m_B\le1=s\) if \(s'\ge1\) by its co-minimizer witness. Since \(m_A\le1\), **we moreover have \(s<1\), hence the clamped radius is the actual radius** \(s'=s\). This proves strict ranking and allows the following length analysis in the true un-clamped disk. It is valid when either the other mirror has a probe winner or another nonprobe winner.

## 5. Second half of exterior lemma: bound the replacement edge

Translate \(B\) to the origin and write \(A=(-a,0), C=(w,z)\) with \(w>0,z\ge0\), \(c^2=w^2+z^2\), \(a\ge1\). In Section 4 we proved the two reflected queries have true radius \(s\in[1/2,1)\), and \(|\phi|\le80^\circ<90^\circ\), so their coordinates can be written \((x,\pm y)\) with \(x>0,y\ge0,x^2+y^2=s^2\). Use the upper query \(q_+=(x,y)\). It is the original winner-\(C\) query if it was above the line; otherwise it is the other compatible mirror query, which is closer to \(C\) than the original one. Either way \(|q_+-C|\le s\). **We do not assume that \(C\) wins at \(q_+\)** in this latter case. Its distance upper bound and feasibility are sufficient.

With \(H=2\nu s+\nu^2\) and \(U=s+\nu-1/2\), the feasible geometry entails the following elementary constraints:
\[
\begin{split}
 0<x&\le s,\qquad x\le(K_0-s^2)/2,\qquad 0<w\le U,\\
 c^2&=w^2+z^2,\qquad 4yz\le H,\qquad c^2\le 2wx+H/2.
\end{split}
\tag{10}
\]
Here \(4yz\le H\) follows by (1), (3) and \(|q_+-C|\le s\), because the lower mirrored query's \(C\) distance is at most the upper query's \(C\) distance plus \(\nu\). Also \(|q_+-C|^2\le s^2\) gives \(c^2\le2wx+2zy\), implying the last inequality. The remaining two bounds use a feasible co-minimal witness \(p=(u,v)\) for \(A\): \(|p-A|\le1\) and \(|p-A|\le|p-B|\) force \(u\le-a/2\). Then the shared report at \(A\) gives \(|q_+-A|\le L_0\), or \(a^2+s^2+2ax<L_0^2\)'s coarse upper bound \(47/20\). This gives \(x\le(K_0-s^2)/2\) using \(a\ge1\) and \(x>0\). By the shared report at \(C\), \(|p-C|\le s+\nu\) and its horizontal component is at least \(w+a/2\); hence \(w\le U\).

There is a second stronger consequence of the **same actual witness for A**. The shared report at \(A\), whose witness-distance is at most one, also implies
\[
 |p-A|\ge M(a):=\sqrt{a^2+s^2+2ax}-\nu>0.
\]
The last strictness uses \(a\ge1,s\ge1/2,x>0\) so that the square root exceeds \(\nu\). We have \(M(a)\le1\). Write \(u=-a/2-\lambda\), \(\lambda\ge0\). If \(\lambda\le a\), its horizontal coordinate relative to \(A\) has absolute value at most \(a/2\), giving \(|v|\ge\sqrt{(M(a)^2-a^2/4)_+}\). In this case the squared distance to \(C\) is at least
\[
     (w+a/2)^2+\bigl(\sqrt{(M(a)^2-a^2/4)_+}-z\bigr)_+^2.
\]
The same lower bound holds when \(\lambda>a\): the horizontal-square increment over \((w+a/2)^2\) is at least
\((w+3a/2)^2-(w+a/2)^2=2aw+2a^2\ge2\),
while the additional displayed vertical term is at most \(M(a)^2\le1\). This directly covers both signs of the witness's vertical coordinate.

The quantity \(M(a)^2-a^2/4\) increases with \(a\ge1\), since its derivative is
\[
 \frac32a+2x-\frac{2\nu(a+x)}{\sqrt{a^2+s^2+2ax}}
 \ \ge\ \frac32a+2x-2\nu>0,
\]
using \(0<x\le s\) to bound the denominator below by \(a+x\). Thus we may set \(a=1\) in this lower bound, obtaining the necessary inequality
\[
 (w+1/2)^2 + (Z_0-z)_+^2\le(s+\nu)^2,\qquad
 M_0=\sqrt{1+s^2+2x}-\nu,\quad
 Z_0=\sqrt{(M_0^2-1/4)_+}.
\tag{11}
\]
The upper bound comes from the shared report distance \(|p-C|\le s+\nu\) already used in (10). Constraints (10)-(11) depend only on \(s,x,w,z\); no unknown query-angle instances remain. They are necessary even when the closer mirrored query has another nonprobe winner.

### 5.1 Complete exact two-variable certificate excluding \(c^2\ge107/100\)

Suppose \(c^2\ge C_0\). For fixed \(s,x\) we can lower-bound \(w\) and upper-bound \(z\) in (10):
\[
 w\ge\frac{C_0-H/2}{2x},\qquad
 z\le \frac H{4\sqrt{s^2-x^2}}\quad(s>x).
\tag{12}
\]
If an upper bound on \(z\) is available, \(w\ge\sqrt{(C_0-z^2)_+}\) additionally follows from \(w^2+z^2\ge C_0\). We bound these inequalities on closed rational boxes \(s\in[s_-,s_+],x\in[x_-,x_+]\) in the single rectangle \([1/2,1]\times[0,1]\); every candidate is contained in it.

Here is the exact local exclusion rule, including all interval arithmetic and zero-denominator cases.

1. Discard if \(x_->s_+\) or \(x_->(K_0-s_-^2)/2\). Otherwise replace the upper bound on \(x\) by
   \[
   X_+=\min(x_+,s_+,(K_0-s_-^2)/2).
   \]
   If \(X_+\le0\), discard since \(x>0\).
2. Put \(H_+=2\nu s_++\nu^2,\ U_+=s_++\nu-1/2\) and \(w_-=(C_0-H_+/2)/(2X_+)\). The numerator is strictly positive throughout the initial rectangle, so this is a valid lower bound on \(w\). Discard if \(w_->U_+\).
3. Put \(Y_-^2=s_-^2-X_+^2\). If positive, define \(V_+^2=H_+^2/(16Y_-^2)\), an upper bound on \(z^2\). Improve \(w_-\) to the maximum of its old value and a rational downward rounding of \(\sqrt{(C_0-V_+^2)_+}\). Discard if it exceeds \(U_+\). Also let \(V_+\) be a rational upward rounding of \(\sqrt{V_+^2}\). If \(Y_-^2\le0\), skip every rule needing a finite \(z\) upper bound.
4. Discard if \((w_-+1/2)^2>(s_++\nu)^2\). When \(V_+\) exists, additionally form
   \[
   M_-=\operatorname{sqrt}_{\downarrow}(1+s_-^2+2x_-)-\nu,\qquad
   Z_-=\operatorname{sqrt}_{\downarrow}\left(\bigl(((M_-)_+)^2-1/4\bigr)_+\right).
   \]
   Discard if \((w_-+1/2)^2+(Z_--V_+)_+^2>(s_++\nu)^2\), violating (11). Downward square-root rounding is applied after the nonnegative-part operation inside the formula, as written on its nonnegative domain.

For exactness, every rational square-root downward rounding at scale \(N=10^8\) computes the integer floor square root of \(\lfloor N^2p/q\rfloor\), divided by \(N\), for the nonnegative rational argument \(p/q\); the upward rounding adds \(1/N\) unless exactly equal. This is valid since the floor of the square root is unchanged by first flooring its nonnegative squared argument. Products, comparisons and all other operations are exact rational BigInt. The box tests use outward bounds only, so there is no false pruning from numerical signs, and all strict inequalities exclude their closed boxes.

Subdivide a non-discarded rectangle through the midpoint of its longest coordinate interval (tie: split \(s\)). The standalone checker starts with the exact rectangle above and reports:
\[
\begin{array}{l|r}
\text{total binary tree nodes}&111\\
\text{terminal boxes whose x lower exceeds geometric x cap}&18\\
\text{terminal boxes excluded by first w lower bound}&25\\
\text{terminal boxes excluded by improved w lower bound}&7\\
\text{terminal boxes excluded by stronger witness distance (11)}&6\\
\text{unresolved boxes}&0\\
\text{maximum depth}&20.
\end{array}
\]
A separate final audit in the same replay retains all 56 closed terminal rectangles and their exclusion reasons. Each parent split is exact, and the independent rectangle audit checks every local prune, exact containment in the original rectangle, 1,540 pairwise non-overlap-of-interior tests, and total rational area exactly \(1/2\). Since a finite union of closed contained rectangles with disjoint interiors and full area cannot miss even a boundary point of the original rectangle, this verifies complete coverage separately from the split recursion. All leaf coordinates and reasons are in the data. Hence every possible \(s,x\) box is impossible under \(c^2\ge C_0\), proving the strict exterior length bound \(|B-C|^2<C_0\).

Together with Section 4 this proves both parts of (7) for every exterior-projection case, even with arbitrarily many possible winners.

## 6. A safe pair by descent on a finite short-edge stock

Form the nonempty set of all unordered pairs in \(S\) with squared distance at most \(C_0=107/100\). Its nonemptiness follows from the rescaling to minimum station separation exactly one within \(S\). Choose a pair minimizing

\[
                            \max(m_A,m_B)
\]
over that finite short-edge stock (any fixed ties). Suppose this pair were bad. Choose an actual third winner \(C\) at one of its two compatible reflected positions as in Section 2. If \(C\)'s projection is inside the segment, including either endpoint, Section 3 forbids it. Otherwise orient its exterior projection beyond \(B\); the symmetric exterior case beyond \(A\) is identical after swapping the probes. By (7), \(BC\) is another short edge, and
\[
                  \max(m_B,m_C)<m_A=\max(m_A,m_B).
\]
This contradicts the minimizing choice. Thus the chosen pair is not bad.

Probe those two stations exactly, reconstruct the at most two planar mirror positions, and discard infeasible candidates. The safe-pair theorem says the remaining candidates have a common required winning label. If the known region was replaced by the enlarged covered annular set, the actual hidden query remains included, so the result is still correct. The two minima are feasible infima (possibly over open conditions for unique ties); they can be compared by exact finite semialgebraic geometry and algebraic boundary projection, with no complexity claim. The pair choice does not require a third exact response or the actual unknown query. This proves the unrestricted upper half of (T).

## 7. Sharp lower, fixed-priority equality and exact verification

The earlier strict lower construction at \(\rho+b>L_0\) is a rational perturbation of the 160-degree three-station limiting geometry with two radial and two chord reflections. Its literal six queries have strict winning labels, all share admissible mixed noisy reports, and for each first station one common first exact response defeats both choices of a second exact station. These are the same mixed-report and branch identities already established in \`A1-separated-planar-mixed-noise-sufficient-region.md\` and \`A1-separated-planar-relative-noise-exact-threshold.md\`; the strict supercritical bank is independently replayed in \`A1-separated-planar-mixed-three-winner-threshold-replay.js\`. At exact line, the cyclotomic limiting five-query bank with central label least preferred has correct ordinary fixed-priority distinct winning labels; each outer report interval touches at its endpoint, and the central interval retains slack. Thus three calls are necessary there for that model, but the strict tie analysis in Section 4 proves two with unique winners. For all nonzero noise below or at the unique-winner line, the earlier small equilateral perturbation three-site bank needs at least two exact calls. At zero noise simply read all distances noisily, which are exact. Finally three noncollinear exact station distances recover the planar query; if the complete stock is collinear, two distances suffice to recover all station distances. These facts prove all cells of (T).

The additional standalone replay in this package verifies the 111-node complete exterior certificate (56 leaves, exact area \(1/2\), 1,540 nonoverlap checks), and exact interior constants and positive switch margin. Independent arithmetic geometry controls include:
* 177 rational random feasible-oracle stocks with 924 accepted actual query points, 4,897 exact mirror constructions and a detected nonchosen bad pair; all selected ranked short edges have identical winners on every exact paired fiber within each bank.
* 144 literal circular four- or five-station stocks (72 each), each with an explicit unique radial winning witness for **every** station, 5,255 actual compatible queries, 23,760 exact reflected query constructions and 121,172 literal report-interval checks. They exhibit 144 bad unselected pairs, but none of the chosen short-pair fibers has different labels. The stocks are genuinely multihypothesis.
* the earlier three-site \(d=.26\) closest-pair counterbank, where a bad short edge is present, but the new rank+length selector chooses an alternative pair with no conflicting mirror fiber. This confirms the descent selection is substantive, not a renamed closest-pair rule.

All actual site/query coordinates, noise annuli and exact distances in these controls use rational arithmetic. The finite controls supplement, not replace, the analytic inequalities and exact full interval certificate. No unrestricted continuous geometry is inferred from numerical samples.

Run: node A1-separated-planar-mixed-exact-universal-threshold-replay.js.
