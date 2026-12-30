# Explicit external normal rank obstruction to a fully inherited second level

## Scope

The reciprocal pair-code inscribed construction of ../c6-complete-mutual-pair-grid/proof.md has one macro for every unordered pair of \(k\) ordered labels, and \(k\) physical micro vertices per macro. This note shows that at nearly all those micro vertices, four specifically designated incident actual facets already have linearly independent spatial normals in \(\mathbb R^4\). Consequently an arbitrarily fine second-level cluster cannot make many daughter vertices eligible at *all* those external **near-normal directions**, even for new facets with repeated contacts, arbitrary-order displacement, arbitrary dimension and adaptive supporting normals. The separate projection theorem in ../c6-universal-transversal-simplex-lift/proof.md gives a stronger uniqueness statement for strictly transversal lifts meeting all four different old parent clusters, so here the genuinely broader scope is near-normal descendants using fewer parents.

This is an explicit normal-rank calculation in the particular positive reciprocal architecture, not a new universal impossibility of partial substitution. It uses the earlier complete-grid construction and its independent spatial support normals, and sharpens its application to concrete micros.

## 1. Four selected incident facets

Fix \(k\ge7\), a macro \(r\), and a micro index \(i\) with
\[
3\le i\le k-4
\]
in one-based increasing \(b\)-order. The old macro inventory has one partner \(g\) for every distinct pair \(\{u,v\}\), except that \(g=r\) is not an actual cross-macro partner. There are at least four possible pair codes \(\{i,j\}\) with \(j>i\), and at least two with \(j<i\). Even after discarding \(r\), choose three distinct higher partners and one lower partner. For each partner the designated reciprocal tetrahedron contains physical parent vertex \(P_{r,i}\) by construction.

Let \(a<c\) be the abscissae of one chosen partner's code and let
\[
w=\frac1t=\frac{2a+c+\sqrt{a(a+2c)}}2,\quad
s=\epsilon w,\quad
d=c+2a+2\sqrt{a(a+2c)}.
\]
Use the ideal pair-code parameter initially; the original construction allows rational approximations preserving all strict properties below. All chosen \(w\)'s are distinct (as in the original construction).

## 2. The four normals have full rank

We use the successive limits of the original construction: first fix a sufficiently small \(\epsilon>0\), then choose the rational ideal-data approximations sufficiently close, then let \(\lambda\downarrow0\). We may calculate the relevant nonzero leading coefficient before rational approximation.

At the macro r use the independent spatial basis \(N_0,N_1,N_2,T_r\) from the original note, with \(N_j\in T_r^\perp\). A true designated facet normal \(n_g(\lambda)\) is normalized by its old positive support height on \(U_r\), as in that note. It converges to the genuine common macro normal
\[
n_g^0=\frac{N_0+sN_1+s^2N_2}{1+s^2}.
\]
Let \(q_z=x_z/\|T_r\|\) be its ideal local tangent abscissa. By the original local formula, for this partner its limiting lower-chain height is
\[
H_z=\frac{(s z-\epsilon z^2/2)^2}{1+s^2}.
\]
Equality of the two contact heights in the actual facet, using the physical expansion
\(P_{r,z}=U_r+2\lambda q_zT_r-2\lambda^2L_z+O(\lambda^3)\),
gives
\[
\lim_{\lambda\to0}\frac{n_g(\lambda)\cdot T_r}{\lambda}
=\frac{H_c-H_a}{q_c-q_a}.
\]
This formula follows by subtraction and uses that \(n_g(\lambda)\) has a nonzero finite limit; no differentiability of the normal family is needed.

In basis \(N_0,N_1,N_2,T_r\), write the four rows as \((1+s^2)n_g(\lambda)\). Rescale their four coordinates respectively by \(1,\epsilon^{-1},\epsilon^{-2},\|T_r\|^2/(\lambda\epsilon^2)\); these are invertible column scalings at positive \(\epsilon,\lambda\). Taking \(\lambda\downarrow0\) with \(\epsilon\) fixed gives rows
\[
\left(1,w,w^2,\frac{(wc-c^2/2)^2-(wa-a^2/2)^2}{q_c-q_a}\right).
\]
Then as \(\epsilon\downarrow0\), \(q_z\to\kappa z\) for one common \(\kappa>0\), by the positive radial coefficient \(q_2(0)\) in the original construction. The last coordinate, multiplied by the common \(\kappa\), therefore becomes the chord slope of \(F_w(z)=(wz-z^2/2)^2\) at \(a,c\).

