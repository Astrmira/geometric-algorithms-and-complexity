# Low-degree Boolean annihilators by an associated-graded multiplication homology

C3/B4, 2026-12-28. Pure algebraic extension of the quadratic rank-six response rigidity theorem. The key is to distinguish the Boolean function ring from its squarefree **associated graded** algebra, where multiplication by a positive-degree top form is a differential in characteristic two. A contracting homotopy computes the relevant symplectic homology exactly and gives higher-degree annihilator/response degree reduction with a sharp threshold. Standard graded algebra, symplectic normal form and coefficient uniqueness are credited. No data, no generic response acquisition or solver lower.

## 1. Two rings and a general low-degree homology criterion

In d independent binary coordinates let

    B = GF(2)[z_1,...,z_d] / (z_i²−z_i)

be the Boolean function ring. Each function has a unique squarefree expansion, and P_s is the vector space of functions represented by polynomials of degree≤s. Let P_s=0 for s<0. The associated graded algebra for this degree filtration is

    E = GF(2)[z_1,...,z_d] / (z_i²),

with E_t its squarefree homogeneous degree-t part, taken zero outside 0≤t≤d. The variables commute because the field has characteristic two; this is the exterior-like squarefree graded algebra in that characteristic. The top degree-(a+b) part of the Boolean product of a degree-a and a degree-b function is exactly the product of their top forms in E: overlapping monomials drop to a lower Boolean degree and become zero at that associated grade. Affine linear coordinate changes preserve the filtered spaces P_s, and their leading linear changes induce the corresponding graded automorphisms.

Given a nonzero positive-degree homogeneous q∈E_m, define L_q:E_t→E_(t+m) by multiplication by q. Since characteristic two squares of sums have no cross terms, and the square of any positive-degree monomial is zero in E, q²=0. Thus L_q²=0. Define the graded homology spaces

    H_t(q)=ker(L_q:E_t→E_(t+m)) / im(L_q:E_(t−m)→E_t).

This is an elementary degree-m differential, with degrees split by residues modulo m if desired. Exactness at t means every top-degree annihilator there is obtained by multiplying a lower-degree form by q.

Let f be a Boolean function of exact degree m≥1 with top form q. Define A_s(f)={g∈P_s: fg=0 as Boolean functions}. If

    H_t(q)=0 for every 0≤t≤s,

then

    A_s(f) = (1+f) P_(s−m).                          (1)

Proof: Inclusion from right to left is immediate in the BOOLEAN ring: f(1+f)=f+f²=0 pointwise, and degree is at most s. Conversely let nonzero g∈A_s(f) have top degree t≤s and top form G. Since fg=0, its degree-(t+m) associated-grade part qG=0. Exactness at t gives G=qH with H∈E_(t−m). If t<m the latter space is zero, so nonzero G is impossible. Otherwise lift H to its squarefree Boolean polynomial h of degree t−m. The difference g+(1+f)h is still an annihilator of f and its top degree t cancels exactly. Repeat by downward degree induction; each multiplier has degree at most s−m and the process reaches zero. Summing the multipliers proves (1).

This is a sufficient homology criterion on the top form; nonzero H_t by itself does not imply any particular lower Boolean coefficients yield a nontrivial annihilator. The proof does not assume ordinary homogeneous multiplication in B, where variable squares instead REDUCE degree.

When exactness holds through s, the multiplier map in (1) has kernel A_(s−m)(1+f). The complement has the same top form q, so the same criterion applies at its lower degree. Let p_j=dim P_j=sum_(i=0)^min(j,d) binomial(d,i) for j≥0, p_j=0 for j<0. Rank-nullity and iteration yield

    dim A_s(f) = p_(s−m) − p_(s−2m) + p_(s−3m) − ...,

where only terms with nonnegative subscripts contribute. In particular if s=m it is one-dimensional and consists exactly of 0 and 1+f. For a supplied measured q, the exactness tests H_t=0 are mechanical: build the finite binary multiplication matrices on squarefree monomial bases, and use

    dim H_t(q)=dim E_t−rank L_t−rank L_(t−m).

The subtracted image lies in the kernel by q²=0. This is polynomial in d for fixed m,s using these explicit monomial spaces up to degree s+m. No efficient acquisition of a favorable unknown top form is inferred.

## 2. Exact symplectic homology by a contracting toggle homotopy

Let f be quadratic with polar rank 2r, so after a verified linear change of coordinates its top form is

    q = sum_(i=1)^r p_i,     p_i=x_i y_i,

with d−2r radical coordinates. This is the exact previous quadratic normal form; the lower affine coefficients of f are unconstrained, including radical linear terms.

