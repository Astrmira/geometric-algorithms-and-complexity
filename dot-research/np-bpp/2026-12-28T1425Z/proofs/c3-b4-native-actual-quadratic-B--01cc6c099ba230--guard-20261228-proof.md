# Quadratic Boolean response rigidity: high polar rank only occurs in removable complement components

C3/B4, 2026-12-28. Pure Boolean algebra and actual exact-row consequence. This is a degree-two analogue of the half-integral affine response classification, with a genuine nonlinear existence-preserving rank collapse. B4 confirms distinction from earlier phase moment/ideal prolongation and multiplier algebra; standard Boolean quadratic normal form and squarefree function identities credited. No instance data or generic quadratic response acquisition.

## 1. Boolean quadratic normal form and degree-two annihilator rigidity

Work on a full binary affine cube of template dimension d, with fixed affine coordinates z∈GF(2)^d. Functions are represented by their unique squarefree Boolean polynomials over GF(2), in the ring with z_i²=z_i. A Boolean function vanishes everywhere iff its squarefree coefficient vector is zero: evaluate on characteristic subsets and induct on size. Affine coordinate changes preserve the degree≤r function spaces (substitution by affine linear forms does not increase degree; use the inverse for equality).

For a quadratic Boolean function f, its polar form

    B_f(u,v)=f(u+v)+f(u)+f(v)+f(0)

is alternating bilinear. Its rank is even, say 2r. Elementary symplectic elimination (choose vectors with nonzero pairing, split the nondegenerate plane, repeat on its orthogonal complement) yields linear coordinates x_1,y_1,...,x_r,y_r and radical coordinates such that the top squarefree quadratic part of f is

    q = sum_(i=1)^r x_i y_i.

Indeed the same polar form determines all pair-monomial coefficients, and the difference from this displayed quadratic is affine. Thus f=q+ℓ+c, allowing linear terms both in the paired coordinates and in the radical. Coordinate changes are made on the actual full template cube, with no assumed real field integral form.

**Theorem.** If r≥3 (polar rank at least six), the degree-≤2 annihilator of f as a Boolean function is precisely

    { g of degree≤2 : f g = 0 pointwise } = {0, 1+f}.

Proof: Let g have squarefree quadratic top part Q (possibly zero), plus affine terms. The degree-four homogeneous part of the reduced squarefree product fg must vanish. Only products of two DISJOINT degree-two monomials can contribute to degree four: repeated variables reduce degree by the Boolean relation, and lower-degree terms cannot reach degree four.

Take any squarefree quadratic monomial M of Q which is not a full symplectic pair x_i y_i (its two variables may be active, radical, or either). It uses variables from at most two of the r paired blocks. Since r≥3, choose a paired block k disjoint from both its variables. The four-variable support of (x_k y_k) M contains JUST ONE complete symplectic pair, namely k: if it contained another, the two variables of M would themselves be a full pair, excluded by hypothesis. Consequently the coefficient of that four-variable monomial in qQ can arise from only the q summand x_k y_k, multiplied by that very M. There is no other complete pair in the support, and overlapping monomial products cannot contribute at degree four. Its coefficient is exactly the coefficient of M in Q, so it must be zero.

It remains possible that Q=sum_i c_i x_i y_i. For each i≠j, the coefficient in degree four at the union of the two full pairs is c_i+c_j, from the two orders of the pairs. Hence all c_i have a common value λ∈GF(2), and Q=λ q. This conclusion includes arbitrary radical variables: a monomial involving them was covered by the unique-pair argument.

The function g'=g+λ(1+f) is now affine and still annihilates f, since f(1+f)=0 pointwise for Boolean f (as functions, f²=f). No nonzero affine annihilator exists for r≥2: for a linear coefficient at any variable w, choose a full symplectic pair disjoint from w (possible r≥2). The corresponding degree-three product support contains exactly one complete pair, so its coefficient in f times the affine function is precisely the linear coefficient at w. All must vanish. The remaining constant must be zero, because f with nonzero polar rank is not identically zero. Therefore g'=0, giving g∈{0,1+f}. Both indeed annihilate f. This proves the theorem.

The proof is on the full Boolean affine cube; arbitrary restricted mode sets can violate coefficient uniqueness and are not implicitly covered. No claim about annihilators of degree≥3, nor about all low-rank quadratic annihilator ideals, is made here.

