module

public import EpsNetsAnalysis.Transversals.WordPlane.Cloud
public import Mathlib.Tactic.FinCases

@[expose] public section

namespace EpsNets3D.Transversals.LiftFive
noncomputable section
open scoped Classical
open Finset

open WordPlane Matrix
variable {I J : Type} {K : Subfield ℝ} {X Y : I → ℝ} {t δ : ℝ} {k : ℕ}


variable {p q r : I} {s : Finset I}

theorem indices (a : Apart p q r) (b : p ∈ s) (c : q ∈ s) (d : r ∈ s) (n : 6 ≤ s.card) :
    ∃ f : Fin 6 → I,Function.Injective f ∧ (∀ i,f i ∈ s) ∧ f 0=p ∧ f 1=q ∧ f 2=r := by
  have m := card_sdiff_add_card_eq_card (show ({p,q,r} : Finset I) ⊆ s by simp [insert_subset_iff,b,c,d])
  obtain ⟨u,v,w⟩ := a
  have z : ({p,q,r} : Finset I).card=3 := by simp [u,v,w]
  obtain ⟨j,l,h,x,y,g,e,f,o⟩ := two_lt_card_iff.mp (show 2 < (s \ {p,q,r}).card by omega)
  simp only [mem_sdiff,mem_insert,mem_singleton,not_or] at x y g
  refine ⟨![p,q,r,j,l,h],?_,?_,rfl,rfl,rfl⟩
  · intro i k
    fin_cases i <;> fin_cases k <;> simp <;> grind
  · intro i
    fin_cases i <;> simp [b,c,d,x.1,y.1,g.1]

theorem exhaust {f : Fin 6 → I} (e : Function.Injective f)
    (a : ∀ i,f i ∈ s) (n : s.card=6) : ∀ x ∈ s,∃ i,f i=x := by
  have d : univ.image f = s := eq_of_subset_of_card_le
    (image_subset_iff.mpr (fun i _ => a i)) (by rw [card_image_of_injective _ e,card_univ,
      Fintype.card_fin,n])
  intro x m
  rw [← d] at m
  obtain ⟨i,_,r⟩ := mem_image.mp m
  exact ⟨i,r⟩

end
end EpsNets3D.Transversals.LiftFive
