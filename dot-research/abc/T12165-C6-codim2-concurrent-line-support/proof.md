# C6: Local codimension-two line-support rigidity

This theorem directly concerns physical exposed faces of a smooth feature surface. It complements, rather than replaces, the C2 analytic dimension theorem T12100 for an open m-parameter family of double hyperplanes.

## 1. Three strict concurrent lines require dimension at least five

Let Φ:U→R^D be C¹ on an open neighborhood U⊂R² of p, with rank dΦ_p=2. Suppose three different lines L_1,L_2,L_3 through p have affine supporting functions

f_i(q)=n_i·(Φ(q)−Φ(p)),

nonnegative throughout a common neighborhood of p. Assume there are q_j∈L_j in that neighborhood with f_j(q_j)=0 and f_i(q_j)>0 for i≠j. Then D≥5.

Proof: Since each f_i has a local minimum at p, dΦ_pᵀ n_i=0. The 3 by 3 real matrix M with entries f_i(q_j) consequently has rank at most D−2. But its diagonal is zero and all six off-diagonals are strictly positive. Its determinant is M₁₂M₂₃M₃₁+M₁₃M₂₁M₃₂>0, hence its rank is three. Thus D−2≥3.

The three hypotheses hold if each line has a local strict exposed face, meaning its support function vanishes on that line portion and is positive at every point off it. D=5 attains this for *all* lines, using the usual quadratic Veronese map (x,y)↦(x,y,x²,xy,y²); the affine support polynomial (a x+b y+c)² is available, and rank two follows from the first two coordinates. This is a statement about exposed faces, not their being facets: a Veronese image of a line is at most two-dimensional.

This is independent of degree or analyticity, and already prohibits only three concurrent strict supporting lines in R⁴. It does not prohibit a discrete HJ stock whose points on opposite sides are finite and whose faces have no common smooth tangent to a supporting surface.

## 2. Sharp concurrent bound for nonstrict polynomial supports

Let Φ:U→R⁴ be polynomial of degree at most d≥2, rank dΦ_p=2, with 1 and its four coordinate polynomials linearly independent. Fix a common open disk B⊂U centered at p. A line through p is called supported if a nonzero affine function of Φ is nonnegative on B and zero on a nontrivial segment of the line within B. Other zeros are allowed.

Then at most 2 floor(d/2) different line directions through p can be supported. This bound is sharp for every d≥2.

Indeed, all candidate normals belong to the same two-dimensional Euclidean normal space (the gradient at p vanishes). The cone K of such normals giving a nonnegative function on B is closed, convex, and pointed: both n and −n in K would imply n·(Φ(q)−Φ(p)) identically zero on B, contradicting the affine independence if n≠0. Consequently K is zero, a ray, or the nonnegative span of two extreme rays; these are the elementary closed pointed cone possibilities in a two-dimensional space. Fix nonzero corresponding extreme support polynomials f and g, omitting absent rays.

If h=af+bg with a,b≥0 is zero along a line segment, every term with positive coefficient is zero there by nonnegativity. Thus all supported lines occur among line zeros of at most two fixed nonzero polynomials. For a nonzero polynomial nonnegative in B, a line on which it vanishes along a nontrivial segment is an exact linear factor over R. The multiplicity of this factor is even: in local coordinates line y=0, write f=y^r u, where u(x,0) is not identically zero. Choose a point of that line segment with u(x,0)≠0; an odd r would force opposite signs in every small two-sided neighborhood in B. Therefore each distinct line requires degree at least two, and the number from each extreme ray is at most floor(d/2). Distinct lines have relatively prime linear factors, so this degree count holds simultaneously.

For sharpness put p=0, r=floor(d/2), and choose 2r pairwise nonproportional real homogeneous linear forms ℓ_j. Set
Φ(x,y)=(x,y, product_(j=1..r) ℓ_j², product_(j=r+1..2r) ℓ_j²).
The two products are nonnegative independent polynomials, and together with 1,x,y linearly independent (their homogeneous degree is 2r≥2 and their zero-direction sets differ). Rank at p is two. The last two coordinate supports realize all 2r directions. When r>1 these support zero sets are unions of lines; the result is sharp for the nonstrict statement only. For strict line faces, §1 gives at most two, attained by (x,y,x²,y²).

