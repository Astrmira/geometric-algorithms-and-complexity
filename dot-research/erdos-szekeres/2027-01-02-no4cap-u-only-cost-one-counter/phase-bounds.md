# Cup-only weakened phase bounds

The exact row-potential theorem uses only E_j>=E_i+U_ij-t_i, E_i>=u_i, F_i>=v_i and actual no-four-cap geometry. Thus the weakening in the separate counterexample admits the following unconditional bounds.

1. For D<=1, arbitrary nonnegative integral costs, the exact weighted inequality holds even under the weakened premise. For D=0 every point is a tail point for the original b/e score proof, so the tail bound is one. For D=1 all regular points have b=0 (nonlast s<=0; at the last point b=e>=s). They constitute one common-b group, and the same geometric progression calculation as for a non-final tail group bounds their total by 2^(D-1-0)=1. If that group contains the actual final point then b_last=0, so strict maximality implies it is the singleton stock and weight<=1. Combining regular and tail masses proves D+1. No minimum-cost hypothesis is needed.

2. For arbitrary D and all t_i>=1, the weakened premise always gives sum 2^(-t_i)<=3D/2+1. Replace the original regular row potential by 0 below the diagonal, 1/2 on M=y, 1 on M=y+1, and 3/2-2^(y-M) on M>=y+2. At each charged regular row the new e is strictly larger than the previous maximum; the increment is at least 1/2 for e=y or y+1 and at least 2^(y-e) otherwise. The latter covers 2^(-t) since s<=y. Tail proof unchanged. Every row capacity is 3/2.

3. For arbitrary D and all nonnegative integral costs the weaker bound sum 2^(-t_i)<=2D+1 follows analogously from potential 0 below diagonal, 1 at M=y, 3/2 on M=y+1, and 2-2^(y-M) on M>=y+2. If e=y+1 then t>=1 because s<=y; its half-unit charge therefore suffices. For e>=y+2 use the same dyadic increment. Tail unchanged.

These approximate bounds do not solve the full weighted inequality. The exact min-cost-two theorem and exact D<=1 theorem contrast with the real min-cost-one weakened failure at D=2. Thus the low-cost obstruction occurs as early as D=2 and cannot be removed merely by generic improvements to the U-only row bookkeeping.
