module

public import EpsNetsAnalysis.Transversals.W.Portions

@[expose] public section

namespace EpsNets3D.Transversals.W
noncomputable section
open scoped Classical
open Finset

variable {I : Type} [Fintype I]

/-- 各点保留概率可不同。 -/
def draw (u : I → ℝ) (Z : Finset I) :=
  (∏ i ∈ Z, u i) * (∏ i ∈ univ \ Z, (1-u i))

theorem draw_nonneg {u : I → ℝ} (h : ∀ S, 0 ≤ u S ∧ u S ≤ 1) (Z) : 0 ≤ draw u Z :=
  mul_nonneg (prod_nonneg fun i _ => (h i).1) (prod_nonneg fun i _ => sub_nonneg.mpr (h i).2)

theorem draw_contains (u : I → ℝ) (E : Finset I) :
    (∑ Z, gate (E ⊆ Z) (draw u Z)) = ∏ i ∈ E, u i := by
  let v := fun i => if i ∈ E then (0:ℝ) else 1-u i
  have h : (∏ i, (u i + v i)) = ∏ i ∈ E, u i := by
    symm
    apply prod_subset_one_on_sdiff (subset_univ _)
    · intro i hi
      simp [v,(mem_sdiff.mp hi).2]
    · intro i hi
      simp [v,hi]
  rw [← h,prod_add,powerset_univ]
  apply sum_congr rfl
  intro Z _
  by_cases e : E ⊆ Z
  · rw [gate_on e,draw]
    congr 1
    exact prod_congr rfl fun i hi =>
      (ite_eq_right (fun h => (mem_sdiff.mp hi).2 (e h))).symm
  · obtain ⟨i,hi,hz⟩ := not_subset.mp e
    have zero : (∏ j ∈ univ \ Z, v j) = 0 :=
      prod_eq_zero (mem_sdiff.mpr ⟨mem_univ _,hz⟩) (by simp [v,hi])
    rw [gate_off e,zero,mul_zero]

theorem draw_total (u : I → ℝ) : (∑ Z, draw u Z) = 1 := by
  simpa only [gate_on (empty_subset _),prod_empty] using draw_contains u ∅

theorem draw_count (u : I → ℝ) : (∑ Z, draw u Z * Z.card) = ∑ i, u i := by
  have h (Z : Finset I) : ((Z.card:ℝ)) = ∑ i : I, gate (({i} : Finset I) ⊆ Z) 1 := by
    have cut : (univ.filter fun i : I => ({i} : Finset I) ⊆ Z) = Z := by
      ext; simp
    rw [sum_gate,cut,mul_one]
  simp_rw [h,mul_sum,mul_gate,mul_one]
  rw [sum_comm]
  exact sum_congr rfl fun i _ => by rw [draw_contains,prod_singleton]

theorem draw_contacts (g : Scene I) (u : I → ℝ) :
    (∑ Z, draw u Z * g.X.contacts g.Y Z) =
      ∑ S, ∑ T, gate (g.Touch S T) (∏ i ∈ ({S,T} : Finset I), u i) := by
  have eq (Z : Finset I) :
      g.X.contacts g.Y Z =
        ∑ S, ∑ T, gate (g.Touch S T) (gate (({S,T} : Finset I) ⊆ Z) 1) := by
    unfold Span.contacts
    rw [← sum_subset (subset_univ Z) (f := fun S =>
      ∑ T, gate (g.Touch S T) (gate (({S,T} : Finset I) ⊆ Z) 1)) (by
        intro S _ h
        exact sum_eq_zero fun T _ => by
          rw [gate_off (show ¬({S,T} : Finset I) ⊆ Z from
            fun e => h (e (mem_insert_self _ _))),gate_zero])]
    apply sum_congr rfl
    intro S hs
    have cut : (univ.filter fun T => g.Touch S T ∧ ({S,T} : Finset I) ⊆ Z) =
        g.X.neighbors g.Y Z S := by
      ext T
      simp [Span.neighbors,Scene.Touch,insert_subset_iff,hs,and_comm]
    simp_rw [gate_and]
    rw [sum_gate,cut,mul_one]
  simp_rw [eq,mul_sum,mul_gate,mul_one]
  rw [sum_comm]
  apply sum_congr rfl
  intro S _
  rw [sum_comm]
  apply sum_congr rfl
  intro T _
  rw [← gate_sum,draw_contains]

end
end EpsNets3D.Transversals.W
