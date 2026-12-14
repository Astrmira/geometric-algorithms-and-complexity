module

public import EpsNetsAnalysis.Transversals.CurveOrder.Perturb

@[expose] public section

namespace EpsNets3D.Transversals.CurveOrder
noncomputable section
open scoped Classical
open Finset

open Polynomial
variable {I J : Type} {b d k l n s : ℕ} {P Q R T : ℝ[X]}
  {x y z a c u v w : ℝ}

variable {X₀ Y₀ F G : I → ℝ} {A B S U : Finset I} {i j : I}


structure Branch (b : ℕ) where
  P : ℝ[X]
  Q : ℝ[X]
  dp : P.natDegree ≤ b
  dq : Q.natDegree ≤ b
  horiz : Set ℝ
  vert : Set ℝ
  hx : Set.OrdConnected horiz
  vy : Set.OrdConnected vert
  inc : MonotoneOn (fun x => P.eval x) horiz
  rise : StrictMonoOn (fun x => Q.eval x) vert

def Branch.accepts (r : Branch b) (x y : ℝ) :=
  x ∈ r.horiz ∧ y ∈ r.vert ∧ r.P.eval x+r.Q.eval y < 0

def Branch.shows (r : Branch b) (X₀ Y₀ : I → ℝ) (U A : Finset I) :=
  ∀ i ∈ U,(i ∈ A ↔ r.accepts (X₀ i) (Y₀ i)) ∧
    ∀ y ∈ r.vert,Y₀ i ≤ y → Y₀ i ∈ r.vert

theorem margin (A : Finset I) (F : I → ℝ) :
    ∃ e : ℝ,0 < e ∧ ∀ i ∈ A,F i < 0 → F i+e ≤ 0 := by
  induction A using Finset.induction_on with
  | empty => exact ⟨1,by simp⟩
  | @insert x A _ ih =>
    obtain ⟨e,v,h⟩ := ih
    by_cases u : F x < 0
    · refine ⟨min e (-F x),lt_min v (neg_pos.mpr u),?_⟩
      intro i m t
      rcases mem_insert.mp m with rfl|m
      · linarith only [min_le_right e (-F i)]
      exact (add_le_add_right (min_le_left _ _) _).trans (h i m t)
    refine ⟨e,v,fun i m t => ?_⟩
    rcases mem_insert.mp m with rfl|m
    · exact (u t).elim
    exact h i m t

def protect (P Q : ℝ[X]) (X₀ Y₀ : I → ℝ) (U : Finset I) (e : ℝ) :=
  ∀ i ∈ U,P.eval (X₀ i)+Q.eval (Y₀ i) < 0 →
    P.eval (X₀ i)+Q.eval (Y₀ i)+e ≤ 0

theorem Branch.margin (r s : Branch b) (X₀ Y₀ : I → ℝ) (U : Finset I) :
    ∃ e : ℝ,0 < e ∧ protect r.P r.Q X₀ Y₀ U e ∧ protect s.P s.Q X₀ Y₀ U e := by
  obtain ⟨a,p,h⟩ := CurveOrder.margin U (fun i => r.P.eval (X₀ i)+r.Q.eval (Y₀ i))
  obtain ⟨c,t,g⟩ := CurveOrder.margin U (fun i => s.P.eval (X₀ i)+s.Q.eval (Y₀ i))
  exact ⟨min a c,lt_min p t,fun i m l =>
    (add_le_add_right (min_le_left _ _) _).trans (h i m l),
    fun i m l => (add_le_add_right (min_le_right _ _) _).trans (g i m l)⟩

end
end EpsNets3D.Transversals.CurveOrder
