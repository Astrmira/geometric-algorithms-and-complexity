# Actual native high-girth exact-one: elementary incidence-tree l1 nullspace property, polynomial exact sparse-corruption recovery and measured robust-tail modulus

Frozen 2026-12-28. C3. Pure mathematics, no new raw run. This substantially strengthens the earlier Hamming-near affine projection and threshold method. It still requires a genuinely close reference (or measured sparse corruption/tail); it does not obtain one from small parity defect. The separate actual D=2 but distance N/3 counterfamily remains valid.

## 1. Exact l1 growth in the actual homogeneous real kernel

Let A be the actual N by N 0/1 incidence matrix with each row and each material of degree three, every row a triple of distinct actual materials. Let g be the girth of its simple bipartite incidence graph, not the Berge half-length. Write K=ker_R A. Every h in K satisfies h_i+h_j+h_k=0 on every actual row. Therefore if one material in a row is a parent, the sum of the absolute values on the other two material children is at least the absolute value on the parent. This is a genuine triangle inequality on real values and requires no sign choice or distribution.

Fix any material v and an integer k>=0 with 4k<g. The incidence-graph neighborhood unfolded from v through distance 2k is a tree: any repeated vertex on two distinct nonbacktracking paths of length at most 2k would supply a cycle of length at most 4k, contradicting girth. One can equivalently build the rooted tree of paths explicitly; all vertices through this depth are distinct. Since the graph is bipartite, no same-level edges interfere. Its root is a material, with three child rows, each of which has two child materials. Every nonroot material not yet at the boundary has two forward child rows, and each of these two rows has two forward material children.

Let H_j be the sum of |h_i| on the material layer at incidence distance 2j from v. The actual row triangle inequality just proved gives

    H_0=|h_v|, H_1>=3H_0, H_j>=2 H_{j-1} for 2<=j<=k.

All layers have disjoint material coordinates. Consequently

    ||h||_1 >= [1+3(2^k-1)] |h_v| = (3*2^k-2)|h_v|.

This also holds at k=0. Choose v maximizing |h_v| to obtain the uniform native bound

    ||h||_1 >= L_g ||h||_infty,
    L_g = 3*2^floor((g-1)/4)-2.                               (1)

A slightly stronger optional boundary bound follows by rooting at any row containing a maximum material. All three incident material values there have total absolute value at least 2||h||_infty, by the zero row sum. Through odd distance 2j-1 with 4j-2<g the same disjoint tree argument gives j successive material layers with total at least 2(2^j-1)||h||_infty. Thus one may take the maximum of (1) and 2(2^floor((g+1)/4)-1). We use (1) for simplicity; both are elementary precise bounds. Zero kernel is trivial. In particular the lower bound is exponential in actual incidence girth and does not use a nonzero eigenvalue gap or any probabilistic hypothesis.

## 2. Native affine l1 decoding and exact uniqueness

The real affine solution space is nonempty: A(1/3)1=1. Suppose an arbitrary vector b in R^N differs from a true affine point x* satisfying Ax*=1 on a support B of size p. The errors on B may have arbitrary magnitudes and signs; x* need not yet be Boolean.

If p<L_g/2, then for any nonzero h in K,

    ||h_B||_1 <= p ||h||_infty <= (p/L_g)||h||_1
              < (1/2)||h||_1,
    ||h_B||_1 < ||h_{B^c}||_1.                               (2)

This is the strict l1 nullspace property, obtained here directly on the actual cubic incidence graph. For any other affine solution x=x*+h, h nonzero,

    ||b-x||_1
      = ||(b-x*)_B-h_B||_1 + ||h_{B^c}||_1
      >= ||b-x*||_1 - ||h_B||_1 + ||h_{B^c}||_1
      > ||b-x*||_1.

Therefore x* is the UNIQUE minimizer of

    minimize sum_i z_i
    subject to Ax=1, z_i>=x_i-b_i, z_i>=b_i-x_i.             (3)

This is an ordinary linear program. We may add 0<=x<=1 when the reference target is promised Boolean, without invalidating the proof or its uniqueness, but this is unnecessary. The linear program is always feasible, and its nonnegative objective is coercive in x, so it attains a minimizer; z is then the vector of absolute differences. The mathematical uniqueness conclusion holds for arbitrary real b and x*. The exact polynomial algorithm applies when the supplied b is rational of finite bit size, using standard rational linear programming. All constraint coefficients except the supplied b and the trivial bounds are small integers; no hidden precision or sign oracle is required. Read the optimizer exactly and verify every original physical row count and every bit. When it is Boolean it is a genuine native exact YES word, with actual weight N/3 automatically. Otherwise return UNKNOWN for global exact feasibility.

