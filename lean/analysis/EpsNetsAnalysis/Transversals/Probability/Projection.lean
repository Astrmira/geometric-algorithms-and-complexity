module

public import EpsNetsAnalysis.Transversals.Probability.Model

@[expose] public section

namespace EpsNets3D.Transversals.Prob
noncomputable section
open scoped Classical
open Finset

namespace Experiment

variable {I : Type} [Fintype I] [DecidableEq I] (M : Experiment I)

def levels (I : Type) [Fintype I] [DecidableEq I] (D : ℕ) :=
  univ.filter fun F : Finset (Triple I) => 0 < F.card ∧ F.card ≤ D

def v := M.q*(1-M.q)
def mean (F : Finset (Triple I)) := M.planted.avg (M.statistic F)
def coef (F : Finset (Triple I)) := M.mean F / M.v^F.card
def centeredLR (y : Triple I → Bool) := M.planted.mass y / M.null.mass y - 1

/-- 不含常数项的低次似然比投影。 -/
def projection (D : ℕ) (y : Triple I → Bool) :=
  ∑ F ∈ levels I D, M.coef F * M.statistic F y

def energy (D : ℕ) := M.null.avg (fun y => (M.projection D y)^2)
def power (F : Finset (Triple I)) := (M.mean F)^2 / M.v^F.card

omit [Fintype I] [DecidableEq I] in
theorem v_pos (h : 0 < M.q) (u : M.q < 1) : 0 < M.v := mul_pos h (sub_pos.mpr u)

theorem full_support (h : 0 < M.q) (u : M.q < 1) (y) : 0 < M.null.mass y := by
  apply product_positive
  intro _ b
  cases b
  · exact sub_pos.mpr u
  · exact h

theorem lr_avg (h : 0 < M.q) (u : M.q < 1) (f : (Triple I → Bool) → ℝ) :
    M.null.avg (fun y => M.centeredLR y * f y) = M.planted.avg f - M.null.avg f := by
  unfold Law.avg
  rw [← sum_sub_distrib]
  apply sum_congr rfl
  intro y _
  have := M.full_support h u y
  unfold centeredLR
  field_simp

theorem projection_avg (D : ℕ) : M.null.avg (M.projection D) = 0 := by
  unfold projection
  rw [Law.avg_sum _ _ (fun F y => M.coef F * M.statistic F y)]
  apply sum_eq_zero
  intro F hF
  rw [Law.avg_mul,M.null_stat (card_pos.mp (mem_filter.mp hF).2.1),mul_zero]

theorem projection_coeff (h : 0 < M.q) (u : M.q < 1) {D : ℕ} {G}
    (g : G ∈ levels I D) :
    M.null.avg (fun x => M.projection D x * M.statistic G x) = M.mean G := by
  have hv := M.v_pos h u
  unfold projection
  simp_rw [sum_mul,mul_assoc]
  rw [Law.avg_sum _ _ (fun F x => M.coef F * (M.statistic F x * M.statistic G x))]
  simp_rw [Law.avg_mul,M.null_product]
  rw [sum_eq_single_of_mem G g]
  · rw [ite_eq_left rfl,coef]
    exact div_mul_cancel₀ _ (pow_ne_zero _ hv.ne')
  intro i _ n
  rw [ite_eq_right n,mul_zero]

/-- 残差与每个不超过 D 次的中心化无平方单项式正交，包括空积。 -/
theorem projection_orthogonal (h : 0 < M.q) (u : M.q < 1) {D : ℕ} (G : Finset (Triple I))
    (g : G.card ≤ D) :
    M.null.avg (fun x => (M.centeredLR x-M.projection D x)*M.statistic G x) = 0 := by
  simp_rw [sub_mul,Law.avg_sub,M.lr_avg h u]
  by_cases e : G.Nonempty
  · have inD : G ∈ levels I D := mem_filter.mpr ⟨mem_univ _,card_pos.mpr e,g⟩
    rw [M.null_stat e,M.projection_coeff h u inD,sub_zero,mean,sub_self]
  rw [not_nonempty_iff_eq_empty.mp e]
  have emp : M.statistic ∅ = (fun _ => 1) := by funext;simp [statistic]
  rw [emp]
  simp [projection_avg]

theorem energy_eq (h : 0 < M.q) (u : M.q < 1) (D : ℕ) :
    M.energy D = ∑ F ∈ levels I D, M.power F := by
  have e (x) : M.projection D x ^ 2 =
      ∑ F ∈ levels I D, M.coef F * (M.projection D x * M.statistic F x) := by
    rw [sq]
    conv_lhs => rhs;unfold projection
    rw [mul_sum]
    exact sum_congr rfl fun _ _ => mul_left_comm _ _ _
  unfold energy
  simp_rw [e]
  rw [Law.avg_sum _ _ (fun F x => M.coef F * (M.projection D x * M.statistic F x))]
  apply sum_congr rfl
  intro F hF
  rw [Law.avg_mul,M.projection_coeff h u hF,power,coef]
  ring

end Experiment

end
end EpsNets3D.Transversals.Prob
