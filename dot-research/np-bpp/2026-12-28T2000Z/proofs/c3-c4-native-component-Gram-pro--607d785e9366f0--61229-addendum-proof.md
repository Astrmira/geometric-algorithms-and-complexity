# Product-PSD Gram vertex-cover comparators: exact factorized baseline, singular/pinned boundary supports, and bounded-boundary real-algebraic acquisition

C3/C4. 2026-12-29. Addendum to the PSD Gram identity-vertex-cover flattening theorem and its complement-symmetric NAE carrier. This gives a strictly more flexible conditional coarse-norm evaluator, allowing anisotropic and singular boundary metrics, with an exact bounded-boundary comparator search. It makes no claim of favorable comparator existence for arbitrary reduction families.

## 1. Product comparison on a component vertex cover

Use the preceding component decomposition of a tensor network with binary cut labels. Its quotient graph is \(Q\). For each component \(j\), its local Gram \(G_j\) is positive semidefinite on the tensor product of its incident boundary-label spaces. If \(|\Omega_Q\rangle=\sum_y\bigotimes_j|y_j\rangle\) is the duplicated-edge-label vector, then the exact squared norm is
\[
 \|T\|_2^2=\langle\Omega_Q|\bigotimes_j G_j|\Omega_Q\rangle .
 \tag{1}
\]
The expression is independent of any sign/gauge correction used to acquire true Grams.

Let \(S\) be a vertex cover of quotient edges. Suppose for each \(j\in S\) there are **single-edge** Hermitian PSD matrices \(P_{je}\) of order two, one per indexed incident cut edge, and positive scalars \(l_j,u_j\), such that
\[
 l_j\bigotimes_{e\ni j}P_{je}\ \preceq\
 G_j\ \preceq\
 u_j\bigotimes_{e\ni j}P_{je}.
 \tag{2}
\]
The product factors may be singular. If any Gram is identically zero, (1) is zero. Otherwise factors in (2) must be nonzero if the upper inequality is to hold. No commutation assumptions are needed.

Tensoring PSD matrices preserves monotonicity in each factor: the difference on replacing just one factor is the tensor product of its PSD difference with the other PSD factors. Thus the lower and upper bounds in (2) can be substituted successively into (1). All scalar factors \(l_j,u_j\) factor out. It remains to compute the baseline obtained by using the proposed product factors on every cover vertex, leaving ordinary Grams at the remaining components.

This baseline is exactly
\[
 \boxed{
 W_P=
 \prod_{\substack{e=ij\\i,j\in S}}
      \operatorname{Tr}(P_{ie}P_{je}^{\,T})
 \ \prod_{j\notin S}
      \operatorname{Tr}\left(G_j\,\bigotimes_{e=ij,\ i\in S}P_{ie}^{\,T}\right).
 }\tag{3}
\]
The tensor orders in the second product follow the actual indexed boundary ports. The transpose is essential for complex Hermitian matrices: for the binary duplicated-edge vector \(|\Omega_e\rangle=|00\rangle+|11\rangle\), its expectation of \(P\otimes Q\) is \(\sum_{a,b}P_{ab}Q_{ab}=\operatorname{Tr}(PQ^T)\). A cover-cover edge consequently contracts independently to that scalar. Each edge to a component not in \(S\) contributes its neighboring cover half-edge matrix transposed into the local trace. There are no edges between two outside components, because \(S\) is a vertex cover. Hence all outside traces are independent, giving (3). Every term is real and nonnegative, since transposing a Hermitian PSD matrix preserves PSD, as do tensor products, and the trace of a product of PSD matrices is nonnegative.

The exact norm comparison is
\[
 \boxed{
 \left(\prod_{j\in S}l_j\right)W_P
 \le\|T\|_2^2\le
 \left(\prod_{j\in S}u_j\right)W_P .
 }\tag{4}
\]
If \(W_P=0\), the true norm is exactly zero (including singular product supports whose half-edge ranges are mutually incompatible). Otherwise take logarithms. The interval width is \(\sum_{j\in S}\log(u_j/l_j)\). Thus a measured total \(O(N)\) comparison cost gives the desired additive-\(O(N)\) coarse log-norm estimate, even on large cyclic quotient graphs. Neither a small quotient cycle rank nor quotient treewidth is used. It specializes to the preceding scalar identity cover at \(P_{je}=I_2\).

For explicit local tables, the calculation (3) is polynomial in their entry counts: the outside trace contracts at most its \(2^{b_j}\)-by-\(2^{b_j}\) table with its known product matrix, and cover-cover factors have order two. There is no tensor product of all components materialized. Products of positive scalars can be kept in logarithmic form after exact zero testing.

## 2. Exact mechanical bounded-boundary comparator search

Fix a component with a nonzero explicitly acquired Gram \(G\) on \(b\) binary boundary ports, and a tested rational \(\kappa\ge1\). We can decide and recover a product comparator of ratio at most \(\kappa\) by a semialgebraic feasibility problem in only \(O(b)\) variables, including singular support.

