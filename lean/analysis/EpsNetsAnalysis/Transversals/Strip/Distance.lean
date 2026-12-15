module

public import EpsNetsAnalysis.Transversals.Strip.Inverse

@[expose] public section

namespace EpsNets3D.Transversals.Strip
noncomputable section
open scoped Classical
open Finset

variable {u δ : ℝ} {M : Fin 9 → Fin 6 → ℝ}

def Low (M : Fin 9 → Fin 6 → ℝ) : Prop :=
  ∃ w : Fin 6 → ℝ, w ≠ 0 ∧ ∀ i, times M w i = 0

def Near (u δ : ℝ) (M : Fin 9 → Fin 6 → ℝ) : Prop :=
  ∀ i j, |Q u i j-M i j| ≤ δ

theorem identity (u : ℝ) (w : Fin 6 → ℝ) :
    ∃ s : Fin 6 → Bool, ∑ i, blend u s i * times (Q u) w i = 8*∑ j, |w j| := by
  let s (j : Fin 6) := decide (0 ≤ w j)
  have h (j : Fin 6) : (signI (s j) : ℝ)*w j = |w j| := by
    by_cases a : 0 ≤ w j
    · simp [s,a,signI,abs_of_nonneg]
    · simp [s,a,signI,abs_of_neg (lt_of_not_ge a)]
  refine ⟨s,?_⟩
  unfold blend
  simp only [sum_mul,mul_assoc]
  rw [sum_comm,mul_sum]
  apply sum_congr rfl
  intro j _
  rw [← mul_sum,recover,←h]
  ring

theorem product_error (h : Near u δ M) (w : Fin 6 → ℝ) (e : ∀ i, times M w i = 0)
    (i : Fin 9) : |times (Q u) w i| ≤ δ * ∑ j, |w j| := by
  have d : times (Q u) w i = ∑ j, (Q u i j-M i j)*w j := by
    simp only [sub_mul,sum_sub_distrib]
    exact (sub_eq_self.mpr (e i)).symm
  rw [d,mul_sum]
  apply (abs_sum_le_sum_abs ..).trans
  apply sum_le_sum
  intro j _
  rw [abs_mul]
  exact mul_le_mul_of_nonneg_right (h i j) (abs_nonneg _)

theorem lower (a : 0 ≤ u) (b : u ≤ 1) (m : Low M) (h : Near u δ M) :
    1/4 ≤ δ := by
  obtain ⟨w,n,e⟩ := m
  have d : 0 ≤ δ := le_trans (abs_nonneg _) (h 0 0)
  let r := ∑ j, |w j|
  have p : 0 < r := by
    obtain ⟨j,z⟩ := Function.ne_iff.mp n
    exact sum_pos' (fun i _ => abs_nonneg _) ⟨j,mem_univ _,abs_pos.mpr z⟩
  obtain ⟨s,v⟩ := identity u w
  have t : 8*r ≤ 32*(δ*r) := by
    calc
      _ = ∑ i, blend u s i * times (Q u) w i := v.symm
      _ ≤ ∑ i, |blend u s i| * (δ*r) := by
        apply sum_le_sum
        intro i _
        apply (le_abs_self _).trans
        rw [abs_mul]
        exact mul_le_mul_of_nonneg_left (product_error h w e i) (abs_nonneg _)
      _ ≤ _ := by
        rw [← sum_mul]
        exact mul_le_mul_of_nonneg_right (bounded a b s) (mul_nonneg d p.le)
  apply le_of_mul_le_mul_right _ p
  linarith

end
end EpsNets3D.Transversals.Strip
