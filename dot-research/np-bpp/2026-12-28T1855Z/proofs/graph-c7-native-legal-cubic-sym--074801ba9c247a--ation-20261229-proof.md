# Canonical mixed cubic phases with a low-codimension symmetric common-kernel completion

**Date:** 2026-12-29. Actual finite legal policy groups, explicit cubic coefficients and supplied/verified symmetric completion. This is a distinct conditional route from fixed rainbow shores and low common embedding. No raw data, generic completion, or generic favorable basin.

## 1. Scope and exact cubic expansion

For a fixed field p=2 or 3, let V be a vector space containing the actual local coordinate embeddings v_i(x_i), linear in the local homogeneous legal indicator coordinates. The legal groups are binary or ternary pairs 00,10,01. The observed canonical top cubic is

  P_3(x)=sum_{i<j<l} T(v_i(x_i),v_j(x_j),v_l(x_l)),

where T is a supplied symmetric trilinear completion agreeing with the literal distinct-group coefficient bank. Assume a supplied subspace W of codimension k such that T|W^3=0. This follows, for example, from a supplied symmetric slice-rank-k decomposition: take the intersection of kernels of all its slice linear forms. That sufficient condition does not presume that arbitrary nonsymmetric completions can be symmetrized by averaging in small characteristic.

Choose a linear complement with basis u_1,...,u_k and express v_i=w_i+sum_s a_{s,i}u_s, w_i∈W. All local coordinates a and w are linear in group indicators. Expand each unordered distinct-group triple by the number of complement arguments. The W^3 contribution vanishes. For exactly one complement argument s, define

  E_s=sum_i a_{s,i},
  B_s=sum_{j<l} T(u_s,w_j,w_l),
  C_s=sum_{j<l} (a_{s,j}+a_{s,l}) T(u_s,w_j,w_l).

Its exact contribution is E_s B_s−C_s. Indeed the product sums over all choices of the U group i and unordered two W groups; subtract precisely i=j or i=l. No term is divided by factorial; the role of the U group identifies that choice. Each collision C_s involves at most two actual groups. A product of multiple coordinate functions within one legal group is itself a local function; on binary or ternary pair domains every local function has a canonical affine representation in the one/two indicator coordinates. Therefore C_s is canonical degree<=2 on the legal product.

For exactly two complement arguments, index unordered labels s<=t. Put

  a_{st,ij}=a_{s,i}a_{t,j} + 1[s<t]a_{t,i}a_{s,j}  for i<j,
  E_{st}=sum_{i<j} a_{st,ij},
  L_{st}=sum_l T(u_s,u_t,w_l).

The contribution is

  E_{st} L_{st} − sum_{i<j} a_{st,ij}(T(u_s,u_t,w_i)+T(u_s,u_t,w_j)).

For equal labels only the one distinct-group assignment is used, not twice that value; for unequal labels both assignments appear once, even in characteristic two. The collision term again involves only two actual groups. Thus after fixing all E_s and E_{st}, every above contribution is canonical degree<=2. The arbitrary original lower degree<=2 polynomial remains unchanged.

The exactly-three-complement term is the coefficient-linear functional of degree-three divided-power orbit sums: use the product across actual groups

  g(x)=product_i (1+sum_s a_{s,i}(x_i)t_s)

in the commutative ring of polynomials truncated at total degree three. The degree-one and degree-two coefficients are precisely E_s and E_{st}, including repeated labels. Degree-three coefficients count every distinct-group label assignment of its multiset exactly once. Their linear combination with the symmetric values T(u_s,u_t,u_r) is the remaining cubic term. This follows directly from multiplication of the factors, with no low-characteristic division.

All these identities are exact on the full legal product. The supplied completion can be verified from actual coefficients and T|W^3 using a basis; the formulas for the quadratic collision bank and all local functions are mechanical polynomial work in the explicit matrix/tensor size.

## 2. Conditional profile and finite unit-character enumeration

Let U be the finite abelian multiplicative group of units with constant coefficient one in that truncated ring, V_3 its subgroup of one plus homogeneous degree-three polynomials, and Q=U/V_3. Then

  |Q|=p^{k+binom(k+1,2)}.

A quotient value is exactly the pair of degree-one and degree-two coefficient arrays; this is a group quotient, not an assertion that these arrays are independent under the legal product. For each q∈Q, fixing those arrays makes the first two contributions above canonical quadratic. Write that quadratic (including collisions and original lower terms) as R_q. Define h_q(g)=1[g mod V_3=q] chi_p(L_3(g)), where L_3 is the indicated linear functional of degree-three coefficients. For v∈V_3,

  h_q(gv)=h_q(g) chi_p(L_3(v−1)),

because multiplication adds only the top coefficients. Its normalized Fourier transform is supported on characters restricting to the displayed character on V_3. This is a coset of the annihilator of size |Q|. Let g_q be any representative of q, e.g. with top coefficients zero. For each compatible character psi,

  hat h_q(psi)=h_q(g_q) conjugate(psi(g_q))/|Q|.

