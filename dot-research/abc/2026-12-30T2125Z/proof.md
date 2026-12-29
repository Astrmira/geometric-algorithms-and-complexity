# A4/A5 — Exact LP-integrality transition for the fully directed shared normalized angular-margin model

The previously proved directed residual-chain theorem gives universal LP integrality at normalized angular margin at least
\[
                     \rho_A=\frac{\sqrt{97}-5}{12}
                         \simeq 0.40407148348300864 .
\]
This note supplies the matching lower side for the **LP price itself**, not merely for the radial greedy algorithm. A single five-station true three-dimensional family disproves universal LP integrality at every strictly smaller positive angular margin. Thus the general directed shared-site angular-margin transition is now exactly determined, including its boundary. No assertion on the unrestricted A4 single-source gap follows.

## 1. Statement and distinction from the true relative-length margin

The original source is the origin. Every distinct nonzero original station \(p_i\) is both a candidate and a target at unit cost. Introduce its inversion \(x_i=p_i/\|p_i\|^2=r_i v_i\), \(r_i>0,\|v_i\|=1\), so \(p_i=v_i/r_i\). Candidate \(i\) serves target \(j\) if moving from the origin to \(p_i\) is strictly closer to \(p_j\), equivalently
\[
         \|p_i-p_j\|^2<\|p_j\|^2
         \quad\Longleftrightarrow\quad
         v_i^\top v_j>r_j/(2r_i).
\]
Every ordered comparison must obey one of the **normalized angular margin** requirements
\[
       v_i^\top v_j\ge r_j/(2r_i)+\gamma
       \quad\hbox{or}\quad
       v_i^\top v_j\le r_j/(2r_i)-\gamma,\qquad
       0<\gamma\le1/2 .
\tag{1}
\]
Self service is included. Opposite comparison directions may differ.

**Theorem.** The universal claim that every such shared directed Euclidean inventory has equal integer and fractional unit-cost covering prices is true if and only if
\[
                       \boxed{\gamma\ge\rho_A}.
\tag{2}
\]
The favorable assertion holds in every dimension. For every \(0<\gamma<\rho_A\), a finite true three-dimensional five-station instance has LP gap \(6/5\), so (2) is exact in dimension three and in every larger fixed dimension as well.

The meaning of this threshold is distinct from the true original target-relative Euclidean length margin
\(\|p_i-p_j\|\le(1-\varepsilon)\|p_j\|\) or \(\ge(1+\varepsilon)\|p_j\|\). That other physical model has exact directed LP-integrality threshold
\(\varepsilon>2\sqrt2-1-2\sqrt{2-\sqrt2}\) (strictly greater), and fails at its equality. Here the angular threshold **includes equality** at \(\rho_A\). Neither can be inferred by treating the two margin definitions as interchangeable.

## 2. Favorable side from the earlier exact residual-chain theorem

We recall its proof to make this threshold statement self-contained. If \(r_i\ge r_j\) and \(\|v_i-v_j\|<2\gamma\), then the column of \(i\) dominates that of \(j\): if \(j\) serves any target \(k\),
\[
 v_i^\top v_k>v_j^\top v_k-2\gamma
       \ge r_k/(2r_j)-\gamma\ge r_k/(2r_i)-\gamma,
\]
preventing nonservice by \(i\) via (1). Also the target row \(j\) is implied by row \(i\): any candidate serving \(i\) has
\[
 v_k^\top v_j>v_k^\top v_i-2\gamma
       \ge r_i/(2r_k)-\gamma\ge r_j/(2r_k)-\gamma ,
\]
so also serves \(j\). Delete \(j\) as both target and candidate. Repeating this preserves each optimum; any primal/dual on the final bank lifts by reverse row/column implications with zero weights on deleted labels.

In the reduced bank distinct unit directions have separation at least \(2\gamma\). At \(\gamma\ge\rho_A>.4\), both-direction service would require dot at least \(1/2+\gamma\), hence squared direction distance at most \(1-2\gamma<4\gamma^2\), contradiction. Therefore every off-diagonal service is one-way strictly downward in radius: positive service from smaller to larger would imply reverse positivity.

Now fix a reduced edge \(P\to B\) with distinct labels. For any reduced residual station \(S\) that \(B\) serves but \(P\) does not, put \(a=r_B/r_P\in(0,1)\), \(b=r_S/r_B>0\). From (1),
\[
 \begin{aligned}
 v_B^\top v_S&\ge\gamma+b/2,\\
 v_P^\top v_S&\le-\gamma+ab/2,\\
 v_P^\top v_B&\ge\gamma+a/2>\gamma.
 \end{aligned}
\]
Consequently \((v_B-v_P)^\top v_S\ge2\gamma+b(1-a)/2>2\gamma\) and \(\|v_B-v_P\|<\sqrt{2-2\gamma}\). Every such \(S\) belongs to the same open spherical cap with fixed axis \(w=(v_B-v_P)/\|v_B-v_P\|\):
\[
                      w^\top v_S>h=\gamma\sqrt{2/(1-\gamma)}.
\tag{3}
\]
If \(h\ge1\) this residual set is empty. Otherwise any two distinct residual directions \(S,T\) have dot strictly larger than
\[
                   2h^2-1=\frac{4\gamma^2}{1-\gamma}-1
                               \ge \frac12-\gamma,
\tag{4}
\]
where the final inequality is equivalent to \(6\gamma^2+5\gamma-3\ge0\), whose positive root is exactly \(\rho_A\). The strictness at equality follows from actual positive radius ratios and the open cap, not from increasing the given \(\gamma\). A neither-serving pair must have dot at most
\((\min(r_S/r_T,r_T/r_S))/2-\gamma\le1/2-\gamma\). Thus (4) implies at least one service direction, necessarily downward in the reduced bank. All residual targets served by \(B\) but not \(P\) are therefore a complete downward service chain in their strict radius order.