## 2. Actual exact-one universal quadratic responses: high-rank component replacement

Consider the actual native cubic incidence inventory with proper rows of three distinct material IDs. Fix a measured full AFFINE template evaluation cube H, with prescribed template material readouts affine functions on that cube (the usual affine odd normal template restriction). A universal quadratic response is an assignment of a degree-≤2 Boolean function f_i(η) to every material, agreeing with those prescribed template readouts and satisfying every ACTUAL integer row sum exactly one for every η∈H. All maps refer to the same mode coordinates. On the unrestricted full physical odd chart, these actual rows ensure genuine odd-phase consistency; additional independent restrictions on an arbitrary rechart are not silently imposed.

For each actual row the response functions obey both f_i+f_j+f_k=1 over GF(2) and pairwise pointwise products zero. If any material has polar rank≥6, apply §1 to its two row partners. Each partner must be either identically zero or the complement 1+f_i. Exactly one partner is the complement and the other is zero, since exact-one must hold on both the nonempty support of f_i and its nonempty complement. The complement has the same polar rank. Thus every row incident to a high-rank response material contains precisely two high-rank materials with complementary functions, and one material whose response is identically zero.

Form the graph G_High on the set of high-polar-rank material IDs, placing an edge (with the actual owner ID) for every row containing such a pair. It is cubic as a multigraph because every high-rank material has three distinct actual row incidences, and all are of that form. Its components are bipartite: composing complements around an odd cycle would give a Boolean function equal to its own complement, impossible on nonempty H. Along a component all functions are the same chosen root function or its complement according to path parity. Every template material has a prescribed affine readout, hence polar rank zero; no high-rank vertex is a fixed template material.

Choose any high-rank component and replace its root function by a CONSTANT bit, then give all its members the propagated constant/complement functions, using its verified bipartition. Every row meeting that component has one of its edges and an identically-zero third coordinate; it still sums to one on all template modes. Rows not meeting it are unchanged. No template readout is changed. Do this for all high-rank components. The resulting universal response has every material response of degree at most two and **polar rank at most four**: replaced components now have rank zero, all other original functions already had rank≤4.

Thus on this actual-row problem:

    a universal degree-≤2 exact response extending the affine template exists
       iff
    one exists with ALL material polar ranks at most 4.

This is an existence-preserving transformation of response FUNCTIONS, not an affine equation holding on all original physical targets. It can change non-template material values on every mode, and the mean feasible point may change as well. It depends on actual exact row constraints being complete for target validity, the full template affine cube, and the template readouts being affine (not arbitrary fixed quadratics of high rank). If additional globally imposed conditions are not consequences of true raw exactness, their preservation must be checked separately. There is no need to know a high-rank component of a presumed solution in order to state the existence reduction, and no method of finding an initial unknown response is claimed by this argument alone.

In high-girth incidence inventories the high graph, when nonempty, is simple and has girth at least half the incidence girth, by its actual owner edges. Just as for fractional pair components, each cubic component is large by the tree-ball bound. The replacement argument itself does not require high girth, and indeed works even with parallel edges.

## 3. Complete finite candidate catalogue at logarithmic template rank

For degree≤2 functions of polar rank at most four, the symplectic normal form gives a representation

    f(η)= L_1(η)L_2(η) + L_3(η)L_4(η) + L_5(η) + c,

where each L_i is affine linear (linear forms would suffice with a suitable affine offset), c is a bit, and an unused pair can be set zero. Conversely each expression of this shape is a quadratic with polar rank at most four: each product has polar rank at most two, and affine terms add zero polar rank. Enumerating the at most 2^(d+1) affine forms in each of five positions and the bit yields a complete candidate dictionary of size ≤2*2^(5(d+1)), with duplicates removable by coefficient equality. This dictionary contains every degree-≤2 response of rank≤4. Therefore for d=O(log N) the entire catalogue per material is polynomial, without enumerating the 2^Θ(d²) arbitrary quadratic coefficient arrays.

