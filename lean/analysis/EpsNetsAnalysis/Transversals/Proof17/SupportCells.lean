module

public import EpsNetsAnalysis.Transversals.Proof17.Roof

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open MeasureTheory Real
variable {μ : Measure ℝ} [IsProbabilityMeasure μ] {s x l q : ℝ} {f g : ℝ → ℝ} {m n t : ℕ}
variable {j D lo hi : ℕ} {L : List (ℕ × ℕ)} {z : ℝ}
variable {i : ℕ}

theorem cell_exists {m : ℕ} (y : m < 160) (l : (m:ℝ)/80 ≤ z) (u : z ≤ 2) :
    ∃ i : ℕ, m ≤ i ∧ i < 160 ∧ (i:ℝ) ≤ 80*z ∧ 80*z ≤ (i:ℝ)+1 := by
  have v : (m:ℝ) ≤ 80*z := by linarith
  rcases u.eq_or_lt with h|h
  · exact ⟨159,by omega,by decide,by rw [h];norm_num,by rw [h];norm_num⟩
  have w : 0 ≤ 80*z := (Nat.cast_nonneg _).trans v
  exact ⟨⌊80*z⌋₊,Nat.le_floor v,(Nat.floor_lt w).mpr (by push_cast;linarith),
    Nat.floor_le w,(Nat.lt_floor_add_one _).le⟩

theorem on_cell (u : i < 160) (a : (i:ℝ) ≤ 80*z) (b : 80*z ≤ (i:ℝ)+1) :
    roof z = link i z := by
  have v : (i:ℝ)+1 ≤ 160 := by exact_mod_cast u
  rw [roof,ramp_step a b u,max_eq_left (by linarith),div_self (by norm_num : (2:ℝ) ≠ 0),
    one_pow,mul_one,sub_add_cancel]

theorem past (w : 2 ≤ z) : roof z = high 160 * (2/z)^8 := by
  rw [roof,ramp_zero (by push_cast;linarith),max_eq_right w,zero_add]

/-- 网格覆盖整个闭区间，尾部由指数估计覆盖。 -/
theorem dominated (w : 0 ≤ z) : target z ≤ roof z := by
  rcases le_total 2 z with k|k
  · rw [past k];exact far_target k
  rcases w.eq_or_lt with e|e
  · subst z
    rw [on_cell (i:=0) (by decide) (by norm_num) (by norm_num)]
    simpa [link] using zero_proof
  obtain ⟨i,_,a,l,r⟩ := cell_exists (m:=0) (by decide) (by simpa) k
  rw [on_cell a l r]
  have t : ((i:ℝ)+(80*z-i))/80=z := by ring
  have v := local_proof a (x:=80*z-i) (by linarith) (by linarith) (by rwa [t])
  rwa [t] at v

theorem at_node (a : i < 160) : roof ((i:ℝ)/80) = high i := by
  rw [on_cell a (by linarith) (by linarith),link]
  ring

end
end EpsNets3D.Transversals.Records.Large