Normalize each single-edge nonzero product factor to have trace one, and absorb their original trace product and \(l\) into a common scalar \(\alpha>0\). Then (2) is equivalent, at the tested ratio, to
\[
 \alpha P_1\otimes\cdots\otimes P_b\preceq G
 \preceq \kappa\alpha P_1\otimes\cdots\otimes P_b ,
 \qquad P_e\succeq0,\quad \operatorname{Tr}P_e=1.
 \tag{5}
\]
Every feasible \(\alpha\) lies between \(\operatorname{Tr}G/\kappa\) and \(\operatorname{Tr}G\); imposing these bounds is safe. A trace-one order-two Hermitian factor uses three real variables after its trace constraint, for example
\[
 P_e=\begin{pmatrix}a_e & c_e+i d_e\\ c_e-i d_e & 1-a_e\end{pmatrix}.
\]
Its positivity is exactly \(a_e\ge0,1-a_e\ge0,a_e(1-a_e)-c_e^2-d_e^2\ge0\). Thus the local factor constraints need only \(3b\) real parameters plus \(\alpha\).

For the two large PSD inequalities in (5), do not enumerate exponentially many principal minors. A Hermitian matrix \(M\) of size \(d=2^b\) is PSD iff every coefficient of \(\det(sI+M)\) is nonnegative. Indeed if all its real eigenvalues are nonnegative this is immediate. Conversely the polynomial with nonnegative coefficients and leading coefficient one is strictly positive at every \(s>0\), whereas a negative real eigenvalue would give a positive real root. Hermiticity, already explicit in the construction, is needed here. This test includes zero eigenvalues.

The matrix entries in (5) are polynomials of degree at most \(b+1\) in the \(O(b)\) real parameters. The characteristic-polynomial coefficients thus have degree at most \((b+1)2^b\), and there are only \(2(2^b+1)\) of them. They can be explicitly constructed by any division-free determinant/characteristic-polynomial algorithm over the polynomial coefficient ring, using at most \(2^{O(b^2)}\) dense coefficient slots and polynomial factors in the actual coefficient bit lengths. For instance the number of possible monomials with \(O(b)\) variables and degree \(O(b2^b)\) is \(2^{O(b^2)}\); determinant arithmetic may be performed symbolically within that size bound. The imaginary parts cancel identically because the matrices are Hermitian.

