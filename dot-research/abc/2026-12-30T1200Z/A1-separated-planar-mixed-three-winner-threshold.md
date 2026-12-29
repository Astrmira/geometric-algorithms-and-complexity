# A1 planar mixed relative/additive noise: exact two/three-call threshold for at most three possible winning sites

## Status

Let the sites be a known finite nonempty planar \(h\)-separated inventory and the hidden query be in its \(h\)-covered region. At every site allow arbitrary adaptive distance reports with
\[
 |s-r|\le\epsilon r+\delta,\quad0\le\epsilon<1,\quad\delta\ge0.
\]
Normalize \(h=1\), writing \(d=\delta/h\). The solver may make all needed noisy readings, unrestricted exact computation, but only exact distance probes at actual stations. Exact-call guarantees are worst-case hard caps; the nearest label uses a fixed total tie priority, or may separately be required to be unique.

Write
\[
 \rho=\frac{1+\epsilon}{1-\epsilon},\quad b=\frac{2d}{1-\epsilon},
 \quad \rho_0=2\sin50^\circ=1.532088886237956\ldots.
\]
The equality \(\rho+b=\rho_0\) is precisely the mixed line
\[
            (\rho_0+1)\epsilon+2d=\rho_0-1.
\tag{L}
\]

**Theorem.** Suppose that, after the common noisy transcript, the actual possible-winner inventory contains at most three sites. Below (L), two exact probes always suffice. For nonzero error the sharp hard cap over such instances is exactly two. Above (L) the hard cap is three already on a literal three-site instance with unique winners. On (L), ordinary fixed-priority ties have hard cap three in the worst case, whereas the unique-winner variant has cap two.

The theorem closes the mixed upper/lower gap for at most three possible winners (not merely for a particular symmetric example). It covers arbitrary actual query geometry under this condition and can use a **different** pair than the closest pair. The earlier pure-additive closest-pair counterexample at \(d=.26\) is consistent with it. In arbitrary larger possible-winner stocks we obtain a further structural result: choosing the two stations with the smallest possible true distances rules out every bad reflection whose distinct winner projects beyond the probe segment. A possible inner-segment obstruction is not excluded by that ranking rule.

