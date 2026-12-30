# Ordinary 3D balls on three fixed curves: genuinely subquadratic singleton pair cover

**Result.** A fixed geometric, quantitative obstruction. For three fixed disjoint regular analytic semialgebraic compact arcs in R3, strict ordinary-ball traces picking one interior label from each arc admit a three-pair cover of size $O(h^\theta/a^2+1/a)$ for some positive fixed-geometry exponent $\theta\le1$. Here every counted label has two-sided stock neighbors within parameter distance $h$, and designated labels are separated within their individual arc parameter by at least $a$. In particular the pair cover is $O(N^{2-\theta})$ at quasiuniform parameter spacing for $N$ total labels. No bound on ball radii is needed, unlike the preceding fixed-radius two-curve theorem. The result is NOT a geometry-uniform estimate for carriers changing with $N$, and NOT a resolution of unrestricted 3D nets.

## 1. Statement and lift

Let $p_i:[0,1]\to\mathbb R^3$, $i=1,2,3$, have the stated properties, with analyticity on compact neighborhoods of their domains and injective regular parametrization. Images are pairwise disjoint. Give each an arbitrary finite stock, with designated labels each parameter-$a$ separated. A counted trace selects exactly one designated label from each stock, strictly inside a true ball with all other labels of the three stocks strictly outside. Each of these selected labels is assumed to have a stock neighbor on either parameter side within $h$. We will produce three collections $E_{ij}$ of designated cross-carrier label pairs, $1\le i<j\le3$, such that every counted triple contains a pair in their union. Their total size has the stated bound.

Map the fixed carriers by inverse stereographic projection
\[
s(x)=\frac{(2x_1,2x_2,2x_3,\|x\|^2-1)}{1+\|x\|^2}\in S^3\subset\mathbb R^4.
\]
The lifted arcs $P_i=s\circ p_i$ retain the fixed compact, regular analytic semialgebraic and disjoint properties. If a true ball has center $c$ and squared radius $b^2$, set $A=\|c\|^2-b^2$, $n=(c,(A-1)/2)$ and $k=(1+A)/2$. Its power divided by $1+\|x\|^2$ is precisely
\[
k-n\cdot s(x).
\]
We can enlarge the family to all strict affine caps $n\cdot P>k$ on the sphere, with unit normal $n\in S^3$ and $k\in[-1,1]$ (nontrivial strict hit and miss forces an original nonzero normal and a normalized level in this interval). This normalized compact parameter space includes plane limits even for arbitrarily large ordinary balls.

We will prove an analogous pair-cover theorem for any three fixed such arcs on $S^3$, using only affine caps. This implies the original statement.

## 2. Dimensional lemma for the tangent-cap parameter set

First consider $d+1$ ambient dimensions, a sphere $S^d$, and $r$ distinct simultaneous tangent contacts on finitely many fixed regular analytic semialgebraic arcs. A tangent contact is a point $P_i(t)$ with
\[
n\cdot P_i(t)=k,\qquad n\cdot P_i'(t)=0.
\]
For each fixed $n$, there are finitely many possible levels $k$: the derivative of each restricted real-analytic function has finitely many zeros on the extended compact interval unless it vanishes identically, in which case that curve supplies just one constant level. Thus projection from the semialgebraic contact-cap parameter set $(n,k)$ to its normal $n$ has finite fibers and preserves dimension.

For three distinct contacts in $S^3$, the parameter set has dimension at most one. For two distinct contacts in $S^2$, also at most one. To show both, suppose a smooth normal stratum $M$ of dimension $m\ge2$ exists. By semialgebraic selection choose the common level $k=k(n)$ and all contact parameters as $C^1$ functions on a nonempty full-dimensional smooth subpiece. For any tangent direction $v\in T_n M$, differentiating the exact common-contact equality eliminates the parameter derivative term by tangency, giving
\[
v\cdot P_i=dk(v),\qquad n\cdot P_i=k.
\]
The $m$ independent tangent vectors, all orthogonal to $n$, and $n$ itself give $m+1$ independent affine constraints on all the contact points. In $\mathbb R^4$ and $m\ge2$ the resulting affine space has dimension at most one, intersecting $S^3$ in at most two points. In $\mathbb R^3$ it has dimension at most zero, intersecting $S^2$ in at most one. These contradict, respectively, the three or two distinct contacts. Further strata where smooth selection fails have lower dimension; the argument only needs one full-dimensional piece. No assertion of finite *contact point* fibers over a cap has yet been made.

## 3. A simpler two-curve lemma on $S^2$