Use the standard singly-exponential existential/real-sign sampling algorithms of Basu, Pollack and Roy on this system of polynomial equalities and inequalities. See *Algorithms in Real Algebraic Geometry*, second edition, Chapter 13 (Sampling and existential decision, Algorithm 13.12 and Theorem 13.14), Springer 2006, DOI [10.1007/3-540-33099-2](https://link.springer.com/book/10.1007/3-540-33099-2); also S. Basu's author survey [Algorithms in Real Algebraic Geometry](https://www.math.purdue.edu/~sbasu/raag_survey2011.pdf), Theorems 2.15–2.16, for the singly-exponential sign-sampling/elimination bounds. The relevant fact is that in \(k\) real variables an explicit family of \(s\) degree-\(D\) polynomials admits existential decision and algebraic sample acquisition with complexity singly exponential in \(k\), polynomial-exponential in \(s,D\), and polynomial dependence on input coefficient bit lengths with those bounds. Here \(k=O(b)\) and \(s,D=2^{O(b)}\), so the resulting search is quasipolynomial for \(b=(\log N)^{O(1)}\). No general-purpose hundreds-of-variables polynomial-time semidefinite optimization assumption is used.

Use exact rational Gram entries, or a fixed algebraic coefficient field as in the Hadamard/Pfaffian construction; one can include fixed-degree algebraic constants by their polynomial/isolation conditions. The algebraic sample is taken in the appropriate real closure and verified against (5). The tested ratio may be chosen among powers of two; feasibility is monotone in \(\kappa\) so one can binary-search the exponent within a supplied relevant cap, recording the measured certificate or ineligibility. The preceding weighted vertex-cover acquisition applies with the measured integer log-ratio costs.

The baseline arithmetic after exact algebraic sample acquisition must not form a huge common number field across all components. Each cover-cover scalar in (3) involves only two local samples. Each outside trace involves only the at most \(b_j\) incident local samples and that component's exact Gram field. If the boundary sizes and individual sample representation sizes are quasipolynomial as stipulated, their local compositum degree/bit arithmetic bounds remain quasipolynomial for \(b_j=(\log N)^{O(1)}\) (multiplication of a polylogarithmic number of bounds of the form \(2^{(\log N)^{O(1)}}\)). Test each factor zero exactly in its local field, then compute and sum positive logarithms; no common global compositum is necessary. Large-boundary cases can instead use separately supplied/exploited product structure, without asserting that this generic acquisition handles them quickly.

This is an exact measured local comparator search once the Gram tables themselves have been acquired. The general problem of finding a favorable component decomposition and a low-total-cost cover on all gap sources remains open.

## 3. Scope of the possible advantage

For an unpinned complement-symmetric component with a diagonal computational-basis Gram \(G(z,z)=h(z)=h(\bar z)>0\), a product comparator cannot improve the best scalar condition ratio in that basis. Indeed its diagonal entries give
\[
 l\prod_e p_e(z_e)\le h(z)\le u\prod_e p_e(z_e),
 \quad p_e(a)=(P_e)_{aa}.
\]
The upper comparison and strict positivity of \(h\) force both values of each \(p_e\) positive. Combine these inequalities with the ones for the complementary word and take geometric means. The same constant \(\gamma=\prod_e\sqrt{p_e(0)p_e(1)}\) results for every \(z\), giving \(l\gamma\le h(z)\le u\gamma\). Thus \(l\gamma I\preceq G\preceq u\gamma I\). This argument is covariant under applying product orthogonal/Hadamard basis changes to both the Gram and each comparator factor.

The strict product gain below concerns asymmetrically weighted or pinned readouts, or more generally components whose actual Grams are not in this special complement-symmetric diagonal situation. No generic improvement on all unpinned NAE components is claimed.

## 4. Strict weighted and pinned majority-component carrier

Use the actual three-row/four-variable NAE majority-complement gadget of the preceding vertex-cover theorem, with three outer boundary variables and one internal center. Its computational-basis conditional squared amplitude is
\[
 h(z)=1+\tau^6\ \text{if the three outer bits coincide},\qquad
 h(z)=1+\tau^2\ \text{otherwise},
\]
because the complement of their majority gives the unique fully satisfying center. Append any supplied original readout unary weights \(w_e(0),w_e(1)\) to the three outer variables. These may include zeros representing actual pins. They do not have to be symmetric. After the normalized Hadamards, the Gram becomes
\[
 G=H^{\otimes3}\operatorname{diag}
   \left(h(z)\prod_e |w_e(z_e)|^2\right)H^{\otimes3}.
\]
Choose the three single-edge comparators
\[
 P_e=H\,\operatorname{diag}(|w_e(0)|^2,|w_e(1)|^2)\,H .
\]
Then exactly
\[
 (1+\tau^6)\bigotimes_e P_e
 \preceq G\preceq
 (1+\tau^2)\bigotimes_e P_e.
 \tag{6}
\]
If any readout unary weight vector is identically zero, the component is zero; otherwise this includes rank-one \(P_e\) for fixed boundary bits. At zero temperature the comparison is equality even with pins. In particular singular pinned Grams, for which no positive scalar identity lower bound exists, are perfectly valid here. Arbitrarily anisotropic nonzero unary weights likewise leave this ratio unchanged.

Connect such gadgets on one shore of any connected cubic bipartite quotient to external NAE rows on the other shore, as in the previous actual source carrier. The gadget shore is a product comparator cover. The outside trace of (3) for an external row, by undoing the local Hadamards on its three half-edges, is exactly the independent weighted sum
\[
 \sum_{z\in\{0,1\}^3}|f_{\rm NAE,\tau}(z)|^2\prod_e|w_e(z_e)|^2 .
\]
Thus the product of these ordinary three-bit scalar sums is \(W_P\). Equation (4) bounds the true pinned or weighted source norm squared between this product times \((1+\tau^6)^g\) and times \((1+\tau^2)^g\). A zero such baseline at zero temperature certifies an actual incompatible pin configuration. For arbitrary positive temperature the factors remain the correctly weighted positive partition factors. This maintains a coarse \(O(g)\) log comparison even under any outer-variable prefix pins, although arbitrary center pins need not have product-supported boundary response. No general witness-extraction claim for other source families is made.

The fixed replay uses a proper connected 12-variable/12-row instance of three majority gadgets joined by three external NAE rows. It checks all \(2^{12}\) original binary words at each of nine fixed parameter/weight settings (36,864 full evaluations): anisotropic positive weights, mixed outer pins, and all outer bits pinned zero, each at \(\tau=0,1/2,1\). The actual norm always lies in the exact bounds (4),(6); the six pinned settings have singular local Grams; at hard zero temperature all product comparisons are equality, including a strict incompatible pin case whose zero baseline yields exact zero norm.

A separate exact Gaussian-integer control constructs quotient triangles with two cover components, one outside component, complex Hermitian PSD edge factors and arbitrary outside PSD Gram. It compares the brute duplicated-edge contraction against (3) using the required transposes. All 80 fixed controls agree and are real nonnegative, including zero cases (75 nonzero). No raw stock is used.

The product comparison is thus a concrete conditional strengthening of identity flattening, particularly under pinning and anisotropy. It supplies exact bounded-boundary feasibility acquisition, but not a universal method ensuring such comparators on every hard source decomposition.
