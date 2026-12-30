# Three fixed disjoint circle arcs: linear singleton pair cover for true R3 balls

**Result.** With three fixed circle arcs having pairwise disjoint compact images, the preceding fixed-curve subquadratic pair-cover theorem can be upgraded to a linear-scale bound
\[
|E_{12}|+|E_{13}|+|E_{23}|=O\left(\frac{h}{a^2}+\frac1a\right).
\]
Here $a$ is designated-label separation and $h$ is the two-sided neighbor scale in angular parameters, and each covered trace is witnessed by one actual ordinary ball selecting one interior label of each carrier strictly and no other label from those stocks. Constants depend on the three fixed circles/arcs, and the bound is $O(N)$ at quasiuniform angular spacing. This is not a conditioning-free theorem when the circles change or intersect. It makes no assumption of common axes, common inversion pole, equal radii, or a bound on query ball radii.

## 1. Transfer to fixed circular arcs on the sphere

Inverse stereographic projection takes a physical R3 circle to a circle on $S^3$. Indeed a physical circle is the intersection of a plane and a sphere, which lift to two independent affine hyperplanes (the sphere equation has a nonzero squared-norm coefficient, the plane equation has zero). Their intersection is an affine two-plane, and the nonconstant sphere section is a circle. The map and its inverse on a fixed compact circle arc avoiding the projection pole have bounded derivatives relative to their angular coordinates. Thus comparable fixed multiples of $h,a$ work in the lifted arcs. As in the previous theorem, every physical ball becomes an affine cap on $S^3$, including limiting plane cases. It suffices to prove the result for all affine caps there.

Write each containing circle as
\[
C_i=\{a_i+r_i w:w\in V_i,\ \|w\|=1\},\qquad
V_i\subset\mathbb R^4,\ \dim V_i=2,\quad a_i\perp V_i,\quad
r_i>0,\quad \|a_i\|^2+r_i^2=1.
\]
Let $\Pi_i$ be orthogonal projection onto $V_i$. The arcs themselves are fixed compact subsets of these circles, regular in angular coordinates. The full circles may intersect; the selected arcs must stay a fixed positive pairwise distance apart. For a normalized nontrivial affine cap $n\cdot P>k$, $\|n\|=1$, define
\[
A_i=\|\Pi_i n\|,\qquad M_i(n)=n\cdot a_i+r_i A_i,\qquad
P_i(n)=a_i+r_i\,\Pi_i n/A_i\quad(A_i>0).
\]
These are, respectively, angular score amplitude (apart from the factor $r_i$), maximal linear score on the full circle, and its unique maximizing point. A genuine strict singleton window with two negative angular neighbors requires $A_i>0$; a constant score on the circle cannot give opposite signs. Moreover the unique local maximum of the cosine score lies between those neighbors, so the angular distance to the selected label is at most $h$ and
\[
0<M_i(n)-k\le C_i A_i h^2. \tag{1}
\]
For the latter inequality, either neighbor has score below $k$ and is at angular distance at most $2h$ from the maximum; use $1-\cos(2h)\le 2h^2$. We assume $h$ sufficiently small in terms of the fixed arcs and circles; for larger $h$ the trivial $O(1/a^2)$ pair bound suffices after increasing the constant. All three $P_i(n)$ are then separated by a fixed positive distance, since the actual selected arcs are.

Any pair of arcs on the very same circle can be handled directly: actual cap traces on their union are circular intervals, so a pair alone is cyclically adjacent among their designated labels. This gives $O(1/a)$ eligible pairs for all triples. From now on containing circles are distinct.

## 2. All amplitudes greater than $h$

Suppose $\min_i A_i>h$. Consider the two smooth functions
\[
F(n)=(M_2(n)-M_1(n),M_3(n)-M_1(n))
\]
on the part of $\mathbb R^4$ where all projections are nonzero; unit normalization is unnecessary in this local calculation. By (1), $\|F(n)\|=O(h^2)$. The derivative rows are precisely $P_2(n)-P_1(n)$ and $P_3(n)-P_1(n)$: differentiation of the norm of an orthogonal projection gives its normalized projection vector.

