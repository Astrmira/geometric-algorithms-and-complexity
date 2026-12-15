module

public import EpsNetsAnalysis.Transversals.Lattice.Placement

@[expose] public section

namespace EpsNets3D.Transversals.Lattice
noncomputable section
open scoped Classical
open Finset Real

namespace Incidence

variable {V E : Type} [Fintype V] [Fintype E] (D : Incidence V E)

/-- 每个顶点在两个方向的端点表中共出现三次。 -/
def cubic : Prop :=
  ∀ v, (univ.filter (fun e => D.left e = v)).card +
    (univ.filter (fun e => D.right e = v)).card = 3

theorem sum_degrees (h : D.cubic) (z : V → ℝ) :
    (∑ e, (z (D.left e) + z (D.right e))) = 3 * ∑ v, z v := by
  calc
    _ = ∑ e : E, ∑ v : V, ((if D.left e = v then z v else 0) +
        (if D.right e = v then z v else 0)) := by
      apply sum_congr rfl
      intro e _
      simp [sum_add_distrib]
    _ = _ := by
      rw [sum_comm, mul_sum]
      apply sum_congr rfl
      intro v _
      rw [sum_add_distrib, ← sum_filter, ← sum_filter, sum_const, sum_const,
        nsmul_eq_mul, nsmul_eq_mul, ← add_mul, ← Nat.cast_add, h]
      norm_num

theorem cubic_size (h : D.cubic) : 2*(Fintype.card E : ℝ) = 3*(Fintype.card V : ℝ) := by
  have all := D.sum_degrees h (fun _ => 1)
  simp at all
  linarith

def saving (z : V → ℝ) :=
  (∑ v, z v) - ∑ e, max 0 (z (D.left e) + z (D.right e) - 1)

theorem saving_bound (h : D.cubic) (z : V → ℝ) :
    D.saving z ≤ (Fintype.card V : ℝ)/2 := by
  have e (a b : ℝ) : a+b ≤ 1 + 3 * max 0 (a+b-1) := by
    linarith [le_max_right (0:ℝ) (a+b-1),le_max_left (0:ℝ) (a+b-1)]
  have u := sum_le_sum (s:=univ) (fun i _ => e (z (D.left i)) (z (D.right i)))
  rw [D.sum_degrees h, sum_add_distrib, sum_const, ← mul_sum, card_univ,
    nsmul_eq_mul,mul_one] at u
  unfold saving
  linarith [D.cubic_size h]

/-- 宏观分数问题的最优节省恒为顶点数的一半。 -/
theorem fractional (h : D.cubic) :
    IsGreatest {s | ∃ z : V → ℝ, (∀ v, 0 ≤ z v ∧ z v ≤ 1) ∧ s = D.saving z}
      ((Fintype.card V : ℝ)/2) := by
  constructor
  · refine ⟨fun _ => 1/2, fun _ => by norm_num, ?_⟩
    norm_num [saving]
    ring
  · rintro _ ⟨z,_,rfl⟩
    exact D.saving_bound h z

/-- 顶点局部支出和奇导线支出合并后给出完整的分数下界。 -/
theorem fractional_lower (h : D.cubic) (z p : V → ℝ) (k q : E → ℝ)
    (hub : ∀ v, 23-z v ≤ p v)
    (wire : ∀ e, k e + 1 + max 0 (z (D.left e)+z (D.right e)-1) ≤ q e) :
    (Fintype.card V : ℝ)*23 + (∑ e, (k e+1)) - (Fintype.card V : ℝ)/2 ≤
      (∑ v, p v) + ∑ e, q e := by
  have f := D.saving_bound h z
  have a := sum_le_sum (s := univ) (fun v _ => hub v)
  have b := sum_le_sum (s := univ) (fun e _ => wire e)
  rw [sum_sub_distrib, sum_const, card_univ, nsmul_eq_mul] at a
  rw [sum_add_distrib] at b
  unfold saving at f
  linarith

end Incidence

end
end EpsNets3D.Transversals.Lattice