Decompose the monomial basis of E into invariant blocks for L_q as follows. For each paired block (x_i,y_i), a monomial either contains exactly one of its variables, or contains neither/both. Fix the set S of pairs with exactly one variable and fix which variable it is at each such pair. Also fix the complete subset T of radical variables present. In the remaining r−|S| pairs a monomial is specified by the subset B of those pairs that are fully present; the others are empty. The differential adds one previously empty full pair:

    L_q e_B = sum_(j notin B, j in the remaining pairs) e_(B∪{j}).

It cannot add a pair at a singleton because that would repeat one variable and vanish in E, nor add at a full pair. It preserves all fixed singleton/radical data. The degree of e_B is |S|+|T|+2|B|.

If there is a remaining pair j_0 (i.e. not every pair is singleton), define a degree-minus-two linear map

    I e_B = e_(B\{j_0}) if j_0∈B,
            0 otherwise.

Then on this block

    L_q I + I L_q = identity.                         (2)

Check on each basis monomial. If j_0∉B, the only term of L_q e_B surviving I is the term that adds j_0, giving e_B, and L_q I=0. If j_0∈B, L_q I e_B contains the term readding j_0, namely e_B, plus terms adding each other empty pair. The latter terms are exactly also I L_q e_B, and cancel in GF(2). This proves (2). It implies exactness in every grade of this block: for a cycle G with L_q G=0, (2) gives G=L_q I G.

The only surviving homology blocks have EVERY pair in singleton state. There is then no remaining toggle, L_q is zero, and the fixed pattern contributes one homogeneous monomial with no image within that block. Its degree is r+|T|≥r. Counting the independent singleton choices and radical subsets gives the full exact homology dimensions

    dim H_t(q) = 2^r * binomial(d−2r,t−r),

with binomial zero outside its valid range. In particular H_t=0 for all t<r. This calculation is literal on squarefree monomials, including radical variables, and not a characteristic-zero symplectic Lefschetz assertion (which would miss q²=0 in this field).

Apply §1 with m=2. For EVERY s<r we obtain the complete Boolean annihilator identity

    {g of degree≤s : fg=0} = (1+f) P_(s−2),            (3)

and the exact dimension p_(s−2)−p_(s−4)+p_(s−6)−.... At s=0 or1 it is zero, at s=2 it is {0,1+f}, and at s=3 the multiplier space is all affine functions (unique because its kernel has no nonzero negative-degree multiplier). The earlier quadratic rank≥6 rigidity is exactly s=2<r.

The threshold s<r is sharp in general. On a cube with r symplectic pairs take f=sum_i x_i y_i (zero lower terms) and

    g = product_(i=1)^r (1+x_i).

Every point where g=1 has all x_i=0 and f=0, so fg=0. The degree of g is r. Its top monomial product_i x_i lies in an all-singleton homology block and cannot be a multiple of q in E: every nonzero monomial in a q product contains a complete pair. Hence g cannot equal (1+f)h for any h of degree≤r−2, as its degree-r top form would then be such a q multiple. This explicitly falsifies extending (3) through s=r without extra hypotheses. It is a Boolean function example, no physical gap implication.

## 3. Exact response degree peeling from a fixed high-rank quadratic function

For an actual universal degree-s exact row response on the full template cube, suppose one row material has a fixed quadratic response f of polar rank 2r with r>s. Write its two partner functions g,h of degree≤s. Exact-one gives fg=fh=0 and f+g+h=1 in GF(2). By (3) the complete possible response pairs can be represented as

    g=(1+f)u,       h=(1+f)(1+u),     u∈P_(s−2).       (4)

Indeed g is a multiple by (3), and h is forced by parity, giving the displayed form. Conversely every u of that degree makes the functions real integer-one pointwise: when f=1 both partners vanish, and when f=0 they are complementary. Both degrees are at most s. The multiplier may be nonunique for s≥4; its kernel is A_(s−2)(1+f)=f P_(s−4), by (3), so the exact dimension/coset ambiguity is measured. For s=2 this gives just complement pairing; for s=3 each split of the complement is controlled by an affine multiplier. For higher s it is a recursive degree reduction in the response coefficient search. This is a local conditional structure when the particular f is given or acquired; it is not a generic algorithm finding all such functions.

## 4. Multiple disjoint high-rank quadratic anchors: exact cumulative degree drop

A useful stronger consequence concerns several fixed quadratic anchor functions f_1,...,f_b which, after a verified invertible affine coordinate change of the template, depend on disjoint blocks of independent variables. They may have arbitrary affine terms within their own blocks. Suppose each polar half-rank r_j>s. Let g be any degree≤s Boolean function annihilated by ALL these anchors,

    f_j g=0 for every j.

