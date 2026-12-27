# Iterated actual integer TU bank energy descent, weighted projector-frame near certificate, and strict nonsaturated multi-bank control

2026-12-27 B4. Complements the one-pass Frobenius/higher-moment TU bank theorem and factor-two supplement. Instead of a single bank, retain actual INTEGER preimages and alternate exact minimization of a global energy over a verified bank library. The union need not be TU or saturated. The resulting new certificate is a measurable fusion-frame inequality, with no hidden target. No generic useful frame ratio is asserted.

## 1. Actual energy and physical clamp/complement

For a proper signed OR3 source, D is its actual signed incidence, m physical rows, b negative counts. For any z in Z^n, set k=b+Dz and c=k-(3/2)1=D(z-(1/2)1), the centered real count vector. Define E(z)=||c||_2^2. At any integer count k_r, (k_r-3/2)^2>=1/4, with equality exactly at k_r in {1,2}. Moreover

    E(z)-m/4 = sum_r (k_r-1)(k_r-2),

a nonnegative EVEN integer. Every row with k outside {1,2} contributes at least 2. The actual Boolean clamp x_v=1[z_v>=1] and its complement both satisfy every row with k in {1,2}; no row can be false under both phases. Thus after choosing the better actual phase and checking all rows,

    h <= (E(z)-m/4)/4.

At a Boolean starting reference w, counts in {0,1,2,3}, E<=9m/4 and excess<=2m. We will maintain an INTEGER z (not the previously clamped Boolean word) and monotonically reduce its true E.

## 2. Exact bank energy minimization by integral piecewise-linear LP

Given an independent verified TU bank B of rank r, with exact integer preimages D Z_B=B, optimize over integer t the energy of z+Z_B t. The objective is separable convex quadratic of the integer new physical counts. To solve an appropriate finite domain exactly, use the convex piecewise-linear interpolation of the scalar f(k)=(k-3/2)^2 between consecutive INTEGER k. Its value at real k is

    f_lin(k)=(k-3/2)^2 + frac(k)(1-frac(k)),

at most a quarter above the true quadratic and equal on integers. The slopes between integer j and j+1 are 2j-2, nondecreasing.

Use a common integer count range [L,U] containing the current and all projected comparison counts, e.g. L=-ceil(3 sqrt(m)+3), U=ceil(3 sqrt(m)+3). All iterates have E<=9m/4, hence |k_r-1.5|<=1.5 sqrt(m). For each actual row r introduce U-L auxiliary units y_(r,j) in [0,1] for j=L,...,U-1 with the equation

     (B t)_r - sum_j y_(r,j) = L-k^0_r,

where k^0=b+Dz. Minimize sum_(r,j) (2j-2) y_(r,j) plus the fixed m f(L). For any fixed aggregate count in [L,U], this exactly minimizes the convex interpolation cost: fill the lowest increasing slopes first, at most one fraction, and any other choice cannot be cheaper by exchange. No nonlinear prefix condition needed. Set finite |t_i|<=2rm (rank0 trivial). The matrix of equations is B adjoined many signed unit columns, hence TU, and adjoining identity bound rows preserves TU; both signs of equality rows are allowed. Integral RHS and bounded nonempty feasible polytope imply an integral optimum vertex. Thus optimal t integer and all y integral, and the resulting physical count k integer. Recompute its true E, which equals the minimized objective since each integer count fills an integral number of unit slopes in an optimal realization. With r independent one can also see bounded t from count bounds, but the explicit bound above more convenient.

The current t=0 is feasible, so exact integral minimum never increases E. The number of unit columns O(m sqrt(m)) and all bit lengths polynomial. We use standard exact rational LP, or specialized convex network cost optimization if the bank is graphic. Every update actually adds Z_B times the selected t to the saved integer z, so no fictional integer count or missing lattice preimage.

## 3. Each bank can force measured progress, hence a global frame bound