The older general mixed sufficient region and the strict lower geometry are in the companion files \`A1-separated-planar-mixed-noise-sufficient-region.md\` and \`A1-separated-planar-relative-noise-exact-threshold.md\`.

## 1. Common transcript and actual possible winners

Normalize the points and distances by \(h\). For any two feasible hidden queries giving the same noisy report at a site, their true distances \(r,r'\) obey
\[
          r'\le\rho r+b,\qquad r\le\rho r'+b.
\tag{1}
\]
This follows by intersecting their report intervals. Use one noisy report per site to form the closed feasible annular set in the known covered region, or intersect with the union of the closed unit coverage balls if only that coverage information is available. Let \(S\) be the inventory of co-minimizers at some feasible position. Every actual winning label belongs to \(S\) and every \(p\in S\) has a feasible witness with distance to \(p\) at most one. In the unique-nearest variant, it is also valid to restrict the feasible query positions to those having a unique nearest label, and use all their winning sites; the arguments below use only the witness property and the inclusion of actual possible winners. We make no preprocessing running-time claim; finite planar annulus and Voronoi feasibility is the ordinary geometric computation of the earlier theorem. If the known covered region is specified more restrictively, it suffices to have the corresponding feasible-winner inventory; using an enlarged covered region with at most three co-minimizers is a sufficient implementable test.

At a feasible query \(q\), let its nearest distance be \(R\le1\). For every \(p\in S\) we have
\[
 R\le |q-p|\le\min(\rho+b,\rho^2 R+(\rho+1)b).
\tag{2}
\]
For the first upper bound, use the co-minimizer witness for \(p\), within unit distance. For the second, let \(u\) be the actual winner at \(q\). The distance from its witness for \(p\) to \(u\) is at most \(\rho R+b\) by (1), and that witness is at least as close to \(p\) as to \(u\). Apply (1) back at \(p\). This proof also works if \(R=0\).

If \(S\) has at most two sites, read those sites exactly, unless the unique possible winner has already been certified. If three sites are collinear, exact distances to any two determine distance to every site on their line: they determine the signed projection of the query to the line and its squared orthogonal distance. Thus they determine the winner among \(S\).

For any pair \(A,B\) of distinct sites, two exact distances leave at most two actual planar query positions, reflected across line \(AB\). Call \(AB\) **bad** for a fixed transcript if two feasible such reflected positions have different winning labels. If the winner at each belongs to \(\{A,B\}\), identical distances and fixed tie priority force the same label, so at least one of the two winning labels is a third site \(C\). Choose this position as \(q\); the other is \(q'\). Since the two probe distances are equal at \(q,q'\), in the three-site case \(C\) must lose at \(q'\), so its distance there is strictly larger. In any larger-stock case the distance may change in either direction; the following bound holds either way:
\[
 \big||q'-C|^2-|q-C|^2\big|
 \le F(R):=(\rho R+b)^2-R^2
\tag{3}
\]
where \(R=|q-C|\le1\). If the reflected distance is larger this is directly (1). If smaller, reverse the roles in (1), and use that \(F\) increases with \(R\ge0\).

In midpoint coordinates
\[
 A=(-a/2,0),\quad B=(a/2,0),\quad q=(x,y),\quad C=(w,z),
 \qquad a\ge1,
\]
(3) is exactly \(4|yz|\le F(R)\). Put
\[
 U(R)=\frac12\bigl[\min(\rho+b,\rho^2R+(\rho+1)b)^2-R^2\bigr].
\]
Each probe distance lies in the interval (2), so their squared difference gives \(|x|\le U(R)/a\).

## 2. A closest pair cannot have an interior-projection bad winner on or below the sharp mixed line

Assume \(\rho+b\le\rho_0\). In particular \(b<1\) and \(1\le\rho<2\). The maximum of \(U\) in \(R\in[0,1]\) occurs at \(R_*=(1-b)/\rho\) (its lower branch increases, its upper branch decreases). Write \(L=\rho+b\). Then
\[
 U_{\max}=\frac{L^2-(1-b)^2/\rho^2}{2}
 =\frac{L^2-(1-(L-1)/\rho)^2}{2}
 \le\frac{L^2-(2-L)^2}{2}=2(L-1).
\]
We use the simple strict algebraic constants
\[
      \rho_0<23/15,\qquad \rho_0^2<47/20,\qquad
      \rho R+b\le R+(\rho_0-1)<R+8/15.
\]
The first two follow, for example, from the exact root equation \(\rho_0^3-3\rho_0+1=0\) and its rational bracket \((1.532088886237,1.532088886238)\). Consequently
\[
 U(R)\le16/15,\quad U(R)\le(47/20-R^2)/2,\quad
 F(R)\le f(R):=\frac{16}{15}R+\frac{64}{225}.
\tag{4}
\]

Suppose \(|w|\le a/2\), and also \(a\le |A-C|,|B-C|\). This condition holds for any globally closest probe pair, independently of the size of \(S\). The nearer probe to \(C\) has horizontal difference at most \(a/2\), so \(|z|\ge\sqrt3 a/2\). Let \(h_q=||x|-a/2|\), the horizontal difference from \(q\) to its nearer probe. Since \(C\) is nearest at \(q\),
\[
 R^2\le y^2+h_q^2,\qquad
 (z-y)^2\le R^2,\qquad
 4|yz|\ge 2(z^2-h_q^2).
\tag{5}
\]
The last follows by expanding the second expression and using the first when the right side is positive (otherwise it is trivial). We now bound in three ranges, with rational constants throughout.

* For \(0\le R\le53/100\), (4) and \(a\ge1\) imply
  \(h_q\le\max(a/2,16/(15a)-a/2)\le17a/30\).
  Thus \(4|yz|\ge2(3/4-(17/30)^2)a^2\ge193/225>f(53/100)\); their exact difference is \(1/125\).
* For \(53/100\le R\le3/5\), the second bound in (4) gives
  \[
  h_q/a\le\max(1/2,(47/20-(53/100)^2-1)/2)<107/200.
  \]
  Then \(4|yz|>2(3/4-(107/200)^2)a^2\ge18551/20000>f(3/5)\); the difference is \(559/180000\).
* For \(3/5\le R\le1\), (4) implies \(|x|\le a\) since \(47/20-(3/5)^2<2\), so \(h_q\le a/2\). We recover the earlier geometric lower bound \(4|yz|\ge3R^2\). Indeed for \(1\le a\le\sqrt3 R\) one has \(R\le a\) and \(|y|\ge\sqrt{R^2-a^2/4}\), making \((4|yz|)^2\ge12a^2(R^2-a^2/4)\ge9R^4\). The last inequality follows from the concave quadratic \(k(1-k/4)\ge3/4\) on \(k\in[1,3]\). For \(a\ge\sqrt3 R\), \(|z|\ge3R/2\) and \(|y|\ge |z|-R\ge R/2\), giving the same result. The quadratic \(3R^2-f(R)\) is strictly positive at \(3/5\) (difference \(7/45\)) and increasing thereafter.

Each case contradicts \(4|yz|\le F(R)\). This part is strict even on (L), with no tie assumption.

In a triangle with no angle greater than \(90^\circ\), the third site's orthogonal projection is between the endpoints of every side. Choose the shortest side. Its other two distances are at least its length, so this result proves that the chosen side is not bad.

## 3. A general outside-projection lemma and the obtuse-triangle improvement

Here no closest-pair assumption is necessary. Suppose \(A,B\) are two possible winners and \(C\) is a third winner at feasible \(q\), with orthogonal projection of \(C\) outside segment \(AB\), beyond \(B\). Suppose its mirror \(q'\) across \(AB\) also belongs to the feasible query set. Put the polar origin at \(B\), \(A\) on the \(180^\circ\) ray, and after reflection if necessary \(C\) on the ray of angle \(\psi\in[0,90^\circ)\). Write its radius \(k_C\ge1\), the radius of \(A\) as \(k_A\ge1\), actual query radius \(s'\), direction \(\phi\), and clamped radius \(s=\min(1,s')\). Because \(R=|q-C|\le\min(1,s')=s\) and site separation is at least one, \(s\ge1/2\).

Define on \(1/2\le s\le1\)
\[
 \alpha(s)=\arccos(1/(2s)),\qquad
 \gamma(s)=\arccos\frac{1+s^2-(\rho s+b)^2}{2s}.
\tag{6}
\]
The first ranges up to \(60^\circ\). The argument of the second is
\((1-b^2)/(2s)-\rho b-(\rho^2-1)s/2\); it decreases in \(s\), since \(b<1\). Because \(\rho s+b\ge s\), \(\gamma(s)\ge\alpha(s)\). Also
\[
 \gamma(s)\le\gamma(1)\le
 \arccos(1-\rho_0^2/2)=100^\circ,
\]
strictly below \(100^\circ\) when \(\rho+b<\rho_0\). The arccos arguments are in \([-1,1]\) throughout: their upper bound 1 follows from \(\rho s+b\ge s\) at \(s\ge1/2\), and the stated lower bound at \(s=1\) follows from the monotonicity.

For any radius \(k\ge1\) station, query radius \(s'\), and circular angular difference \(\omega\), the squared distance is at least \(1+s^2-2s\cos\omega\). If \(s'\le1\), this follows by increasing \(k\) from 1 in the squared-distance formula (its derivative is nonnegative since \(k\ge s'\)). If \(s'\ge1\), use \((k-s')^2+2ks'(1-\cos\omega)\ge2(1-\cos\omega)\).

Apply this bound to \(q,C\) and \(q',C\), whose distances respectively are at most \(s\) and \(\rho s+b\) by (1). Write the representative of \(\phi\) in \([\psi-\alpha(s),\psi+\alpha(s)]\subset[-60^\circ,150^\circ]\). Then the smaller circular angular difference of \(-\phi\) and \(\psi\) is at most \(\gamma(s)\le100^\circ\). There is no wrap-around into its other allowed interval, since \(\phi+\psi\in[-60^\circ,240^\circ]\) and the wrapped positive allowed interval would start at \(260^\circ\). If \(\phi\ge0\), this gives \(|\phi|+\psi\le\gamma(s)\); if \(\phi<0\) the original near-\(C\) bound gives \(|\phi|+\psi\le\alpha(s)\le\gamma(s)\). Also \(|\phi|-\psi\le\alpha(s)\) by the original bound. Therefore
\[
|\phi|\le(\alpha(s)+\gamma(s))/2\le80^\circ.
\tag{7}
\]

### 3.1 Strict outside ranking, valid for arbitrary S

Below (L), \(\alpha(s)+3\gamma(s)<360^\circ\). Equation (7) implies \(|\phi|<180^\circ-\gamma(s)\), equivalently \(\cos|\phi|>-\cos\gamma(s)\). The radius-clamping distance bound at \(A\) gives
\[
|q-A|^2\ge1+s^2+2s\cos|\phi|
          >1+s^2-2s\cos\gamma(s)=(\rho s+b)^2.
\]
By (1), every feasible query \(x\) satisfies \(|x-A|\ge(|q-A|-b)/\rho>s\), with a uniform strict margin depending on \(q\). Write \(m_X=\inf_{x\text{ feasible}}|x-X|\) for each possible winning site \(X\). Then
\[
                      \boxed{m_A>s\ge m_B,m_C.}
\tag{8}
\]
Indeed \(m_C\le R\le s\); \(m_B\le s'\) from \(q\) if \(s'\le1\), and \(m_B\le1=s\) from the existence of its possible-winner witness if \(s'\ge1\).

In an arbitrary possible-winner stock, pick the two sites of smallest \(m_X\), with ties broken in any fixed order. For a third winner projecting beyond one of them to give such a reflected feasible pair, the far endpoint must have two distinct sites with smaller \(m_X\) by (8), impossible for either of the chosen sites. Thus this ranking always eliminates outside-projection bad winners below the mixed line. In general it does not guarantee that distances from each third site to both probes are at least the probe length, so Section 2's interior bound cannot simply be applied to this ranked pair. We make no unrestricted larger-stock threshold claim.

### 3.2 Choose one of the two obtuse sides

If the three-site inventory has an obtuse angle at \(B\), then \(C\) projects beyond \(B\) when \(AB\) is the probe side, and \(A\) projects beyond \(B\) when \(BC\) is the probe side. If both sides were bad, there would be a feasible reflected pair with winner \(C\) for \(AB\), and a feasible reflected pair with winner \(A\) for \(BC\). Below (L), applying (8) to both would give both \(m_A>m_C\) and \(m_C>m_A\), a contradiction.

For exact boundary and the unique-winner case, let \(q,p\) be the two distinct third-winning queries just specified, and let \(s,t\) be their respective radii about \(B\) clamped at 1. By relabeling \(A,C\) if necessary, take \(s\ge t\) for the winner-\(C\) query \(q\). The winner-\(A\) query \(p\) has \(|p-A|\le t\). The shared report at \(A\) gives
\[
 |q-A|\le\rho |p-A|+b\le\rho s+b.
\]
Its angular form is \(\cos|\phi|\le-\cos\gamma(s)\), hence \(|\phi|\ge180^\circ-\gamma(s)\). Combined with (7), this requires
\(360^\circ\le\alpha(s)+3\gamma(s)\). At exact equality \(\rho+b=\rho_0\), equality is necessary throughout, so \(s=1\), \(\alpha(s)=60^\circ\), \(\gamma(s)=100^\circ\), \(|\phi|=80^\circ\), and \(\psi=20^\circ\). The sign \(\phi<0\) is impossible because it would imply \(|\phi|+\psi\le\alpha(s)\). Thus the angle between \(q\) and \(C\) is exactly \(60^\circ\), their radii \(s',k_C\) are at least one, and
\[
R^2=|q-C|^2=(k_C-s')^2+k_Cs'\ge1.
\]
Since \(R\le1\), both radii and \(R\) must equal one. The center \(B\) is tied with \(C\) for the nearest distance to \(q\), contradicting the unique-winner hypothesis. At boundary in the arbitrary-priority model this tie need not prevent badness, so we do not assert two calls suffice there.

In the three-site case we can now finish the algorithm: for a nonobtuse triangle select the shortest pair (Section 2); for an obtuse triangle select a nonbad one of its two adjacent sides. Such a side exists by Section 3.2. Test both sides for the existence of two compatible mirror positions with different winning labels; this is finite geometric feasibility by comparing each pair of relevant Voronoi regions, their annular inequalities, and the same inequalities pulled back by that reflection (all lines/circles). In fixed priority the resulting cells can use open or closed inequalities as specified by the priority. For a known arbitrary covered region this test uses its exact membership description; using the feasible annular union of unit balls is sufficient if the possible-winner bound holds on that enlarged set. Then probe the selected pair, reconstruct at most two reflections, retain compatible positions only, and return their common winning label.

## 4. Sharpness and exact threshold equality

The companion strict lower construction uses three rational stations and six literal query points in their convex hull (contained in the central closed unit disk), all with strict unique winners. At the limiting 160-degree geometry the sidewise distance ranges are \([1,\rho_0]\) at the outer stations and \([2\sin20^\circ,1]\) at the central station. With any strict supercritical \(\rho+b>\rho_0\), all sitewise mixed report intersections have strict slack, so a sufficiently small explicit rational angular perturbation of the limiting geometry preserves common reports and makes the nearest labels unique. Both additional reflected chord partners are present. For every possible first probe one fixed exact first value permits two competing second alternatives; each alternative has two queries with identical two exact readings and different winners. This yields hard cap three even under arbitrary adaptive probe choices or zero-error randomization. Since the bank has only three stations, it also satisfies the at-most-three possible-winner condition here.

At equality the exact cyclotomic limiting five-query geometry and fixed priority from the relative-threshold companion give hard cap three unchanged: the outer reports meet just at their endpoints and the central report retains slack (the central relative ratio is below \(\rho_0\), and its purely additive range width is also below \(\rho_0-1\), hence the mixed inequality throughout this line). The central label is assigned lowest priority; outer tied queries choose their outer label. The same adaptive branch table applies. Three exact probes trivially recover all three station distances, regardless of the noise. For \(0<\epsilon+d\) below (L), the earlier equilateral perturbation lower bound needing two probes involves only three sites and works for arbitrary positive additive or relative noise. This establishes the stated sharp worst-case caps in the scope of this theorem.

## 5. Exact controls

The standalone BigInt rational replay checks all scalar inequality margins in Section 2, including the exact root bracket; 6,000 literal obtuse triangles and reflected query attempts, of which 786 have both distinct winning reflection pairs with unique covered winners; 24,000 exact pair reflection identities and 74,244 rational mixed report compatibility checks. None of these simultaneous bad-pair banks has a common strict-subcritical report, while 368 supercritical bank/parameter combinations do.

Separately the replay tests 6,000 interior-projection geometries, of which 5,291 have the requested actual shortest side and 388 have an actual distinct-winning reflection pair plus both other possible-winner witnesses. All 34,137 mixed interval checks exclude a common strict-subcritical transcript, with 10,582 exact reflection identities. Parameter classification uses a rational cubic root bracket, and all report intersections are checked by exact squaring of nonnegative sides. The literal strict adaptive lower bank is independently rebuilt and checks all six exact probe branches, all three shared first-response identities, complete central-disk coverage, strict winning labels, and 315 report-range inequalities at 105 supercritical rational parameter choices. The controls are illustrative finite checks; the proof gives the full quantified claim.

Run: node A1-separated-planar-mixed-three-winner-threshold-replay.js.
