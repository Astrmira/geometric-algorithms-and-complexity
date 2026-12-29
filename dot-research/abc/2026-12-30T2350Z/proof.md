# A sharp unguarded center-clone transfer criterion, with true missed-ball certificates on the dyadic 24-site conflicts

A previous lower-bound transfer used arbitrarily tiny groups of clones and preserved strict whole-cloud witnesses. That does not automatically preserve *upper* bounds for an optimum that places just one mark in each selected cloud, since a ball can cut several selected clouds while missing their marked labels. Here we characterize exactly when the most natural unguarded version—odd symmetric microsegments, marked at their centers—preserves a prescribed source net at the multiplied threshold. Both the positive and negative directions are geometric. We then compute the complete criterion on all optimal nets of the two previously established physical 24-site 4/8 conflicts, and exhibit actual finite-radius balls missing the lifted center marks while reaching the multiplied threshold.

## 1. Criterion and geometric assumptions

Let \(P=\{p_1,\ldots,p_M\}\subset\mathbb R^3\) be in ordinary and lifted general position: any four sites are affinely independent and no five are cospherical. Let \(S\subset P\) be an original \(k\)-net for all actual open balls. Fix an odd multiplicity \(t=2m+1\ge3\). At each original site make the distinct microcloud
\[
                  C_j(\varepsilon)
                   =\{p_j+\varepsilon \ell d_j:\ -m\le\ell\le m\},
\]
with \(d_j\ne0\) fixed; all clouds are disjoint for sufficiently small \(\varepsilon>0\). The marked set \(S^\circ\) consists of the central original label \(p_j\) for each \(j\in S\), and no other marks. No additional guard labels are placed anywhere.

Use a homogeneous oriented ball score
\[
                    f_w(x)=a\cdot x+b+c\|x\|^2,
\]
with \(w=(a,b,c)\ne0\) and \(c<0\) for a finite-radius positive-interior ball. Include \(c=0\) as the possible oriented plane limit of balls. A row vanishing at a source label is called boundary there. Say \(w\) is **dangerous for \(S,k\)** if
\[
\begin{split}
 &c\le0,\qquad f_w(p_j)\le0\quad(j\in S),\\
 &g=\#\{j\notin S:f_w(p_j)\ge0\}=k-1,\\
 &b_S=\#\{j\in S:f_w(p_j)=0\}\ge3.                               \tag{1}
\end{split}
\]
The scalar \(b\) in the score is distinct from this count \(b_S\).

**Theorem.**
1. If no dangerous row exists, \(S^\circ\) is an actual \(kt\)-net on the microcloud stock for all sufficiently small \(\varepsilon\), for *any* nonzero directions \(d_j\).
2. If a dangerous row exists and the clone directions are generic in the finite sense below, then \(S^\circ\) is **not** an actual \(kt\)-net for every sufficiently small \(\varepsilon\). There exists a finite-radius ball missing all its marks and hitting at least \(t(k-1)+m b_S\ge kt\) distinct labels.
3. The danger test is finite: it is enough to enumerate oriented spheres through four source sites and both orientations of planes through three source sites. For the negative conclusion, generic directions need only avoid the finitely many zero dot products \(\nabla f_w(p_j)\cdot d_j=0\) for boundary labels of these candidate spheres/planes.

This criterion covers a specific and natural transfer (one central mark per symmetrically replicated selected cloud). It does not exclude a transfer using off-center representatives or asymmetric, nonuniform clouds.

## 2. Source trace bound for every limiting oriented row

Consider any nonzero \(w\) with \(c\le0\) and no chosen label in its strict positive set. There are at most four boundary labels for \(c<0\), by lifted general position, and at most three for \(c=0\), by ordinary general position. These rows always have the following source trace perturbation: assign positive strict signs to every unchosen boundary site and negative strict signs to every chosen boundary site, while preserving every absolutely nonzero sign at other labels.