The tangent-line residual of \(F_w\) at the smaller endpoint \(a\) is exactly
\[
F_w(z)-\ell_{ac}(z)=\tfrac14(z-a)^2(z-c)(z-d).
\]
For a fixed distinguished micro \(z=b_i\), the derivative of \(F_w\) there is the quadratic polynomial in \(w\)
\[
D_i(w)=2w^2 b_i-3w b_i^2+b_i^3.
\]
For the three higher partners, \(a=b_i\), so the chord slope equals \(D_i(w)\) exactly. For the lower partner \(c=b_i\), differentiation of the residual at \(c\) gives
\[
F_w'(c)-\ell_{ac}'=\tfrac14(c-a)^2(c-d)<0;
\]
hence the chord slope is \(D_i(w)+(c-a)^2(d-c)/4\), a strictly larger value.

Consequently the limiting four-row matrix is nonsingular. Subtract from its fourth column the quadratic \(D_i(w)\) expressed as a fixed linear combination of the first three columns; three entries become zero and the fourth strictly positive. Its determinant is the nonzero product of that positive deviation and the three-point Vandermonde in the distinct higher-partner \(w\)'s (up to sign).

By continuity the determinant remains nonzero at sufficiently small fixed \(\epsilon\) after the \(\lambda\)-rescaling limit. The finitely many configurations allow a common \(\epsilon\). Next choose rational \(t\) and \(q_z,B_z\) sufficiently close to the ideals, as the rescaled limit depends continuously on these fixed data wherever the tangent abscissae differ. Finally choose sufficiently small \(\lambda>0\) so the actual four spatial normals, before any rescaling, have nonzero determinant. These are all actual strict designated facet normals, not formal local proxies. Their independence persists under tiny generic physical perturbation.

There are at least \(m\max(k-6,0)\) such parent micros, where \(m=\binom{k}{2}\), a fraction tending to one. (The interval \(3,\ldots,k-4\) has length \(k-6\); other indices may also have full external normal rank but are not claimed.)

## 3. Arbitrary-scale daughter incompatibility

For a fixed finite actual reciprocal stock as above, take one such parent \(v=P_{r,i}\). Its four designated old tetrahedra have outward unit spatial normals \(n_1,\ldots,n_4\), forming an invertible matrix. Replace every old vertex by an arbitrary finite cluster in its shrinking neighborhood on the sphere; cluster sizes and relative displacement scales may vary. Suppose the cluster of \(v\) contains at least two distinct daughter points.

A *transversal lift* of an old tetrahedron means an actual supporting new tetrahedron with one daughter from each of its four distinct parent clusters. Because the four old vertices are affinely independent, the outward unit normals of all such supporting tetrahedra converge uniformly to the old outward unit normal as the maximum cluster radius tends to zero. Indeed their four points converge to the four old facet vertices, whose three differences are independent; every subsequential unit-normal limit must therefore be one of the two old unit normals. The negative orientation is excluded by the strict support gap of at least one other old vertex, all of whose daughters remain near it. The same argument works uniformly over all choices, by compactness, irrespective of cluster sizes.

Let \(p,q\) be two distinct daughters at \(v\), and put \(d=(p-q)/\|p-q\|\). Since the old unit normals form a nonsingular matrix, compactness gives
\[
\gamma=\min_{\|d\|=1}\max_{1\le j\le4}|n_j\cdot d|>0.
\]
For all sufficiently small clustering radii, choose \(j\) with \(|n_j\cdot d|\ge\gamma\). Every transversal supporting tetrahedron lifting old facet \(j\) has unit normal within \(\gamma/2\) of \(n_j\). Thus the sign of its projection on \(p-q\) is fixed and strictly nonzero, independent of the chosen representatives elsewhere. If this sign is positive, \(q\) cannot occur in *any* such lift (the daughter \(p\) strictly beats it in the actual support evaluation); if negative, \(p\) cannot occur in any such lift. This reasoning is valid even when \(\|p-q\|\) has an arbitrarily higher-order dependence on the clustering radius.

