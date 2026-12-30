# Prime-power cyclic normal interfaces: unit orbit layers, two augmented responses, and exact minimum physical modular support

NAV, 2026-12-27. This extends the rank-one FIELD proof separator DP to genuine prime-power torsion, where normalizing arbitrary nonzero coefficients to 1 is generally invalid. The condition is a VERIFIED cyclic normal-cut subgroup at each edge of a supplied leaf tree. No general acquisition or small cyclic-cut tree on arbitrary native inventories is asserted. We retain actual physical coefficient owners and require a genuinely nonzero augmented response, NOT response 1.

## 1. Modular direct separator and actual cyclic cut verification

Let R=Z/p^a Z for a certified prime p and integer a>=1, with modulus m=p^a. An actual collection of local-profile-substituted integer equations has normal coefficient columns v_e in R^d and right-hand sides b_e in R; e is the actual physical row owner. A modular obstruction is

    sum_e c_e v_e=0 in R^d,        sum_e c_e b_e !=0 in R.

Every exact integer/Boolean extension would satisfy these equations modulo m and thus cannot coexist with this certificate. Prices p_e (use a different name from the prime) are arbitrary nonnegative rational actual owner prices, and the objective is the sum of prices over coefficient entries c_e!=0. Coefficients need NOT be units. A genuine nonzero response may be a nonunit, and must not be normalized to 1.

For a subset S define U(S) to be the R-module span of its actual normal columns, and

    W(S)=U(S) intersect U(E\S).

For a global normal-zero coefficient vector, the partial normal sum of S lies in W(S), because its complement cancels it. Conversely any w in this intersection is the partial sum of some global normal-zero coefficient vector: represent w by columns of S and -w by columns of its complement, concatenate. Thus W(S) is exactly the image of the full homogeneous coefficient kernel under the actual partial normal-sum map.

Require a rooted binary leaf tree on the actual columns in which W(S) is a CYCLIC additive subgroup of R^d for every subtree cut. The singleton and root cuts are automatically cyclic. This can be checked by exact integer subgroup lattice arithmetic: U(S) lifts to the full-rank lattice L_S=m Z^d + span_Z{v_e:e in S}, using any integer representatives. The intersection lifts to L_S intersect L_(E\S). Compute its lattice basis by Hermite/Smith operations and the quotient by m Z^d by Smith normal form. The resulting finite abelian group identifies precisely W(S); check it has at most one nontrivial cyclic factor and recover its generator. Its order is p^s, 0<=s<=a. All input and lattice arithmetic have polynomial bit size in dimensions and log m. This is a condition on the actual modular subgroup, not a claim that a field rank-one cut remains cyclic at higher prime powers. In particular the logarithm of group size is not identified with the number of cyclic generators.

## 2. Unit orbits of a cyclic subgroup and two true response representatives

If W(S) is nonzero of order p^s, fix a verified generator w. Its elements are alpha w for alpha modulo p^s. Every nonzero element has the form alpha=p^j u, where 0<=j<s and u is a unit modulo p^{s-j}; choose any unit lift lambda in R of u. It is then lambda p^j w. Unit multiplication acts transitively on each of these s layers (orbits), represented by the canonical boundary vector u_j=p^j w. Include the zero boundary as one additional layer. Multiplication of a coefficient vector by any unit of R leaves its exact support unchanged; the normal and augmented values both scale by that same unit. No such support claim is made for nonunit multiplication.

For each canonical boundary u (including zero), store:
- a cheapest actual coefficient vector on this subtree with partial normal sum u, arbitrary scalar augmented response r;
- a cheapest actual coefficient vector with the same u and response different from the first attained r, if one exists.

Record actual responses in R, costs, and witness backpointers. Empty coefficient vector is always the first zero-boundary state, cost zero and response zero; ties can choose it. Its second state is exactly the cheapest zero-boundary nonzero augmented response, which may be NONUNIT. No attempt to normalize its response to 1. If a nonzero boundary layer has no witness, both records are absent.

Exactly as in the field theorem, for any single forbidden scalar beta in R, one of the two retained records has minimum possible price among canonical-boundary witnesses with response !=beta, if such a witness exists. If the first response is allowed it is a true unconstrained optimum; otherwise the second is optimum excluding it. Equal costs and zero prices are harmless. For an actual nonzero boundary lambda u with lambda a UNIT, choose any such unit representation. Multiplying an actual old coefficient vector by lambda^{-1} converts its boundary to the canonical u with the same cost, and the newly forbidden canonical response is a single scalar because unit multiplication is a bijection of R. Thus at most two records per layer suffice for all future joins. This is not a claim that unit multiplication is transitive on all nonzero boundaries or responses.