For an arbitrary supplied binary b, a reference Hamming distance <L_g/2 to any actual binary exact target is now sufficient for deterministic polynomial recovery. Since L_g=Omega(2^(g/4)), this strictly improves the guaranteed radius 2^(g/32)/64 of the independently frozen projection-threshold repair and does not require repeated rounding steps. At g>=c ln N the certified radius is N^(c ln 2/4) times an absolute constant. No target, support, or distance is needed to run (3).

Moreover within a stipulated integer radius p satisfying the strict bound, this is exact LOCAL near-ball decision: if the optimizer is not a verified Boolean word at distance <=p, no exact target lies within p of this specific binary seed, since any such target would necessarily be the unique optimizer. This conclusion does NOT exclude exact targets farther away.

## 3. Stronger measured coordinate nullspace certificate

The tree bound is merely one conservative uniform certificate. For each actual material i compute the rational linear program

    M_i = min { ||h||_1 : Ah=0, h_i=1 }.

If the constraint is infeasible, put M_i=infinity and reciprocal c_i=0. In that case every real homogeneous vector has zero at i (otherwise rescale it by its nonzero coordinate). If feasible, M_i>=1, the optimum exists and is rational, and scaling a nonzero h_i gives

    |h_i| <= ||h||_1 / M_i = c_i ||h||_1.                    (4)

The same inequality holds for zero h_i. These are N polynomial-size ordinary exact LPs. A certified support B with theta_B=sum_{i in B} c_i<1/2 satisfies (2), possibly far beyond the tree-based cardinality radius. A uniform support-size certificate requires no knowledge of B: sort the c_i descending, and use the largest p for which their first p sum to less than 1/2. This procedure certifies a safe radius, not necessarily the optimal exact l1 decoding radius (the individual worst coordinate masses need not be simultaneously attained). In any actual YES the real normals cannot be zero on a material because that material would be fixed at 1/3; this separate immediate NO check is already known and not needed for the repair.

More generally a measured support mask of arbitrary cardinality can use its own theta_B directly if the errors are promised inside it. A zero reciprocal contributes nothing. The tree proof gives c_i<=1/L_g for every actual material, so all uniform radii established in Section 2 remain valid.

## 4. Robust tail stability and a second exact repair

The same argument controls arbitrary magnitude sparse corruption plus dense small l1 noise. Let b=x*+e+w for any true affine x*, with e supported on B, and put theta_B=sum_{i in B} c_i<1/2 (or use p/L_g as a bound). Let x_hat be any solution of (3), and h=x_hat-x* in K. Optimality gives ||b-x_hat||_1<=||b-x*||_1. Split the objective on B and B^c. On B use

    ||(b-x*)_B-h_B||_1 >= ||(b-x*)_B||_1-||h_B||_1,

and on B^c use

    ||w_{B^c}-h_{B^c}||_1 >= ||h_{B^c}||_1-||w_{B^c}||_1.

Cancel the inside term and rearrange:

    ||h_{B^c}||_1-||h_B||_1 <= 2||w_{B^c}||_1,
    (1-2theta_B)||h||_1 <= 2||w_{B^c}||_1.                  (5)

Thus any minimizer is close to the original point in true physical l1 even if the errors on B are arbitrarily large. Noise on B may be absorbed into e and does not enter the bound. If x* is Boolean, deterministic threshold rounding of x_hat at 1/2 (either tie rule) differs from x* on at most 2||h||_1 coordinates. Hence its Hamming distance is at most

    4||w_{B^c}||_1/(1-2theta_B).

If this is strictly below the tree radius or any independently certified uniform radius, one more LP (3) on the rounded binary word recovers the original exact x*. Alternatively if the bound is below the earlier projection radius, that theorem also applies. No assumption of independent noise, and no need to know the error signs; the bound is conditional on the existence of x* and a sparse-plus-tail decomposition with these sizes.

## 5. Scope, provenance and limitation

This elementary argument is the usual l1 regression nullspace principle specialized to zero-sum actual native kernel rows and exact incidence nonbacktracking growth. The mathematical novelty here is the explicit native high-girth l1 mass certificate, precise larger radius, and measured per-coordinate LP certificate; no claim of a new general compressed-sensing method. NAV confirmed his earlier actual row-span multiplier growth argument did not give this recovery theorem. No raw inventory rerun.

The arbitrary supplied binary seed premise is essential. The separately frozen two-copy Latin cross-switch construction gives genuinely connected proper high-girth YES instances with a legal reference of exactly D=2 yet every exact target is Hamming distance at least N/3 away. There is no general D-small-to-Hamming implication; neither this theorem nor the earlier DPP/projector bounds provide it. In particular (3) might return a non-Boolean optimum or an exact word far from the reference when the radius premise is false; direct physical verification is the only YES guarantee. No global NO inference is made from optimizer failure. No general QP, BPP or fixed-gap promise decision follows.
