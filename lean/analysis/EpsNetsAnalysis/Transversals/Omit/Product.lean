module

public import EpsNetsAnalysis.Transversals.Omit.Paths

@[expose] public section

namespace EpsNets3D.Transversals.Omit
noncomputable section
open scoped Classical
open Finset


open Grid Shallow Real
variable {α ρ : Type} {R : ρ → α → Prop} {N k m r : ℕ}

open DigitPaths GridCorners

theorem Carries.finite (h : Carries R) (hm : 2 ≤ m) (hp : 0 < N) (hsize : N ≤ m^k) :
    ∃ P : Finset α, P.card = N ∧ ∀ S, StrongNetAtLeast R (((k:ℝ)+1)/N) P S →
      N + (m-1)^k ≤ S.card + m^k := by
  obtain ⟨f,hf,hall⟩ := h m k hm
  let P := (range N).image f
  have hN : P.card = N := by rw [show P=(range N).image f from rfl,card_image_of_injective _ hf,card_range]
  refine ⟨P,hN,?_⟩
  intro S net
  let T := (range N).filter fun i => f i ∈ P \ S
  have sub : P \ S ⊆ T.image f := by
    intro z hz
    obtain ⟨i,hi,rfl⟩ := mem_image.mp (mem_sdiff.mp hz).1
    exact mem_image.mpr ⟨i, mem_filter.mpr ⟨hi, hz⟩, rfl⟩
  have num : N - S.card ≤ T.card := by
    have w := (card_le_card sub).trans card_image_le
    rwa [card_sdiff_of_subset net.1,hN] at w
  by_contra! ht
  obtain ⟨a,b,hab,hb,hs,hc⟩ :=
    full_path hm (show T ⊆ range (m^k) from (filter_subset _ _).trans
      (range_mono hsize)) (by omega)
  obtain ⟨B,hB⟩ := hall a b hab hb
  have ge : k+1 ≤ (P.filter (R B)).card := by
    rw [←hc,←card_image_of_injective _ hf]
    apply card_le_card
    intro z hz
    obtain ⟨i,hi,rfl⟩ := mem_image.mp hz
    obtain ⟨hlt,hmem⟩ := mem_filter.mp (hs hi)
    exact mem_filter.mpr ⟨(mem_sdiff.mp hmem).1, (hB i ((mem_range.mp hlt).trans_le hsize)).mpr hi⟩
  have heavy : ((k:ℝ)+1)/N*P.card ≤ ((P.filter (R B)).card : ℝ) := by
    rw [hN,div_mul_cancel₀ _ (by positivity)]
    exact_mod_cast ge
  obtain ⟨z,hz,hz'⟩ := net.2 B heavy
  obtain ⟨i,hi,rfl⟩ := mem_image.mp (net.1 hz)
  have hh := (hB i ((mem_range.mp hi).trans_le hsize)).mp hz'
  exact (mem_sdiff.mp (mem_filter.mp (hs hh)).2).2 hz

theorem Carries.bound (h : Carries R) (hm : 2 ≤ m) (hp : 0 < N) (hsize : N ≤ m^k) :
    N + (m-1)^k ≤ H R N (k+1) + m^k := by
  obtain ⟨P,c,f⟩ := h.finite hm hp hsize
  have t : 0 < ((k:ℝ)+1)/N := by positivity
  obtain ⟨U,v,w⟩ := least R t (card_pos.mp (hp.trans_eq c.symm) : P.Nonempty)
  have u : U.card ≤ H R N (k+1) := by
    apply le_csSup (fixed_bdd R hp (by omega))
    exact ⟨P,c,by push_cast; exact w.symm⟩
  exact (f U v).trans (Nat.add_le_add_right u _)

end
end EpsNets3D.Transversals.Omit