On the reduced bank repeatedly select its largest remaining radial label \(P\) and delete everything that it serves. The selected labels form an integral cover. Assign dual weight 1 to every selected target, zero to the others. A selected candidate serves itself but not any later selected target, and cannot serve an earlier (larger-or-equal-radius) selected target. A nonselected candidate \(B\) is removed when some \(P\ne B\) serves it. Its own radius is strictly smaller, so it serves no selected target at or before that round. All later selected targets it serves belong to the complete residual chain of (3)-(4). At most one member of this chain can be selected: the earlier, larger selected one serves the later one and would have deleted it. Thus every reduced candidate's dual constraint holds with load at most 1. Lift both certificates through the recorded column/row dominance deletions. The original integer cover and feasible integral LP dual have identical cost, proving LP-integrality for every \(\gamma\ge\rho_A\), **including the root**.

## 3. Strict lower side: five real directions in three dimensions

Fix any \(0<\gamma<\rho_A\). The strict threshold inequality is
\[
 6\gamma^2+5\gamma-3<0
   \quad\Longleftrightarrow\quad
 \gamma^2<\frac{(1-\gamma)(1.5-\gamma)}4.
\tag{5}
\]
Choose three orthogonal unit axes \(m,n,e\). First choose \(c>\gamma\) sufficiently close to \(\gamma\) with \(c<1/2\), and set \(a=\sqrt{(1-c)/2}\), \(b=\sqrt{(1+c)/2}\). By (5), one may choose \(z>0\) so that simultaneously
\[
                   z^2<3/4-\gamma/2,\qquad az>\gamma.
\tag{6}
\]
There is a positive-width choice: at \(c=\gamma\) the condition \(\gamma^2/a^2<3/4-\gamma/2\) is exactly (5), hence still holds for sufficiently small positive increase of \(c\).

Define the five unit directions
\[
 \begin{aligned}
 v_P&=-am+bn,\\
 v_B&=am+bn,\\
 v_S&=zm+\sqrt{1-z^2}\,e,\\
 v_T&=zm-\sqrt{1-z^2}\,e,\\
 v_U&=-v_P.
 \end{aligned}
\tag{7}
\]
Their span is genuinely three-dimensional (\(a,b,z,\sqrt{1-z^2}>0\)). All ten unordered off-diagonal dot products are explicit:
\[
 \begin{array}{c|cccccccccc}
 \text{pair}&PB&PS&PT&PU&BS&BT&BU&ST&SU&TU\\\hline
 \text{dot}&c&-az&-az&-1&az&az&-c&2z^2-1&az&az.
 \end{array}
\tag{8}
\]
Importantly, the new fifth direction \(U=-P\) is opposite the mandatory top label. It is served by both formerly unresolved labels \(S,T\), but is not served by their common intermediary \(B\) or by \(P\). This introduces the required fractional obstruction even though the independent-residual pair graph of the earlier four-station bank was harmless.

### 3.1 Choose finite actual radii and verify every directed sign

Use strictly hierarchical inverted radii
\[
         r_P\gg r_B\gg r_S=r_T\gg r_U>0.
\]
More precisely set \(r_P=1\), \(A=r_B/r_P>0\), \(D=r_S/r_B=r_T/r_B>0\), \(E=r_U/r_S>0\). Choose
\[
 \begin{gathered}
 A<2(c-\gamma),\qquad D<2(az-\gamma),\qquad
 E<2(az-\gamma),\\
             A,D,E<1/[2(1+\gamma)] .
 \end{gathered}
\tag{9}
\]
These are possible with finite positive numbers by the strict choices of \(c,az\). The only prescribed nonself positive directions are:
- \(P\to B\): dot \(c>\gamma+A/2\);
- \(B\to S,T\): dot \(az>\gamma+D/2\);
- \(S,T\to U\): dot \(az>\gamma+E/2\).

The other specified downward directions are negative: \(P\not\to S,T,U\) with dot \(-az<-\,\gamma\) or \(-1<-\,\gamma\); \(B\not\to U\) with dot \(-c<-\,\gamma\). Every one of their radial thresholds is positive, so these strict bounds are sufficient for (1). The two equal-radius labels \(S,T\) are neither, since their dot \(2z^2-1<1/2-\gamma\). Every reverse direction from a smaller to a larger radius is negative with the required margin: by (9) its threshold \(r_{\rm larger}/(2r_{\rm smaller})-\gamma\) is strictly greater than one (this includes edges skipping hierarchy levels), whereas every unit-direction dot is at most one. All five self margins are \(1/2>\gamma\).