## 3. Exact binary joins and their optimality

Fix a canonical boundary u of a parent subtree S, and optionally a forbidden parent augmented scalar beta. Each of its two children enumerates all its at most 2(a+1) available layer/record options. For a nonzero child layer u_i, attach a unit scalar variable lambda_i; that option contributes normal lambda_i u_i and response lambda_i r_i, at unchanged price. For a zero child layer, take its selected actual record with no variable scale: normal zero and its stored response, price as recorded (empty included). This restriction on zero-boundary scaling is sufficient, as the proof below shows. For an option pair solve the genuine compatibility relation

    sum over active nonzero-layer child i of lambda_i u_i = u in R^d,

with every active lambda_i a UNIT of R, and, if required,

    sum over active nonzero-layer child i of lambda_i r_i
      + sum over zero-layer child records r_i != beta in R.

There are at most two scalar variables. Section 4 gives a bit-polynomial exact feasibility method independent of p^a cardinality. If feasible, combine the actual scaled child coefficients and their costs (disjoint child physical owners). For the first parent record choose the minimum price option pair with the required normal sum and no response inequality; for the second repeat forbidding the first attained response. For zero boundary the first is empty. Retrieve the actual selected unit scalars and backpointers.

**Completeness of the two-response join.** Consider any true partial vector with the required parent normal u, and with the parent response inequality if imposed. Each child normal sum lies in that child's W(S_i): its sibling and some exterior normal representation of -u together show the complementary partial cancellation. (At the root u=0 is automatic.) If a child boundary is nonzero, fix a unit lambda representing its ACTUAL boundary in its canonical layer. Normalize its old coefficient vector by lambda^{-1}. For the fixed current other child response, preserving the parent's inequality excludes at most one normalized response, since lambda is unit. Replace by one of the retained two records of no greater cost meeting that single exclusion, and scale by lambda; if no inequality simply use the first. The child normal sum is unchanged. If a child boundary is zero, simply replace by one of its two actual zero-boundary records (no scaling needed). The exterior/other response again excludes at most one actual scalar, so the two-record property gives a no-costlier replacement. In particular if its old response was nonzero we need not retain that value exactly; we only preserve the specified current parent response inequality. Do this sequentially with the current actual other response, so every replacement maintains the inequality. Normal compatibility is unaffected throughout. Thus a genuine optimum for each parent query admits a combination of retained options with no higher price, and conversely all computed option combinations have actual coefficient witnesses. This proves exactness by induction.

At a single original column e, for a canonical u solve c_e v_e=u, optionally b_e c_e!=beta. One may test empty support and allowed support {e}, choose the cheapest feasible actual coefficient; no coefficient enumeration needed. Empty costs zero, any nonzero coefficient costs exactly its actual row price. At the root the zero-boundary second record is precisely the minimum physical support price of a nonzero modular separator (or none). Reconstruct all entries by the stored actual scales in R, and verify on the original rows that the normal sum is zero and augmented response genuinely nonzero. No division by a possibly nonunit response occurs. Unit scales and zero-layer choices keep actual support costs exact.

A parent has at most a+1 canonical boundaries and two queries each; each query considers O((a+1)^2) option pairs. Thus polynomially many joins, O((a+1)^3) pair queries per node, aside from actual cyclic-cut subgroup computation. The number of states depends on the exponent a, not the cardinality p^a.

## 4. Exact constant-variable congruence solver with unit and nonzero-response restrictions

We prove the local feasibility assertion instead of treating a modular nonunit as a field element. Write the normal compatibility equations as A lambda=y over R, with k<=2 variables (at a leaf, k<=1 and no unit requirement). Compute an affine solution or reject by Smith normal form of the integer congruences. Explicitly, after unimodular row/column transformations, each pivot d_i has condition d_i lambda'_i=y'_i modulo m, feasible iff gcd(d_i,m) divides y'_i; free variables and extra zero rows are handled in the usual way. A pivot solution is a reference plus multiples of m/gcd(d_i,m), and undo the variable transform. Thus we can represent the full affine solution set as

    lambda = lambda^0 + K z,       z in R^ell, ell<=k,

with explicit kernel generator columns. Redundant parameter values cause no issue. For k=0 it is a single point. Each unit requirement is now an affine inequation lambda_i(z) mod p !=0. The optional augmented forbidden-response condition is one affine inequation

    h(z)=h_0+sum_j h_j z_j !=0 modulo p^a,

including the fixed response constants from zero-layer children. There are at most two unit requirements, and at most one response restriction.