For two disjoint fixed regular analytic semialgebraic compact arcs on $S^2$, the limiting parameter-pair set of genuine shrinking singleton windows is a compact semialgebraic set of dimension at most one, except in the common-circle case where all actual pairs already have a linear bound.

Indeed, for two selected sites on a strict cap, require on each arc positive signs at the selected parameter and negative signs at two neighbors at distance at most $h$ on either side. Let $X_h$ be the enlarged set of such parameters with the neighbors allowed anywhere on the arc domain (not just the stock). The union graph $X$ for $h>0$ is semialgebraic by quantifier elimination. Unit cap normals and normalized levels are compact. In a shrinking sequence $(t,s,h)\to(t_0,s_0,0)$, pass to a convergent cap; the opposite signs force contact equality by continuity. A strict local maximum of the cap score lies between the two negative witnesses, and its derivative vanishes. Passing to the limit gives two actual tangent contacts. Their distinctness follows from disjoint compact curve images.

If neither whole arc is contained in the limiting cap boundary, both tangent parameter fibers are finite by analyticity; the set of parameter pairs therefore has dimension at most one by §2. If exactly one arc is contained, its affine span has dimension at least two (a line meets a sphere in at most two points). The containing hyperplane in $\mathbb R^3$ is then uniquely fixed up to orientation: the span must be a two-plane, and the boundary is that plane. The other arc has finitely many contact parameters with this plane, so the parameter pair family lies in finitely many coordinate lines. If both are contained in a single plane, they lie on its sphere-section circle. On the union of both curves every affine cap trace is a circular interval, including the empty and full cases. Two selected labels and no others must be cyclic neighbors among their union. In particular the same is true after discarding undesignated labels, yielding only $O(1/a)$ possible designated pairs. One can therefore dispose of the common-circle case directly.

This proves the dimension claim. The quantitative conversion in §5 then proves the identical $O(h^\theta/a^2+1/a)$ count of actual designated singleton pairs on a fixed $S^2$.

## 4. Three fixed arcs on $S^3$: handling containing planes

If any two fixed arcs lie on a common circle, their exact singleton pairs in any affine cap are cyclically consecutive in their union. Use these $O(1/a)$ eligible pairs as the pair cover for all triples. Otherwise no two images lie in any single affine two-plane: its intersection with $S^3$ would be a common circle (or empty or a point, impossible for a nonconstant arc).

If all three arcs lie in a common hyperplane $H$ of $\mathbb R^4$, the nonempty sphere section is an ordinary two-sphere. It has positive radius, since it contains nonconstant arcs. All actual cap scores restrict to affine scores on this fixed $H$. For a cap having strict positive and negative witnesses on the carriers, its restricted linear part cannot vanish; after projecting the normal to the direction subspace of $H$, rescaling and identifying the section sphere with $S^2$, it is a genuine affine cap of that smaller sphere. Hence §3 applied to the first two of these fixed arcs directly gives the desired pair cover. We do not need to infer directions from degenerate limiting four-dimensional normals in this case.

From now on assume no common circle for any pair and no common hyperplane for all three.

Define the enlarged semialgebraic singleton-window relation $X\subset[0,1]^3\times(0,1]$ for triples and parameter-neighbor window $h$, exactly as above but with a common affine cap for the three arcs. Let
\[
L=\{(t_1,t_2,t_3):(t_1,t_2,t_3,0)\in\overline X\}.
\]
This is compact semialgebraic. Every element arises as a limit of actual singleton windows and so yields three distinct tangent contacts on a limiting unit-normal cap. By §2 the cap parameter set has dimension at most one. We classify the possible containing-arc degeneracies of that limiting cap.

* If no arc, or exactly one arc, is identically contained in the cap boundary, choose two of the noncontained arcs. The projection of the contact incidence onto this cap parameter and the two chosen arc parameters has finite fibers over the cap parameter. Its dimension is at most one. Its image in the two selected parameter coordinates is also semialgebraic of dimension at most one. Make this collection for each of the finitely many choices of containing/noncontaining carriers. It depends only on the fixed arcs, not on the stock or window.
* If exactly two arcs are contained, their joint affine span has dimension at least three by the no-common-circle assumption. Since the span is contained in the boundary hyperplane, it has dimension exactly three and determines that hyperplane uniquely (two orientations). Only finitely many such hyperplanes exist, at most one unoriented hyperplane per pair of fixed arcs. The third arc is not contained, so its actual contacts with this plane have finitely many parameters. Choose the pair consisting of the third arc and either contained arc. Its parameters belong to finitely many coordinate lines, a set of dimension at most one. The whole coordinate line may be allowed.
* All three arcs contained would contradict the already assumed no-common-hyperplane condition.

