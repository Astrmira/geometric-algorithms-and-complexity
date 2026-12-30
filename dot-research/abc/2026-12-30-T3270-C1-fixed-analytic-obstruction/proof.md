# Fixed analytic shared lifts: a compact subanalytic extension of the double-line obstruction

The bounded-degree rational obstruction can also be extended to genuinely nonalgebraic analytic maps on a fixed compact patch. Here the constants may depend on the fixed analytic function space, unlike the degree-uniform rational theorem. The new tool is two applications of compact Łojasiewicz inequalities and uniform finiteness of restricted analytic fibers. No interpolation by arbitrarily truncated Taylor polynomials is assumed.

## 1. Statement and external analytic facts

Let \(U\) be a fixed real linear space of real-analytic functions on a connected open neighborhood of the square \([-6,6]^2\), with \(1\le m=\dim U\le5\). Let \(P\subset[-1,1]^2\) be N distinct rational labels with coordinate bit length at most B. There are constants \(K_U,C_U>0\), depending only on this fixed analytic space and the chosen patch, such that the following holds.

Let \(\mathcal L\) be M distinct actual lines through pairs of labels, with \(r_L=|P\cap L|\). For every requested nonvertical L suppose there exists a nonzero function \(q_L\in U\) having, at at least \(K_U\) distinct actual stock points of L, the two-sided guard signs
\[
             q_L(p)\le0,\qquad q_L(p+h e_y)\ge0,\qquad
             q_L(p-h e_y)\ge0,\qquad e_y=(0,1).
\]
If the common positive guard distance \(h<2^{-C_U(B+1)}\), then
\[
                     \sum_{L\in\mathcal L} r_L
                                 \le C_U(N+M).              \tag{1}
\]
Vertical lines are allowed without guard conditions and contribute at most N. Individual positive guard distances at most h also suffice. The hypothesis \(r_{\min}\to\infty\) absorbs the \(M\) term as before and precludes a superlinear rich-line incidence mass.

In particular, a single real-analytic map from a fixed neighborhood of a compact planar patch into R³ cannot realize all sufficiently large and fine symmetric-guard HS rich-line tables in that patch by true Euclidean balls. No graph-coordinate span or polynomial/rational hypothesis is needed. This statement is **fixed map**, not a uniform bound over arbitrary stock-dependent analytic maps of increasing complexity, and not a theorem about free nonanalytic point placement.

