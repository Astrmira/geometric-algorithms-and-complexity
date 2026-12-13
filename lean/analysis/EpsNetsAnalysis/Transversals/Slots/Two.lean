module

public import EpsNetsAnalysis.Transversals.Slots.Numerical

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

open Nav
variable {I J U : Type} {d k l t m B n : ℕ} {a b : ℝ}
  {S T V : Finset I} {i : I} {j : J}

variable {f g : Act I} {E : Exp I}

variable [Fintype I] {R : I → J → Prop} {c : Bool}

variable {D M : ℕ} {A : Finset ℕ} {q : ℕ → ℕ}


theorem exact_three (L : Slots R 48 7 3) (c : Bool) :
    ∃ E,Law E ∧ Relax R 3 c E ∧ E cost=419895/141059 := by
  have h : Checkpoints 48 3 triNodes id := by
    refine ⟨⟨1,by simp [triNodes]⟩,by decide,?_,?_,Function.injective_id.injOn⟩ <;>
      intro i g <;> simp [triNodes] at g ⊢ <;> omega
  have e : triNodes.card=3 := by decide +kernel
  refine ⟨_,L.law h,by simpa only [e] using L.pseudo h (by rw [e];decide) c,?_⟩
  rw [L.expected h]
  push_cast
  exact three_expected

theorem exact_six (L : Slots R 260 7 3) (c : Bool) :
    ∃ E,Law E ∧ Relax R 6 c E ∧ E cost<2956/1000 := by
  have h : Checkpoints 260 3 sixNodes id := by
    refine ⟨⟨1,by simp [sixNodes]⟩,by decide,?_,?_,Function.injective_id.injOn⟩ <;>
      intro i g <;> simp [sixNodes] at g ⊢ <;> omega
  have e : sixNodes.card=6 := by decide +kernel
  refine ⟨_,L.law h,by simpa only [e] using L.pseudo h (by rw [e];decide) c,?_⟩
  rw [L.expected h]
  push_cast
  exact six_expected

end
end EpsNets3D.Transversals.Rank
