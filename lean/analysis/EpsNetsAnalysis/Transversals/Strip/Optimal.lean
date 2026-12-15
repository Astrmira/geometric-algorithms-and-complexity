module

public import EpsNetsAnalysis.Transversals.Strip.Distance
public import Mathlib.LinearAlgebra.Matrix.Rank
public import Mathlib.LinearAlgebra.FiniteDimensional.Lemmas

@[expose] public section

namespace EpsNets3D.Transversals.Strip
noncomputable section
open scoped Classical
open Finset

def w₀ : Fin 6 → ℝ := ![-2,2,2,-1,-1,0]
def s₀ : Fin 6 → ℝ := ![-1,1,1,-1,-1,0]

theorem kernel_image (u : ℝ) (i : Fin 9) :
    times (Q u) w₀ i = 4 * (slope i : ℝ)^2 - 2 := by
  simp only [times,Fin.sum_univ_succ,Fin.sum_univ_zero,strip_formula]
  norm_num [w₀,X,Y]
  ring

def best (u : ℝ) (i : Fin 9) (j : Fin 6) :=
  Q u i j - times (Q u) w₀ i * s₀ j / 8

theorem upper (u : ℝ) : Low (best u) ∧ Near u (1/4) (best u) := by
  constructor
  · refine ⟨w₀,fun h => ?_,fun i => ?_⟩
    · have k := congrFun h 0
      norm_num [w₀] at k
    · have h : ∑ j, s₀ j * w₀ j = 8 := by
        norm_num [s₀,w₀,Fin.sum_univ_succ]
      have f : times (best u) w₀ i = times (Q u) w₀ i -
          times (Q u) w₀ i/8 * ∑ j, s₀ j * w₀ j := by
        unfold times best
        rw [mul_sum, ← sum_sub_distrib]
        apply sum_congr rfl
        intro j _
        unfold times
        ring
      rw [f,h]
      ring
  · intro i j
    have m : |times (Q u) w₀ i| = 2 := by
      rw [kernel_image]
      fin_cases i <;> norm_num [slope]
    have n : |s₀ j| ≤ 1 := by fin_cases j <;> norm_num [s₀]
    rw [best,sub_sub_cancel,abs_div,abs_mul,m]
    norm_num
    linarith

theorem low_iff (M : Fin 9 → Fin 6 → ℝ) :
    Low M ↔ (Matrix.of M).rank ≤ 5 := by
  have d := (Matrix.of M).mulVecLin.finrank_range_add_finrank_ker
  rw [Module.finrank_pi,Fintype.card_fin] at d
  change (Matrix.of M).rank + _ = 6 at d
  have t : (Matrix.of M).rank ≤ 5 ↔
      Module.finrank ℝ (LinearMap.ker (Matrix.of M).mulVecLin) ≠ 0 := by omega
  rw [t, Ne, Submodule.finrank_eq_zero, ← Ne, Submodule.ne_bot_iff]
  constructor
  · rintro ⟨w,p,e⟩
    refine ⟨w,LinearMap.mem_ker.mpr ?_,p⟩
    funext i
    exact e i
  · rintro ⟨w,h,p⟩
    exact ⟨w,p,fun i => congrFun (LinearMap.mem_ker.mp h) i⟩

theorem best_error {u δ : ℝ} (a : 0 ≤ u) (b : u ≤ 1) :
    (∃ M : Matrix (Fin 9) (Fin 6) ℝ, M.rank ≤ 5 ∧ Near u δ M) ↔ 1/4 ≤ δ := by
  constructor
  · rintro ⟨M,m,h⟩
    exact lower a b ((low_iff M).mpr m) h
  · intro k
    obtain ⟨r,s⟩ := upper u
    exact ⟨Matrix.of (best u),(low_iff _).mp r,fun i j => (s i j).trans k⟩

end
end EpsNets3D.Transversals.Strip
