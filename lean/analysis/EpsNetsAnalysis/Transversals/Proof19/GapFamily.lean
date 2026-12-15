module

public import EpsNetsAnalysis.Transversals.Proof19.LargeInstances

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Sample
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Code
variable {I J F : Type} [Fintype I] [Fintype J] {n k d m r s j t τ : ℕ}
variable [Field F] [Fintype F] {H : J → Option F ↪ I}

theorem finite_gap (a : 0 < d) (v : 0 < t) (z : k = Fintype.card F+1) :
    ∃ (H : Fin (count d k t) → Option F ↪ Fin (size d k t)), ∃ E,
      Function.Injective (fun e => row (H e)) ∧
      d * size d k t < size d k t + d * opt (table H) ∧ Relax (table H) t true E ∧
      (∀ i, E (bit i) = 1/Fintype.card F) ∧ E cost = (size d k t:ℝ) / Fintype.card F := by
  obtain ⟨H,h,p,r⟩ := expanding_family a v z
  obtain ⟨E,w,u,y⟩ := field_system (t:=t) h le_rfl
  rw [Fintype.card_fin] at y
  exact ⟨H,E,p,r,w,u,y⟩

theorem half_gap (v : 0 < t) (z : k = Fintype.card F+1) :
    ∃ (H : Fin (count 2 k t) → Option F ↪ Fin (size 2 k t)), ∃ E,
      Function.Injective (fun e => row (H e)) ∧
      (size 2 k t:ℝ)/2 < opt (table H) ∧ Relax (table H) t true E ∧
      E cost = (size 2 k t:ℝ) / Fintype.card F := by
  obtain ⟨H,E,p,r,h,_,u⟩ := finite_gap (by decide : 0 < 2) v z
  refine ⟨H,E,p,?_,h,u⟩
  have a : size 2 k t < 2*opt (table H) := by omega
  rw [div_lt_iff₀ (by norm_num),mul_comm];exact_mod_cast a

end
end EpsNets3D.Transversals.Hard.Sample