More generally, the same projection-sign argument needs only that the outward unit normal of an actual new supporting facet be within \(\gamma/2\) of the corresponding old unit normal. Such a facet can use repeated contacts at one parent, or fewer than four different old parents; we do not require transversal occurrence. For the finite inventory, choose a common positive proximity tolerance small enough for every independent quadruple of old unit normals considered. In the broader near-normal interpretation, a daughter is eligible at direction \(j\) if some actual new supporting facet with outward unit normal within that tolerance of \(n_j\) contains it. The same exclusion holds for any pair of daughters, without any common first-order displacement hypothesis. (For strictly transversal lifts there is a simpler stronger theorem: exactly one new facet per old simplex facet, by the projection lemma cited above.)

## 4. Stronger rank property: every quadruple that contains a lower partner

Assume now the strong lacunarity \(b_{j+1}/b_j\ge128\). For a fixed micro \(i\), call a partner **higher** if \(b_i=a\) is the smaller endpoint; call it **lower** if \(b_i=c\) is the larger endpoint. Discard the nonexistent self-partner as before. We claim that **any four distinct partner normals containing at least one lower partner are independent**. The previous three-high/one-low proof covers the first case. All other cases follow by the same determinant limit, after subtracting \(D_i(w)\) from the last column, so it suffices to verify that the four scalar data \((w,\delta(w))\) do not lie on one quadratic graph. Higher partners have zero residual; lower partners have
\[
\delta(a)=\tfrac12(c-a)^2(a+\sqrt{a(a+2c)}),\quad
w=\tfrac12(2a+c+\sqrt{a(a+2c)}),\quad c=b_i.
\]

**Two higher and two lower.** On \(0<a\le c/128\), \(\delta(a)\) is strictly increasing: its derivative is positive precisely when
\[
(c-a)(1+(a+c)/\sqrt{a(a+2c)})>2(a+\sqrt{a(a+2c)}).
\]
Here the left side is at least \(127c/128\); the right side is less than \(2(c/128+c/7)<c/2\). Also \(w(a)\) is strictly increasing, and all lower \(w\)'s are less than \(3c/5\) whereas each higher \(w\) is at least \(64c\). If a quadratic vanishes at the two higher arguments \(w_1,w_2\), its value at a lower argument is a constant times \((w-w_1)(w-w_2)\). The positive ratio
\(\delta(a)/((w(a)-w_1)(w(a)-w_2))\)
is strictly increasing with \(a\): its numerator increases and its positive denominator decreases. Therefore this ratio cannot agree at two distinct lower arguments.

**Three or four lower.** Write \(x=a/c,\ u=2w/c-1=2x+\sqrt{x^2+2x}>0\) and \(R=\sqrt{u^2+4u+1}\). Solving for \(x\) gives \(x=(2u+1-R)/3\) and
\[
\delta/c^3=f(u)=\tfrac12(1-x)^2(u-x)
=\frac{R^3+u^3-21u^2+21u-1}{54}.
\]
These equalities are direct quadratic rearrangement and expansion. Differentiating the simplified formula yields
\[
f''(u)=\frac{R+(u+2)^2/R+2u-14}{18},\quad
f'''(u)=\frac{(u+2)(2(u+2)^2-9)/R^3+2}{18}.
\]
The quantity \(g(u)=(u+2)(2(u+2)^2-9)/R^3\) has \(g(0)=-2\) and \(g'(u)=27/R^5>0\). Therefore \(f'''(u)>0\) for \(u>0\). Any four distinct lower arguments have strictly positive third divided difference by repeated Rolle's theorem; they cannot lie on a quadratic. This four-low case itself does not require the strengthened lacunarity.

