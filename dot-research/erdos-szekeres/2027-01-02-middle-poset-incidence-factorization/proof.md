# Anchored one-sided middle poset: transvection factorization, incidence algebra, and exact realization

Status: PROVED (structural theorem and exact geometric model separation). This is not a proof of the weighted pinned conjecture at budget two, nor of ES. "Middle poset" below is an exact object of the one-sided anchored geometry, not a new hypothesis on arbitrary points.

## 1. Model and edges

Normalize the two anchors to a=(0,0), b=(1,0). All n>0 interior points have 0<x<1 and y>0, distinct x, and the whole stock is in general position. The order is a,1,...,n,b by x. U_{ij}, C_{ij} are maximum numbers of edges of an increasing-slope cup and a decreasing-slope cap, respectively, from i to j in the entire interval. H=U+C. Write l_i=y_i/x_i>0 and q_i=-y_i/(1-x_i)<0 for the slopes of ai and ib, and m_{ij} for the slope of ij, i<j.

Every interior edge is of exactly one of the following kinds:
* R: m_{ij}<q_i,q_j;
* M: q_i,q_j<m_{ij}<l_i,l_j;
* L: m_{ij}>l_i,l_j.
Indeed l_j is a strict weighted average of l_i and m_{ij}, while q_i is a strict weighted average of m_{ij} and q_j. General position excludes equalities, and all q's are negative and l's positive. Define r_i=x_i/y_i, s_i=(1-x_i)/y_i. The M condition is equivalent to r_i<r_j and s_i>s_j. Conversely these two strict inequalities already imply x_i<x_j, by x=r/(r+s). Thus the middle edges are precisely the strict comparabilities of the intersection of two linear orders (ascending r, descending s). Both orders are strict by the anchor general-position conditions.

Every cap from a to b has all interior edges M: for each internal edge ij its slope is strictly below the preceding a-to-i average and above the following j-to-b average; the weighted-average identities give both endpoint inequalities. Conversely any strictly decreasing sequence of M edges extends at its two ends to a and b, since the first edge is below l at its tail and the final edge above q at its head. A singleton interior vertex also gives a cap with two edges. Since all points are above ab, U_ab=1. Thus
 C_ab=2+max{number of edges in a decreasing M path},
 H_ab=3+max{number of edges in a decreasing M path},
where a singleton path permits max zero. In particular H_ab=3 iff M is empty, and H_ab=4 iff M is nonempty and every length-two M path is strictly increasing. Equivalently every chain of the middle poset is a strict cup. Adjacent slopes cannot tie in general position.

## 2. Exact algebraic factorization

Over Z[z], form T(z)=product of I+z E_{ij} over every pair i<j in the full stock, in increasing geometric slope order. Here E_{ij} is the elementary matrix (row i, column j), with indices a,1,...,n,b. For equal slopes only disjoint endpoint pairs are possible; their factors commute, so use any tie order. Expansion shows T_{ij} is the generating polynomial over cups i-to-j, monomial z^number of edges. Likewise T(z)^(-1) is the generated cap polynomial with z replaced by -z, since the inverse reverses the factor order and every individual inverse is I-zE_{ij}. Hence deg T_ij=U_ij and deg (T^-1)_ij=C_ij for i<j: contributions of a fixed degree all have the same sign, so no cancellation.

Let R,N,L denote the n-by-n products over R,M,L respectively, in ascending slope order; write them as embedded interior blocks when used with a,b. All factors can be stably moved into
 T = R (I+z sum_i E_{i,b}) N (I+z sum_i E_{a,i}) L (I+zE_{a,b}).
To justify this, any two factors whose desired phase order disagrees with slope order cannot share an interior endpoint: at a shared i the common phase slope comparisons are R<q_i<M<l_i<L. The anchor factors of a given phase commute among themselves, and both anchor phases have their natural relative slope order. The ab factor commutes with every strictly upper triangular elementary factor because there is neither an edge out of b nor an edge into a. Bubble sorting the finite factor sequence to the stated phase order uses only commuting factors. The internal order in each of R,N,L is retained, whether their edges share endpoints or not.

