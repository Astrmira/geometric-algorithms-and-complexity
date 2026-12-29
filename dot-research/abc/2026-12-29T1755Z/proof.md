# C1/C3: small-support cloud-sphere witnesses, subcritical forests, and a finer precision/integration tradeoff

The preceding random mass-frontier theorem used a ghost-sample union bound over all fixed-size antichains. This required contraction \(\kappa=N^{-A}\) and gave coordinate height \(O((\log N)^2)\) at logarithmic tree depth. We give a different uniform argument exploiting the common quadratic form of sphere-cloud intersection constraints. It permits much slower contraction, with a quantitative tradeoff between coordinate bits and integrated strong-net cost.

Fix a bounded branching number \(b\) and a depth bound \(D\le C_D L\), where \(L=\lceil\log_2(2N)\rceil\). For every prescribed such rooted tree with \(N\) leaves there are distinct rational free-three-dimensional leaf coordinates (generic if desired) with the following behavior. Choose an integer \(K\) with \(K_0\le K\le L\), where \(K_0\) depends only on the fixed branching/depth constants. With uniformly positive probability, tending to one as \(N\) grows, the independent dyadic child-grid construction of the preceding note, now with \(\kappa=2^{-K}\), satisfies:
\[
 \begin{split}
  &\text{each physical ball partially cuts }
              O(L/K+1)\text{ nodes at every mass frontier};\\
  &\sum_{r=1}^N \tau_r(P)
       =O\!\left((L/K+1)\left[N+\!\sum_{v\ {\rm internal}}
                                       (\deg v-1)m_v\right]\right);\\
  &\text{coordinate bit length }O((D+1)K+\log N).
 \end{split}                                             \tag{1}
\]
For bounded branching and logarithmic ordinary depth, the integrated cost is consequently \(O(NL^2/K)\), with bits \(O(LK)\). Any \(K=K(N)\to\infty\) up to \(L\) gives a strict all-threshold integrated saving in this physical hierarchical subclass. For example \(K=\Theta(\log L)\) gives \(O(L\log\log N)\)-bit coordinates and integrated cost \(O(NL^2/\log\log N)\), forcing a menu of \(\Omega(\log\log N)\) such stocks to match the unrestricted worst price on a fixed polynomial window. The earlier random theorem with \(O(L^2)\)-bit precision corresponds to the large-\(K\) end of this regime.

This is an existence/high-probability result for particular generated hierarchies; it does not claim a structural decomposition of arbitrary free 3D data, a log-bit full-window impossibility, or the resolution of unrestricted C1/C3. If \(K\) is held fixed, the theorem gives the quantitative constant-factor bound in (1), not an asymptotic \(o(NL^2)\) conclusion. The central new lemma below is independent of those asymptotic net applications.

## 1. Constant-support witness lemma for a family of enclosing clouds

Consider a finite collection of fixed balls \(B(a_i,\delta_i)\) in \(\mathbb R^3\) (the balls are enclosing clouds here). A target physical sphere, specified by \(\theta=(c_1,c_2,c_3,r)\in\mathbb R^4\), \(r\ge0\), intersects this cloud if and only if
\[
    \|c-a_i\|\le r+\delta_i,\qquad
    \big(r\le\delta_i\ \text{or}\ \|c-a_i\|\ge r-\delta_i\big).
                                                        \tag{2}
\]
The exact formula includes boundary tangency, zero target radius and all cloud scales. Introduce the two quadratics
\[
   Q_i^+(\theta)=\|c-a_i\|^2-(r+\delta_i)^2,\qquad
   Q_i^-(\theta)=\|c-a_i\|^2-(r-\delta_i)^2 .
\]
Both have the same homogeneous quadratic part \(\|c\|^2-r^2\). Thus the difference of any two such quadratics is an affine form in \(\theta\).

We claim that one can predefine \(O(n^5)\) finite candidate lists, each with bounded size, for \(n\) clouds, such that whenever any sphere intersects a given subset of those clouds, at least one candidate sphere intersects the entire same subset. Each list depends on the centers and radii of at most five of the clouds and on one auxiliary generic objective vector fixed in advance. This is a **support-witness** statement: a candidate may intersect other clouds too, and we do not claim exact preservation of all misses.

Here is the complete proof. For any subset of clouds with a feasible sphere, fix a conjunctive closed branch of (2) containing one such sphere: impose \(Q_i^+\le0\) always, and either impose \(r\le\delta_i\), or impose \(r\ge\delta_i,\ Q_i^-\ge0\). Also impose \(r\ge0\). Minimize \(\|\theta-\theta_0\|^2\) over this nonempty closed feasible branch, where \(\theta_0\) is a generic auxiliary vector. The objective is coercive, so a minimizer \(\theta_*\) exists. Use all the equalities of constraints active at \(\theta_*\). On the intersection \(E\) of these equality sets, \(\theta_*\) is a *local* objective minimum: all the remaining constraints are strict and remain feasible in a neighborhood. This does not require a constraint qualification for the original inequalities.

