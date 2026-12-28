# Odd-characteristic Boolean response functions: a degree-reduced exact catalogue and quadratic residue profiles

C3/B4/C4, 2026-12-28. Pure finite-field Boolean function algebra and a measured response acquisition consequence. This is a cross-field complement to the characteristic-two top-form homology results. Odd characteristic makes the Boolean idempotence identity f²=f constrain the entire highest-degree coefficient bank, allowing a complete catalogue with one fewer exponent-degree than arbitrary polynomials. B4/C4 confirm distinction from their prior GF(2) prolongation, real symbol and GF(3) phase near-coordinate theorems. Standard residue-sum DP and Boolean affine coefficient hull methods credited. No actual data or general favorable degree guarantee.

## 1. Boolean functions over an odd finite field and their associated graded

Let F be a fixed odd-characteristic finite field of size p (for F3 specifically p=3). Work on the FULL BINARY template cube {0,1}^d, not on all F^d. Every F-valued function on this binary cube has a unique squarefree representation in

    B_F=F[z_1,...,z_d]/(z_i²−z_i).

Uniqueness follows by evaluating at characteristic subsets: the value at subset S is the sum of all coefficients on subsets contained in S, and induction by size gives every coefficient. The associated graded algebra for the squarefree degree filtration is

    E_F=F[z_1,...,z_d]/(z_i²),

with COMMUTING variables as before, but now over odd characteristic (not the alternating-sign exterior algebra). The highest-degree part of a Boolean-ring product comes from disjoint monomial supports in E_F, since repeated variables lower degree in B_F.

A function f is Boolean-valued precisely when

    f²=f in B_F,

since the only roots of u(u−1)=0 in a field are 0,1. Suppose f has exact positive degree t, with homogeneous top form q∈E_(F,t), q≠0. The degree-2t associated-grade part of f²−f is q². Hence Booleanity implies the necessary condition

    q²=0 in E_F.                                  (1)

This is a substantial condition in odd characteristic, unlike characteristic two where any positive-degree squarefree top form squares to zero automatically. If 2t>d the degree-2t space is zero, so (1) is automatic; the catalogue argument below then has no missing degree-t outside coefficients, and still works.

## 2. A single top pivot determines every outside highest-degree coefficient

Choose any nonzero coefficient of q, corresponding to a t-element coordinate subset S, and denote it by c≠0. Decompose q according to intersections of its monomial supports with S:

    q = sum_(I⊂S) z^I q_I(z_out),

where out consists of the d−t coordinates outside S, q_I is homogeneous of degree t−|I| in E_F on those outside variables, and q_S=c is the chosen nonzero scalar. The only q_I of degree t is q_empty; every other has degree at most t−1.

Consider in q² the coefficient along the full S monomial z^S, as a homogeneous polynomial in the outside squarefree algebra. In E_F a product z^I z^J contributes to this coefficient iff I,J are disjoint with union exactly S, i.e. J=S\I. Overlapping S indices yield zero in E_F, and other unions do not contribute. Thus (1) gives the exact polynomial identity

    2 c q_empty + sum_(empty≠I strictly⊂S) q_I q_(S\I) = 0
                   in E_F(out).                    (2)

The two terms I=empty and I=S combine into 2c q_empty because products commute; this factor is precisely why odd characteristic is important. Invert it:

    q_empty = −(2c)^(-1) sum_(empty≠I strictly⊂S) q_I q_(S\I).

Every coefficient of the entire highest-degree part supported OUTSIDE the chosen pivot S is thereby determined by all the remaining q_I whose degrees on outside variables are smaller than t. This does not assert (2) alone suffices for q²=0 or for Booleanity: it is one necessary identity used to reconstruct a candidate, which will be fully tested. If the outside cube has fewer than t coordinates, that degree-t part is zero (the identity then holds in its zero grade), so no missing coefficients are silently ignored.

**Complete catalogue algorithm.** For each t=1,...,min(r,d), each pivot S of size t, enumerate the nonempty-I coefficient arrays of q_I of the stated outside degrees, requiring q_S=c nonzero. Reconstruct q_empty by the exact formula above. Then enumerate all lower-degree coefficients of f, degrees≤t−1, on all d variables. Test the entire Boolean identity f²=f by exact squarefree product/coefficients in B_F (degree≤2t). Keep precisely passing functions. Include constants zero and one. Every actual Boolean-valued degree≤r function is included, since it has a pivot if nonconstant and its own exact data obey (2). Every returned function is Boolean by its final identity test. Use coefficient equality to deduplicate; no unknown degree-r symbol solving or approximation assumed.

For fixed t, the number of chosen nonempty-I top-data coefficients is

    sum_(empty≠I⊂S) binomial(d−t,t−|I|)
      = binomial(d,t) − binomial(d−t,t)
      <= (2^t−1)(d+1)^(t−1),