For any triple of distinct separated points on $S^3$, these rows have smallest singular value bounded below by a positive constant depending only on the separation. Every such triple is affinely independent, since a line intersects the sphere in at most two points, and the separated triples form a compact set. Let $B$ be a right inverse of $DF(n)$ with norm bounded by this constant's reciprocal. In a ball of radius $C h^2$ about $n$, each projected norm remains at least $A_i/2$, for sufficiently small $h$. The normalized projections, hence the derivative rows, vary by at most $O(\|\Delta n\|/h)=O(h)$ there. One may solve $F(n+B z)=0$ by the contraction
\[
z\mapsto z-F(n+B z).
\]
Its derivative differs from zero by $O(h)$ on a radius-$C'h^2$ ball, and its value at zero has norm $O(h^2)$; taking the radius constant large and then $h$ small makes it a contraction of that closed ball into itself. The solution has $\|n'-n\|=O(h^2)$. Normalizing $n'$ does not affect the common level equality (homogeneity) or the maximizing points. Their angular movements are $O(h^2/A_i)=O(h)$.

At this corrected normal all three true circle maxima are at one common cap level, hence they give three distinct tangent contacts (within $O(h)$ of the selected arcs). Extend the original arcs to fixed slightly larger compact arcs still pairwise disjoint, or use fixed small disjoint neighborhoods of them on their circles. Such extensions exist by fixed positive separation. On these extensions the common-tangent normal parameter set has dimension at most one by the three-contact envelope lemma proved in **c2_three_fixed_curve_ball_pair_cover** §2. For each nonzero projection there is a unique maximizing contact, so its image in any two contact coordinates is semialgebraic of dimension at most one. The closure of that image still has dimension at most one and is compact. It has finite length, by semialgebraic monotone-coordinate decomposition, and can be covered by $O(1/\rho)$ disks of radius $\rho$ in the two angular parameters (use fixed rational coordinate charts, bi-Lipschitz on compact pieces; or arc-length covering in the physical pair space). Every actual designated pair from this case is within $O(h)$ of that fixed pair set. With product grid spacing $a$, using $\rho=h+a$ and enlarging disks gives $O(h/a^2+1/a)$ eligible pairs. The constants depend on the fixed geometry, as permitted.

## 3. The small-amplitude case: normal reduction

Now assume, relabeling, $A_1\le h$. Put $L=V_1^\perp$ (a fixed two-plane), and write
\[
n=\lambda n_0+\delta,\qquad n_0\in L,\quad\|n_0\|=1,\quad
\delta\in V_1,\quad\|\delta\|=A_1,\quad
\lambda=\sqrt{1-A_1^2}.
\]
Then $\|n-n_0\|=O(A_1)=O(h)$. Let $T_i=\Pi_i|_L$ for $i=2,3$; their fixed ranks are $0,1,2$. A rank-two map has its projected amplitude bounded away from zero on the unit circle of $L$, so its peak point is a Lipschitz function there and in a sufficiently small ambient neighborhood. A rank-one map has a fixed projected direction up to sign, and exactly two antipodal kernel directions on that unit circle. If its projected amplitude at $n_0$ is $x$, the distance of $n_0$ to its two kernel directions is $O(x)$ when small. For $x$ greater than a fixed multiple of $A_1$, the actual maximizing point differs from one of its two fixed peak points by $O(A_1/x)$. A rank-zero map means $V_i=V_1$.

It is enough in any case to find a selected pair whose possible positions are within $O(h)$ of a fixed compact semialgebraic curve or of finitely many coordinate lines in the product of the two angular carrier domains. Indeed the same grid count as §2 works; if one selected coordinate lies in $O(1)$ angular intervals of length $O(h)$ while the other is arbitrary, count directly $O((h/a+1)(1/a))$. If a fixed physical contact point does not lie on the given arc, its $O(h)$ angular neighborhood may simply contain no labels.

We first dispose of an entire common-hyperplane setting (treated independently in §6). For the rest of the rank analysis assume **no affine hyperplane contains all three circles**. In particular no unit $n_*$ can have all three projections zero and all three center levels $n_*\cdot a_i$ equal. By compactness and the approximate equality (1), the actual normals with all peak heights nearly equal cannot approach such an all-zero-projection direction where some center levels differ.

## 4. Rank combinations with no zero or one rank-one map

