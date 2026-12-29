# C1: arbitrary free 3D rich-circle ball traces have linear nets throughout the polynomial window

This is a new strong-net theorem derived from the improved general point-circle incidence result, with no algebraic support, grouping guard, existing common anchor, general-position, separation, or coordinate bound. It supersedes the earlier fixed-degree quadric/algebraic precursor restriction for unweighted high thresholds. The family treated is still a particular subfamily of actual three-dimensional ball traces, not all balls.

## 1. Statement and exact external input

Let P be any set of N distinct sites in \(\mathbb R^3\), and let \(r\) be an integer with \(N^{1/3}\le r\le N\). Consider every actual open/closed Euclidean ball B such that **at least r hit labels lie on one nondegenerate real circle**. The circle may depend on B; it need not contain all hit points. Then these ball traces admit a strong net of size
\[
                         O(N/r)
\]
with an absolute constant, independent of P, r, and the geometry. In particular this applies to co-circular actual ball traces and co-circular exact empty-sphere contact edges of depth r (the latter become identical strict ball traces by finite radius enlargement).

The external main tool is Theorem 1.6 of Micha Sharir and Noam Solomon, *Incidences with curves in three dimensions*, [arXiv:2007.04081](https://arxiv.org/abs/2007.04081) (also Theorem 1.6 of their earlier full version [arXiv:1610.01560](https://arxiv.org/abs/1610.01560)). For a set of n points, a finite set of m distinct real circles in R³, and maximum number q of these circles contained in any one sphere or plane, the incidence count satisfies
\[
 I \le C\left(n^{3/7}m^{6/7}
          +n^{2/3}m^{1/3}q^{1/3}
          +n^{6/11}m^{5/11}q^{4/11}
                        \log^{2/11}(2+n^3/q)
          +n+m\right).
\tag{1}
\]
Here C is an absolute constant. We enlarge the logarithm by 2 to handle small parameters. Empty sets are trivial. In the application below all circles incident to at least three labels form a finite set, and q≤m≤binom(n,3)≤n³, so the logarithm causes no domain issue. The improved dependence on q is essential: the older Sharir–Sheffer–Zahl bound alone yields a weaker threshold exponent in this argument.

The other external standard results are linear strong epsilon nets for planar disks and for halfspaces in R³. A ball restricted to a plane is a disk (possibly empty or all of the finite stock); a ball restricted to a fixed sphere is an affine halfspace condition, because \(\|p\|^2-2c\cdot p\) is affine on a fixed sphere after expressing its squared radius relation. They apply to ordinary finite unweighted stocks. Closed or open endpoints on finite stock can alternatively be represented strictly by sufficiently small outward or inward perturbation when needed.

Two elementary geometric facts:
1. Two distinct positive-radius real circles have at most two common points. If their planes differ, intersections lie on a line; if the planes coincide, subtract their circle equations.
2. A real circle not wholly on an affine plane or a sphere meets it in at most two points. For a plane this follows from the line intersection unless planes parallel/disjoint. For a sphere the restriction of its equation along the circle is constant plus degree-one angular harmonic, with at most two zeros unless identical. This includes tangencies, which only reduce the count.

## 2. Rich coplanar or cospherical circle collections occupy quadratically many labels

Fix an absolute integer \(L=16\). There exist absolute integers \(A,r_0\) such that, for all r≥r_0, any collection of \(m_0=A r\) distinct real circles each containing at least r/2 labels of a stock must have more than \(Lr^2\) labels in their union, if their union is on a single sphere or plane. In fact the following argument does not need the last condition, since the weaker upper choice q=m_0 is permitted in (1).

Suppose to the contrary that their incident label union has size \(n_0\le Lr^2\). Apply (1) only to this union and the \(m_0\) circles, using q≤m_0. For the logarithmic term, use \(q\le m_0\) and \(\log(2+n_0^3/q)\le\log(2+n_0^3)\) (one may also take q=m_0 since all circles here are on a common support). The lower bound is \(I\ge (r/2)m_0\). Divide the proposed upper bound by \(m_0r\). The first ratio to the seventh power is
\[
             \frac{n_0^3}{m_0r^7}\le\frac{L^3}{Ar^2}.
\]
The second ratio to the third power is at most
\[
             \frac{n_0^2}{m_0r^3}\le\frac{L^2}{A}.
\]
The third ratio to the eleventh power is at most
\[
 \frac{n_0^6}{m_0^2r^{11}}\log^2(2+n_0^3)
         \le \frac{L^6}{A^2r}\log^2(2+L^3r^6).
\]
The last expression is uniformly O_L(A^-2) for r≥1 because \((\log r)^2/r\) is bounded. The two linear ratios are at most L/A and 1/r. Choose A sufficiently large depending only on L and the absolute C in (1), then r_0 sufficiently large so the entire upper ratio is <1/2. Contradiction. No numerical value of the unpublished incidence-theorem constant is assumed.

Consequently every selected sphere or plane containing these many currently rich circles contains more than \(Lr^2\) current labels. This is substantially stronger at the critical scale than the elementary pairwise-intersection union bound, which saturates at a constant multiple of r² and could not make the total number of support removals sufficiently small.

## 3. Greedy support deletion, without losing foreign-circle depth

Assume r≥r_0; if r<r_0, select every label at cost N≤r_0 N/r, already linear with absolute constant. All relevant circles are finite: keep the family \(\mathcal C\) of all real circles with at least r original labels, each determined by any three distinct labels on it. We may include irrelevant circles beyond the balls we need to hit.

Maintain a residual point set initially P. As long as a sphere or plane S contains \(q_0=Ar\) or more distinct circles of \(\mathcal C\) each with at least r/2 residual labels, perform one step:
* select a linear strong net at threshold r/2 for all actual balls on the current point stock on S, by the planar-disk or R³-halfspace theorem;
* remove **all** residual labels on S, without removing labels on other supports unless they lie on S too.

By Section 2, each step removes \(>Lr^2\) labels. The removed stocks over all steps are disjoint (even when supports intersect). The number g of selected supports obeys
\[
          g<\frac{N}{Lr^2}\le\frac{r}{L},
\tag{2}
\]
using the critical hypothesis \(N\le r^3\). Their total net cost is \(O(\sum |P_{\rm current}\cap S|/r)=O(N/r)\).

Fix any relevant query ball B, with at least r hit labels on some circle C. If C is wholly contained in any selected support, let the first such support occur at step j. Every previous support meets C in at most two points. At least \(r-2(j-1)\ge r-2g> (1-2/L)r>r/2\) original hit labels on C remain on the selected support at step j. Thus its local net hits the actual ball B. If instead C is never wholly contained in a selected support, at most 2g hit labels on C were removed; more than \((1-2/L)r>r/2\) remain. This argument does not charge the removal of an entire foreign circle when it only intersects a support, and it does not require that the selected nets hit the circle itself as opposed to other points of B.

After termination, let \(\mathcal C'\) consist of circles of \(\mathcal C\) not fully contained in any selected support and with at least r/2 residual labels. They contain every possible still-unhit query's rich circle. By the stopping rule there are fewer than \(q_0=Ar\) such circles in any sphere or plane, including the previously selected supports. Denote their number by m, residual stock by \(P'\) (size≤N). If m=0 we are finished.

## 4. Uniform linear incidence bound on the residual

The residual incidences satisfy \(I(P',\mathcal C')\ge mr/2\). Use (1) with n≤N, q≤Ar. It is enough to bound the logarithm by \(\log(2+N^3)\). We claim \(m\le K N/r\) for an absolute K by contradiction. Suppose m≥K N/r. Divide each of the three nonlinear terms of (1) by mr. Raising the resulting ratios to powers 7,3,11 gives respectively
\[
 \frac{N^3}{m r^7}
       \le \frac{N^2}{K r^6}\le\frac1K,
\]
\[
 \frac{N^2q}{m^2 r^3}
       \le\frac{q}{K^2r}\le\frac{A}{K^2},
\]
and
\[
 \frac{N^6 q^4}{m^6 r^{11}}\log^2(2+N^3)
   \le \frac{A^4}{K^6r}\log^2(2+N^3).
\]
Because \(N^3\le r^9\), the last multiplier \(r^{-1}\log^2(2+N^3)\) is bounded by an absolute constant for all r≥1. E.g. \(\log(2+r^9)\le\log 3+9\log r\), and the maximum of \((\log r)^2/r\) is 4/e². The two linear ratios are at most 1/K and 1/r. After choosing the fixed r_0 large and K sufficiently large in terms of C and A, (1) gives a ratio <1/2, contradicting the lower bound. Hence m<O(N/r).

Now insert \(m=O(N/r)\) and q≤Ar into (1) again. The first term is
\(O(N^{9/7}/r^{6/7})=O(N)\) by \(N\le r^3\). The second is
\(O(N A^{1/3})=O(N)\). After division by N and raising to the eleventh power, the third term is bounded by a constant multiple of \(A^4\log^2(2+N^3)/r\), uniformly bounded as above. The two linear terms are O(N). Therefore
\[
                      I(P',\mathcal C')=O(N).
\tag{3}
\]

This derives both the number bound on residual circles and the total incidence bound; merely bounding their count would not suffice for arbitrary proper arcs cut out by a ball.

## 5. Finish by cyclic interval nets

For each residual circle C in \(\mathcal C'\), actual ball intersections with it are circular arcs (possibly empty, full or singleton), since ball power along it is constant plus a degree-one angular harmonic. On its residual circle stock of size n_C, there is a cyclic interval net of O(n_C/r) at threshold r/2: take one point and insert marks in cyclic order with successive unmarked gaps smaller than r/2. This bound holds because n_C≥r/2. Their union over all C has size
\[
              O\left(\frac1r\sum_{C\in\mathcal C'} n_C\right)
                         =O(I(P',\mathcal C')/r)=O(N/r).
\]
Every query not already hit in Section 3 meets at least r/2 residual points of its rich circle C, and is hit by its cyclic net. Together with the selected-support nets this proves the theorem.

The same proof gives linear nets with a constant depending only on c if \(r\ge cN^{1/3}\), any fixed c>0: replace L by an absolute number depending on c such that \(N/(Lr²)\le r/16\); the incidence ratios in Section 4 stay bounded up to c-dependent constants. In particular, if each queried ball of depth≥r contains a fixed positive fraction of r labels on a single circle, or has its hit set covered by a fixed number of circles, its tested family still has O(N/r) nets for r≥N^{1/3}. No claim is made when that fraction tends to zero.

## 6. Consequences for all-scale C1 and spectator-clone methods

For the genuine free 3D all-threshold window \([N^{1/3},N^{2/3}]\) every fresh threshold of the circle-rich trace subfamily has absolute linear cost. Thus
\[
  \sum_{r=\lceil N^{1/3}\rceil}^{\lfloor N^{2/3}\rfloor}
          \tau_r^{\rm circ}(P)=O(N\log N).
\]
In contrast, a full-logarithm cost \(\Theta((N/r)\log(N/r))\) across this window would sum to \(\Theta(N(\log N)^2)\). It is therefore impossible to obtain such a precursor using actual co-circular rich ball traces, now even on **arbitrary** coordinate stocks, not just fixed algebraic supports. A constant-factor nested chain for the same subfamily follows by unioning nets at a geometric sequence of coarser thresholds and rounding down only within the admissible range (start the sequence at ceil(N^{1/3})). Neither statement resolves sharp nesting inflation.

A ball containing many non-circular labels but also r labels on a single circle is likewise covered, so the obstruction is slightly stronger than co-circular whole hit sets. The earlier three isolated word-level straight-clone analysis forced fixed base edges to be co-circular. This theorem rules out their suffering full-logarithm base-edge cost at the same high **base-stock** thresholds. If a later construction uses low base r, nonstraight paths, varying base geometry without fixed-circle convergence, or thresholds after weight/clone changes that do not satisfy the unweighted base scale, these routes are not ruled out. Arbitrary weighted stocks with large unequal weights are not covered by this new unweighted theorem; the earlier algebraic-support weighted theorem remains a separate result. General free ball C1 remains open.

## 7. Why the physical grouping control matters

The proof's support deletion lemma is intrinsically geometric: a foreign complete circle loses at most two labels to each sphere or plane, but may attain two at every step. A finite stock can realize this worst-case loss with literal empty-sphere ball edges, not merely an abstract hypergraph.

Use a rational sample of the unit circle in the yz-plane with pairs
\[
       (0,\pm(1-t^2)/(1+t^2),2t/(1+t^2))
\]
at distinct positive t<1, and choose g horizontal support planes at the first g such sample heights. Put q local small circles in each chosen plane, centers well separated in the positive x direction and radii much smaller than the minimum plane spacing. Each local circle has r rational labels and is exposed exactly by its own small sphere; the unit sphere exposes the transverse circle's full stock, of size r. Local circles can be chosen far enough from the unit sphere and from all labels of other circles. A single mark on each local circle hits its local empty-sphere edge but none of the transverse edge. Removing the g chosen support planes deletes precisely two hit labels per step from that transverse edge. For g≤r/8 it still has at least 3r/4 residual labels. Thus the bound of two per support and the necessity of the residual step are both physically realized.

To verify the analogous sphere supports, invert the entire stock about \(o=(0,0,-5)\), chosen outside every exposed ball and off every supporting circle/plane. In translated coordinates \(x=p-o\), inversion \(y=x/\|x\|^2\) maps the horizontal plane \(x_z=h\ne0\) to the sphere centered \((0,0,1/(2h))\) of squared radius \(1/(4h^2)\). Each real circle maps to a real circle because it avoids the inversion center. An exposed ball with translated center c and radius squared R² has \(d=\|c\|^2-R^2>0\); its transformed center and radius squared are \(c/d,R^2/d^2\), and
\[
  \|y-c/d\|^2-R^2/d^2
                     =\frac{\|x-c\|^2-R^2}{d\,\|x\|^2}.
\]
All true boundary/outside signs, and all support memberships/nonmemberships, are preserved exactly. Small radius enlargement yields identical open traces. The rational replay checks both the plane and sphere versions, the exact power identity, grouping disjointness, residual counts, and independent integer exponent accounting for the incidence scaling. The controls do not evaluate the unspecified absolute constant of the incidence theorem; that theorem is a cited mathematical dependency, not a finite empirical extrapolation.


## 8. Möbius-invariant extension: lines as well as circles, and exterior balls

The same proof works for all generalized spherical inequalities
\[
              a\|x\|^2+b\cdot x+c\ \square\ 0,\qquad
              \square\in\{<,\le\}
\tag{4}
\]
with arbitrary real coefficients. These include ordinary interior balls, exterior balls, affine halfspaces, and trivial degenerate ranges (the constant all/none cases need no special geometric estimate). Only the local net at a removed planar support needs a wording change: use orthonormal planar coordinates (s,t) and lift to (s,t,s²+t²) in \(\mathbb R^3\). The restriction of (4) is an affine halfspace on that lift, which has a linear strong net by the usual three-dimensional halfspace theorem. On a spherical support (4) remains affine in x, and on a complete circle it remains one cyclic interval. Thus every other line of the proof applies literally, including outsider-circle losses and its incidence count; exterior and halfspace queries may be freely mixed.

As a result, for r≥N^{1/3} one may also allow at least r hit labels on a **line**, or a mix of line-rich and circle-rich queries. For r≥3 the sets of all lines and circles carrying ≥r original labels are both finite (each line determined by a pair of labels, each nondegenerate circle by any triple on it). Choose an inversion center o avoiding their union and all original sites. This is possible since finitely many lines and circles have empty interior in R³. Translate to x=p−o, and apply \(y=x/\|x\|^2\). Any line avoiding o maps to a circle after its missing pole point is included: for example write it \(x=x_0+t d\) with \(x_0\perp d,\ x_0\ne0\); its image lies in span(x_0,d) and satisfies
\[
               \|y\|^2=\frac{x_0\cdot y}{\|x_0\|^2},
\]
the circle of radius \(1/(2\|x_0\|)\) centered at \(x_0/(2\|x_0\|^2)\). Every original relevant circle avoiding o maps to a genuine circle (classical inversion of a circle not through the pole; equivalently transform its plane and sphere equations, with bounded compact image). All original sites remain distinct.

Translated inequalities (4), under this same inversion, become
\[
            c\|y\|^2+b\cdot y+a\ \square\ 0
\]
after multiplication by the positive \(\|y\|^2\). Thus no sign changes are hidden for balls containing the inversion point: they simply become exterior-ball inequalities; balls through the pole become halfspaces. Every originally rich line or circle is now rich on a true circle of the transformed stock, and the generalized-sphere version of the theorem applies. Pull back the selected labels. Hence arbitrary actual ball/outer-ball/halfspace traces that contain r distinct sites from **one line or circle** all admit a common absolute \(O(N/r)\) net at r≥N^{1/3}. For the small N,r excluded by r≥3 the trivial finite bound is still O(N/r).

This extension is useful for earlier clone mechanisms whose limiting edge could be collinear instead of co-circular, and it does not require that the same circle/line be associated with every query. The finite Möbius replay checks rational line-to-circle and circle-to-circle maps and exact sign preservation on balls inside/outside/on their inversion pole as well as other predicates, including boundary ties.


## 9. Quantitative sparse-line/circle necessity for any full-logarithm C1 sample

The c-dependent constant in Section 5 can be quantified. Let \(0<\eta\le1\), \(r\ge N^{1/3}\), and \(s=\lceil\eta r\rceil\). Then the entire family of actual generalized spherical traces containing at least \(\eta r\) hit labels on one circle **or line** has a strong net of size
\[
             O\!\left(\eta^{-7}(1+\ln(1/\eta))\,N/r\right).
\tag{5}
\]
All constants are absolute. This is useful even when \(\eta\) decreases with N.

Here are explicit dependency details (no need to know numerical external incidence constants). Set \(\ell=1+\ln(1/\eta)\), take \(L=\lceil16\eta^{-3}\rceil\), and apply the group argument at threshold s (so \(N\le\eta^{-3}s^3\)). In Section 2, the uniform bound
\[
       \sup_{s\ge1}\frac{\ln^2(2+L^3s^6)}s
                            \le C_2(1+\ln L)^2
\]
follows from \(\ln(2+L^3s^6)\le\ln(3L^3)+6\ln s\) and \(\sup(\ln s)^2/s=4/e²\). Thus choose the group circle count \(A s\) with integer \(A=\lceil C_3 L^3(1+\ln L)\rceil=O(\eta^{-9}\ell)\), absolute C_3 sufficiently large. All three nonlinear ratio estimates and L/A in Section 2 become small enough independent of \(\eta\); only the 1/s term needs a fixed absolute s_0. Each deletion removes \(>Ls^2\), so even now \(g<N/(Ls^2)\le s/16\). The total local net cost is O(N/s).

After grouping, \(q\le As\). For the residual m≥K N/s, the three nonlinear incidence ratios to powers 7,3,11 as in Section 4 are bounded by
\[
 \frac{\eta^{-6}}K,\qquad
 \frac{A}{K^2},\qquad
 \frac{A^4}{K^6s}\ln^2(2+N^3).
\]
Because \(N^3\le\eta^{-9}s^9\), one has
\[
   \sup_{s\ge1}\frac{\ln^2(2+N^3)}s\le C_4\ell^2 .
\]
Choose integer \(K=\lceil C_5 \eta^{-6}\ell\rceil\), with sufficiently large absolute C_5 depending on the chosen C_3 and incidence constants. The first bound is at most C_5^-1. The second is \(O(C_5^{-2}\eta^3/\ell)\). The third is \(O(C_5^{-6})\), since \(A^4=O(\eta^{-36}\ell^4)\); the last \(\ell^2\) cancels the sixth power in K. The linear ratios 1/K and 1/s are likewise small for s≥s_0. The same contradiction gives \(m=O(\eta^{-6}\ell N/s)\).

For the total incidence bound, insert this m in (1). After division by N, its terms are bounded by
\[
 O(K^{6/7}\eta^{-6/7})=O(\eta^{-6}\ell^{6/7}),\quad
 O(K^{1/3}A^{1/3})=O(\eta^{-5}\ell^{2/3}),\quad
 O(K^{5/11}A^{4/11}\ell^{2/11})=O(\eta^{-6}\ell),
\]
and O(1+K/s) for the two linear terms. Therefore \(I=O(\eta^{-6}\ell N)\), and the residual cyclic nets cost \(O(I/s)=O(\eta^{-7}\ell N/r)\). For s<s_0, the trivial all-sites mark set costs N≤s_0\eta^{-1}N/r, within the same bound. The preceding inversion argument for lines remains valid. This proves (5).

Consequently, in a putative original v5 C1 sample with \(\tau_r(P)\ge c (N/r)\ln(N/r)\) for every integer \(r\in[N^{1/3},N^{2/3}]\) and a fixed c>0, choose \(\eta=(\ln N)^{-1/8}\) for large N. The geometric-rich subfamily in (5) has hitting cost
\[
 O((N/r)(\ln N)^{7/8}(1+\ln\ln N))=o((N/r)\ln(N/r))
\]
uniformly on the whole window, since \(\ln(N/r)\ge(\ln N)/3\) there. Let the residual query family consist of all eligible r-rich true balls for which every line and every circle contains fewer than \(\eta r\) hit points. A net for that family, union a net for the geometric-rich subfamily, hits all eligible queries. By subadditivity of transversal costs, the residual family still has \(\Omega((N/r)\ln(N/r))\) hitting cost at every threshold of the original window. More generally any fixed exponent below 1/7 could be used in place of 1/8.

This is a necessary sparsity condition directly on **arbitrary** potential full-logarithm C1 hard queries, not only on co-circular candidate constructions. It does not assert that sufficiently line/circle-sparse traces are cheap or expensive, nor that such hard samples exist.


## 10. Equivalent lifted affine-rank formulation and exact controls

Write the standard ball lift as \(L(p)=(p,\|p\|^2)\in\mathbb R^4\). If at least three distinct lifted sites lie in any affine two-flat U, its projection onto the three original coordinates has affine rank at most two. If the rank is zero or one the original labels are collinear (rank zero actually permits at most one distinct site). If rank two, projection is an affine isomorphism between U and an affine plane, so the last coordinate on U is an affine function of the original point. Restricting \(\|p\|^2\) to equal this affine function in a two-dimensional plane gives a circle, a single point, or empty set by completing the square. At least three distinct labels force a positive-radius circle. Conversely the lift of an entire line has affine rank at most two by its degree-two coordinate polynomial in a line parameter, and the lift of any circle lies in a two-flat since squared norm is affine on the circle's own coordinate plane. Thus the sparsity in Section 9 is exactly sparsity of every lifted **affine two-flat** within each hit set (for the large thresholds of interest).

The physical grouping replay verifies 664 rational stock labels (before inversion), 58 true empty-sphere contact edges in the two geometric models, 9,680 exact original/transformed power signs, 4,840 exact power factor identities, 9,680 strict enlarged-ball signs, and 4,144 exact plane/sphere support membership signs. All 13 support deletions lose precisely two foreign-circle hit labels each (26 individual losses), and all five banks retain precisely 3r/4 foreign labels, while the local marks hit their 24 local original contact edges and deliberately miss the five foreign edges. Coordinates go down to angular precision 2^-500. The exponent accounting independently verifies 7,500 group and 22,419 residual integer growth inequalities without floating arithmetic. A separate Möbius replay checks 36 line-image circle labels, 36 original-circle image labels, 16 exact affine-lift rank-two tests, all 1,408 generalized spherical range sign/interior/exterior/halfspace comparisons including 352 equalities, again to scale 2^-500. No finite control substitutes for the published incidence theorem.