with binomial zero outside range. The lower coefficient bank has sum_(j<t) binomial(d,j)=O_t((d+1)^(t−1)) entries as well. Therefore the total catalogue enumeration is bounded by

    2 + sum_(t=1)^min(r,d) binomial(d,t)
              * p^{O_t((d+1)^(t−1))}

candidates times polynomial fixed-degree field operations and exact tests, or d^{O(r)} p^{O_r((d+1)^(r−1))} as a coarse r≥1 bound (handle d=0 by the two constants). Compared with unrestricted degree-r polynomials p^{Theta(d^r)} at fixed r, one exponent-degree is saved. There is no claim of a stronger bound uniform in growing r beyond the explicit coefficient count. For fixed odd p and template rank d=O(log N), degree≤2 gives a polynomial-size complete Boolean function catalogue; degree≤3 gives a quasipolynomial-size one. For larger p the dependence on log p in this exponent is explicit. This is a degree-class statement OVER F; a function of low Boolean polynomial degree in characteristic two need not have that degree over F, and we do not transfer such degrees without checking.

## 3. Quadratic Boolean functions depend on at most five finite-field linear readouts

For t=2 let S={a,b}, pivot coefficient c=q_ab≠0. Write

    q=c z_a z_b + z_a L_a(z_out)+z_b L_b(z_out)+q_empty,

where L_a,L_b are linear forms on the other coordinates. Identity (2) reduces to

    q_empty = −c^(-1) L_a L_b       in E_F(out).

Equivalently, for every two different outside coordinates i,j,

    q_ij = −[q_ai q_bj + q_aj q_bi]/q_ab.

In the BOOLEAN ring the product L_a L_b also has diagonal terms from repeated variables, which reduce to affine linear terms. If the original f has lower affine part ℓ, adjust that part exactly by the diagonal correction to obtain

    f = c z_a z_b + z_a L_a + z_b L_b
                       −c^(-1) L_a L_b + ℓ',

now as a true identity of Boolean polynomial functions. Thus each such degree-two Boolean-valued map is a function of at most FIVE finite-field linear or affine readouts:

    z_a, z_b, L_a, L_b, ℓ'.

The constant term of ℓ' is tracked separately if using homogeneous linear forms. Degree-one/zero functions require at most one such affine form. This is a bounded linear-readout representation, NOT a bounded number of physical input coordinates or a claim of a low rank over GF(2). The entire coefficient array and the chosen pivot are measured. For example over F3 the Boolean indicator of sum modulo 3 equaling zero is 1−(sum_i z_i)^2; it is genuinely quadratic for d≥2 and may depend on every template bit (flipping any bit at the all-zero vector changes it). Its small description is precisely in terms of a linear residue, not coordinate support.

This representation gives exact mean and conditional-mean computation even when the number of template bits is large and the complete catalogue cannot be enumerated. Given a degree-two Boolean function, acquire its five forms by the above coefficient formula after verifying Booleanity. For k supplied such functions collect their at most 5k homogeneous linear forms into a common vector readout

    L(z)=sum_i z_i v_i ∈ F^{5k},

with measured vectors v_i, track affine offsets. Compute the exact joint residue count on the uniformly random binary cube by a simple additive finite-group DP: start count 1 at residue zero; for each input bit i the new count at residue u is old_ count(u)+old_count(u−v_i). Fixed bits add their known vector and remove their branch. These are exact integers of O(d) bits, because they count binary assignments, not uniform F-field assignments. At the end evaluate the known k Boolean functions from the residues/offsets via their explicit formulas and aggregate counts of every joint Boolean output profile. This gives all actual feasible profiles and exact means, including after arbitrary template bit assignments, in p^{O(k)} poly(d) work for fixed odd p (more precisely at most p^{5k} states, with rank compression of linear forms optional). The previously established finite abelian residue DP tools are credited; the new contribution is the bounded number of exact readouts for *every supplied odd-field degree-two Boolean function* obtained from idempotence. If k=1 this is polynomial in d with constant p even without small template dimension.

## 4. Fixed finite controls

Verified pure JavaScript replay and exact result records:

    ../replay/c3-b4-c4-native-abstract-odd-character-Boolean-degree-graded-pivot-catalogue-mean-preserving-selector-fixed-finite-control-20261228-replay.js
    ../replay/c3-b4-c4-native-abstract-odd-character-Boolean-degree-graded-pivot-catalogue-mean-preserving-selector-fixed-finite-control-20261228-result.json