This verifies all ordered comparisons by (8)-(9), including the new label \(U\). No radius tends to zero within an instance, and the original points \(p_i=v_i/r_i\) are distinct. Equal-radius \(S,T\) have different directions. The exact service table, rows as candidates and columns as targets in order \(P,B,S,T,U\), is
\[
            \begin{pmatrix}
1&1&0&0&0\\
0&1&1&1&0\\
0&0&1&0&1\\
0&0&0&1&1\\
0&0&0&0&1
\end{pmatrix}.
\tag{10}
\]

All nonself margins are strict by construction. Moreover none of the five labels is removed by the usual angular dominance reduction: the largest positive dot of any distinct pair is at most \(\max(c,az,2z^2-1)\), with
\(c<1/2,\ az<\sqrt{3/8}<.613,\ 2z^2-1<1/2-\gamma<1/2\).
Thus every distinct squared direction distance is greater than \(2-2\sqrt{3/8}>.77>4(.405)^2>4\gamma^2\). This is not needed for the LP gap itself, but confirms that the same lower pattern persists after the precise preprocessing used in the favorable theorem. For any fixed strictly subcritical \(\gamma\), all strict inequalities permit rational approximations of the unit directions and positive finite radii, if rational geometry is desired.

## 4. Integer optimum 3 and exact fractional optimum \(5/2\)

By (10), target \(P\) is served only by candidate \(P\), so every integral cover must select \(P\) and every feasible fractional weight vector has \(x_P\ge1\).

After selecting \(P\), the remaining three targets \(S,T,U\) have columns
\[
       B:\{S,T\},\qquad S:\{S,U\},\qquad
       T:\{T,U\},\qquad U:\{U\}.
\]
Every remaining candidate covers at most two of the three, so at least two additional selections are necessary. They suffice (e.g. \(B,U\), or \(S,T\)). Therefore integer optimum is exactly 3.

The fractional vector in the full five-label order
\[
                 x=(1,1/2,1/2,1/2,0)
\]
is feasible at cost \(5/2\): it covers \(P\) by its first coordinate, \(B\) by at least \(x_P\), \(S\) by \(B,S\), \(T\) by \(B,T\), and \(U\) by \(S,T\). Independently the LP dual vector
\[
                 y=(1,0,1/2,1/2,1/2)
\]
has objective \(5/2\). Its load on the five candidate columns in (10) is respectively \(1,1,1,1,1/2\), so it is feasible. These matching primal and dual values prove fractional optimum exactly \(5/2\); the LP gap is \(6/5\).

The residual target set \(\{S,T,U\}\) is **not** pairwise neither: \(S\to U\) and \(T\to U\). Thus the lower obstruction does not conflict with the previously proved near-critical bipartiteness theorem for a common parent's pairwise-neither residual target graph. It demonstrates precisely why that local independent-residual result cannot be extended to all remaining target sets.

## 5. Independent exact rational three-dimensional instance near the upper root

Use the rational circle parametrization
\((C(q),D(q))=((1-q^2)/(1+q^2),\,2q/(1+q^2))\).
Set
\[
   (b,a)=(C(2970426/10^7),D(2970426/10^7)),\qquad
   (z,h)=(C(3863074/10^7),D(3863074/10^7)).
\]
Use the literal directions
\[
   (-a,0,b),\quad (a,0,b),\quad (z,h,0),\quad
        (z,-h,0),\quad (a,0,-b)
\]
of \(P,B,S,T,U\), respectively. Give them the finite rational inverted radii
\[
                       (10^{12},10^6,1,1,10^{-6}).
\]
Thus the original physical stations \(p_i=v_i/r_i\) are rational.

The standalone companion BigInt rational replay directly verifies all **25 ordered** angular margins at the stated rational margin \(\gamma=4039/10000=.4039\), including the self comparisons; all **25 literal original-space squared-distance signs**; all 20 ordered nonself dominance-separation inequalities; the exact service table (10); all 31 nonempty integer candidate subsets; and every one of the ten primal/dual constraint evaluations.

The actual minimum normalized angular margin among these 25 comparisons is the exact fraction
\[
            \frac{666873182671147670511547839}
                 {1650921780552904658976904322}
                  >.4039.
\]
The minimum squared separation over distinct unit directions is
\[
             \frac{931509222857033507673978322}
                  {781647012291398657866989161}
                    >4(.4039)^2 .
\]
Thus no station is deleted by the dominance criterion at this margin. The replay obtains literal integer optimum 3, fractional optimum \(5/2\) and gap \(6/5\). It is a fully directed **three-dimensional** actual Euclidean instance, not a rank-unrestricted incidence example or a limiting radial ratio.

Since (5)-(9) work for every strictly subcritical positive margin and section 2 gives universal integrality at and above the exact algebraic root, the two sides close. This completes the universal fully directed shared angular-margin LP-integrality transition in dimension three and upwards, while leaving the unrestricted A4 maximum gap and any independent-candidate/target generalizations open.