For the current centered count c, let P_B be the exact rational orthogonal projector onto span B, and R_B the actual row support union of its columns. The continuous comparison B t*=-P_B c produces residual (I-P_B)c. The unit minor inverse has 0,+/-1 entries, hence |t*_i|<=r ||P_B c||_infty<=1.5r sqrt(m)<=2rm. Its counts lie within the displayed range, so it is a legitimate fractional interpolation comparison. Outside R_B the counts were not changed and remain integers; only inside R_B can interpolation add a penalty, at most 1/4 each. Therefore the exact integer optimum over this bank obeys

    E_new <= E_old - ||P_B c||_2^2 + |R_B|/4.

More sharply use the actual measured sum of frac(k*_r)(1-frac(k*_r)) at the exact projected rational comparison counts instead of |R_B|/4. In particular if the norm decrease exceeds this penalty, some strict actual integer energy decrease is forced.

Fix ANY polynomially sized actual verified bank library (generate by any mechanical candidate rule, no hidden target). At each iteration scan and optimize its members, take any strict integer decrease if found, then repeat. If none gives a strict decrease, stop. Because E excess is an even nonnegative integer, initially <=2m, at most m strict decreases occur. All integer representations, counts, rows, and each bank remain actual; integer z may grow through summing bounded adjustment coefficients over m iterations but has polynomial bit length. Absence of a further decrease is exact, not a floating stopping heuristic. One can return the best physically checked clamp/complement seen along the iterations, since current E decrease does not guarantee actual h monotonic.

At the terminal actual c in im_R D, every bank in the library has

    ||P_B c||_2^2 <= |R_B|/4

or the sharper measured interpolation penalty. Suppose now the actual bank projections have verified nonnegative weights alpha_B and lambda>0 with

    sum_B alpha_B P_B >= lambda P_V     in PSD order,
    V=im_R D.

This is an ordinary finite weighted fusion-frame inequality, with actual projectors (not supplied latent features). Then

    lambda E <= sum_B alpha_B ||P_B c||^2
              <= (1/4) sum_B alpha_B |R_B|.

Thus the actual terminal clamp/complement output satisfies the deterministic bound

    h <= ( (sum_B alpha_B |R_B|)/lambda - m ) / 16.

The sharper measured penalty gives h<= (sum_B alpha_B penalty_B /lambda - m/4)/4. If the computed sufficient ratio gives below m, it would contradict the exact min energy m/4 at the actual terminal integer count, hence cannot occur with a verified feasible frame and terminal solver. No rounding of a negative bound. Always direct-check actual output.

All frame data can be computed and verified exactly rationally: orthogonal projector B(B^T B)^-1 B^T and P_V from independent columns of actual D; check symmetry and PSD of the rational difference, e.g. exact rational LDL by pivoting with zero-pivot consistency (a PSD matrix with zero diagonal must have zero corresponding row). A candidate weighted certificate can be sought by the finite SDP min sum alpha_B |R_B| subject to sum alpha_B P_B >= P_V, alpha_B>=0, scaling lambda=1, but it is the returned verified rational PSD certificate that matters, not unverified numerical optimization. Equal weights and a measured rational lower spectral bound on V is another valid certificate. If bank spans fail to cover V, no positive lambda exists and no full frame guarantee; still the actual iterative solver and measured defect are valid. No promise of a good ratio for arbitrary sources.

A significant distinction from optimizing a single bank is that the sum span can be large and the union of actual columns may be non-TU or its lattice nonsaturated; exact integral per-bank optimization and the global integer energy argument remain sound without requiring integral joint optimization. This offers a target-free multi-bank progress theorem, not universal local descent toward a hidden SAT assignment.

## 4. Strict actual nonsaturated pair-bank exact family (beyond a single full bank)

For M>=4 with M congruent1 modulo3, make actual live source with two clauses per group i=1,...,M:

    (a_i, u_i, v_i),       (a_i, not u_i, not v_i).