**Small prime p=2 or 3.** Enumerate the allowed nonzero residues modulo p of just the unit-constrained variables (at most (p-1)^2 combinations). Add each residue r_i as the linear congruence

    p^{a-1} lambda_i = p^{a-1} r_i modulo p^a.

Compute an affine solution again by Smith form. Within it the response condition, if imposed, is feasible unless h is IDENTICALLY zero (all its affine coefficients vanish in R). Indeed if the reference's response is nonforbidden take it; otherwise add one kernel generator whose response change is nonzero, if any. Unit residues are already enforced exactly by the added congruences, so that change cannot invalidate them. This gives an actual feasible point or exact infeasibility in each residue case, and their finite union.

**Prime p>=5.** After the original affine normal parameterization, inspect the at most two unit polynomials over F_p. If any is identically zero, that requirement is impossible. For the optional response inequality, if all h_0,h_j vanish modulo p^a, no solution. Otherwise choose integer residues of these coefficients, let nu be their minimum p-adic valuation among nonzero coefficients (0<=nu<a), divide all by p^nu, and reduce this affine polynomial modulo p. It is a NONZERO affine polynomial over F_p. Requiring its first surviving digit to be nonzero is sufficient for h(z)!=0 modulo p^a. This last condition in isolation is stronger than the original response inequality, so we must justify that it does not accidentally reject a joint feasible query.

There are now at most three nonzero affine polynomials over F_p in at most two parameter coordinates: the unit ones, and this first-surviving-digit polynomial if the response inequality is present. Their product is a nonzero polynomial of total degree at most three. On the Cartesian grid z_j in {0,1,2,3}, the product cannot vanish everywhere, by elementary polynomial interpolation over F_p and the four distinct field elements. Pick a tested point where all factors are nonzero, lift those same small integer parameters to R, and evaluate the actual normal, unit, and full augmented conditions; it is a genuine feasible point. This proves that whenever none of the individually checked affine restrictions is identically impossible, ALL the required restrictions are jointly feasible. We did NOT assume that first-digit nonzero is necessary for every feasible point; existence of one such simultaneous point suffices. If an individually impossible restriction was detected, clearly no actual solution existed. Thus this grid algorithm is an EXACT feasibility oracle, including at arbitrary high valuation/response beta, not a relaxation. Without a response exclusion omit its factor; with no free parameters just check the fixed point.

Every operation here (Smith form, gcd, residue, valuation, parameter evaluation) has polynomial bit complexity in dimensions and log m. The small-prime enumeration is bounded by four cases, the large-prime grid by sixteen points per affine solution. The choice of a large prime does not make local feasibility enumeration proportional to its size. It relies specifically on the prime-power ring and at most two scale variables/three inequalities in this binary join.

## 5. CRT extension when factorization and layer count are available

More generally suppose the modulus m has a SUPPLIED or independently verified prime-power factorization m=product_i p_i^{a_i}, and each actual cut subgroup is cyclic. The Chinese remainder isomorphism splits U(S), W(S), and all normal/response values componentwise, because coefficients range over the full residue ring. Each local W_i is cyclic of order p_i^{s_i}; unit orbits in W are indexed by the tuple of zero/nonzero valuation layers in these components, with at most product_i(s_i+1) canonical boundaries. Unit multiplication acts transitively on each such tuple by CRT; the same two cheapest distinct ACTUAL response representatives work for each tuple, because multiplication by a unit remains a bijection on the whole residue ring.

For a binary join of fixed options, normal congruences and unit constraints split componentwise. To require the total response !=beta modulo m, at least one component must have its response unequal to beta_i. Check unrestricted normal/unit feasibility in every component; then try a component with the additional inequality using Section 4 and retain any success. CRT-recombine the chosen unit scalars (each is unit in its component). Conversely every global feasible join supplies such component values and some differing component. Thus exact CRT join feasibility follows with polynomial overhead in the factorization description. The number of interface states is the measured product of layer counts, not automatically small; factoring arbitrary integers efficiently is not assumed. Prime powers are the principal unconditional-in-modulus-size statement for a verified cyclic tree. This is not a claim that arbitrary composite cut subgroups are cyclic or that general rank-one field trees pass this ring test.

## 6. Strict actual prime-power-only physical profile obstruction, with cyclic actual proof cuts