Writing bold 1 for the n-entry all-ones column, block multiplication gives
 T_{int,int}=RNL,
 T_{a,int}=z 1^T L,
 T_{int,b}=z R 1,
 T_{a,b}=z,
 (T^-1)_{int,int}=L^-1 N^-1 R^-1,
 (T^-1)_{a,int}=-z 1^T N^-1 R^-1,
 (T^-1)_{int,b}=-z L^-1 N^-1 1,
 (T^-1)_{a,b}=-z+z^2 1^T N^-1 1.
These identities hold for all one-sided stocks, not just H_ab<=4.

Now assume H_ab<=4. Let P be the strictly upper triangular 0/1 matrix of the middle poset, P_ij=1 iff i<_{M}j. In the reverse-order product for N^-1 there is no nonzero product of two or more middle elementary factors: the first two such factors would form a strictly decreasing two-edge M path. Thus
 N(z)^(-1)=I-zP,     N(z)=(I-zP)^(-1)=sum_{k>=0} z^k P^k.
The finite sum on the right counts all chains of the middle poset. At z=-1, N^-1(-1)=I+P is its zeta matrix and N(-1) its Mobius matrix in the x (linear-extension) order. This is an exact incidence-algebra reduction of the middle phase; R and L remain genuine geometric factors.

For clarity, define R^*(z)=R(-z)^(-1), L^*(z)=L(-z)^(-1), nonnegative-coefficient path matrices. Under H_ab<=4 the entire cup and (positive) cap interior matrices are
 U-poly=R(I-zP)^(-1)L,   C-poly=L^*(I+zP)R^*.
The endpoint polynomials above give the anchor ranks exactly. This is not merely a count of comparable pairs; the outer phases and the full chain count remain in the formula.

## 3. Exact class of middle posets under H_ab<=4

Necessity was proved in Section 1: every such middle poset has order dimension at most two.

Conversely let any finite poset of order dimension at most two, n>=1, be specified by two linear orders whose intersection is the poset. Renumber elements by ranks i=1,...,n in the first order, and write k_i for their ranks in the second. Set integers
 M=2n+4, r_i=i, v_i=M^{k_i}, C=(2n+1)M^n, s_i=C-v_i.
Use the actual rational interior points
 p_i=(r_i/(r_i+s_i), 1/(r_i+s_i)).
All denominators are positive, y>0 and 0<x<1. Since C>2n M^n, the sign of the cross product r_j s_i-r_i s_j for i<j is positive (the C(j-i) term dominates the absolute error at most n M^n). Thus the original x order is exactly the first linear order. And M comparability is precisely r_i<r_j and v_i<v_j, the given poset.

The map (r,v)->(x,y) is the projective map with homogeneous coordinate columns (r,1,r+C-v); its determinant is +1 and all denominators positive, so it preserves orientation. No three (r,v) points are collinear: in their determinant the unique largest v=M^k has integer coefficient of absolute value at least 1, while the other two terms have combined absolute value at most 2(n-1) M^{k-1}<M^k. No three including an anchor can be collinear, since distinct points have distinct r and s; neither anchor can share the line ab with any interior point. Consequently this is an actual general-position realization with distinct x.

For any three comparable elements i<_{M}j<_{M}k, both r and v increase. The incoming (r,v) slope (v_j-v_i)/(r_j-r_i)<v_j, while the outgoing slope (v_k-v_j)/(r_k-r_j)>=v_j(M-1)/(n-1)>v_j. For n<3 the statement is vacuous. Thus every comparable chain is a strict cup in both coordinates and in the physical stock. Section 1 gives H_ab=3 when the poset is an antichain and H_ab=4 otherwise.

