# Exact two-sided TU transfer-bank improvement: half the physical OR loss

2026-12-27 B4 supplement to the frozen theorem
b2_native_actual_source_integer_TU_row_transfer_bank_global_deterministic_Frobenius_tail_and_high_moment_near_primal_mechanical_capture_20261227-proof.md.
Same actual source, signed m-by-n incidence D, maximum occurrence d, actual integer preimages D Z_B=B, and independent verified TU transfer bank B of rank r. No hidden target or comparator.

## 1. Replace the one-sided LP by a two-sided LP

For a Boolean reference w let k^0=b+Dw. Optimize

    minimize sum_r (s^-_r+s^+_r)
    subject to 1-s^- <= k^0+B t <= 2+s^+,
               -2rm <= t_i <= 2rm,
               0 <= s^-_r,s^+_r <= 2m.

The matrix of t coefficients is a vertical stack of B and -B. It is TU: a square minor with duplicate signed versions of the same original row has determinant zero, and otherwise is an original B subminor up to signs and order. Adding slack unit columns and identity bound rows preserves TU. Integral right sides and finite feasible polytope give an integral optimum vertex exactly as in the main proof. The displayed bounds accommodate t=0 and the slacks of k^0 in {0,1,2,3}. 

For its integral optimum t, recover actual integer z=w+Z_B t. Let x be the clamp 1[z_v>=1], and let x' be its Boolean complement. If a physical row is false under x its integer literal sum k_r<=0, whereas if false under x' its integer literal sum k_r>=3. A row cannot be false under both (each of its literal truth statuses is complemented). In particular both are satisfied on every row with k_r in {1,2}, and their total bad count obeys

    h(x)+h(x') <= number of rows k_r not in {1,2}
                   <= sum_r(s^-_r+s^+_r).

Return the better of the two actual words, after checking all rows, giving at most HALF this optimized LP value. A count k outside 1,2 need not actually make either phase false, so this is a safe upper bound not an equality. No claim is made that the two-sided objective preserves the one-sided target-comparator guarantee for arbitrary SAT targets (they may have count 3); it does preserve a corresponding NAE-comparator guarantee.

## 2. Improved measured primal guarantee

Use the same exact orthogonal Q onto the complement of span B. The fractional comparison B t*=-P D(w-1/2) gives k=(3/2)1+q with q=QD(w-1/2). Its optimum fractional two-sided slacks sum exactly

    sum_r (|q_r|-1/2)_+.

The main proof's finite bound on t* applies unchanged, and each slack lies within 2m. For all real q the scalar two-sided excess satisfies the same even-moment inequality

    (|q|-1/2)_+ <= c_(2p) q^(2p),
    c_(2p)=2^(2p-1)(2p-1)^(2p-1)/(2p)^(2p).

This follows by the same one-variable maximum of (a-1/2)/a^(2p), a>=1/2; in particular for p=1 it is bounded by q^2/2. There is no factor of two loss from the two slacks, because at most one is positive in each row.

Use exactly the same fair-bit conditional expectation and exact rational quadratic or rowwise moment recurrence as the main proof. With A=QD and S_r=sum_v A_rv^2, the actual output therefore satisfies the improved unconditional-on-target measured bounds

    h <= ||QD||_F^2/16
       <= (3d/16)(rank D - r),

and, for any measured positive cap p_max,

    h <= (1/2) sum_r min_{1<=p<=p_max}
         c_(2p) (2p-1)!! (S_r/4)^p.

These are deterministic algorithms with polynomial exact bit complexity for polynomial p_max. The last bound can be exponentially smaller per low-influence row by the main proof's cap choice p=floor(1/(4 S_r)). In the full capture case r=rank D the two-sided LP optimum is zero and the clamp gives an actual NAE word, both phases satisfying every clause. No SAT promise needed in this favorable case.

This factor-two refinement is a physically checked consequence of using both count phases, not a statement about arbitrary nonlinear source rounding. Same unresolved global issue: no proof that arbitrary true YES sources have a TU bank with sufficiently small measured tail. 