The following is not merely a field obstruction disguised by rescaling. Consider an actual partial positive exact-one system with four labels x_1,...,x_4, three a_1,...,a_3 and two y,z. There are six distinct private pad labels p_i,q_i (i=1,2,3) and one p_*; hence 16 labels total. Rows:

    x_i + a_i + p_i = 1,     x_{i+1} + a_i + q_i = 1  (i=1,2,3);
    x_1 + x_2 + y = 1;
    x_3 + x_4 + z = 1;
    y + z + p_* = 1.

These are nine actual proper distinct ternary rows, incidence connected, each label degree <=3. Fix all six p_i,q_i to 0 and p_* to 1 as the actual profile. Then the equality PATH forces x_i=x for all i and a_i=1-x. The two sum rows give y=z=1-2x, and the final row gives y+z=0. Hence 4x=2. Over Q this profile is feasible (x=a=1/2, y=z=0). Over EVERY odd prime field it is feasible by inversion of 2. Over F2 it is feasible with x=0,a=1,y=z=1. But modulo 4 it is IMPOSSIBLE. In particular no rational or prime-field direct separator exists on these equations, while a modulo-4 separator does. Actual Boolean/integer extension is impossible. This is a genuine prime-power obstruction.

Let g denote the coefficient of the final row, s,t the two sum row coefficients, and e_i,f_i the equality row pair coefficients. Normal cancellation on the unpinned labels gives from a_i, y,z, and the x_i successively

    f_i=-e_i,     s=t=-g,
    e_1=g, e_2=2g, e_3=3g,       4g=0.

Conversely these equations suffice for every actual remaining normal-coordinate cancellation. The actual substituted RHS entries are 1 for the six equality and two sum rows, zero for the last row. The augmented response is therefore

    sum_i(e_i+f_i)+s+t = -2g.

Over Z/4 the full normal coefficient kernel is a single CYCLIC module, parameter g unrestricted; its response is nonzero precisely for g odd. All nine physical row coefficients are then nonzero, including the nonunit e_2=2g and f_2=-2g. Consequently the exact minimum unit-price modular separator has support all nine physical rows, price 9. No proper subset suffices. Moreover EVERY normal cut subgroup W(S) of this nine-row bank is cyclic: by Section 1 it is the image of this cyclic full kernel under the actual partial-sum map. Thus ANY rooted binary tree of these actual columns meets the verified cyclic-subgroup condition. The modulus-4 DP genuinely has to handle nonunit scalars in its physical witness and a nonunit response (equal to 2). Treating that response as unit-normalizable would fail. For any p^a with odd p, the kernel parameter g must zero; for modulus 2, response always zero; for modulus 2^a with a>=2, g a multiple of 2^{a-2}, and a nonzero response occurs for odd multiple, still with all nine original owners nonzero.

Complete this partial system into an actual connected proper square cubic native inventory without changing the profile feasibility conclusions: take three copies of every label and row. For every missing incidence slot of an old label x (its degree d_x<=3 has 3-d_x deficits), add two fresh private labels u,v and three rows (x^(1),u,v),(x^(2),u,v),(x^(3),u,v). Old copies then each have degree3 and every new label degree3. There are 3*16-3*9=21 missing slots, so total labels 3*16+2*21=90, total rows 3*9+3*21=90. Rows are proper and distinct; each completion pair uses its own labels, and the three rows differ by the old copy. Each partial copy is connected, and deficit pair rows join the three copies, so global incidence connected. Fix all three copies of the seven actual pad labels to their stipulated values. These completion rows imply equality of an old label's copies over any additive ring, and allow arbitrary original equal-copy assignment by selecting u+v=1-x (e.g. u=1-x, v=0). Thus the full 90-physical-row profile is feasible over Q and every prime field, impossible modulo 4, exactly as the partial system. The original first-copy nine rows are actual physical owners and give the verified modulo-4 separator on that subbank. The exact minimum price 9 and cyclic-cut statement are for that actual nine-row proof bank, NOT a claim that the full 90-row minimum is 9 or the full coefficient kernel is cyclic. One can give the full raw rows with prices and explicit profile/rational/modular assignments for reproduction. This physical control has short cycles and is not a high-girth or global robust gap claim.

## 7. Scope

The result provides an exact min-weight original physical modular proof oracle for verified cyclic-cut leaf trees over prime powers, including a genuinely non-field-detectable actual profile. It can be used in the earlier cross-field proof ensemble and integer local projection certificate framework when this measured structure is available. No generic algorithm for finding a cyclic-cut tree on arbitrary modular row banks is claimed; every supplied tree can be checked exactly by subgroup arithmetic, or simple candidate acquisition can return UNKNOWN. No general small number of cyclic layers across arbitrary composite moduli or unknown factorization is assumed. No NP inclusion or arbitrary gap certificate follows.
