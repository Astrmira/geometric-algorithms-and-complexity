module

public import EpsNetsAnalysis.Transversals.Stability.Active

@[expose] public section

namespace EpsNets3D.Transversals.Stability
noncomputable section
open scoped Classical
open Finset Nav Filter Topology

variable {A E : Type} [NormedAddCommGroup E] [NormedSpace ℝ E]
  [FiniteDimensional ℝ E] {L : A → E →ₗ[ℝ] ℝ} {s : A → ℝ}


theorem Free.of_square [Fintype A] (n : Module.finrank ℝ E ≤ Fintype.card A)
    (g : ∀ T : Finset A, T.card = Module.finrank ℝ E →
      ∀ x, (∀ i ∈ T, L i x = 0) → x = 0) : Free L := by
  intro S s y
  obtain ⟨T,e,_,t⟩ := exists_subsuperset_card_eq (subset_univ S) s (by simpa using n)
  have h : Function.Injective (rowMap L T) := by
    intro x z f
    apply sub_eq_zero.mp
    apply g T t
    intro i m
    rw [map_sub,sub_eq_zero]
    exact congrFun f ⟨i,m⟩
  have d : Module.finrank ℝ E = Module.finrank ℝ (T → ℝ) := by
    rw [Module.finrank_pi,Fintype.card_coe,t]
  let b : T → ℝ := fun i => if m : i.val ∈ S then y ⟨i,m⟩ else 0
  obtain ⟨x,c⟩ := (LinearMap.injective_iff_surjective_of_finrank_eq_finrank d).mp h b
  refine ⟨x,funext fun i => ?_⟩
  have v : L i.val x = b ⟨i,e i.property⟩ := congrFun c ⟨i,e i.property⟩
  show L i.val x = y i
  simpa [b,i.property] using v

theorem Free.gap [Fintype A] {K : A → E →ₗ[ℝ] ℝ} {δ : ℝ} (d : 0 < δ)
    (n : Module.finrank ℝ E ≤ Fintype.card A)
    (g : ∀ T : Finset A, T.card = Module.finrank ℝ E →
      ∀ x, ∃ i ∈ T, δ*‖x‖ ≤ |L i x|)
    (a : ∀ i x, |K i x - L i x| ≤ δ/2*‖x‖) : Free K := by
  apply Free.of_square n
  intro T t x p
  obtain ⟨i,r,e⟩ := g T t x
  have z := a i x
  rw [p i r,zero_sub,abs_neg] at z
  by_contra h
  nlinarith [norm_pos_iff.mpr h]

end
end EpsNets3D.Transversals.Stability