The a_i are private actual variables. For the u/v slots use one shared distinct variable b_i between consecutive groups i and i+1, appearing in exactly one u/v slot in each. At each interior group its two slots are b_(i-1),b_i; at the first and last, one shared slot and one distinct private endpoint variable. Thus every group has two DISTINCT actual u/v variables, and all signs as written. The live source is proper signed (two different signs on same actual triple), connected via the shared chain. Actual live m0=2M, n0=M+(M-1)+2=2M+1. Private a_i occurs twice positive, each shared b_i occurs twice positive/twice negative, each endpoint slot once positive/once negative. All signs bounded2+/3- and total variable degree<=5.

Write physical row pair coordinates for group i; a_i actual signed transfer column is (1,1) there and zero elsewhere. A b_i shared column is (1,-1) on each of its adjacent groups and zero elsewhere. Endpoint private column is (1,-1) on its end group alone. By alternating elimination along the path, each localized (1,-1) direction on a single group has an explicit integer preimage in shared/end actual variables, e.g. from group1 recursively subtract the previously localized vector from b_i's column to obtain group i+1. Therefore the actual integer count-change lattice is exactly the direct product over groups of

    { (x,y) in Z^2: x=y mod2 }.

Indeed columns all lie there, and the localized (1,1),(1,-1) generate every pair of equal parity. Real rank=2M, quotient torsion group (Z/2)^M. Any full-rank independent TU integer transfer bank is impossible by primitivity (index2^M), and more strongly its rank<=M by reduction modulo2. Thus this is genuinely not the single full TU case, despite easy SAT.

Take a fixed small bank library consisting of the two localized one-column unit banks (1,1) and (1,-1) for each physical row pair, each with its actual checked integer preimage. Exact iterative bank quadratic minimization reaches energy m0/4 on this family, hence true NAE, from ANY integer reference with initially bounded energy as above. More generally the pairwise argument works with a sufficiently large finite comparison domain for any integer start.

Proof: groups have disjoint physical count supports, so analyze a single pair of integer counts x,y and c=(x-1.5,y-1.5). Exact minimization along plus direction chooses a nearest integer to -(x+y-3)/2; it can leave the pair sum only in {2,3,4}, and more precisely centered sum c_1+c_2 in {-1,0,1}. Exact minimization along minus direction chooses a nearest integer to -(x-y)/2; it can leave difference c_1-c_2 only in {-1,0,1}. The plus move does not alter difference, and the minus move does not alter sum, so one sweep achieves both minima (ties arbitrary). Since x,y are integers, x+y and x-y have the same parity. If sum is even, the minimized centered sum is +/-1 and minimized difference is 0, so both counts 1 or both 2. If sum is odd, centered sum is 0 and minimized difference +/-1, so counts 1,2 in either order. In either case both are in {1,2}. Across all groups exact integer z preimages give physical NAE by the clamp proof. Even if generic iteration only takes strict decreases, terminal pair status satisfies both nearest-integer conditions (otherwise a strict decrease available). All row counts are actual. This is a direct strict example of exact multi-bank iteration beyond impossibility of a joint full-rank saturated/TU bank. It does not imply the generic frame sufficient bound is tight or uniquely necessary; on this library it may be conservative, while actual pair minimization is exact.

Balanced completion if desired: Q=5n0-3m0=4M+5 divisible by3 for M congruent1 modulo3. For each missing actual literal occurrence add (desired literal, not fresh F, not fresh G), all fresh fillers distinct. Group 2Q fresh fillers in triples and add the four signed rows with positive sets {F,G},{G,H},{F},{H}. Each filler occurs once negatively in its pad and 2+/2- in group, hence exact-five. Allzero fillers satisfy all touched rows; raw repeated-support size-four filler patterns uniquely identify a verified autarky since live has size-two repeated supports, and padding fresh. The live connected source extends to completed connected balanced exact-five n=n0+2Q=10M+11,m=5n/3. All original rows verified after live solve and filler backfill. No high source girth claim here.

The example is not a hard source or algorithm lower bound; prior quotient-class residue methods may also solve it. It illustrates the genuinely broader multi-bank mechanism. The new theorem is the measured global frame energy descent in §§1–3, requiring no given exact comparator and no assumption that all bank columns jointly TU.