The analytic tools used below are classical:
- Real-analytic functions restricted to compact boxes where they extend analytically to a neighborhood, together with real algebraic relations, are definable in the o-minimal restricted-analytic structure \(\mathbb R_{\rm an}\). See Denef and van den Dries, *p-adic and real subanalytic sets*, Ann. Math. 128 (1988), 79–138, [publisher](https://annals.math.princeton.edu/1988/128-1/p04).
- A fixed definable set has a uniform bound on the number of connected components of its fibers; in particular a uniform bound on every finite fiber's cardinality. See van den Dries and Miller, *Geometric categories and o-minimal structures*, Duke Math. J. 84 (1996), 497–540, [authors' posted version](https://people.math.osu.edu/miller.1987/newg.pdf), §4.4 (see also §2 for \(\mathbb R_{\rm an}\)). For a fixed real-analytic function family in one interval, each fiber that is not identically zero on that interval has finitely many zeros, as it extends to a neighborhood of the interval. Therefore such finite zero counts are uniformly bounded.
- For a continuous subanalytic nonnegative function f on a compact subanalytic domain D with nonempty zero set Z, there exist positive c,a with \(\operatorname{dist}(x,Z)\le c f(x)^a\) on D. This follows from Bierstone and Milman, *Semianalytic and subanalytic sets*, Publ. Math. IHÉS 67 (1988), 5–42, [Theorem 6.4 and Remark 6.5](https://www.numdam.org/item/10.1007/BF02699126.pdf). The distance function has compact subanalytic graph on D. If Z is empty instead, continuity and compactness give a positive lower bound on f.

All the parameter and pin domains in the applications below are fixed compact boxes or products with a Euclidean unit sphere, and all functions extend analytically to the relevant box neighborhoods. Thus these facts apply with fixed constants. In particular the use of a power rate is justified specifically by restricted analytic/subanalytic geometry, not by arbitrary o-minimality alone.

## 2. A fixed nonzero analytic minor in the dual line chart

Fix one basis \(u_1,\dots,u_m\) of U, and work first in the bounded-slope chart \(L:y=sx+t\) with \(|s|\le1,\ |t|\le2\). Put \(I=[-1,1]\). For every parameter (s,t) the map
\[
 T(s,t)q=\big(q(x,sx+t),\,q_y(x,sx+t)\big)_{x\in I}
\]
is a linear map into a function space. We claim there are m particular scalar evaluation rows, each of type evaluation or normal derivative at a fixed x∈I, whose determinant in the fixed basis is a nonzero real-analytic function \(F(s,t)\) on a connected open rectangle extending the entire parameter box.

Here is the proof, adapting the polynomial six-jet argument. Suppose that \(T(s,t)\) has rank less than m for every \((s,t)\) in the interior of this chart. Let r be its maximum rank there, a finite integer. If r≥1, choose r independent evaluation rows and r pivot columns at a parameter where rank r occurs, with a nonzero r×r determinant. Such finite rows exist because the rank of the collection of scalar rows is r. On a small neighborhood of this parameter the determinant stays nonzero and (by maximality) the whole collection has rank r. Solve their kernel by choosing one free coefficient equal to one, other free coefficients zero, and analytic pivot coefficients. This solves all evaluation rows, not merely the chosen rows, because the full row rank is r. If r=0 simply choose a nonzero constant basis coefficient vector. Thus we obtain a nonzero analytic family \(q(s,t)\in U\) such that \(q(s,t;x,sx+t)=q_y(s,t;x,sx+t)=0\) for all x∈I throughout a parameter neighborhood.

In moving coordinates \(Y=y-sx-t\), the Taylor coefficients of \(q(s,t;x,Y+sx+t)\) in Y are analytic in (s,t,x) near the real line interval. The first two coefficients vanish identically. There is a first finite exponent \(a\ge2\) whose coefficient is not identically zero on the product of the parameter neighborhood and interior of I, because otherwise this analytic q would be identically zero on an open region, hence everywhere in the connected original domain: impossible for its nonzero coefficient vector in an independent basis. Shrinking to a local product neighborhood if necessary, factor
\[
                    q(s,t;x,y)=(y-sx-t)^a v(s,t;x,y)
\]
with v analytic, and choose a parameter for which \(v\) is not identically zero along an open portion of the line. This uses analytic Taylor division by a coordinate, not polynomial factorization.

As in the earlier exact polynomial lemma, differentiate at this parameter, at fixed x,y. Put \(\ell=y-sx-t\). The six functions \(q,q_s,q_t,q_{ss},q_{st},q_{tt}\) all lie in U. Their successive leading orders along \(\ell=0\) are \(\ell^a v\); \(-a\ell^{a-1}v\) times x and 1; and \(a(a-1)\ell^{a-2}v\) times x²,x,1. A linear dependence, divided by the smallest power of \(\ell\) and restricted to the line, would make a quadratic polynomial times a non-identically-zero analytic function in x vanish on an open interval. All second derivative coefficients are therefore zero. Repeat for the first derivatives and then q. This proves six linear independence, contradicting \(m\le5\).

Consequently full rank m occurs at some parameter in the interior. Choose m scalar rows independent there. Their determinant F, with the fixed evaluation x positions, is analytic on a neighborhood of the entire parameter box, because the stock functions are analytic on the stated larger square. It is nonzero as an analytic function. This F vanishes at every parameter where there is a nonzero q∈U satisfying both exact zero restrictions along I.

The same argument in interchanged coordinates supplies a possibly different fixed nonzero analytic minor \(F^\perp(s,t)\) for the steep-line chart \(x=sy+t\), using q and the transverse derivative \(q_x\) along y∈I.

## 3. From many separated two-sided guards to a nearby exact double-line kernel

Normalize the coefficient vector of every nonzero q_L in the fixed basis to Euclidean norm one, preserving the signs. On the relevant compact neighborhood its derivatives of any fixed finite order are uniformly bounded in terms of the fixed U. The same two-sided Taylor argument as in the polynomial theorem gives
\[
                 |q_L(p)|\le C_U h^2,\qquad
                 |(q_L)_y(p)|\le C_U h                 \tag{2}
\]
at every pinned label, with a smaller positive distance only strengthening the bound.

For the first chart, parameters are \(\theta=(\alpha,s,t)\in S^{m-1}\times[-1,1]\times[-2,2]\), where \(q_\alpha=\sum\alpha_i u_i\). Consider the real-analytic family on the fixed x interval,
\[
  H_\theta(x)=q_\alpha(x,sx+t)^2+
                              (q_\alpha)_y(x,sx+t)^2.
\]
By the restricted-analytic uniform finite-fiber property, there is a fixed integer k such that unless \(H_\theta\) is identically zero on I, it has at most k distinct zeros there (including endpoints). Set l=k+1. If a line has at least l pinned labels, take l of their x coordinates \(x_1,\dots,x_l\). They are distinct and their minimum separation is at least \(\rho=2^{-O(B+1)}\), since they are B-bit rationals.

On the fixed compact domain
\[
   D_1=S^{m-1}\times[-1,1]\times[-2,2]\times I^l
\]
consider the nonnegative analytic residual \(g(\theta,x_1,\dots,x_l)=\sum_{j=1}^l H_\theta(x_j)\). By (2) it is at most \(C_U h^2\) at the actual tuple. If its compact zero set \(Z_1\) is empty, for sufficiently small h there can be no such actual tuple. Otherwise apply the compact Łojasiewicz distance bound: the actual tuple is within \(C_U h^{a_1}\), for a fixed \(a_1>0\), of an exact zero tuple \((\theta',x'_1,\dots,x'_l)\) in \(D_1\). The power exponent includes the square in the residual. Choose the coefficient of B in the exponential h threshold sufficiently large so that this distance is <ρ/3. The exact pins remain distinct. Thus \(H_{\theta'}\) has l distinct exact zeros in I and must vanish identically there. Its coefficient vector \(\alpha'\) still has norm one, so defines a nonzero function in U. In particular, the first-chart determinant at \((s',t')\) is zero. As F is Lipschitz on its compact parameter box,
\[
                     |F(s,t)|\le C_U h^{a_1}.            \tag{3}
\]

For the steep-line chart \(x=sy+t\), \(|s|<1\), use the same residual with \(q(x,y),(q)_y(x,y)\) evaluated at \((sy+t,y)\), because the actual guards are still vertical. Compactness, uniform finiteness and the first tuple Łojasiewicz argument again give a nearby exact restriction kernel with \(q\equiv0,q_y\equiv0\) on the exact line parameterized by y. The guard direction is tangent only to a vertical line \(s'=0\). Our original line is nonvertical, so its rational \(s\ne0\) has magnitude at least \(2^{-O(B+1)}\), and the exact tuple proximity can be chosen smaller than half this bound by the same h threshold. Consequently \(s'\ne0\). Differentiating the exact first restriction in its y parameter gives
\[
                           s' q_x+q_y=0 ,
\]
so \(q_x\equiv0\) also. This is an exact kernel of the transverse-derivative map defining \(F^\perp\). The same argument gives the bound (3) for \(F^\perp\), with possibly different constants and exponent. This handles arbitrarily steep actual rational lines without replacing vertical guards by horizontal guards, and without silently treating an exactly vertical line as a transverse-guard condition.

## 4. A second compact tuple argument gives the line incidence charge

Consider the first chart and its fixed nonzero F. For any original planar p∈[-1,1]² define the one-variable analytic function on the fixed s interval
\[
                          J_p(s)=F(s,y_p-sx_p).
\]
Again uniform finite-fiber counts give an integer k' bounding the number of distinct zeros of every non-identically-zero \(J_p\). The exceptional stock parameter set
\[
                  E=\{p\in[-1,1]^2:J_p\equiv0\text{ on }I\}
\]
is finite. To see this without an algebraic degree assumption, suppose instead there were a countably infinite list of distinct exceptional p_i. For each fixed s outside the countably many pairwise line-crossing parameters, the values \(y_i-sx_i\) are distinct. They all lie in [-2,2], and the analytic function \(t\mapsto F(s,t)\) has infinitely many zeros there; since it is analytic on an open neighborhood even at the endpoints, it is identically zero on the interval. Such s are dense in the chart. By continuity F would vanish on the whole parameter rectangle, contradicting its nonzero analytic minor. Thus E really consists of finitely many points (and is compact as an intersection of closed zero conditions).

Suppose p lies on at least k'+1 requested lines in this chart. Their distinct slopes \(s_1,\dots,s_{k'+1}\) are rational of \(O(B+1)\) bits, since each line is determined by two rational labels. Hence they have mutual spacing at least \(2^{-O(B+1)}\). Each actual point has \(|J_p(s_j)|\le C_U h^{a_1}\) by (3). On the fixed compact second-tuple domain \(D_2=[-1,1]^2\times I^{k'+1}\) apply the same compact distance inequality to the residual \(\sum_j J_p(s_j)^2\). If its zero set is empty, these tuples are impossible for sufficiently small h. Otherwise there is an exact zero tuple \((p',s'_1,\dots,s'_{k'+1})\) within \(C_U h^{a_2}\) for some fixed positive \(a_2\). Decrease h's bit-linear upper threshold so that the exact slope labels are still distinct. Then \(J_{p'}\) has k'+1 distinct zeros and must vanish identically, i.e. \(p'\in E\).

We have shown that every stock p with more than k' requested incidences lies within \(C_U h^{a_2}\) of the finite exceptional set E. The minimum distance between distinct actual B-bit stock labels is at least \(2^{-O(B+1)}\), so by a sufficiently fine h threshold there is at most one such stock point in the small neighborhood of each point of E. This yields at most
\[
                               k'N+|E|M
\]
incidences in this chart. Importantly E can consist of irrational points arbitrarily close to rational labels; no Diophantine lower distance to irrational points is needed, only rational-to-rational separation.

Apply the same argument to \(F^\perp\) in interchanged coordinates for the steep chart, with its own finite zero bound and exceptional set. Assign slopes of magnitude \(\le1\) to the first chart, all steeper nonvertical lines to the second; no overlap is required. Add at most N incidences of vertical lines. Taking all the finitely many fixed constants appropriately gives (1) with \(K_U\) at least the larger first-tuple pin count and \(C_U\) large enough for both incidence charges and all smallness comparisons. This is an actual finite bit-linear h criterion, not just a pointwise subsequential compactness statement.

## 5. True balls and scope

For any one fixed real-analytic map \(\Phi:\mathbb R^2\to\mathbb R^3\) defined on a neighborhood of the indicated patch, its actual Euclidean ball powers belong to the fixed analytic linear space
\[
                         U=\operatorname{span}
           \{1,\Phi_1,\Phi_2,\Phi_3,\|\Phi\|^2\}
\]
of dimension at most five. A strict finite hit/miss ball test makes its power a nonzero function. Thus the theorem applies directly. The patch scale can be changed by any fixed affine input translation/scaling inside the analytic domain, before placing the fine rich-line stock, with rational scaling if rational stock coordinates are desired. No preservation of the input affine coordinates by \(\Phi\) is assumed.

The symmetrically guarded rich-line stocks of the earlier packet have minimum original line size tending to infinity and superlinear incidence mass; after a fixed rational affine normalization of the input to this compact patch they retain B=O(k) bits. For each fixed analytic map, use the double guard \(h=2^{-C'_\Phi k}\) with sufficiently large coefficient. This contradicts (1). The quantitative multiplier is map-dependent. The earlier bounded-degree rational theorem is stronger in its degree-uniform/external-map quantifiers, including maps with changing poles; this analytic extension instead reaches fixed genuinely transcendental analytic maps, even maps not preserving x,y. Neither result covers arbitrary varying analytic maps or arbitrary free nonanalytic placements. Nor does the present proof apply to the original one-sided singleton-prefix strip table, because (2) uses both sides.

A genuine reason not to extend the bit-linear power argument to an arbitrary smooth map is the flat germ \(e^{-1/u^2}\) extended by zero at u=0. Its positive value at \(u=2^{-B}\) is smaller than any fixed positive power in \(2^{-B}\); the compact distance-to-zero bound with a fixed positive power fails. We do not infer from this obstruction to the analytic proof that any specific smooth map realizes the forbidden rich-line table.

## Symbolic and exact analytic controls

The replay uses the genuinely nonrational analytic circular-cylinder map \(\Phi(x,y)=(\cos x,\sin x,y)\). Its five-dimensional function space is \(\operatorname{span}(1,\cos x,\sin x,y,y^2)\). A first-chart restriction determinant using q at x=-1,0,1 and q_y at x=0,1 equals (up to sign) \(4s\sin(1)(1-\cos(1))\); the swapped-chart determinant using two transverse derivative and three evaluation rows factors a nonzero constant times \(\sin(2s)\). The replay computes exact rational Taylor brackets for the trigonometric factors, 15 direct first-chart matrix determinant intervals and five swapped-chart slope-factor controls, including slopes \(2^{-80}\), \(2^{-180}\). It verifies 12 nonzero first-chart determinant checks and 20 orientation/factor checks. The analytic weighted space \(e^{x+y}\operatorname{span}(x^2,xy,y^2,x,2y-1)\) has exact double-line condition \(t(t-1)=0\) for nonvertical lines (because the nonzero analytic weight does not alter double vanishing); 33 exact coefficient/dual-fiber checks give its two exceptional stock points (0,0),(0,1). Three actual axis-center physical-ball banks on the nonrational circular cylinder use exact \(\cos^2x+\sin^2x=1\) to verify 1,575 strict base/guard/off-line power signs at distances \(2^{-40},2^{-120},2^{-240}\), with no floating transcendental evaluations. Nine integer exponent controls illustrate the flat smooth germ's faster-than-bit-linear decay. These examples audit the analytic/chart/physical distinctions; the general constants arise from the cited compact distance and uniform finiteness theorems, not numerical estimates of them.