If there is no active quadratic, \(E\) is an affine subspace defined by active affine constraints. At most four independent rows suffice; the objective has a unique projection onto this subspace as candidate.

Otherwise choose one active quadratic \(Q_0\). Replace each other active quadratic equality by its difference with \(Q_0\), an affine equality. All active affine conditions and these differences consistently define an affine subspace \(\Lambda\subseteq\mathbb R^4\). At most four independent affine rows suffice. Each selected difference involves the reference cloud and one other cloud; each originally affine row involves at most one cloud (or only \(r=0\)). Consequently \(E=\Lambda\cap\{Q_0=0\}\) is specified by at most five cloud labels together with the constant choices of which signs/reference/rows to use. This reduction holds even if dozens of original active equalities are linearly dependent. Because they are consistent at \(\theta_*\), a coefficient-row basis also preserves their constant terms.

Give \(\Lambda\) orthonormal intrinsic coordinates \(y\in\mathbb R^k\), \(0\le k\le4\), so the restricted objective is \(\|y-y_0\|^2+\text{constant}\), with \(y_0\) the projected target. The single restricted quadratic is
\[
                            Q(y)=y^\mathsf{T}A y+2b^\mathsf{T}y+\gamma
                                                        \tag{3}
\]
with \(A\) symmetric. If \(k=0\) or the quadratic vanishes identically on \(\Lambda\), there is at most the one affine projection candidate. Otherwise the following explicit finite list suffices.

* At any regular local minimum on \(Q=0\), the one-constraint Lagrange equation gives
\[
                      (I-\lambda A)y=y_0+\lambda b.       \tag{4}
\]
For nonsingular \(I-\lambda A\), substitute its rational-in-\(\lambda\) solution into \(Q=0\). Clearing the squared determinant yields a polynomial of degree at most \(2k\): the inverse matrix denominator has degree at most \(k\), and each Cramer numerator for \(y\) has degree at most \(k\). For a generic projected target \(Q(y_0)\ne0\), the polynomial is nonzero, since its value at \(\lambda=0\) equals \(Q(y_0)\). Thus it has at most \(2k\) real roots and gives at most that many candidates.
* At a singular value of \(I-\lambda A\), equation (4) is solvable only when the component of \(y_0+\lambda b\) in the nonzero nullspace vanishes. For each such value of \(\lambda\) this is a proper affine condition on the projected target. A generic \(\theta_0\) avoids it.
* At a singular point of the equality set, \(Ay+b=0\). This locus, if nonempty, is affine and \(Q\) is constant on it. If it meets \(Q=0\), the whole locus is in that equality set; a local objective minimum restricted to it must be the unique orthogonal projection of \(y_0\) to that affine locus. Add this one candidate.

Thus every specified equality system has at most nine relevant local-minimum candidates (one when entirely affine), computable from that system and the fixed objective. We can keep all candidates even if some do not satisfy other inequalities or have negative radius; discard nonphysical ones afterwards. The particular minimum \(\theta_*\) is among them, proving the claim.

The generic auxiliary choice can be fixed uniformly in the random hierarchy application below. The grid depths and increments give finitely many possible center configurations and hence finitely many relevant equality systems over **all** possible random draws. For each system whose restricted quadratic is nonconstant/nonzero, the failures of \(Q(y_0)\ne0\) lie in a proper algebraic subset of ambient \(\theta_0\) space, since projection onto \(\Lambda\) is surjective. The singular-multiplier exclusions are proper affine sets for the same reason. Choose a single generic target outside this finite collection of exceptional sets. (Alternatively a continuously sampled auxiliary target independent of the finite coordinate model satisfies this almost surely.) No bit-length requirement on the auxiliary target is made or needed: it only selects analytical sphere candidates, not data coordinates.

Since the defining rows use at most five labels and all sign/reference/basis choices per such support are bounded by a constant, index those candidate lists by at most \(C n^5\) support configurations. This count is independent of the numerical precision of the clouds or any query. It is important that it bounds the number of possible finite lists conditional on **their own** at most five centers, not a list whose rule needs all sampled points.

## 2. Candidate spines in the random hierarchy