For \(c<0\), hold \(c\) fixed and perturb the four affine coefficients \((a,b)\). Boundary-site evaluations in these coefficients have full row rank, since any at most four source sites are affinely independent. Thus arbitrary sufficiently small offsets can be prescribed. If the row was a plane, first choose \(c<0\) arbitrarily small and compensate its changes at the at most three boundary sites by those affine coefficients. The remaining old strict signs survive for a small enough perturbation. Any resulting positive label gives a genuine finite-radius ball (if the trace is empty it needs no hit).

It follows from the assumed original \(k\)-net that
\[
                     \#\{j\notin S:f_w(p_j)\ge0\}\le k-1           \tag{2}
\]
for *every* such limiting row. This argument is important at plane limits; one must not merely assume that every closed-ball or plane-inclusive trace is in the original open-ball universe.

## 3. Why absence of danger preserves the actual upper bound

Suppose a sequence \(\varepsilon\downarrow0\) has a missed actual open ball with at least \(kt\) clone labels. Normalize its oriented score row to norm one and take a nonzero limit \(w\) with \(c\le0\). Every selected center mark is missed, so \(f_w(p_j)\le0\) for \(j\in S\). Source sites with strict negative limiting score have no hit clones for small enough \(\varepsilon\). Every strictly positive source site is unchosen. By (2) there are at most \(g\le k-1\) unchosen nonoutside source sites (fully or partially contributing), each with at most \(t\) clones.

For every chosen boundary cloud, a missed ball can contain at most \(m\) of its \(2m\) noncentral clones. Indeed the two clones of an antipodal pair have the selected center as midpoint; a convex open ball containing both would contain that center. This uses actual ball convexity, with no tangent approximation and no generic-direction assumption. There are at most four chosen boundary clouds.

If \(g\le k-2\), total hit count is at most
\[
                       (k-2)t+4m=kt-2.
\]
If \(g=k-1\) and \(b_S\le2\), total hit count is at most
\[
                       (k-1)t+2m=kt-1.
\]
The only remaining case is precisely (1), contrary to absence of danger. This limit contradiction proves a common sufficiently small cloud size for all actual missed balls, not only for balls from the old witness list.

## 4. Why a dangerous row produces an actual missed heavy ball

Choose a dangerous candidate row \(w\) from the finite list below. At every chosen boundary site \(p_j\), assume \(\nabla f_w(p_j)\cdot d_j\ne0\). For a finite sphere candidate perturb only \((a,b)\), retaining \(c<0\). At each chosen boundary center prescribe new score \(-\varepsilon^2\); at every unchosen boundary center prescribe new score \(C_0\varepsilon>0\), with \(C_0\) fixed larger than all the first-order clone-score variations in the boundary clouds. Use the full-row-rank boundary evaluation matrix from §2 to solve these prescribed offsets simultaneously. The perturbation is \(O(\varepsilon)\). In the plane case take a negative quadratic coefficient, say \(-\varepsilon^2\), and solve the analogous affine perturbation including this extra evaluation contribution.

All strict interior/exterior source signs and hence their whole clouds are stable. Each unchosen boundary cloud is wholly inside, by the choice of \(C_0\). Every chosen boundary center is strictly outside. On its clones the perturbed score has expansion
\[
        -\varepsilon^2+\varepsilon\ell\,\nabla f_w(p_j)\cdot d_j
                                   +O(\varepsilon^2)
                          \qquad(-m\le\ell\le m).
\]
For sufficiently small \(\varepsilon\), precisely one side of every antipodal pair is strictly inside, and the center misses. Hence each chosen boundary cloud has exactly \(m\) hit labels. The resulting actual ball has total depth
\[
                           gt+m b_S
                  = (k-1)(2m+1)+m b_S
                  \ge k(2m+1)
\]
because \(b_S\ge3\), \(m\ge1\). It misses every selected center. The score has negative quadratic coefficient and has actual positive labels, so its finite radius is real and positive. No infinitesimal formal trace is passed off as the final witness.

## 5. Why candidate enumeration is complete