Consequently there are fixed semialgebraic sets $S_{ij}\subset[0,1]^2$, each of dimension at most one, such that
\[
L\subset Z=\bigcup_{i<j}\pi_{ij}^{-1}(S_{ij}),
\]
where $\pi_{ij}$ is the corresponding coordinate-pair projection. Take the closures of the finitely many parameter-pair pieces in the preceding constructions to ensure each $S_{ij}$ compact without increasing its dimension. This closure may add spurious pairs, which is harmless for a cover. The argument does not assert that a single pair works for every triple, nor that the full three-parameter limit set is one-dimensional.

## 5. Convert a limiting pair relation to a finite stock pair cover

If $L=\varnothing$, compactness implies no $X_h$ exists for sufficiently small $h$; the trivial spacing estimate suffices for larger $h$. Otherwise $Z$ is nonempty and compact. The function
\[
D(h)=\sup\{\operatorname{dist}(T,Z):(T,h)\in X\}
\]
is bounded semialgebraic, with value zero for empty fibers. Compactness of the joint parameter space and the inclusion $L\subset Z$ imply $D(h)\to0$ as $h\downarrow0$. It follows that there exist fixed constants $C>0$, $0<\theta\le1$ with $D(h)\le C h^\theta$. Here is an elementary justification of the needed positive power rate. A quantifier-free description of the function's graph uses finitely many nonzero polynomials in $(h,y)$. At every graph point some polynomial vanishes, or its signs would persist on a two-dimensional open neighborhood contradicting the function graph. For each polynomial remove its lowest power of $h$, obtaining a nonzero constant-in-$h$ coefficient $g(y)$. The remaining terms are $O(h)$ for bounded $y$. Near $y=0$, $g(y)=y^\ell(g_0+O(y))$, $g_0\ne0$. If $\ell=0$, a small $h,y$ root is impossible. Otherwise any positive root with small $h,y$ obeys $y^\ell\le C'h$. A finite minimum of the positive exponents and one proves the asserted rate. This is not a uniform separation or Jacobian estimate.

For every actual designated triple $(t_1,t_2,t_3)$, some pair $(t_i,t_j)$ is within $\delta=C h^\theta$ of $S_{ij}$: choose a closest point in one of the finitely many compact cylinders making up $Z$, and project. Let $E_{ij}$ consist of all designated pairs meeting this distance test. A compact semialgebraic planar set of dimension at most one can be covered by $O(1/\rho)$ radius-$\rho$ disks: it has finitely many points and finite-length monotone-piece arcs. For $\rho=\delta+a\le1$, enlarge these disks to radius $2\rho$; each contains at most $O((\rho/a)^2)$ points of an $a$-separated parameter product grid. Thus $|E_{ij}|=O((\delta+a)/a^2)$. Empty $S_{ij}$ contributes no pairs. If $\rho>1$, the trivial bound $O(1/a^2)$ suffices. This proves the sum bound. The same conversion, with the two-coordinate limiting pair set in place of $Z$, finishes the proof of §3.

Labels missing one of the two nearest neighbors contribute only $O(N)$ covering pairs: at most two such labels per fixed carrier, and pair each with every designated label of a second carrier. When all stock spacings are between fixed multiples of $N^{-1}$, the claimed subquadratic bound follows.

## 6. Interpretation and independent controls

For a fixed finite set of regular disjoint carriers, choose any triple of participating carriers and use their corresponding pair cover. In a family of singleton traces with at least three carriers per trace and codegree at most a fixed $C_0$, these covers bound the number of distinct traces by $C_0$ times the summed pair-cover size. Thus the perfectly quadratic, low-codegree table on quasiuniform samples of fixed finitely many such curves cannot be imported into free R3 by any fixed such embedding. This strengthens the qualitative dense-grid obstruction, and allows arbitrary varying ball radii, including honest balls tending to a plane. The exponent and constants still depend on the fixed semialgebraic geometry; a changing, collapsing family of carriers or uncontrolled local scales is not ruled out. The result is independent of the bounded-format finite-fiber distance-band obstruction and the absolute three-line theorem.

The replay checks four physical mechanisms using exact rational point coordinates and rational squared radii: a genuine one-parameter three-curved-contact bank not on a common sphere; two arcs contained in an exceptional limiting unit sphere, with a third touching it only once; three arcs on a common sphere with exact lower-dimensional cap restriction; and three parabolic arcs with strict singleton traces witnessed by ordinary balls whose radii grow without bound. For every tested physical point the true squared power sign is checked against the stereographic affine cap identity. These are finite controls of the proof's cases, not numerical proofs of the positive exponent.