All exact tests passed. For the catalogue theorem these enumerate every Boolean truth function on d=1,2,3,4 bits for p=3,5,7, recover its exact coefficient representation by Möbius inversion, and check every relevant outside top-pivot identity. There are 197,436 function/field/cube cases and 868 nontrivial outside pivot coefficient tests. A separate explicit degree-two pivot catalogue enumeration with full Boolean testing (not simply deriving its count from the truth table sweep) attempts 236,439 candidates at (d,p)=(4,3), obtaining 334 distinct Boolean maps, and 188,125 candidates at (3,5), obtaining 70 distinct maps. In both cases the complete sets agree exactly with the exhaustive true degree≤2 Boolean truth tables. For the general top identity a fixed graded control on six variables over F5 uses q equal to the sum of all degree-three monomials: the degree-six square coefficient is binomial(6,3)=20=0 mod5, so the top-pivot reconstruction applies (this is explicitly a GRADED form check, not a claim it is a Boolean function's top). The actual six-bit F3 sum-mod3 indicator has degree two and passes its six outside pivot checks. Other selector bank tests in these same records support the following/companion measured response application. No raw stock access, no physical instance generation.

## 5. Measured actual-row response application of the catalogue

For actual positive exact-one rows of three Boolean bits, equality of their sum to 1 over any odd characteristic F is equivalent to equality as an INTEGER count: counts are 0,1,2,3 and only 1 is congruent to 1 for an odd prime characteristic≥3. Thus if the material response functions are required to be Boolean-valued individually on the template cube and represented by degree≤r polynomials over this field, all actual row constraints are exactly LINEAR coefficient equations

    f_i+f_j+f_k=1  over F.

This differs from characteristic-two odd parity, where count three is also allowed and pair product constraints are needed. Prescribed template functions must themselves be Boolean and have verified representations in the chosen odd-field feature class; a GF(2)-affine function is NOT automatically low-degree over this field. There is no general degree-transfer assumption.

One can start with a global affine coefficient system of these actual linear row equations and prescribed templates, then refine each material coefficient projection by its intersection with the complete Boolean catalogue just acquired (or enumerate the projection directly when its measured rank is small). Take the F-affine hull of the finite admissible list and pull it back as linear restrictions on the global coefficient array; repeat to a fixed point. This is the prior semantic affine-hull saturation idea in this new field/function space, and every true universal response survives. Optionally filter admissible functions by a prescribed real mean, verified by exact uniform binary-cube counting (for degree two the five-readout DP above gives it for supplied functions even at large d). This step is exact for the measured function/mean class, not an assumption that all true targets meet it.

A particularly useful candidate bound follows: any affine projection of dimension one over an odd field contains at most TWO Boolean-valued functions. Indeed along a nonconstant coefficient line f_0+t u, u is a nonzero function, so some mode has u≠0. At that mode t↦f_0+t u is injective, and only two values 0,1 are allowed. Thus in a verified rank-one projection there are at most two true candidate maps after Boolean and optional mean filtering. The companion measured two-map selector theorem can exploit this. The finite catalogue and linear coefficient system alone do NOT solve arbitrary residual selector CSP, and no generic rank-one projection guaranteed. As always failure of universal response synthesis on a chosen template does not prove global exact NO.

## 6. Complete mean-preserving two-map bank becomes ordinary 2SAT

Continue with the measured acquired Boolean map catalogue of §5. Suppose each material has one or two possible maps after exact filtering. A material with two maps can be written

    f_i(η)=f_i^0(η)+t_i d_i(η),    t_i∈{0,1},

using field addition, with d_i=f_i^1−f_i^0 a nonzero function. The two candidate functions are individually Boolean on every mode by the catalogue tests. Their difference therefore takes values in {0,1,−1}. The constant selector chooses one candidate for ALL modes. All original row owner IDs are kept; verified identical material aliases may share a selector but no such merging is necessary for the classification.

Test each actual row on all at most eight assignments of its distinct unknown selector bits. Because the maps are Boolean, the row is exact-one at every mode iff the F-polynomial coefficient equality f_i+f_j+f_k=1 holds. This is a polynomial check at fixed degree, not a heuristic row score. Every row with at most two distinct selectors gives an arbitrary unary/binary finite relation, hence exactly 2CNF-definable. A fixed-only row is checked directly.

For a row with three distinct two-map choices, define the three nonzero difference functions d_1,d_2,d_3. The coefficient equality is

    t_1 d_1 + t_2 d_2 + t_3 d_3 = 1−f_1^0−f_2^0−f_3^0

over the measured function coefficient space F. If the rank of these three columns is at least two, the affine solution set in F³ has dimension at most one. Its intersection with the BINARY selector cube contains at most two tuples. To see this for a line, choose a coordinate along which its direction is nonzero; the line parameter injects into that field coordinate, and only the two values 0,1 are allowed. As before, an empty, one- or two-tuple relation is exact 2CNF (for two tuples fix shared coordinates and tie differing coordinates to one representative by equality or complement).

If the three difference functions have rank one, write d_i=c_i d with common nonzero d and nonzero field scalars, choose d=d_1 and c_1=1. At any mode with d nonzero, all differences are nonzero Boolean differences. They have values +1 or −1, so the scalar ratios c_i belong to {+1,−1}. The function d itself, being the first Boolean difference, takes values only 0,+1,−1. If d takes BOTH signs on its support, choose a mode of each sign. For every material in the row its difference changes from +1 to −1 or conversely between these modes. Its two Boolean candidate values are forced: difference +1 means (f^0,f^1)=(0,1), difference −1 means (1,0). Hence for ANY common selector choice its actual bit at the second mode is the complement of its bit at the first. All three row bits complement; an integer-one triple would become integer-two, impossible for universal exactness. Thus a nonempty rank-one triple relation requires d to be one-signed on support. In that case the base triple is fixed on its entire support, and its selected bits are exactly the selector triple with certain coordinate complements. The universal relation on that support is a single translate of the ordinary three onehot tuples. Outside the support the row is fixed independently of selectors. So if the relation is nonempty it consists of exactly those three tuples and the row is automatically exact at every inactive mode. This is the odd-field **projective same-difference** hard-row classification, analogous to the characteristic-two same-function classification but with signs distinguished.

Now impose a particularly useful measured additional condition: for every two-map material the two Boolean functions have the SAME uniform real mean on the template cube. Their number of ones is equal, and since they are distinct, their difference must take both +1 and −1 somewhere (equal positive/negative counts; otherwise the difference of means would be nonzero). It follows that every all-unknown rank-one triple is infeasible, rather than a three-state hard row. All nonempty row relations in the measured bank are therefore exactly 2CNF.

**Theorem.** If the acquired complete local Boolean response catalogues all have size at most two and their maps in every two-element catalogue preserve the same prescribed mean, exact universal response selection on all actual positive rows is ordinary 2SAT. Completeness is for the measured odd-field degree/feature and mean class: a true response survives the coefficient hull refinement and lies in every filtered catalogue, so its selectors pass all clauses. Conversely a satisfying assignment chooses actual Boolean functions whose F-row coefficient equalities are exact integer-one at every template mode, with all prescribed fixed readouts and means. These produce genuine physical exact words, hence there is no untracked global normal consistency requirement for the full actual-row problem. Additional unrelated chart restrictions must still be verified separately.

The exact same mean-preserving observation also removes the hard groups in the earlier CHARACTERISTIC-TWO two-map residual theorem: there f^1=f^0+d over GF(2), and equal real means of the two Boolean maps require equal numbers of 0→1 and 1→0 flips on support d. Thus f^0 is NOT constant on that support. But a measured hard same-d row of universal relation size three required every base bit to be constant on it (the three-point onehot set has trivial binary translation stabilizer). Contradiction. This gives the same complete pure 2SAT conclusion for a measured mean-preserving two-map bank whose actual row exactness is tested by parity AND pair-products over GF(2). It is not a theorem that prescribed means or low projection ranks can always be found.

If the mean-preserving condition is not met, retain the explicit odd-field hard groups by projective difference up to scalar. For a nonempty group its common support indicator is exactly 1[d≠0] (a Boolean one-sided-difference support), so its hard row activity and actual physical paid mass are governed by the already established mode-dependent formula. In particular for selected easy selectors, only paid rows and active hard rows can fail at the chosen mode; the earlier actual cubic weight/parity trim gives D≤2*(paid+active) for N divisible by three. This does not assert helpful inactive modes always exist. For supplied degree-two odd-field candidate maps, each support indicator can be evaluated using the at most TEN linear readouts of its two maps from §3; joint profiles of a measured small bank of such functions or separate local-bank conditional expectations can optimize or upper bound active hard mass by exact finite residue DP. All physical multiplicities and verified legal output counts retained. No generic easy hard constraints or favorable active profile inferred.

The exact finite replay cited in §4 includes independent selector controls: 157,464 equal-mean three-pair banks on a four-mode binary cube all have at most two universally allowed triples (maximum two); all 720 tested affine lines over p=3,5,7 between two distinct Boolean functions have exactly two Boolean points; and all 23,616 projective common-difference triple banks include 3,896 with bidirectional sign, every one universally infeasible, and 1,400 genuine hard three-tuple cases with one-sided support (every inactive mode checked independent of selector). This is purely finite function algebra, no physical data.

No general NP⊆QP/BPP, arbitrary odd-field low response degree guarantee, or complete fixed-gap solver is established. The contribution is a mechanically complete odd-characteristic Boolean function catalogue with a genuine degree-reduced exponent, a concrete bounded-linear-readout counting tool for quadratic responses, and a conditional exact mean-preserving two-map 2SAT backend.
