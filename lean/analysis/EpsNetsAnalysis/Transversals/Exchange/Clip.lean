module

public import EpsNetsAnalysis.Transversals.Exchange.Sample
public import EpsNetsAnalysis.Transversals.Exchange.Keys

@[expose] public section

namespace EpsNets3D.Transversals.Exchange
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Switch Switch.Mark Prob
variable {m n H k q r a b l d : ℕ} {p t u v : ℝ}


variable {C : ℝ} {N : ℕ}

/-- 把整数档位估计转换成连续门槛，保留饱和区。 -/
theorem clipped (a : 0 < t) (b : 0 < C) (l : log H ≤ C*t)
    (u : 0 < d) (e : log N ≤ d*(32*C*t)) (_v : 0 ≤ log (N:ℝ)) (w : 0 < p)
    (r : (k:ℝ) ≤ 2*max (log H) (16384*p/d)) :
    k*min 1 (log N/p) ≤ 1048576*C*t := by
  let z := min 1 (log N/p)
  have x : 0 ≤ z := le_min zero_le_one (by positivity)
  have f : 0 < (d:ℝ) := by positivity
  apply le_trans (mul_le_mul_of_nonneg_right r x)
  rcases le_total (16384*p/d) (log H) with h|h
  · rw [max_eq_left h]
    have q := mul_le_mul l (show z ≤ 1 from min_le_left ..) x (mul_pos b a).le
    linarith only [q,mul_pos b a]
  rw [max_eq_right h]
  have q := (mul_le_mul_of_nonneg_left (show z ≤ log N/p from min_le_right ..) w.le)
  rw [mul_div_cancel₀ _ w.ne'] at q
  change 2*(16384*p/d)*z ≤ _
  field_simp
  linarith only [q,e]

theorem clip_result (a : 0 < t) (b : 0 < C)
    (e : k*min 1 (log N/p) ≤ 1048576*C*t) (_v : 0 ≤ log (N:ℝ)) (w : 0 < p)
    (h : t*N ≤ 8388608*k*(m:ℝ)) :
    (1/(8796093022208*C))*N*min 1 (log N/p) ≤ m := by
  have q : 0 ≤ min 1 (log N/p) := le_min zero_le_one (by positivity)
  rw [div_mul_eq_mul_div,div_mul_eq_mul_div,div_le_iff₀ (by positivity)]
  apply le_of_mul_le_mul_left _ a
  linarith only [mul_le_mul_of_nonneg_right h q,mul_le_mul_of_nonneg_right e (Nat.cast_nonneg (α:=ℝ) m)]

end
end EpsNets3D.Transversals.Exchange
