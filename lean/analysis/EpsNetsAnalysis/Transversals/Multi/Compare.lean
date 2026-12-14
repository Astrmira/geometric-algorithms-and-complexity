module

public import EpsNetsAnalysis.Transversals.Multi.Bands

@[expose] public section

namespace EpsNets3D.Transversals.Multi
noncomputable section
open scoped Classical
open Finset

open Real
variable {Ω : Type} [Nonempty Ω] {N k r n : ℕ} {η q : ℝ} {I G : Finset ℕ} {A : Finset Ω} {f : Ω → ℕ → ℕ}


theorem Family.minimum (h : Family N I f) (a : 0 < η) (v : η < 1) :
    (∃ A : Finset Ω,Succeeds f η A I ∧ A.card=needed I f η) ∧
      needed I f η ≤ 1+level η N := by
  obtain ⟨A,c,d⟩ := h.samples a v
  have m : A.card ∈ {k | ∃ B : Finset Ω,Succeeds f η B I ∧ B.card=k} := ⟨A,c,rfl⟩
  exact ⟨Nat.sInf_mem ⟨_,m⟩,(Nat.sInf_le m).trans d⟩

theorem Family.compare (h : Family N I f) (a : 0 < η) (v : η < 1) (p : 0 < V N I f) :
    η * U N I f / V N I f ≤ (needed I f η:ℝ) ∧
      needed I f η ≤ 1+⌊log N/log (1/η)⌋₊ := by
  obtain ⟨⟨A,m,z⟩,r⟩ := h.minimum a v
  refine ⟨?_,r⟩
  rw [div_le_iff₀ p,U,V,←mul_div_assoc,←mul_div_assoc,←z]
  exact div_le_div_of_nonneg_right (h.weighted (Subset.refl _) m) (Nat.cast_nonneg _)

theorem Family.price_lower (h : Family N I f) (a : 0 < η) (v : η < 1) {K : ℝ}
    (l : K ≤ ∑ r ∈ I, (peak f r:ℝ)) {B : ℝ} (w : 0 < B)
    (c : ∀ x, (∑ r ∈ I, (f x r:ℝ)) ≤ B) : η*K/B ≤ (needed I f η:ℝ) := by
  obtain ⟨⟨A,m,z⟩,_⟩ := h.minimum a v
  obtain ⟨x,r⟩ := h.realize
  have y : (total f I:ℝ) ≤ B := by rw [←r,Nat.cast_sum];exact c x
  rw [div_le_iff₀ w,←z]
  exact (mul_le_mul_of_nonneg_left l a.le).trans ((h.weighted (Subset.refl _) m).trans
    (mul_le_mul_of_nonneg_left y (by positivity)))

theorem Family.success_weight (h : Family N I f) (a : 0 < η)
    (g : G ⊆ I) (m : Succeeds f η A G)
    {w : ℕ → ℝ} (l : ∀ r ∈ I,w r ≤ peak f r) {B : ℝ}
    (c : ∀ x, (∑ r ∈ I, (f x r:ℝ)) ≤ B) :
    (∑ r ∈ G,w r) ≤ A.card*B/η := by
  obtain ⟨x,r⟩ := h.realize
  have y : (total f I:ℝ) ≤ B := by rw [←r,Nat.cast_sum];exact c x
  rw [le_div_iff₀ a,mul_comm _ η]
  exact (mul_le_mul_of_nonneg_left (sum_le_sum (fun r t => l r (g t))) a.le).trans
    ((h.weighted g m).trans (mul_le_mul_of_nonneg_left y (by positivity)))


end
end EpsNets3D.Transversals.Multi
