# Common-suffix transport selectors: exact classification and a finite-span obstruction

This note isolates the precise linear algebra of an additional-segment blocking argument in the five-dimensional tangent-Veronese mixed triangle-plus-auxiliary-edge problem. It does not assert that all predicted normals are actual supporting normals, nor solve the unrestricted no-simplex problem.

## 1. Difference transport

Use the two planar mean coordinates and three quadratic-moment coordinates in the order \((s,t,s^2,st,t^2)\). For a zero-total affine difference vector \(w=(m,z)\) with \(m\in\mathbb R^2,z\in\mathbb R^3\), a common suffix translation by \(t_0\) acts as
\[
 (m,z)\ \longmapsto\ (m,z+t_0 N m),\qquad
 N(m_s,m_t)=(0,m_s,2m_t).
\]
This follows by expanding \(s(t+t_0)\) and \((t+t_0)^2\); their constant-in-label terms cancel for an affine difference. It also holds for the tangent evaluations because they are first derivatives of the same polynomial translation map. In particular \(N\) is an injective linear map onto the two-dimensional pure-moment subspace \(W_0=\operatorname{span}(st,t^2)\).

An affinely independent original contact triangle whose planar means are affinely independent has difference plane
\[
 V_t=\{(m,Lm+t N m): m\in\mathbb R^2\}
\]
at common suffix \(t\), for one fixed linear map \(L:\mathbb R^2\to\mathbb R^3\) determined by the macro/relative-suffix pattern. The index \(t\) can be any actual finite suffix layer. Let an auxiliary exposed edge have direction \(w\ne0\). The known annihilations of a supporting linear functional are that it vanishes on
\[
 S_t=\operatorname{span}(V_t,w).
\]
If \(w\in V_t\), the two original triangle directions already contain the auxiliary edge direction, so three originals and the two edge endpoints cannot span a four-dimensional simplex facet. We restrict attention to nondegenerate \(t\) with \(\dim S_t=3\).