If both $T_2,T_3$ have rank two, the possible pair $(P_2(n),P_3(n))$ is within $O(h)$ of the fixed one-parameter image of $n_0$ in the unit circle of $L$. This compact semialgebraic image has finite length. Add the $O(h)$ error from the selected labels by (1), and count pairs as above.

Suppose one has rank zero, say $T_2=0$. Then $V_2=V_1$, $A_2=A_1$, and the different circle centers satisfy $a_2-a_1\in L\setminus\{0\}$; equality of centers would give the same radius and same circle, already handled. From (1),
\[
M_2(n)-M_1(n)=\lambda n_0\cdot(a_2-a_1)+(r_2-r_1)A_1=O(h^2 A_1),
\]
so $n_0$ lies within $O(h)$ of the two fixed directions in $L$ orthogonal to $a_2-a_1$. At any such direction $n_*$, if $\Pi_3 n_*\ne0$, the third peak point lies within $O(h)$ of a fixed point. Pair that third label with either other label, giving the bound. If $\Pi_3 n_*=0$, then all projections at $n_*$ vanish. The equality of the first two center levels is built into $n_*$. The third level must differ, by the no-common-hyperplane assumption; hence actual normals sufficiently close to this direction cannot meet (1). This also handles when both other ranks are zero or when the third rank is one: no positive lower bound on its rank is needed.

Suppose both other ranks equal one. If their kernel lines in $L$ are distinct, at least one of $|T_2 n_0|,|T_3 n_0|$ is bounded below by a fixed positive constant throughout the unit circle. Its actual peak is within $O(h)$ of one of its two fixed peak points; pair it with the first label. If their kernel lines coincide, near either shared zero direction $n_*$ all three projections vanish. By the no-common-hyperplane assumption not all levels there are equal. Thus the approximate equality in (1) excludes a fixed neighborhood of each such direction for all sufficiently small $h$. Away from these neighborhoods either (indeed both) projected amplitude is bounded below, giving the same fixed-coordinate pair cover. This argument uses only the finite number of candidate zero directions; no angle conditioning constant is asserted uniform over changing carriers.

## 5. The rank-one/rank-two mixed case, including the zero-form intersection

Let $T_2$ have rank one and $T_3$ have rank two. On each of the two sign semicircles of $n_0$ off the kernel directions of $T_2$, let $P_2^*=a_2+r_2 w$ be the fixed maximizing point for that sign, where $w$ is one of its two fixed unit directions. At the kernel the argument can use either adjacent side: if $x=\|T_2 n_0\|=0$, then $n_0$ is already one of two fixed directions and the rank-two third peak is within $O(h)$ of a fixed point.

For each sign side, consider the linear form on $L$
\[
G(n_0)=n_0\cdot(P_2^*-a_1)=M_2(n_0)-M_1(n_0).
\]
If it is nonzero as a linear form, (1), the Lipschitz nature of all peak values and $\|n-n_0\|=O(h)$ give $|G(n_0)|=O(h)$. Therefore $n_0$ is near one of the two fixed directions orthogonal to this form, so the rank-two third peak is near a fixed point. Pair with any other label.

The important case is that $G$ is identically zero. Then $P_2^*-a_1\in V_1$. Since $P_2^*$ lies on the unit sphere and $a_1\perp V_1$, it follows that $\|P_2^*-a_1\|=r_1$: the fixed second peak lies on the *first whole circle*. This need not imply that it lies on the first selected arc, which is why positive separation of the selected arcs matters.

If $x\le K A_1$ for a sufficiently large fixed constant $K$, then $x=O(h)$, so $n_0$ is within $O(h)$ of the kernel directions; the third peak is near a fixed point as before. If $x>K A_1$, then $A_2\asymp x$, $P_2(n)$ is within $O(A_1/x)$ of $P_2^*$, and
\[
M_2(n)-n\cdot P_2^* \le C A_1^2/x. \tag{2}
\]
This is just the quadratic cosine loss from a direction change at most $O(A_1/x)$ multiplied by amplitude $r_2 A_2=O(x)$. One can also use the squared chord distance of the two normalized directions.

