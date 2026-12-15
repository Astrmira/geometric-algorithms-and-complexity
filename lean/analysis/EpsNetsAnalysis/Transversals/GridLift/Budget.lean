module

public import EpsNetsAnalysis.Transversals.GridLift.Rows

@[expose] public section

namespace EpsNets3D.Transversals.GridLift
noncomputable section
open scoped Classical
open Finset

open NetGraph _root_.EpsNets3D.Transversals.Lattice

variable {n B : ℕ} {i j k l : Fin n} {P : Fin n → ℤ × ℤ}


def offset (h : Box P B) := ∑ i, least h i

theorem offset_small (h : Box P B) : offset h ≤ 7*n := by
  have v := sum_le_sum (s:=univ) (fun i _ => (least_spec h i).2.1)
  simpa [offset,mul_comm] using v

theorem total_budget (h : Box P B) (k : ℕ) :
    Domination P k ↔ DirectedYes (hyp P B) (k + offset h) := by
  rw [source h]
  constructor
  · rintro ⟨R,u,a⟩
    choose S g t using (fun i => (least_spec h i).1)
    let G : Site n → Finset (Site n) := fun p => Option.elim p R S
    refine ⟨G,?_,?_⟩
    · rintro (_|i)
      · exact u
      · exact g i
    rw [mass,Fintype.sum_option]
    change R.card + (∑ i, (S i).card) ≤ _
    simp only [t]
    exact Nat.add_le_add_right a _
  rintro ⟨G,r,m⟩
  have v : offset h ≤ ∑ i, (G (some i)).card :=
    sum_le_sum fun i _ => (least_spec h i).2.2 _ (r (some i))
  rw [mass,Fintype.sum_option] at m
  exact ⟨G none,r none,by omega⟩

theorem reduction (h : Box P B) (k : ℕ) :
    (∀ v, (code P B v).Correct ∧ Hyp.Surface (code P B v).vec ∧
      Hyp.RationalForm (code P B v).vec ∧ (code P B v).Size (maxCode n B)) ∧
    Function.Injective (fun i => (code P B i).vec) ∧
    (∀ u v w z, u≠v → w≠z → hyp P B u v = hyp P B w z →
      (u=w ∧ v=z) ∨ (u=z ∧ v=w)) ∧
    (Domination P k ↔ SingleYes (hyp P B) none k) ∧
    (Domination P k ↔ DirectedYes (hyp P B) (k+offset h)) ∧
    (Domination P k ↔ ∃ b, verifyOne (Code.tests (code P B)) none k b) ∧
    (Domination P k ↔ ∃ b, verifyDir (Code.tests (code P B)) (k+offset h) b) ∧
    offset h ≤ 7*n ∧ (∀ i, (menu P B i).card ≤ (n+2)^7) := by
  exact ⟨fun v => ⟨correct P B v,Code.on_surface (correct P B v),Code.rational _,code_size h v⟩,
    distinct_points h,no_ties h,source h k,total_budget h k,
    (source h k).trans (check_one (Code.distance_table (correct P B)) _),
    (total_budget h k).trans (check_dir (Code.distance_table (correct P B))),
    offset_small h,menu_size P B⟩

end
end EpsNets3D.Transversals.GridLift