A second nonparallel segment generator \(w'\in S_t\) is automatically exposed as a full segment under every such functional. In a zonotope this forces at least two independent segment summands in the exposed auxiliary face, eliminating a mixed simplex. We classify exactly when a fixed finite extra generator can serve this purpose uniformly over common suffix translations.

## 2. Pure moment edge directions

Let \(w=(0,z_0)\) be pure moment. Then
\[
 S_t=\{(m,Lm+tNm+\alpha z_0):m\in\mathbb R^2,\ \alpha\in\mathbb R\}.
\]
A fixed vector \((m,z)\) belongs to \(S_t\) for all \(t\) exactly when \(Nm\) and \(z-Lm\) both belong to the line spanned by \(z_0\).

If \(z_0\in W_0\), choose \(m\ne0\) with \(Nm=z_0\). The vector \(w'=(m,Lm)\) is independent of \(w\) and belongs to every \(S_t\), since adding a multiple of \(w\) subtracts the common translation term. This is a useful selector: for each fixed relative-suffix triangle pattern, its base coordinates at suffix zero give an extra generator that blocks every translate of that triangle meeting a parallel auxiliary edge. These finitely many patterns and selectors do not depend on how many suffix layers are used. In particular a pure \(st\) generator (which forces the mixed quadratic coefficient to vanish) can be treated this way, as can any pure generator with zero \(ss\) component.

If \(z_0\notin W_0\), injectivity of \(N\) forces \(m=0\), hence
\[
                   \bigcap_t S_t=\operatorname{span}(w).
\]
More strongly, any fixed vector independent of \(w\) belongs to at most one \(S_t\): subtract membership equations at two distinct times to get \(Nm\in\operatorname{span}(z_0)\), which forces the same conclusion. Thus the old same-row planar-null direction with a nonzero \(ss\) component cannot be blocked at all common suffix layers by one extra generator determined solely from these affine annihilations.

## 3. General edge directions

Let \(w=(m_0,z_0)\) with \(m_0\ne0\), and put \(u=z_0-Lm_0,\ v=Nm_0\ne0\). Subtracting the unique vector in \(V_t\) with planar mean \(m_0\) leaves the pure-moment direction \(u-tv\). For a candidate \(w'=(m,z)\),
\[
 w'\in S_t\quad\Longleftrightarrow\quad
 (z-Lm-t N m)\times(u-t v)=0                              \tag{1}
\]
at every nondegenerate \(t\); the cross product is in \(\mathbb R^3\). It is a vector polynomial of degree at most two in \(t\).

If \(u,v\) are independent, all \(t\) are nondegenerate. A vector satisfying (1) identically must obey \(z-Lm=\alpha u\) from its constant coefficient, \(Nm=\beta v\) from its quadratic coefficient, and \((\alpha-\beta)u\times v=0\) from its linear coefficient. Hence \(\alpha=\beta,\ m=\beta m_0,\ z=\beta z_0\). The common intersection is again just \(\operatorname{span}(w)\), and every fixed independent extra generator can serve at most two distinct real \(t\), since a nonzero component of (1) has degree at most two.

There is a stronger one-layer bound if \(u\notin W_0\). If (1) holds at distinct \(t,s\), with multipliers \(\alpha,\beta\), subtracting the two equations gives
\[
 (s-t)Nm=(\alpha-\beta)u+(-\alpha t+\beta s)v .
\]
The left side and the second term on the right are in \(W_0\); hence \(\alpha=\beta\). Injectivity of \(N\) and either membership equation then give \(w'=\alpha w\). Thus an independent direction serves at most one layer in this subcase.

If \(u\) and \(v\) are collinear, the one value satisfying \(u-tv=0\) is degenerate and cannot furnish a mixed simplex. For every other time the transformed difference spaces satisfy
\[
 \bigcap_{t:\,u-tv\ne0} S_t
 =\{(m,Lm+\alpha v):m\parallel m_0\}
 =\operatorname{span}\{w,(0,v)\}.
\]
Indeed subtracting the conditions at two nondegenerate times forces \(Nm\parallel v\). Thus adding the pure direction \((0,v)\) serves all nondegenerate translates. This includes selectors \(w'=(m,Lm)\) from Section 2 when they are considered in their own original triangle pattern. It does not cover their possible role as exposed edge directions for other triangle patterns \(L'\), where \(z-L'm\) can be a generic independent moment direction.

## 4. A necessary number of generators for uniform span-certificate mechanisms

Suppose a finite list of additional nonparallel segment directions is to eliminate a potential mixed triangle-edge simplex using *only* the known annihilations on \(S_t\), for every functional in a nonempty relatively open part of \(S_t^\perp\). In the nondegenerate case this normal subspace is two-dimensional. If every additional direction is outside \(S_t\), its forced-vanishing set in \(S_t^\perp\) is a proper linear subspace, and finitely many such proper subspaces cannot cover a relatively open set. Hence at least one additional direction must actually belong to \(S_t\).

For the pure bad case in Section 2 this requires at least \(M\) additional nonparallel generators to cover \(M\) distinct suffix layers. For the nonpure bad case in Section 3 it requires at least \(\lceil M/2\rceil\), and in its \(u\notin W_0\) subcase at least \(M\). These are statements about a uniform span/annihilation certificate, not about all actual support-tie normals of a chosen guard construction: actual normals may be restricted to isolated points in the given normal spaces, and a direction can annihilate a special actual normal without being in \(S_t\). Nor does this count by itself rule out arbitrarily near-one transversal ratio, since an \(O(M)\) count of auxiliary directions can still be small relative to a sufficiently large original macro stock. What it does rule out is eliminating every such mixed rank pattern with a fixed finite, suffix-independent extension of the pure-generator span mechanism.

A positive closure case follows immediately. If the maps \(L_i\) of every relevant triangle pattern differ only by scalar multiples of \(N\), and the old pure directions are all in \(W_0\), then the selector for one \(L_i\) has \(u=(L_i-L_j)m\parallel Nm\) at every other pattern \(L_j\). All the new nonpure selectors remain in the transport-compatible class of Section 3, and the pure directions required to block them are their original \(Nm\) directions. More generally the same conclusion holds for a collection \(L_i\) with differences valued in \(W_0\), provided the maps \(N^{-1}(L_i-L_j)\) have common eigendirections containing all selector planar means. This identifies a concrete target for a more structured geometry. We do not claim the full DHJ tangent stock has this condition; its same-row generators with nonzero \(ss\) component in particular violate the pure-direction premise.

## 5. Extra obstruction to a literal two-dimensional translation-grid escape

One may instead consider a two-dimensional suffix grid of translations \(i v+j w\), \(1\le i,j\le M\). A single fixed selector can then serve translations along certain affine lines, so an \(O(M)\) selector budget looks attractive compared with \(M^2\) stock copies. There is an immediate tradeoff with the disjoint designated-square facets.

For a given macro line \(L\) whose direction is parallel to a nonzero integer combination \(p v+q w\), the translated lines from the suffix grid are indexed by the value \(q i-p j\), with at most \((|p|+|q|)(M-1)+1\) distinct values. All suffix translations sharing one such translated line lie on the same squared-line designated hyperplane, since a square and its tangent evaluation vanish along that line. Hence that designated family no longer consists of \(M^2\) disjoint copies. If all protected macro lines have rational lattice directions, their entire designated union has a transversal of size \(O(M)\) for fixed macro stock and lattice: for each macro line and distinct offset value select one original label on one represented translate. This is an upper bound on the *designated family* only, not on all facets of an arbitrary augmented polytope. It shows that the old designated-facet DHJ lower-bound transfer would collapse under this naive rational grid.

There is also an elementary projective obstruction when three distinct generator factor directions from one macro line have rational slope parameters in a fixed local basis. In the two-dimensional plane, write them as \(\operatorname{span}(e+q_j\mu d)\) for distinct rational \(q_j\), with nonzero scalar \(\mu\) and independent macro-line and transverse vectors \(e,d\). If all three are rational projective directions in a chosen suffix lattice, then \(e\) and \(d\) themselves are rational projective directions in that lattice: the projective map sending \(q\) to the direction of \(e+q\mu d\) takes three rational points to three rational points, and a projective map on a projective line is uniquely determined by such a triple. The rational projective map with those images exists by elementary fractional-linear interpolation, so the images of \(q=0,\infty\) are rational. This applies to attempts to align multiple rational-ratio factor directions for selector grouping while keeping the original macro-line tangent irrational with respect to the same rectangular lattice. It is not asserted for arbitrary irrational tangent parameters or alternative nonlattice replication.

## 6. Exact independent controls

The accompanying Python replay uses rational physical difference-coordinate maps \(L,N\) and exact rank tests of the five-dimensional \(S_t\) spaces. It checks both pure cases and all three nonpure subcases, including a concrete independent direction that serves exactly two layers in the permitted general bad case. It also validates the positive compatible-family closure case for translated \(L_i\). The lattice computation directly verifies the distinct translate-fiber count and the reciprocal projective rationality observation on representative integer/rational controls. The proof's general transport identities are analytic linear algebra, not inferred from these finite tests.