Then

    g = [product_(j=1)^b (1+f_j)] h,
    deg h <= s−2b,                                 (5)

with zero the only possibility when s<2b. The converse inclusion is immediate as a function identity and degree bound. Here is the needed filtered-section proof to ensure the multiple factors can be chosen compatibly, not just one at a time in isolation.

Fix one block X_j and write all other independent coordinates as Y. Expand

    g(X_j,Y)=sum_(T⊂Y) c_T(X_j) Y^T,

where each c_T has degree≤s−|T|. Because f_j depends only on X_j, coefficient uniqueness on all Y assignments gives f_j c_T=0 for every T. The single-block annihilator theorem (3) applies at every degree t≤s in the block, since r_j>s, lowering the multiplier degree by two. The nested annihilator subspaces A_t(f_j) therefore admit a LINEAR degree-respecting right inverse S_j for multiplication by 1+f_j: choose a basis of A_s adapted to all subspaces A_t, and for each new basis element appearing first at level t choose one preimage in P_(t−2) by (3). Extending linearly yields

    (1+f_j) S_j(c)=c,
    S_j(A_t) ⊂ P_(t−2) for all t≤s.

These properties follow from the filtration-adapted basis; no unique division or multiplicativity is needed. Define

    g'(X_j,Y)=sum_T S_j(c_T)(X_j) Y^T.

It obeys g=(1+f_j)g' and total degree≤s−2. More importantly it still annihilates every other anchor: if f_l(Y)=1 for l≠j, then g(·,Y) is the zero function of X_j. At any such fixed Y evaluation, linearity of S_j yields g'(·,Y)=S_j(g(·,Y))=0. Therefore all remaining annihilator conditions are preserved. This justifies iterating the same construction on the remaining disjoint blocks, with decreased degree bound each time (the assumed r_j>s is a simple uniform sufficient condition). It proves (5), including impossibility of nonzero g below the total degree threshold.

The threshold of the drop can be attained: on disjoint independent high-rank blocks the product of all complements is a nonzero function (choose a zero of each f_j) of exact degree 2b, since the top products of their disjoint quadratic forms do not cancel. In the actual response setting, if an unknown material function must be zero whenever any of these independently blocked fixed row anchors is one, (5) forces its degree-peeling or outright zero accordingly. All anchor disjointness and high rank are measured conditions. No inference for arbitrary overlapping quadratic anchors follows from this filtered-section proof; overlap can prevent compatible low-degree divisions.

## 5. Scope and general homological rigidity

The proof of §1 works for any homogeneous top degree m, not just symplectic quadratics. A concrete illustration is q equal to the sum of b disjoint full degree-m monomials on variable blocks of size m. In the same pattern decomposition as §2, any block partly but not fully present is held fixed (adding its full monomial would repeat a variable), and empty/full blocks are toggles. Fix all partial subsets and the radical/outside variable subset. On every pattern with at least one toggle the same remove-one-full-block map is a degree-minus-m contracting homotopy. Nonzero homology requires all b blocks partial, hence its degrees are at least b. For m≥2 the complete dimension generating function is

    [ (1+x)^m − 1 − x^m ]^b * (1+x)^(d−bm),

by choosing a nonempty proper subset in each partial block and any outside variables. This is an explicit top-form class where low-degree multiplication homology vanishes, not a claim all high-degree forms have such disjoint decomposition.

In particular for degree-m response functions, m≥2, a supplied top form with H_t=0 through t=m has only 0 and complement in its degree-m annihilator by (1). In an actual degree-m universal response with affine template readouts, such full-degree rigid materials occur only in complementary-pair rows with identically zero third material; their connected components are bipartite as before. No prescribed affine template material belongs to such a degree-m component, so the previous actual constant-root replacement eliminates them while preserving exactness on every mode. This is a structurally verifiable rigidity criterion for known candidate functions. Unlike the quadratic rank bound, it does NOT yield a generic small catalogue of all remaining degree-m forms: for example a top form z_1 q' of degree m≥3 where q' uses many other independent directions already has the nonzero linear kernel class z_1, even with arbitrarily large footprint of q'. Low homology failure need not imply low variable support.

These algebraic results connect higher-degree response constraints to a concrete graded homology and filtered Boolean division. They provide exact local recourse/rigidity under measured high rank, homology vanishing, or disjoint anchor assumptions, but no universal favorable parameter, no raw data result, and no general NP⊆QP/BPP implication.
