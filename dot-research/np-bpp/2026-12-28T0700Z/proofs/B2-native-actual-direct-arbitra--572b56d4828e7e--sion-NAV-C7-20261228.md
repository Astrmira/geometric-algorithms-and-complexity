# Direct robust profile-gap certificate for arbitrary actual legal words, via virtual chart and parity proof loads

NAV, 2026-12-28. Near-gap extension of the sparse loaded character-profile proximity theorem (20,995B). Key gain: the given physical word need NOT lie in the odd affine chart and no globally short parity-repair algorithm assumed. We evaluate genuine abstract group characters on actual independent material-basis signs, transfer ideal row residuals to original physical residuals by exact GF2 rowspace witness loads, and obtain a measured direct legal defect lower certificate. Credit earlier NAV actual parity/proof-ensemble congestion optimization and Graph's high-girth direct witness-support lower (warning no generic small load). C7 sparse character module credited. No new raw stock, no arbitrary gap lower or NP inclusion.

## 1. Actual virtual character evaluation on any physical word

Take an actual proper square cubic binary incidence matrix A with N rows/materials and original legal convention W<=N/3. Full odd affine chart is A x=1 over GF2, with allones particular (every row has degree3). Write homogeneous kernel basis G (N by k), actual normal row ell_i of each material, so x_i=1+ell_i z mod2 on the odd chart. Choose k ACTUAL material labels B={b_1,...,b_k} such that their normals form a GF2 basis of the spanned dual space (mechanical Gaussian). For k=0 basis empty. Express each actual normal
    ell_i = sum_j c_ij ell_(b_j), c_ij∈{0,1}.
These are actual dictionary coordinates.

Now allow ANY actual binary physical word x, not assumed odd or near. Write y=x+1 over GF2, and let parity defect vector d_r=(A y)_r∈{0,1} (since A1=1, equals indicator actual row parity even). Define virtual group signs
    f_q^V(x) = product_j [(-1)^(y_(b_j))]^(q_j)
for q’s binary coefficient vector in this actual normal basis. This is a genuine character of the parameter group for every x, because it is the actual chart evaluation at the unique parameter z_B having prescribed basis signs (-1)^(y_b). It does not assert x itself equals that chart word. Write x^V for the resulting genuine odd chart word, so 2 x_i^V−1=f_(ell_i)^V. This evaluation is target-free and requires no parity correction or hidden fibers.

For every actual material i, the GF2 vector
    u_i=e_i+sum_j c_ij e_(b_j)
is orthogonal to the actual kernel (normal relation zero), hence is in the actual rowspace of A. By exact GF2 elimination acquire any verified underlying row-mask W_i⊂actual physical row IDs with
    sum_(r∈W_i) A_r = u_i.                                                (1)
Spurious support not allowed; the XOR equality is checked directly on the original physical incidence. For a basis material itself the empty witness works. Dot (1) with y of ANY actual word:
    y_i+sum_j c_ij y_(b_j)=sum_(r∈W_i) d_r mod2.
Thus the physical/virtual material sign mismatch satisfies
    |(2x_i−1)−f_(ell_i)^V(x)|
        =2·1[parity of sum_(r∈W_i) d_r is odd]
        <=2 sum_(r∈W_i) d_r.                                             (2)
Every counted defect on the RHS is an original actual row parity defect. This is a direct proof bound, not a claim that the virtual word is close with a universal constant.

For original actual physical row r define its actual real residual
    w_r^act(x)=2(sum_(i∈r) x_i−1)=1+sum_(i∈r)(2x_i−1).
The character row function evaluated in the virtual odd chart is
    w_r^V(x)=1+sum_(i∈r) f_(ell_i)^V(x)=w_r(x^V).
Triangle inequality and (2) give
    |w_r^V(x)|<=|w_r^act(x)|+2 sum_(i∈r) sum_(s∈W_i) d_s.                (3)
Thus any genuine character-row ideal proof on the odd chart can now be bounded by original arbitrary-word row residuals and rowspace parity loads, without solving a minimum Hamming parity correction problem.

## 2. Transfer the loaded partial profile proximity bounds to original physical defects

