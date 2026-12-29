# Seven actual anchors with one arbitrary coalescing pair and six separated non-four-circle centers

This addresses a genuine moving projected-direction collision, with no restriction to a fixed reference separation between the two colliding anchors. The close-pair scale and the widely separated-on-the-margin pair scale need different mechanisms. The latter uses a directional Hermite feature column, exact *actual* row adjustment, and a freely chosen physical normal term to regularize all possible nontransverse reference intersections. No claim about the unrestricted original endpoint is made.

## 1. Uniform class and conclusion

Keep the original seven-equation weighted actual-anchor reconstruction on \(S^3\) with seven real anchors \(a_j\), \(h=\sqrt\gamma\), \(\|E_i\|=O(e_i h^3)\), \(|\beta_{ij}|\le e_i\), \(e_i\ge1\) of bounded first mean. Suppose for each bank there is an actual affine reference three-plane \(n\cdot x=c\) of sphere radius \(\rho=\sqrt{1-c^2}\ge\rho_0>0\) and all actual anchor heights \(z_j=n\cdot a_j-c\) are \(O(h)\). Let their true unit radial projected directions be \(p_j\in S^2\) in the chosen orthogonal frame. The directions and planes may move arbitrarily between banks.

Label a possible pair \(p_0,p_0'\), and the other five directions \(p_1,\ldots,p_5\). Require the six representative centers \(p_0,p_1,\ldots,p_5\) to have fixed pairwise separation at least \(d_0>0\), and all their four-point homogeneous affine determinants \(|\det(1,p_j)_{j\in I}|\), \(|I|=4\), to be at least \(v_0>0\). This is a quantitative **no-four-coplanar** center condition, stronger than the no-five-circle condition used below in the close-pair argument. The extra member \(p_0'\) may have arbitrary distance \(\delta=\|p_0'-p_0\|\le d_0/4\), including zero; its projected directions need not be fixed in any reference model.

**Theorem.** This whole class has a common \(O_{\rho_0,d_0,v_0}(R)\) strong net for all original affine test directions at separation \(\gamma\), with dependence also on the fixed moment and anchor-height constants but independent of \(\delta/h\) and numerical precision.

The requirement of six uniformly distinct representative centers and their no-four-coplanar margin is substantial. It does not assume the original unrestricted problem with several coalescing clusters or circle-approaching centers has been closed.

## 2. Six distinct reference nodes with no five coplanar have a transverse pure quadratic base system

We first prove a small independent geometric fact, used in both parts of the theorem.

Given any fixed six distinct nodes \(S\subset S^2\) with no five coplanar, form the ten products of plane equations obtained by partitioning the six nodes into two triples (one equation for each triple). A triple is noncollinear, so it determines an affine plane and the product is a genuine pure quadratic restriction. All ten rows vanish on \(S\).

**No extra real zero.** At a target direction \(p\notin S\), consider the six relative nonzero vectors \(p_j-p\). Any pair is independent because a line through \(p\in S^2\) meets that sphere in at most two points. A two-dimensional linear subspace contains at most four of the six vectors by the no-five-coplanar condition on \(S\). Hence they span three dimensions. Partition them into two bases: choose any independent triple, and if its complement is dependent, the latter spans a plane; choose an original-basis member outside that plane. Some complementary member lies outside the plane of the other two basis members (if not, that plane would contain five of the six vectors). Swapping these two retains both triple independences. The corresponding two original triple planes both avoid \(p\). Their product is nonzero at \(p\). Thus the ten pure rows have common real zero set exactly the six nodes.

**Full tangent Jacobian at every node.** At a node \(p\in S\), write for the other five directions
\[
       d_j=p_j-p,\qquad e_j=\frac{d_j-(p\cdot d_j)p}{-p\cdot d_j}
                                \in T_p S^2 .
\]
The denominator is positive. These are distinct stereographic-type plane coordinates. A relative triple is independent exactly when its three \(e_j\)'s are noncollinear: each \(d_j/(-p\cdot d_j)=e_j-p\) has fixed normal component. Likewise the projected tangent normal of the plane through \(p,p_j,p_l\) is perpendicular to the segment \(e_je_l\) and is nonzero. To see the latter directly, its plane normal \(\nu=\nu_T+\nu_n p\) satisfies \(\nu_T\cdot e_j=\nu_n=\nu_T\cdot e_l\); a purely normal \(\nu\) cannot satisfy this with a nonzero normal component.

No four of these five planar \(e_j\)'s are collinear, since that would make \(p\) and four other sphere nodes coplanar. A pair \(\{j,l\}\) is eligible if the complementary three \(e\)'s are noncollinear, i.e. the other factor plane in the triple product avoids \(p\). There are at most three collinear complementary triples: each uses three unordered pairs of the five planar nodes, and no pair belongs to two collinear triples without four collinear nodes. Thus at least seven of the ten pairs are eligible. They cannot all have parallel segments: for any fixed direction the five nodes partition along parallel lines, each line containing at most three; the maximum number of pairs on these lines is \(\binom32+\binom22=4\). Choose two nonparallel eligible pairs. In their product rows the first factor vanishes at \(p\), the other factor is nonzero, so their tangent gradients at \(p\) are two nonparallel tangent normals. The full ten-row tangent Jacobian has rank two at every node.

It follows by local inverse-function estimates and compactness that this pure ten-row system obeys a global linear metric-error bound on \(S^2\) to the six-point set. This bound is uniform on compact lists of six nodes with fixed separation and fixed quantitative no-five-coplanar margins. More explicitly choose continuous unit-normal plane equations locally for each triple; their product coefficients are bounded, their common zeros are the moving six centers, and at any convergent good shape the previously obtained nonzero two-row determinants persist in small uniform neighborhoods. Outside these neighborhoods a positive uniform lower bound on the reference residual follows by compactness. This reasoning does not require a globally fixed orientation convention for the plane equations since their signs do not affect residual magnitudes.

This result also applies to at most six distinct cluster centers satisfying the same no-five-coplanar condition: augment them to six by fixed generic directions locally in a compactness argument (choose each new direction outside the finitely many prohibited planes and existing nodes). The pure rows then vanish at the actual centers and the added reference centers. They may localize stock near an added center as well, which causes no problem for a physical diameter bound. No added point is treated as a weighted actual anchor.

## 3. Close pair: the ten pure products already give the desired physical diameter controls

If \(\delta=O(h)\), use the six actual representative projected directions as the centers of §2. The normalized actual tangential coordinates \(y_j=\operatorname{proj}_{n^\perp}a_j/\rho\) differ by \(O(h)\) from their respective directions since the anchor heights are \(O(h)\). Every actual anchor is within \(O(h)\) of one of the six centers, including the extra pair member near \(p_0\). The ten pure bounded-coefficient rows of §2 therefore have actual anchor values \(O(h)\). Pairing each with the true weighted original reconstruction gives, on every actual label,
\[
                         |P_\nu(y_i)|\le C e_i h,\qquad
                             |z_i|\le C e_i h.
\]
High-error labels with \(e_i h\) above a sufficiently small constant have an immediate diameter protection. Otherwise the exact radial sphere relation shows \(y_i\) differs from its unit radial direction by \(O(e_i h)\), with positive normalized radius. The pure metric-error bound of §2 localizes each actual direction within \(O(e_i h)\) of a representative center. Its actual physical position lies within \(O(e_i h)\) of the corresponding physical reference sphere point \(c n+\rho p_j\). A fixed number of these diameter parts gives \(O(R)\) by the established dyadic first-moment allocation.

This proof is valid for any at-most-six separated centers with the quantitative no-five property, whenever **all** seven actual directions are within \(O(h)\) of their assigned center. It does not need distinct actual directions within clusters.

## 4. Pair still large compared to the margin length: directional Hermite interpolation

Consider a sequence of banks with \(\delta\to0\) but \(\delta/h\to\infty\). Rotate the reference frames to a common chosen frame and pass to a subsequence where the six representative directions converge to six distinct fixed directions \(p_0^\infty,\ldots,p_5^\infty\), still no four coplanar. Their fixed normalized direction of separation
\[
                  \frac{p_0'-p_0}{\delta}\longrightarrow \xi
                         \in T_{p_0^\infty}S^2,\qquad \|\xi\|=1
\]
also has a convergent subsequence: its component normal to \(p_0\) equals \(-\delta/2\). The actual normalized tangential vectors differ from their own unit directions by \(O(h)\), so
\[
                    \frac{y_0'-y_0}{\delta}\longrightarrow \xi,
                            \qquad
                    \frac{z_0'-z_0}{\delta}\longrightarrow 0.   \tag{1}
\]
Here \(h/\delta\to0\) is essential.

Replace the actual anchor evaluation of the pair's second member by its divided difference from the first: the seven evaluation conditions of any pure degree-two polynomial \(Q\) become the six actual representative values and
\[
                                  \frac{Q(y_0')-Q(y_0)}{\delta}.
\]
This is an exact invertible transformation of the seven actual value equations, not a limiting replacement of an anchor condition. The transformed pure feature matrix converges to the Hermite reference matrix of six distinct point values and one directional derivative \(\partial_\xi Q(p_0^\infty)\), even if the representative shapes move towards their limit much slower than \(h\) or \(\delta\). The divided-difference convergence follows from the line-segment derivative integral, (1), and convergence of the two endpoints.

The Hermite matrix has rank seven in the nine-dimensional pure sphere-restriction space. Six point values have rank six, for instance by supplementing the centers with one generic seventh point with no-five-coplanarity and using the earlier explicit two-basis separation result for seven nodes. The derivative is independent of these six value functionals: the ten product rows of §2 vanish at all six and their tangent gradients at \(p_0^\infty\) span the full tangent plane; at least one derivative along \(\xi\) is nonzero. Hence the Hermite kernel has dimension two; choose independent real reference pure restrictions \(P_1,P_2\) spanning it.

## 5. Hermite reference real intersections: even higher contact still has at least one tangent derivative

Use the complex Segre sphere coordinates and resultant argument of the earlier fixed-direction theorem. The two independent pure restrictions are of bidegree \((2,2)\). Their bihomogeneous gcd is invariant under the real conjugate-swap involution, so its bidegree is \((r,r)\). It cannot have \(r=2\) by independence. If \(r=1\), it is a real hyperplane factor, and the two remaining independent bilinear hyperplanes meet the real sphere in at most two points outside that factor. The real hyperplane contains at most three of the prescribed six reference centers by no-four-coplanarity. Thus this factor case could account for at most five prescribed centers, impossible. So no common factor exists, even a pair of nonreal components exchanged by conjugation.

The nonzero homogeneous degree-eight resultant of the two degree-two second-ruling polynomials bounds the first-ruling coordinates of their common real points, which are distinct for distinct real sphere points. There are at most eight real common points. At any rank-zero real common point (both tangent gradients zero), the same second-variable substitution \(v=ut\) in local ruling charts shows the resultant has order at least four there: each polynomial becomes divisible by \(u^2\), so the determinant is divisible by \(u^8\), whereas the diagonal variable substitution accounts for just \(u^4\). Together with the other at least five distinct prescribed centers this would consume at least nine of the eight resultant degrees. Therefore **every real common root has tangent Jacobian rank at least one**. At the paired limit center the Hermite derivative constraint allows rank one; potentially higher contact than order two is not excluded. The next step makes that irrelevant.

## 6. Physical normal freedom regularizes every reference rank-one intersection

Select seven independent columns for the Hermite reference pure evaluation, possible by §4. Their actual divided-difference matrices remain uniformly invertible on the chosen subsequence. Thus the reference rows can be corrected in these pure columns by \(o(1)\) coefficients to vanish exactly on all seven actual anchors. This initially gives actual pure rows useful for localization of all low-error labels near the finite real reference common zero set.

There is more freedom than just these pure rows: for any fixed bounded real number \(B\), the physical original degree-two row
\[
                                     P(y)+Bz                   \tag{2}
\]
has the **same** limit Hermite reference evaluations as \(P(y)\), because the representative heights vanish and the height divided difference tends to zero by (1). Therefore the same actual seven-column inverse corrects its seven transformed evaluations by \(o(1)\) changes of pure coefficients. Its physical height coefficient \(B\) stays fixed. It becomes a genuine bounded-coefficient actual row \(P_h(y)+Bz\) vanishing exactly on all seven real anchors, giving original physical residual \(O(e_i h^3)\). There is no \(1/\delta\) coefficient in the resulting physical row; \(1/\delta\) was used only in the literal value-equation transformation.

At each real common limit root, choose rows from the reference kernel so that one, say \(P_1\), has a nonzero tangent derivative (possible by §5). If their tangent Jacobian already has rank two, no modification is necessary. If it has rank one, keep the first physical row's height coefficient zero and choose a fixed \(B\) in the second row \(P_2+Bz\) so that their full angular-and-height Jacobian has rank two. This is always possible: select a nonzero first-row angular derivative; its \(2\times2\) minor with the height column changes by that nonzero derivative times \(B\). At most one value of \(B\) fails. Here the physical pullback is along the true-radius coordinates \(y=R_c(z)p(u,v)/\rho\), not an artificial height independent of the physical sphere. Its existing radial-height derivatives simply change the one excluded value of \(B\). This works even if \(c=0\) and the radius has zero first derivative: the added original physical affine \(Bz\) is still available. Use distinct fixed pairs of corrected rows for different reference roots if needed; there are at most eight.

By convergence of the pure corrections, their actual full Jacobians remain uniformly rank two on sufficiently small fixed neighborhoods of their chosen limit roots. For each bank, the two actual physical rows are exact anchored zeros and have true stock errors \(O(e_i h^3)\). This converts all higher-order real contact possibilities at the reference into actual regular *three-variable physical geometry* without needing any conjecture about their higher tangent derivatives.

## 7. Actual regular curves and uniformity over the pair separation range

The localization to the real reference root neighborhoods follows as previously: take the adjusted pure rows without \(Bz\); their errors are \(O(e_i h^3)\), \(|z_i|\le Ce_i h\), their coefficient differences from the limit are \(o(1)\), and radial projection of a low-error label costs \(O(e_i h)\). For a fixed small cutoff \(e_i h<\epsilon_0\), compactness and the finite limit real zero set place every sufficiently late subsequence label in one of the small root neighborhoods. High-error labels have the diameter-layer protection.

At any such low-error label choose the relevant adjusted row pair of §6. In local real sphere direction and true-height coordinates, choose its two-variable invertible Jacobian minor and keep the third coordinate fixed. The uniform local inverse/implicit-function estimate corrects the two row errors \(O(e_i h^3)\) by a physical-coordinate displacement \(O(e_i h^3)\) to an actual common regular zero, since all these coordinates are on a fixed positive-radius Lipschitz chart. The third coordinate may be a true angular coordinate or the true height, as dictated by the minor; in either case the actual geometric displacement bound is literal on \(S^3\). The resulting original quadratic joint-zero pieces have uniformly bounded semialgebraic format and dimension one on these regular domains. Their label parts have actual \(O(e_i\gamma)\) approximation and the established first-moment curve theorem gives \(O(R)\). The finite root neighborhoods and high-error part require only fixed threshold division.

To prove a uniform constant for all banks in §1, suppose a sequence violates uniformity, and pass to \(h\to0\) (the margins bounded below case has a trivial absolute net bound). If some subsequence has pair separation bounded below, its seven direction lists have distinct limits and no five coplanar, since any five contain at least four representative centers and their determinant is bounded below. Apply the preceding moving non-five-circle compact-class theorem. Otherwise pass to \(\delta\to0\). If \(\delta/h\) is bounded on a subsequence, apply §3. In the only other case pass to \(\delta/h\to\infty\), apply §§4–7. In each case the ratio of the net size to \(R\) is bounded along that subsequence, contradiction. This compactness argument gives a truly uniform theorem with the stated geometry margins and arbitrary scale of the one coalescing pair.

## 8. Independent exact controls at both pair scales and at zero global-plane offset

The replay uses six rational true unit directions with all 15 four-center affine determinants nonzero; the minimum absolute volume determinant is \(1152000/15636929\). The ten genuine product rows vanish exactly at the six centers. At each center the replay checks all 45 pairs of product-row tangent gradients (270 exact determinant tests altogether) and finds a nonzero pair. The six pure value rank is six and the normalized Hermite derivative adds exactly one rank, giving seven.

The shifted-plane banks use \((c,\rho)=(3/5,4/5)\), \(h=2^{-20},2^{-40}\) and true rational normal rotations at \(s=h/2\). Two use a near pair (rational angular parameter \(t=h/2\)), and two use a far pair \(t=\sqrt h\) with \(t/h=1024,1048576\). The far banks construct the actual divided-difference value matrix with division by \(t\), comparable to the true pair distance; the original physical height term has coefficient one and the actual full angular/height minor is nonzero (approximately \(0.416127,0.415402\)). The additional \(c=0,\rho=1\) far bank has **exactly zero** reference angular/height minor before adding the physical affine height, but the height term supplies a minor near \(-1.828\), and the actual exact-anchor corrected minor is about \(-1.820264\). This independently checks that the physical normal freedom is real, not a consequence of a nonzero reference-plane offset.

Across five banks there are 45 physical sites, 180 exact actual weighted maximum-volume tests, 315 Cramer bounds, 45 reconstructions, 42 exact adjusted actual row zeros, 54 physical row inequalities, 140 true near-pair product anchor inequalities, 180 true physical near-pair product inequalities, and 1,575 exact separated-score margin tests. The reference six-center volume and product tangent tests are reused in the shifted and equatorial runs.