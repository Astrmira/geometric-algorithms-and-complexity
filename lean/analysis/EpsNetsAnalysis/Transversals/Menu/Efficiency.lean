module

public import EpsNetsAnalysis.Transversals.Menu.Sharp

@[expose] public section

namespace EpsNets3D.Transversals.Menu
noncomputable section
open scoped Classical
open Finset Multi Real RectDual

variable {N r n k d u v p r₀ r₁ : ℕ} {η a b c : ℝ} {G : Finset ℕ}

theorem small_power (a : 0 < η) (b : η < 1) :
    ∃ k : ℕ, 40960 ≤ η * 2^k ∧
      η*(1+2^k+2*allowance k η) ≤ 7000000000*(1+log (1/η))^2 := by
  obtain ⟨k,i,j⟩ := exists_nat_pow_near (x:=40960/η) (y:=(2:ℝ))
    ((one_le_div a).mpr (by linarith)) (by norm_num)
  refine ⟨k+1,by rw [mul_comm]; exact ((div_lt_iff₀ a).mp j).le,?_⟩
  have h := log_le_log (by positivity) i
  rw [log_pow, show (40960:ℝ)/η = 40960*(1/η) by ring,
    log_mul (by norm_num) (by positivity)] at h
  have v := log_le_log (by norm_num : (0:ℝ)<40960)
    (show (40960:ℝ) ≤ 2^16 by norm_num)
  rw [log_pow] at v
  norm_num at v
  have e := log_price a b
  have l : (k:ℝ)+1+1 ≤ 40*(1+log (1/η)) := by
    nlinarith [log_two_gt_d9]
  have z := pow_le_pow_left₀ (by positivity) l 2
  have w := pow_le_pow_left₀ (show (0:ℝ) ≤ 1 by norm_num)
    (show (1:ℝ) ≤ 1+log (1/η) by linarith) 2
  have f := (le_div_iff₀ a).mp i
  rw [allowance,Nat.cast_add,Nat.cast_one,pow_succ]
  field_simp
  linarith only [b,f,z,w]

/-- 成功比例可以随样本数趋零，常数不再依赖成功比例。 -/
theorem uniform_price (h : 0 < u) (e : u ≤ v) (q : v ≤ N)
    (a : 0 < η) (b : η < 1) :
    η*length N u v ≤ 7000000000*(1+log (1/η))^2*(budget N u v η:ℝ) := by
  obtain ⟨d,z,w⟩ := small_power a b
  exact (mul_le_mul_of_nonneg_left (lower_budget h e q a b z) a.le).trans
    (by rw [←mul_assoc]; exact mul_le_mul_of_nonneg_right w (by positivity))

theorem bounded_efficiency (h : 0 < u) (e : u ≤ v) (q : v ≤ N)
    (a : 0 < η) (b : η < 1) (x : 0 < k) (y : budget N u v η ≤ k)
    (z : (k:ℝ) ≤ c) {d : ℝ} (l : 0 < d) (t : c ≤ d*length N u v) :
    η*c ≤ (1+7000000000*d)*k*(1+log (1+c/k))^2 := by
  have p : (0:ℝ) < k := by positivity
  have g := log_nonneg (show (1:ℝ) ≤ 1+c/k by
    have := p.trans_le z
    exact le_add_of_nonneg_right (by positivity))
  rcases le_total (η*c) k with r|r
  · have t₁ : (k:ℝ) ≤ (1+7000000000*d)*k := by nlinarith
    exact r.trans (t₁.trans (le_mul_of_one_le_right (by positivity) (by nlinarith)))
  have w := log_le_log (by positivity : 0 < 1/η)
    (show 1/η ≤ 1+c/k by
      refine le_trans ?_ (le_add_of_nonneg_left zero_le_one)
      rw [div_le_div_iff₀ a p]
      linarith)
  have m := uniform_price h e q a b
  have o := log_price a b
  have j := pow_le_pow_left₀ (show 0 ≤ 1 + log (1/η) by linarith) (show 1 + log (1/η) ≤ 1 + log (1+c/k) by linarith) 2
  have i := mul_le_mul j (Nat.cast_le.mpr y : (budget N u v η:ℝ) ≤ k) (by positivity) (by positivity)
  calc
    _ ≤ d*(η*length N u v) := by linarith [mul_le_mul_of_nonneg_left t a.le]
    _ ≤ d*(7000000000*(1+log (1+c/k))^2*k) := by
      apply mul_le_mul_of_nonneg_left _ (by positivity)
      linarith only [m,i]
    _ ≤ _ := by linarith [mul_nonneg p.le (sq_nonneg (1+log (1+c/k)))]

end
end EpsNets3D.Transversals.Menu