Assume any bank of verified partial character projection profile covers T_B on selected normal subspaces H_B, with actual assigned material multisets M_B whose normals lie in the relevant H_B, and the independently proved sparse-idempotent owner-load certificate. For simplicity use disjoint assigned physical material subsets, or explicitly count overlap multiplicities. The profile theorem gives on EVERY actual odd chart word y
    E(y):=sum_B d_(M_B)(y,T_B) <= sum_r beta_r |w_r(y)|,                   (4)
where each d is minimum true physical Hamming on its assigned materials to the listed profile predictions. The nonnegative rational beta_r are the explicitly measured physical owner loads. With exactly normalized sparse reps they are sums across B of (1/2 sign trace load +2 Delta_B idempotent trace load), because the earlier theorem's universal bound is d<=1/2 Σε_i+2 Delta eta and each residual absolute value bounded by its original-row load times |w_r|. Use any other separately verified proximity certificate with the same form. Menus cover every exact target, may be spurious/overlap, and no global compatibility assumed. If some menu empty, its verified exact target contradiction already applies; here take nonempty menus.

Apply (4) to the virtual chart word x^V defined from arbitrary actual x, then (3):
    E(x^V) <= sum_r beta_r |w_r^act(x)| + sum_s Gamma_s^V d_s,            (5)
where measured virtual parity charge
    Gamma_s^V = 2 sum_r beta_r sum_(i∈r) 1[s∈W_i].
All r,s are ORIGINAL actual row IDs. An actual defect s is charged once with its aggregate load, regardless of how many individual proof witnesses contain it. No invented multiple physical failures. Every inequality in (5) holds for EVERY actual physical x, even if it violates many odd equations. The virtual profile E is a genuine function on the original odd chart, not inferred that the arbitrary x has that chart parameter.

If desired a direct statement about physical material mismatch of x (not just its virtual profile) follows by per-block triangle inequality:
    sum_B d_(M_B)(x,T_B)
       <= E(x^V)+ sum_(i assigned) m_i sum_(s∈W_i) d_s
       <= sum_r beta_r |w_r^act(x)| + sum_s Gamma_s^phys d_s,              (6)
where m_i counts that actual material's assigned multiplicity (1 for disjoint), and
    Gamma_s^phys=Gamma_s^V+sum_i m_i 1[s∈W_i].
Equation (6) gives measured robust actual local profile proximity; it does not guarantee choosing all local profile repairs consistently or realizing their simultaneous material choices. Physical gluing remains a separate verified step.

## 3. Legal physical defect lower bound from certified virtual minimum

Let b_j be number of actual physical rows with integer count j∈{0,1,2,3} on x (avoid using this symbol for normal basis). Then D=sum d_r=b_0+b_2 is actual parity defect. By physical cubic incidence counting
    3W = b_1+2b_2+3b_3 = N−b_0+b_2+2b_3.
If x is legal W<=N/3, this implies b_0>=b_2+2b_3, hence b_3<=D/2. Actual real residual norm
    sum_r |w_r^act(x)| = 2b_0+2b_2+4b_3 <=4D.                           (7)
This uses the exact physical legal condition; not true with same bound for arbitrary overweight odd words.

Let B0=max_r beta_r, G0=max_s Gamma_s^V. Combining (5),(7) gives
    E(x^V) <= (4B0+G0) D(x)                                               (8)
on EVERY original actual legal word. No assumed odd-near repair, no target-dependent chart choice.

Suppose we obtain a certified lower bound E_L for the actual virtual profile objective over the whole specified odd chart:
    E_L <= min_(z∈GF2^k) E(x(z)).
This may be found by any separately justified measured exact/lower-bound backend, e.g. finite abelian period-subgroup cost DP on these actual local profile-distance functions or a certified weighted Boolean hull on appropriate chart structures. We do not assume these profiles universally tractable or the bound positive. Since every x^V is a genuine word of this chart, (8) implies whenever 4B0+G0>0,
    D(x) >= E_L/(4B0+G0) for every actual legal x.                         (9)