Use exactly the dyadic independent child-center grid construction of `c1_random_mass_frontier_precision`, but now allow \(K\) as in (1) instead of fixing it proportional to \(L\). Thus a child's center is independently chosen in the small grid cube of its parent, its cloud radius is \(\kappa\) times the parent's predetermined radius, and every child cloud is geometrically contained in its parent cloud. The earlier uniform thin-shell lemma gives a fixed-sphere intersection probability
\[
                              p\le C_1\kappa=C_1 2^{-K}
                                                        \tag{5}
\]
conditional on that child's parent center, for every radius and center of the fixed sphere. No boundedness of the query sphere or its coefficient height is needed.

Apply the finite-support lemma to the entire list of node clouds (at most \(2N-1\) nodes after contracting unary nodes). There are at most \(C'N^5\) candidate-list configurations. Fix one such support configuration and condition on all increments along the union of its at most five root-to-support-node paths; include the root in this union even for an empty support. Call this union of nodes the **spine**. All relevant support centers are now fixed, so there are at most a constant number of fixed physical candidate spheres for this configuration. None of the outside-spine increments has been conditioned on. The method avoids conditioning on a candidate selected adaptively from the remaining coordinates; instead we union over the finite fixed-support list indices.

The outside-spine nodes form a rooted forest attached at the children of spine nodes. It has at most
\[
                    R_0\le b(5(D+1)+1)=O_{b,C_D}(L)
                                                        \tag{6}
\]
possible roots. For a fixed selected candidate sphere, if a node cloud is met by this sphere then every ancestor cloud is met, by geometric containment. Thus the set of met nodes outside the spine is a prefix-closed forest on those \(R_0\) rooted subtrees.

If at least \(h\) outside-spine nodes are met, some prefix-closed subforest of exactly \(h\) such nodes is met: order the met nodes so that ancestors precede descendants and take the first \(h\). Fix a particular prefix-closed forest of \(h\) nodes. Reveal its random increments in parent-before-child order. For each such node, the candidate sphere is fixed, its parent center is known, and its own increment is still an independent grid draw. Equation (5) bounds its conditional hit probability, so the conditional probability that the entire specified forest is met is at most \(p^h\). This holds also for branches initiated at different spine depths.

Count the possible specified prefix-closed forests of \(h\) nodes. For a rooted subtree of \(j\) nodes in a fixed tree of child count at most \(b\), its selected-child mask at each node (in a fixed ordering of the child slots) gives an injective depth-first encoding with at most \(2^{bj}\) possible words. Assign the \(h\) nodes among the \(R_0\) roots by a weak composition, using an empty subtree for zero. Thus there are at most
\[
                          2^{bh}\binom{R_0+h-1}{h}
                                                        \tag{7}
\]
such forests (none if \(R_0=0\) and \(h>0\)). The independent increment bound and a union over (7) give, for this conditional fixed candidate sphere,
\[
 \Pr\{\text{at least }h\text{ met nodes outside its spine}\}
        \le 2^{bh}\binom{R_0+h-1}{h}p^h
        \le[\,2^b C_1 2^{-K} e(1+R_0/h)\,]^h.           \tag{8}
\]
The event in (8) can involve nodes on an arbitrarily irregular combination of depths, not a preassigned common level. It counts met cloud balls instead of merely partial nodes, so it is safe for any realization of enclosed descendants.

Take \(h=\lceil H L/K\rceil\) for a sufficiently large fixed constant \(H\). By (6), \(R_0/h=O(K)\). Choose \(K_0\) large enough that for all \(K\ge K_0\) the bracket in (8) is at most \(2^{-K/2}\). This choice depends only on \(b,C_D,H,C_1\), not on the stock or sphere coordinates. Then
\[
               \Pr(\text{event in (8)})\le2^{-Kh/2}
                                              \le(2N)^{-H/2}.
\]
Undo the conditioning and sum over all \(O(N^5)\) support configurations and their bounded number of candidates. With \(H\) sufficiently large, failure probability is \(O(N^{-5})\), for example. We have proved that with high probability **every supported candidate sphere meets fewer than \(h\) outside-spine cloud nodes in the entire tree**.

## 3. From candidate spheres to every actual ball on every frontier

Any mass frontier is an antichain, so it meets each root-to-support path at most once. Its intersection with a particular support spine thus has at most five nodes (or one for the empty-support root spine). On the high-probability event just proved, any candidate sphere meets at most \(h+5\) nodes of any mass frontier, since there are fewer than \(h\) outside the whole spine and at most five on it.

Now consider an arbitrary physical sphere, not necessarily a candidate, and its subset of cloud nodes met in some actual mass frontier. By the support-witness lemma (Section 1), a candidate sphere exists meeting the entire same subset; its additional intersections elsewhere are harmless. Therefore the arbitrary sphere meets at most \(h+5\) nodes of that frontier as well. This argument can be applied independently to every frontier and sphere; the proved high-probability event already holds for every supported candidate and all outside-spine nodes. There is no union over arbitrary real target spheres or precision-dependent coordinate grid in this step.

Every partially cut actual node must have its enclosing cloud met by the ball's boundary. Thus every ball cuts at most \(h+5=O(L/K+1)\) partial nodes at every frontier. This proves the first assertion of (1).

The exact rank-mass identity and representative-net argument of the adaptive mass-frontier proof now apply with the bound \(h+5\) in place of four. In particular each integer frontier threshold contributes at most \(h+5\) times to the sum of \(\tau_r\), and
\[
                \sum_{r=1}^N\tau_r(P)
                  =O\!\left((h+5)\left[N+
                   \sum_{v\ {\rm internal}}(\deg v-1)m_v\right]\right).
\]
For bounded child count and mean depth at most \(D=O(L)\), the bracket is \(O(NL)\), giving \(O(NL^2/K)\) for \(K\le L\).

The independent grid center construction uses \(O(DK)\) dyadic coordinate bits, as previously proved. If needed, make the leaves distinct and in lifted general position by the same tiny rational perturbation of magnitude at most the smallest cloud radius divided by eight, using local moment-curve rational candidate parameters of \(O(\log N)\) bits. Every ancestor cloud has fixed radius slack, so this preserves all enclosure balls without affecting the already proved cloud intersection event. Total coordinate height is \(O(DK+\log N)\), or the conservative bound in (1). This argument only increases coordinate accuracy marginally and works regardless of any accidental coincidences in the random leaf centers.

For comparison, the ghost-sample method previously gave a constant partial bound for arbitrary tree depth at the stronger contraction \(K=\Theta(L)\), without a logarithmic-depth condition on the tree. The present constant-support/forest method is complementary: at logarithmic depth it proves a quantitative tradeoff for *any* \(K_0\le K\le L\), including much smaller \(K\). For every growing \(K\) the integrated cost is strictly below \(NL^2\). With fixed \(K\), no asymptotic ratio tending to zero follows. This is not a solution of the logarithmic-bit C2 problem or a proof of the conjectured upper for arbitrary free stocks; it isolates another broad, near-logarithmic-precision family of fully three-dimensional hierarchical realizations that cannot achieve the full price at every threshold.

## 4. Exact support and forest controls

The companion `replay.js` tests the two new analytic mechanisms, independently of the earlier shell-volume controls.

* It constructs 20 active equality systems from literal outer/inner tangent clouds of actual sphere parameters, including systems where many more active equations are supplied than the affine rank allows, ten regular reduced quadrics, eight point-affine systems, one affine-only system, and a singular actual cloud equation. The affine difference basis is checked exactly. In the regular systems it selects a rational objective target for which the prescribed tangent sphere is a genuine equality-constrained minimum (the \(G-\lambda A\) form is positive definite for the selected small multiplier). Using rational polynomial determinants and Cramer numerators, it verifies the exact multiplier denominator, the nonzero constant term at the projected objective point, the \(2k\) degree bound after eliminating the coordinates, the exact multiplier root, and reconstruction of that physical sphere. There are 82 provided active equalities, 51 independent affine rows, ten nonzero degree-certified elimination polynomials, 22 coordinate Cramer checks and 196 positive-definiteness controls. The singular case is the literal cloud with coincident center and radius for the inner-tangency quadratic; the affine case is separate. This checks the support-lemma algebra, not a black-box numerical optimizer.
* Four small finite forests have their exact generating polynomials for prefix-closed rooted subforests evaluated by convolution, including the zero sizes of inactive roots. There are 41 exact size-coefficient comparisons against (7).
* A rational 13-leaf adaptive child-grid tree supplies 160 actual physical spheres from one to four selected node-center supports (center/radius tests and exact rational circumcenters). All 3,520 sphere-cloud signs are exact, with 1,018 direct checks that a met node cloud implies its enclosing parent cloud is met. At all 2,080 mixed-depth mass-frontier/spine comparisons the antichain meets each supporting path at most once. This verifies the actual forest closure and spine interpretation in a geometric bank; the general existence of a bounded-support cloud-meeting sphere for an arbitrary given subset is proved analytically in Section 1.

The earlier random-frontier package already independently verifies the uniform thin-shell estimate's finite grid stress cases, actual partial-node-to-cloud implications and mixed-frontier nets. We keep those controls separate rather than claiming that finite sampled spheres validate the all-parameter probability theorem.