Because the actual selected arcs are separated by a fixed distance, choose $K$ large enough that $P_2(n)$ is sufficiently close to $P_2^*$ compared with that distance. The actual maximizing points are within $O(h)$ of the respective selected labels, so $P_1(n)$ stays a fixed positive distance from $P_2^*$. Since both are on the first circle and $P_1(n)$ maximizes its score, the exact cosine identity gives
\[
M_1(n)-n\cdot P_2^*
=\frac{A_1}{2r_1}\|P_1(n)-P_2^*\|^2 \ge c A_1
\]
for a positive fixed $c$. Subtract (2). With $K$ chosen larger if needed, we obtain $M_1(n)-M_2(n)\ge(c/2) A_1$. But a genuine window has $M_2(n)>k$ and $M_1(n)-k\le C_1 A_1 h^2$ by (1). These imply $M_1(n)-M_2(n)< C_1 A_1 h^2$, a contradiction for sufficiently small $h$, since $A_1>0$. Hence this large-$x$ regime is **impossible**. This uses the asymmetric true singleton margin of the *small-amplitude* carrier, not just an absolute difference-of-peaks estimate. A naive dyadic product-window estimate would lose a logarithm here; the sphere intersection and strict signs remove it.

Thus in all subcases of the mixed rank, at least one fixed-coordinate family supplies the needed linear pair cover. There are only finitely many branches, including which original amplitude is small. Together §§2–5 prove the result when no common hyperplane contains all three circles.

## 6. All circles in a common hyperplane; two-circle S2 result

If all three circles lie in one affine hyperplane, its intersection with $S^3$ is a nondegenerate $S^2$ after fixed translation and scaling. Every actual strict window cap restricts to an ordinary affine cap on this section, with nonzero restricted linear part. It suffices to prove the same linear count for two fixed disjoint arcs on circles in $S^2$, then take their pair cover. The same-circle case is already linear.

For two distinct circles in $S^2\subset\mathbb R^3$ repeat the definitions, with unit cap normal in $\mathbb R^3$. If both projected amplitudes exceed $h$, the one scalar peak difference has derivative $P_2-P_1$ bounded away from zero by the disjoint-arc separation. The local correction argument of §2 uses a right inverse of this one row, solves exact equal peaks within $O(h^2)$, and moves contact parameters by $O(h)$. The two-contact tangent cap set on $S^2$ has dimension at most one, by the two-contact version of the envelope dimension lemma. Unique nonzero-amplitude peaks and closures again give a fixed dimension-one contact-pair set, yielding the linear grid count.

If one amplitude is at most $h$, the unit normal is within $O(h)$ of one of the two fixed unit directions orthogonal to that circle's plane. If the other plane has a different direction subspace, the other projection is nonzero at these two directions, and its maximizing point is within $O(h)$ of a fixed point. Pair it with the first label arbitrarily. If the planes have the same two-dimensional direction subspace, the two different circle centers lie on its one-dimensional orthogonal complement and differ by a nonzero vector. At either of the two limiting normals both amplitudes vanish but their center scores differ. The approximate equality in (1) is impossible in sufficiently small neighborhoods, so this branch gives no eligible pair. This completes the $S^2$ argument, and hence the original common-hyperplane branch.

## 7. Interpretation, limitations and controls

For any fixed finite family of pairwise separated compact circle arcs, sum the linear pair covers of the participating triples. Any singleton hyperedge on at least three distinct carriers contains one pair from this union. For bounded pair codegree this gives only $O(N)$ distinct traces under quasiuniform angular spacing. The constants can depend on the fixed arc bank; no uniform estimate is claimed as the number and geometry of circles vary. In particular changing circles with extremely ill-conditioned relative planes, or arcs approaching their common crossing points, need additional analysis. The absolute straight-line theorem remains distinct.

The independent exact replay examines: (i) true three-circle variable-radius ball banks and their full-rank separated peak derivatives; (ii) the rank-one zero-form intersection with two distinct separated arcs, including arbitrarily small projected amplitude and nonzero quadratic gain, and exact impossibility of a strict cap threshold; (iii) finite-direction rank-zero, rank-one and shared-kernel controls; and (iv) true varying-radius balls on three circle arcs in one common sphere section. All physical comparisons are evaluated directly, not only by symbolic contact signs. The general fixed-circle theorem follows from the proof rather than the finite controls.