For one higher and three lower, use \(x\le1/128\) to get \(0<u\le 2/128+\sqrt{257}/128<1/6\). On that interval \(1\le R<3/2\), \((u+2)^2<5\), so \(f''<-1/8\); moreover \(f'(u)\le f'(0)=1/2\) and \(0\le f(u)\le u/2\). Normalize \(W=w/c=(1+u)/2\) and \(F(W)=f(2W-1)\). On lower arguments \(1/2<W<7/12\), we have \(F''<-1/2,\ F'\le1,\ F\le1/12\). For three distinct lower arguments \(W_1<W_2<W_3\), the Newton quadratic interpolant \(Q\) therefore satisfies, at any higher argument \(W\ge64\),
\[
Q(W)\le \tfrac1{12}+(W-W_1)
-\tfrac14(W-W_1)(W-W_2)<0.
\]
The first and second divided difference bounds follow from the mean-value theorem (the second divided difference is \(F''(\xi)/2\)). The quadratic cannot take the required zero value at that higher argument. This completes every mixed case.

As in §2, there are finitely many configurations. All their nonzero determinant limits survive a single sufficiently small \(\epsilon\), the subsequent rational approximations, the sufficiently small \(\lambda\), and tiny generic final changes. Thus this is an actual spatial normal-rank property, not just a limiting symbolic obstruction.

## 5. Partial daughter eligibility budget

At a fixed parent micro with \(H\) higher and \(L\) lower partner facets, let there be \(D\) distinct daughters. For each old designated partner facet \(g\), let \(E_g\) be the set of daughters eligible for **some** actual new supporting facet whose outward unit normal is sufficiently close to that old partner facet's unit normal, using the common finite-inventory tolerance of §3. The new facet may have repeated contacts and need not touch all four old parents. Different daughters and different facets may use entirely different actual representatives at other parents. For strictly transversal eligibility alone, the separate projection uniqueness theorem is stronger. The uniform-normal argument of §3 proves that the intersection of the eligibility sets of any four independent old facets contains at most one daughter (two distinct daughters in the intersection would be impossible).

The stronger rank property implies:

* For any three higher and one lower or any two higher and two lower facets, their four eligibility sets have intersection size at most one. With \(h_d,\ell_d\) the number of higher and lower incidences of daughter \(d\),
\[
\sum_d {h_d\choose 2}{\ell_d\choose 2}\le {H\choose2}{L\choose2},\qquad
\sum_d {h_d\choose 3}\ell_d\le {H\choose3}L .
\]
In particular if \(H,L\ge4/\eta\) for \(0<\eta\le1\), at most \(16\eta^{-4}\) daughters can each carry at least \(\eta H\) higher and \(\eta L\) lower incidences, simply by lower-bounding their summands in the first inequality. This number is independent of \(D\).
* Any pair of distinct daughters jointly eligible at even one lower facet can be jointly eligible at no more than three old partner facets in total: otherwise choose a quadruple containing a lower facet, contradicting independence. In particular their joint lower-facet count is at most three. Writing \(e_g=|E_g|\) at each lower facet,
\[
\sum_{g\text{ lower}}{e_g\choose2}\le3{D\choose2}.
\]
For \(L\ge1\), put \(E=\sum_g e_g\). Convexity/Cauchy gives \(E^2/L-E\le3D(D-1)\), hence
\[
\frac{E}{LD}\le
\frac1{2D}+\sqrt{\frac1{4D^2}+\frac{3(D-1)}{LD}}
\le\frac1D+\sqrt{\frac3L}.
\]
Thus for large lower-partner count and a large daughter cluster, a fixed positive fraction of daughters cannot remain eligible on average at all lower external contacts. The obstruction permits arbitrary-order separation and arbitrary adaptive per-facet lifts, not just a common first-order tangent perturbation.

These counts do not constrain an all-higher quadruple by the present determinant argument; its leading residual data vanish. They are a partial-substitution budget, not a general impossibility of a different second-level architecture.

## 6. Limitations

This obstruction concerns **joint near-normal eligibility** at most physical parent micros (and the stronger rank property whenever the indicated high/low partner quadruples exist). It does not imply that no transversal lift of an old designated tetrahedron exists, nor that no partial second-level family can create many new facets. It leaves open replacements that deliberately discard some external incidences, adaptive allocation of daughter subsets, overlapping or nonseparated scales, and constructions not based on this reciprocal grid. It is an explicit incompatibility test for attempts to recursively multiply the complete reciprocal pair-code structure without losing old contact availability.
