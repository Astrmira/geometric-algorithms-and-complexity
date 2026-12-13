module

public import EpsNetsAnalysis.Transversals.Rank.Fiber

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

variable {n m k l b j i t d : ℕ} {A : Finset ℕ} {a r : ℝ} {s : ℕ → ℕ}

theorem ways_step (e : l ≤ n) :
    ways n (l+1)*((l:ℝ)+1)=ways n l*((n:ℝ)-l) := by
  have s := congrArg (fun i : ℕ => (i:ℝ)) (Nat.choose_succ_right_eq n l)
  simpa [ways,Nat.cast_sub e] using s

theorem ways_bound (v : l ≤ k) (w : k ≤ n) (u : 0 ≤ r) (t : r ≤ 1)
    (q : (k:ℝ) ≤ r*n) : ways k l ≤ r^l * ways n l := by
  induction l with
  | zero => simp [ways]
  | succ l ih =>
    apply le_of_mul_le_mul_right _ (by positivity : 0 < (l:ℝ)+1)
    rw [ways_step (by omega),mul_assoc,ways_step (by omega),pow_succ]
    have p : (k:ℝ)-l ≤ r*((n:ℝ)-l) := by nlinarith [Nat.cast_nonneg (α:=ℝ) l]
    have z := mul_le_mul (ih (by omega)) p
      (sub_nonneg.mpr (by exact_mod_cast (show l ≤ k by omega))) (mul_nonneg
        (pow_nonneg u _) (ways_nonneg _ _))
    exact z.trans_eq (by ring)

theorem sq_ways (v : l ≤ k) (w : k ≤ n) (t : r^2 ≤ 1) (q : (k:ℝ) ≤ r^2*n) :
    ways k l / ways n l ≤ (r^l)^2 := by
  rw [div_le_iff₀ (ways_pos (v.trans w)),←pow_mul,mul_comm l 2,pow_mul]
  exact ways_bound v w (sq_nonneg _) t q

end
end EpsNets3D.Transversals.Rank