By §2 it is complete for existence of a universal quadratic response on the affine template H. The template maps themselves are fixed; all remaining materials can be given precisely this finite catalogue. All local exact-one compatibility between candidate triples is checked by finite universal truth/Boolean polynomial tests on H. This is still a finite potentially hard CSP with ternary factors and polynomial-sized domains: completeness of candidate acquisition is NOT a generic polynomial or QP selector solver. It can be used with a separately measured small-width, two-signature, or other verified finite-map backend. The forthcoming row-anchored Gaussian recourse specializes some of the remaining local structure. No favorable residual condition is inferred simply from rank-collapse.

## 4. Eighth-integral mean and exact types of genuine three-way splits

After the rank-collapse reduction, average the resulting actual response word uniformly over H, obtaining a feasible real box point p with Ap=1. We compute its possible coordinates exactly.

In the above symplectic form, absorb the paired linear terms into shifts of each x_i,y_i, adjusting the constant. A nonzero remaining radical linear term makes the Walsh expectation E[(-1)^f] zero (sum over that radical coordinate). Otherwise each independent pair contributes E[(-1)^(xy)]=1/2 and constants give a sign. Thus for polar rank 2r≤4 the expectation is zero or ±2^(−r), with r=0 including the constants and affine balanced case. Since mean f=(1−E[(-1)^f])/2, all possibilities are

    p_i ∈ { 0, 1/4, 3/8, 1/2, 5/8, 3/4, 1 }.

This is an actual eighth-integral response mean, not a general property of all actual affine-box feasible points or their vertices. A coordinate of mean zero or one is identically that constant as a Boolean function.

In any genuine three-way row, meaning all three response functions are nonzero and the row is pointwise exact-one, all three means are positive and sum to one. From the menu above the smallest positive mean is 1/4. In units of eighths the positive values are 2,3,4,5,6,8, and the only three positive entries summing to 8 are, up to ordering,

    (2,2,4)   or   (2,3,3).

Thus the only possible genuine three-way mean types are

    (1/4,1/4,1/2),     (1/4,3/8,3/8).

If a row has a zero function, its other two functions are complements (including the constant row), by pointwise exactness. In particular every genuine three-way row has a quarter-mean material.

A quarter-mean quadratic function necessarily has polar rank two, no nonzero radical linear part, and the positive/negative constant chosen so that after the pair shifts it is the product xy (not its complement). Consequently its 1-set is a codimension-two affine subcube, specified by two independent affine linear conditions. This is an exact finite-state guard object.

For additional local structure, if g is any other quadratic in that row, fg=0, so g vanishes on this codimension-two subcube. Choose affine coordinates where it is {x=y=0}. The unique squarefree polynomial of g then has no monomial avoiding both x and y: setting x=y=0 would leave exactly those terms, which must vanish identically. Conversely this condition suffices. Thus it has a representation x L+y M with affine L,M (distribute any xy term arbitrarily), a concrete linear polynomial constraint once that quarter subcube is known. In a row of type (1/4,1/4,1/2), the two quarter subcubes must be disjoint, an actual affine consistency test. All this describes response-function geometry; it does not force a general LP optimum to have any of these fractions.

## 5. Sharp degree-two three-way splits

The high-rank threshold six cannot be lowered to four. On a full four-bit cube set

    f = x_1 y_1 + x_2 y_2,
    g = (1+x_1)(1+x_2),
    h = 1+f+g.

All operations on these bits are in GF(2). The function g is one only when x_1=x_2=0, so f=0 there; hence f and g are disjoint. The Boolean h is one exactly when neither f nor g is one. All three functions are nonzero, are quadratics, and give exact integer-one at every mode. The polar rank of f is four and of g is two. The quadratic top form of h is x_1y_1+x_2y_2+x_1x_2, also rank four: pairing against y_1,y_2 forces the x_1,x_2 coordinates of a radical vector to vanish, then pairing against x_1,x_2 forces y_1,y_2 to vanish. Hence this is a genuine three-way row split involving rank-four functions, not removable by the rank-six annihilator theorem. Its means are (3/8,1/4,3/8). The other possible type is attained by f=xy, g=x(1+y), h=1+x with means (1/4,1/4,1/2).

These are abstract Boolean response functions illustrating the exact local threshold; they are not new native physical carrier generation or gap controls. The global rank-collapse theorem applies to genuine actual responses regardless of how they were obtained. No generic existence of any low-degree response or universally good template, no easy arbitrary finite CSP after catalogue acquisition, and no general NP containment result follows.