We have therefore characterized exactly the middle posets possible at H_ab<=4: all and only dimension-at-most-two posets, with an explicit rational construction. This result concerns the anchor baseline H_ab-2. It does not assert G_ab(t)<=2 for arbitrary supplied fees. There always exist sufficiently large positive fees (e.g. 3(n+2) each) making no nonempty path exceed this baseline, but the conjectured sharp mass bound concerns all feasible fee vectors.

## 4. Tensor-product / lexicographic-product distinction (scope-limited obstruction)

The supplied Euclidean tensor spectral geometry theorem gives additive price for an ordinary tensor product. It does not by itself identify a tensor product with a physical multiplication of anchored stocks. A natural candidate would be to require the middle poset of a multiplied stock to be the Cartesian product of the two old middle posets. That candidate fails already for two four-element diamonds.

The four-element Boolean lattice B_2 is dimension two: use first ranks 1,2,3,4 and second ranks 1,3,2,4. Section 3 realizes it in an actual one-sided anchored GP stock with H_ab=4. But B_2 x B_2 is B_4. For completeness B_4 has order dimension at least four: take a_i={i}, b_i={1,2,3,4}\{i}. For i!=j we require a_i<b_j, whereas a_i,b_i are incomparable. Every realizer must reverse each incomparable pair b_i<a_i in some extension. No linear extension can reverse two such pairs, because that would force b_i<a_i<b_j<a_j<b_i. Hence at least four extensions are necessary. B_4 cannot be represented as the intersection of two orders, even before imposing H_ab<=4. No physical one-sided anchored stock has this exact middle comparability product. This only excludes literal Cartesian middle-poset products as a universal geometric composition; it says nothing adverse about the given tensor theorem, nor about other encodings, auxiliary sites, local restrictions, or a possible weighted geometric amplification.

On the other hand the lexicographic sum of dimension-two posets is again dimension at most two (lexicographically substitute the appropriate child extension in each of the two parent extensions). Section 3 physically realizes every such lexicographic sum with H_ab<=4. This does not preserve all child R/L factors, fees, or H_ij entries automatically. In matrix terms the zeta matrix of a uniform lexicographic product P[Q] is I_P x zeta_Q + P_strict x J_Q, where J is all-ones, whereas that of the Cartesian product is zeta_P x zeta_Q. The identities follow directly from comparability; they explain formally why this physically realizable alternative is not an ordinary tensor product.

## 5. Pinned budget connection (exact, but remaining inequality open)

For positive integer costs t_i, G_ab(t)=max_J[sum_{adjacent a,J,b}(H_ij-1)-1-sum_{i in J} t_i]. Define d_a=0 and d_j=max_{i<j}(d_i+H_ij-1-t_i), with t_a=0, for all interior j and b. Thus G_ab=d_b-1. The condition G_ab<=2 is equivalent to the existence of integers A_i,B_i with
 t_i=A_i+B_i-1 >=1,
 A_i>=H_ai-2, B_i>=H_ib-2,
 B_i+A_j>=H_ij for every interior i<j,
 and H_ab<=4.
Forward: take A_i=d_i-1, B_i=t_i-A_i+1; the pair inequalities follow by rewriting the d recursion, and the endpoint bounds follow from the direct a-to-i and i-to-b transition. Reverse: substitute d_i=A_i+1; every interior transition then has upper bound d_j, and the last transition is at most 3 because B_i>=H_ib-2. The empty transition H_ab-1<=3. Thus all complete paths satisfy G<=2. The desired mass bound is exactly sum_i 2^(-A_i-B_i)<=1. The factorization above reduces the one-sided middle phase in this system to an arbitrary dimension-two poset incidence algebra, but the outer factors and their joint geometric constraints are necessary. We do not prove the mass bound for all such systems here.

The independent native replay evaluates the matrices at exact integer z, verifies products/inverses and all rank degrees against a separate actual slope DP, checks the explicit realizations for all permutations through specified n, and checks arbitrary one-sided controls (including H_ab>4) for the general factorization. Finite controls are not proofs of Sections 1–5.