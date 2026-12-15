module

public import EpsNetsAnalysis.Transversals.Menu.Ratio
public import EpsNetsAnalysis.Transversals.Menu.Success
public import EpsNetsAnalysis.Transversals.Menu.Half

@[expose] public section

namespace EpsNets3D.Transversals.Menu
noncomputable section
open scoped Classical
open Finset Multi Real RectDual

variable {N r n k d u v p r₀ r₁ : ℕ} {η a b c : ℝ} {G : Finset ℕ}

theorem lower_budget (h : 0 < u) (e : u ≤ v) (q : v ≤ N)
    (a : 0 < η) (b : η < 1) (c : 40960 ≤ η * 2^k) :
    length N u v ≤ (1 + 2^k + 2*allowance k η)*(budget N u v η:ℝ) := by
  let : Nonempty (Sample N) := RectDual.admit N
  let r := max u (cut N)
  have w := allowance_pos k a
  have base : (1:ℝ) ≤ budget N u v η := by exact_mod_cast budget_pos h e q a b
  have t : 1 + 2^k + 2*allowance k η ≤ (1 + 2^k + 2*allowance k η)*(budget N u v η:ℝ) :=
    le_mul_of_one_le_right (by positivity) base
  have x := h.trans_le e
  have r₀ : 0 < r := h.trans_le (le_max_left _ _)
  change 1 + max (0:ℝ) (log ((v:ℝ)/r)) ≤ _
  rcases le_total v r with d|d
  · have g : (v:ℝ)/r ≤ 1 := (div_le_one (by positivity)).mpr (by exact_mod_cast d)
    rw [max_eq_left (log_nonpos (by positivity) g)]
    exact le_trans (by linarith [pow_pos (by norm_num : (0:ℝ)<2) k]) t
  have n := d.trans q
  have g : (1:ℝ) ≤ v/r := (one_le_div (by positivity)).mpr (by exact_mod_cast d)
  rw [max_eq_right (log_nonneg g)]
  by_cases y : (2:ℝ)^k ≤ width N r
  · obtain ⟨z,z₁,z₂,z₃,z₄⟩ := half_interval r₀ d q
    obtain ⟨⟨A,s,p⟩,_⟩ := (family h q e).minimum a b
    have sub : Icc r z ⊆ Icc u v := Icc_subset_Icc (le_max_left _ _) z₂
    have E (i) (m : i ∈ Icc r z) : r ≤ i ∧ i ≤ N ∧ cut N ≤ i ∧ width N r ≤ 2*width N i := by
      obtain ⟨j,k⟩ := mem_Icc.mp m
      have j₀ := r₀.trans_le j
      exact ⟨j,k.trans (z₂.trans q),(le_max_right _ _).trans j,
        z₃.trans (mul_le_mul_of_nonneg_left (width_anti j₀ k (z₂.trans q)) (by norm_num))⟩
    have price := many r₀ n a y c E (A:=A) (fun i hi => s i (sub hi))
    change A.card = budget N u v η at p
    rw [p] at price
    have l : 0 ≤ (2:ℝ)^k * (budget N u v η:ℝ) := by positivity
    linarith only [base,l,z₄,price]
  have z := log_le_log (by positivity : 0 < (v:ℝ)/r)
    (div_le_div_of_nonneg_right (Nat.cast_le.mpr q) (by positivity))
  exact le_trans (by unfold width at y; linarith) t

/-- 任意整数门槛窗口的紧阶。两个常数仅由同一个成功比例决定。 -/
theorem sharp_menu (a : 0 < η) (b : η < 1) :
    ∃ c C : ℝ, 0 < c ∧ 0 < C ∧ ∀ N u v : ℕ, 0 < u → u ≤ v → v ≤ N →
      c*length N u v ≤ (budget N u v η:ℝ) ∧
      (budget N u v η:ℝ) ≤ C*length N u v := by
  obtain ⟨k,_,j⟩ := exists_nat_pow_near (x:=40960/η) (y:=(2:ℝ))
    ((one_le_div a).mpr (by linarith)) (by norm_num)
  have t : 40960 ≤ η * 2^(k+1) := by
    rw [mul_comm]
    exact (div_lt_iff₀ a).mp j |>.le
  have w := allowance_pos (k+1) a
  have z := log_price a b
  have y : 0 < log 2129920 := log_pos (by norm_num)
  let A := 1 + 2^(k+1) + 2*allowance (k+1) η
  have p : 0 < A := by unfold A; positivity
  refine ⟨A⁻¹,2+(log 2129920+2)/log (1/η),by positivity,by positivity,?_⟩
  intro N u v h e q
  exact ⟨(inv_mul_le_iff₀ p).mpr (lower_budget h e q a b t),upper_budget h e q a b⟩

end
end EpsNets3D.Transversals.Menu