This follows by summing exactly over the coset g_q V_3; incompatible chars sum to zero. Thus coefficient absolute sum is exactly one, per q. We can express the whole cubic phase as sum over q of chi_p(R_q(x)) h_q(g(x)); expansion total coefficient absolute sum <=|Q|. Each compatible character of the actual unit product factors into per-group complex unit weights.

Crucially this expansion can be mechanically enumerated in p^{O(k²)} time, without enumerating the larger full unit group p^{O(k³)}. For every nonzero monomial multiindex alpha of degree<=3 whose exponents are not all divisible by p, set formal generator g_alpha=1+t^alpha. Its cyclic order is p^{s_alpha}, where s_alpha is the smallest positive integer with p^{s_alpha}|alpha|>3. Frobenius gives g_alpha^{p^j}=1+t^{p^j alpha}. Every degree-one through degree-three monomial beta lies in exactly one chain beta=p^j alpha with p-primitive alpha. Ascending-degree coefficient elimination proves unique digits: if current product has the wrong coefficient at beta, multiply by (1+t^beta)^a for the unique a∈{0,...,p−1} correcting that coefficient; lower coefficients are unchanged. For equal degrees, these multiplications affect only the chosen coefficient at that degree. Consequently every unit has a unique product of the primitive generators with base-p exponent digits, and U is exactly the corresponding direct product of cyclic groups. No discrete logarithm oracle is needed.

The top subgroup V_3 is generated by 1+t^beta for degree-three beta. Each is the final p-power in its primitive chain (a chain reaches degree three at most once). Character frequencies l_alpha modulo p^{s_alpha} restrict to the top subgroup by the congruence l_alpha mod p on those chains. The required congruence is the functional L_3's coefficient of beta. Frequencies in other chains are unrestricted. Enumerating all satisfying frequency tuples yields exactly |Q| characters; character evaluation uses the triangular exponent-digit algorithm, polynomial in the coefficient array size O(k³). This also gives the exact Fourier coefficient from g_q above as an explicit root of unity times 1/|Q|. For p=2,3 the orders divide respectively four or nine in degree three; the combined root fields remain fixed degree.

An optional more elementary implementation can directly compute each chosen q representative and each product of local character values, so there is no issue of constructing an extension of a subgroup character by generic abelian group algorithms.

## 3. Algorithmic consequences and limitations

For both fields independently supplied completions, multiply the two expansions and include any existing local weights. The resulting phase bank is a linear combination of the prior canonical mixed quadratic phases with arbitrary local weights, total coefficient absolute sum <=2^{O(k_2²)}3^{O(k_3²)}. The number of explicitly enumerated quadratic/profile/character terms is at most the square of that bound. The previously verified deterministic weighted quadratic additive phase oracle therefore gives additive error tau in total time exp(O(k_2²+k_3²)) poly(N,1/tau), selecting its term error inverse in the coefficient absolute sum. All local roots used here are fixed finite orders, compatible with the weighted phase proof; if using exact low-rank Fourier arithmetic, the cyclotomic field remains constant degree after adjoining them. Thus inverse-polynomial accuracy and supplied k_2+k_3=O(log N) reach the target quasipolynomial time for this conditional phase oracle.

Alternatively the universal weighted quadratic PRG fools every term simultaneously, requiring base accuracy tau exp(−O(k_2²+k_3²)). It need not enumerate the terms or characters itself. Its seed remains O(log(N/epsilon) (log log(N/epsilon))²); shortened seed in the regime k²=O(log N), and target seed O(log²N) if k²=O(log²N/(log log N)²). Distinguish this direct PRG accuracy from the enumerated deterministic additive oracle's wider k=O(log N) regime. A bounded-L1 tilt and favorable basin may then yield verified legal witnesses under those separate premises. No basin is asserted here.

A related C7 construction independently peer-checked by Graph shows that a nonsymmetric low-codimension common-kernel completion agreeing with a symmetric off-group tensor can be made symmetric after a bounded actual group treatment with quadratic codimension overhead. The present division-free expansion starts **after** such a valid symmetric completion is supplied; it does not infer one automatically from arbitrary cut rank. The separate GF2 nonclassical integrability/Z4 quadratic route is complementary, not needed for this divided-power expansion. In particular characteristic two or three does not justify dividing a symmetrized expression by six.

## 4. Independent exact finite controls

Generated 108 symmetric coefficient banks over GF2/GF3, complement dimensions k=1,2,3, residual dimension two, five through eight legal groups and zero W³ coefficients. For 3,240 fixed legal policies, direct evaluation of 98,370 unordered actual triples agreed with the exact one-, two-, and three-complement expansion, including 121,620 one-complement collision evaluations and 204,420 two-complement collision evaluations. Random local finite lookup values were used, a stronger purely algebraic test than only homogeneous indicator values.

Independently, for each of the 108 bank controls, constructed the full primitive-monomial chain system in the degree-three truncated ring. Triangular encoding, multiplication versus cyclic exponent addition, exact top subgroup character restriction and exact count of compatible frequency tuples equal to the degree<=2 quotient size were all verified, yielding 108 checks of each kind. These are finite arithmetic tests, not a raw instance or an implementation of the previously proved phase oracle. No full-domain universal solver claim follows.