The same cone proof works for analytic nondegenerate Φ (with no numerical degree bound): each nonzero analytic extreme polynomial/function has finite vanishing order at p, and its first nonzero homogeneous Taylor polynomial vanishes on every supported line direction. Such a homogeneous binary polynomial has only finitely many projective direction zeros.

## 3. Sharp polynomial pencil bound for double contact without a common sign condition

We isolate a different analytic fact, since an analytic support may be local near different portions of different lines, without all functions being nonnegative on the same disk. Let V be a two-dimensional real space of independent analytic germs at p∈R², both vanishing to order≥2. A line direction is double-contacting if some nonzero f∈V vanishes, together with both first derivatives, on a line segment through p. There are only finitely many double-contacting directions.

Take a basis of V with vanishing orders m≤n. If the orders agree and the leading homogeneous forms are proportional, subtract a suitable multiple to increase the order of the second basis element. Thus either m<n, or m=n with independent leading forms F,G.

If m<n, every combination other than a multiple of the second basis element has leading form proportional to F; the exceptional combinations have leading form proportional to G. A double-contacting line must divide the leading form to at least second multiplicity (take local coordinates with line y=0, or use vanishing of leading form and its first derivatives along it). Hence at most floor(m/2)+floor(n/2) directions.

If m=n with independent leading forms, a double-contacting line is a repeated linear factor of some homogeneous combination aF+bG, and therefore a zero line of the Jacobian polynomial

J=F_x G_y−F_y G_x,

of degree 2m−2. This J is nonzero: by Euler's homogeneous identity, in the chart y=1 it is m(F'(x,1)G(x,1)−F(x,1)G'(x,1)); identically zero would make the rational function F/G constant and F,G proportional. Thus at most 2m−2 distinct projective line directions, including a possible vertical one. The argument uses the homogeneous polynomial itself, not its degree after choosing a chart.

In particular for a polynomial normal pencil of maximum degree d≥2 the double-contact directions number at most 2d−2, even without a common sign condition. This last value is sharp for abstract double contact: take d−1 real numbers a_i separated by, say, 4, and choose small ε>0. Put G(s)=prod_i(s−a_i), F(s)=sG(s)+ε sum_i G(s)/(s−a_i), and homogenize F,G both to degree d. These are independent homogeneous forms (G has one factor y from homogenization). The rational function R(s)=F(s)/G(s)=s+ε sum_i 1/(s−a_i) has derivative 1−ε sum_i 1/(s−a_i)². On each side of every pole, the derivative is negative sufficiently close to the pole and positive at distance 1 for sufficiently small ε. These give 2(d−1) disjoint open intervals containing derivative roots; its numerator has degree at most 2d−2, so all roots are distinct and account for the full count. At each root s, the polynomial F−R(s)G has a repeated factor s'−s, since G(s)≠0 and both its value and derivative vanish there. Homogenization gives the corresponding double line factor. No claim of nonnegativity for these sharp pencil examples is made.

## 4. Open line family and scope

For an analytic immersion Φ:R²→R⁴ with affine-independent coordinates, even if each line in an open family of lines only has a supporting neighborhood around some nonempty portion of that line, it is impossible on a common convex domain. For each supporting affine function f, both f and its first source derivatives vanish along a nonempty interval of the line by local nonnegativity; one-variable analytic continuation along the convex domain extends these identities to its entire intersection with the domain. Choose a point p on one line in the open family; now an open parameter interval of distinct lines through p would give double-contact in the same two-dimensional normal pencil. This contradicts §3. If the normals are assumed all globally supporting in a common disk, §2 already supplies a simpler proof.

There is also a direct connection to T12100: its general dimension lemma says any finite-dimensional analytic linear system containing a nonzero double-contact function for every line in an open two-parameter family has dimension at least 6. The affine-support system of a 4D feature map has dimension at most 5, so that lemma rules out the whole open family without an immersion hypothesis. Our §§1–3 give independent local, sharply finite concurrent-direction results absent from that global parameter argument.