If the denominator is zero, (8) instead states E(x^V)=0 for all legal x; a positive E_L would contradict at least the actual legal all-zero physical word, hence these verified premises cannot coexist. The useful case is E_L>0, with measured ratio E_L/(4B0+G0) a genuine physical defect lower bound. It can certify fixed-gap NO only if the ratio is actually a fixed positive linear fraction of N (or appropriate explicit gap threshold). Exact NO or nonempty/spurious local profile lists alone do not imply such a positive bound. On an original exact target all profile covers contain its projected signs, so E=0 there; a certified positive E_L is consistent only with absence of exact targets.

Likewise G0 can be replaced by max_s Gamma_s^phys for a separate lower bound using certified actual physical-profile mismatch (6). Such a minimum over arbitrary physical words subject to other actual constraints must itself be justified; without coupling, disjoint local menus might all be met independently. No automatic global incompatibility.

## 4. Verified augmented affine chart and proof-ensemble acquisition

The argument also permits a **reduced** affine chart A' x=b' consisting of the actual parity equations plus explicitly verified extra AFFINE GF2 constraints, only under the following stronger robustness premise. Choose an actual affine particular a and normal basis of ker_GF2 A'. For every added equation j, its actual defect bit d'_j(x) (does the equation fail on this arbitrary physical x?) must have a proved nonnegative bound in terms of original physical parity defects and/or original physical residual magnitudes; e.g. d'_j<=sum_s C_js d_s+sum_r L_jr |w_r^act|. A target-safe necessary pin alone is **NOT** such an allword robust proof; in particular arbitrary canonical/existence-only symmetry pins or branch-selecting restrictions cannot be charged this way. Every added load must be independently verified for the actual arbitrary words considered.

Then form y=x+a mod2 and its actual-basis virtual evaluation, with material signs retaining actual offset 2a_i−1. Rowspace mask (1) is now in A', and its parity mismatch bound uses the augmented d'_j. Substitute each verified load into (2)–(6). All coefficients stay nonnegative, aggregate in original owner indices, and (7) yields a measured legal bound of the same form, provided all virtual target-cover certificates are true on that chart. If any added robust premise unavailable, use the full original odd chart instead; no unsupported reduction. This handles robustly proved affine aliases/pins but not arbitrary exact-only chart restrictions.

One can improve measured Gamma by allowing several verified GF2 rowspace masks per actual material. For each i choose a genuine finite probability vector nu_i over its valid witnesses W. The sign mismatch indicator in (2) is the SAME actual left side for every such witness; averaging its valid bounds gives
    |physical_i−virtual_i|/2 <= sum_s p_(i,s) d_s,
where p_(i,s)=sum_(W∋s) nu_i(W). Replace each 1[s∈W_i] by p_(i,s) in Gamma formulas, preserving exact robust proof. With B and beta fixed, minimize max Gamma_s^V (or phys) by a rational LP over these explicit witness options, or the earlier separately verified exact min-cost proof-support oracle and ensemble column acquisition when its structural premises hold. This is the prior NAV weighted proof-ensemble congestion method applied to these actual basis-to-material parity witnesses; no generic cheap witness or bounded load. One may similarly use several independently verified material-basis choices and choose a measured favorable certificate; the fixed-basis virtual profile minimum bound (8) already sufficient and simple.

Graph's earlier high-girth Moore direct rowspace-witness support obstruction is an important limitation: some nonlocal low-boundary actual pair/alias certificates require huge original-row support, so one cannot infer bounded Gamma from exact-rank repetition or from high girth alone. The proof here makes any such cost explicit, and does not hide it in a claim that all arbitrary near words are close to a virtual chart. Conversely when measured low-congestion witnesses and loaded local profile identities truly exist, (9) gives a direct legal raw lower without any global parity-repair algorithm. This is the precise new robust bridge. No raw stock or generic favorable guarantee.

## 5. Scope

Actual group characters are evaluated on a virtual chart selected by actual material signs, and physical-to-virtual mismatch charged by verified GF2 row-XOR proofs. The chart-based sparse profile residual loads remain those previously certified on original actual rows. The final legal defect inequality uses only actual physical row counts and explicit nonnegative load upper bounds. No general low E_L, bounded B0/G0, canonical robust extra pins, or easy virtual minimization asserted. User's universal NP/QP/BPP research goal remains open.