A finite sphere with four boundary labels, or plane with three, fixes an oriented row in the finite list. If a dangerous row has only three boundary labels and \(c<0\), they are all chosen. Their homogeneous evaluation annihilator is two-dimensional. Intersect its unit circle with the sign constraints from all remaining sites and \(c\le0\). On the connected strict-sign arc containing the row, one can pass to a closure endpoint at which either one more source evaluation or \(c\) vanishes. The arc has such an endpoint, since each three-site annihilator admits a nonzero quadratic coefficient (three sites are affinely independent), and \(c\le0\) already restricts to a semicircle. The limiting nonzero row preserves all previously nonnegative unchosen labels and all nonpositive chosen labels, and cannot lose the three chosen boundary sites. By (2) the count \(g\) remains \(k-1\). Thus the endpoint is another dangerous row, now in the finite candidate list (four-site sphere or three-site plane). A dangerous plane with three boundary sites was already in the list.

For general-position integer data all candidate rows are computed exactly by the signed four-by-four maximal minors of the \(4\times5\) homogeneous evaluation matrix \((p_x,p_y,p_z,1,\|p\|^2)\); for planes, add the row enforcing \(c=0\) to the three site rows. Orient spheres with \(c<0\) and enumerate both plane orientations. The replay calculates every source sign with exact integers. The finite gradient nonorthogonality condition of the theorem is a simultaneous open dense condition on every fixed \(d_j\).

## 6. Existing dyadic 24-site conflicts: exact classification

Use the previously published seed-9 and seed-12 true integer 24-site stocks, whose complete 4-net and 8-net optimum enumerations are in the earlier dyadic package (dot 2026-12-29T0700Z/C1/dyadic24). Each has 10,626 supporting spheres and \(2\binom{24}{3}=4,048\) oriented three-site planes. For each optimum, our replay checks all 14,674 candidate rows, verifies (2), and counts danger rows.

* Seed 9: the unique optimal 4-net (11 sites, mask 3434590) has 43 dangerous rows, including 38 with three selected boundary labels and five with four. All four optimal 8-nets (five sites) are dangerous as well, each with 10--13 dangerous rows.
* Seed 12: its two optimal 4-nets (11 sites each, masks 4805323 and 5853771) have respectively 60 and 38 dangerous rows. Among its 447 optimal 8-nets (six sites), exactly 17 are safe, while the others have 1--28 dangerous rows. The list of safe masks is supplied in the results.

Thus even the robust source dyadic non-nesting does **not** transfer by taking central representatives of its optimum 4-nets on symmetric unguarded microsegments. At the high threshold the criterion distinguishes 17 safe optima in seed 12, so it is not a vacuous rejection test.

Select integer clone directions for each source label avoiding every candidate gradient zero (the replay uses the first \((1,a,a^2)\) passing the finite exact signs), and for \(t=3,5,9\) explicitly solve the prescribed rational sphere perturbations of §4 with \(\varepsilon=2^{-120}\). Representative new actual low-threshold spheres are given as full rational affine-quadratic rows in the compact output; the replay recomputes the full row of every listed witness. The replay checks every actual clone score and every selected center physically, with all literal strict signs. All three optimal 4-nets in the two stocks and all four seed-9 optimal 8-nets have concrete missed-heavy-ball witnesses at all three clone multiplicities. For example the unique seed-9 4-net is missed by balls hitting respectively 12,21,39 clone labels at true thresholds 12,20,36, with exactly three full unchosen clouds and three half-chosen clouds. Its four high optima similarly have balls hitting 24,41,75 at thresholds 24,40,72; one of the seed-12 high controls has four half-chosen clouds and hits 25,43,79. A few additional seed-12 high controls are included.

The lower witness transfer from original strict balls still holds on these clones; the obstruction concerns a specific attempted *upper* transfer at exact multiplied thresholds. It gives neither an asymptotic all-window lower bound nor an obstruction to all possible representative choices or all nonuniform clone constructions. These distinctions are essential because C1 permits nonnested nets, whereas this criterion concerns the more stringent C3 nested-optimum transport.
