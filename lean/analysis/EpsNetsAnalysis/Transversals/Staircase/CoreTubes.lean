module

public import EpsNetsAnalysis.Transversals.Staircase.Products
public import EpsNetsAnalysis.Transversals.Staircase.Triangle

@[expose] public section

namespace EpsNets3D.Transversals.Staircase
noncomputable section
open scoped Classical
open Finset Real

variable {E G I : Type} [NormedAddCommGroup E] [InnerProductSpace ℝ E]
    [NormedAddCommGroup G] [InnerProductSpace ℝ G] [FiniteDimensional ℝ G]
    {X : I → E} {V : I → G} {w B σ s : ℝ} {a b c d e : I}

theorem peak [Fintype I] [Nonempty I] (X : I → E) :
    ∃ a b c, (∀ i j, ‖X i - X j‖ ≤ ‖X b - X a‖) ∧ (∀ i, ht X i a b ≤ ht X c a b) := by
  obtain ⟨⟨a,b⟩, _, hm⟩ := univ.exists_max_image
    (fun z : I × I => ‖X z.2 - X z.1‖) univ_nonempty
  obtain ⟨c,_,hc⟩ := univ.exists_max_image (fun i => ht X i a b) univ_nonempty
  exact ⟨a,b,c,fun i j => hm (j,i) (mem_univ _),fun i => hc i (mem_univ _)⟩

theorem peak_pos (hw : 0 ≤ w) (hc : w < ht X c a b) (hm : ∀ i j, ‖X i - X j‖ ≤ s) :
    0 < s := ((hw.trans_lt hc).trans_le (height_small _ _ _)).trans_le (hm c a)

theorem both_ends (hw : 0 ≤ w) (hc : w < ht X c a b)
    (hm : ∀ i j, ‖X i - X j‖ ≤ ‖X b-X a‖) :
    w < ht X a b c ∧ w < ht X b a c := by
  have hp := peak_pos hw hc hm
  constructor
  · unfold ht at *
    rw [altitude_flip (X c)] at hc
    rw [norm_sub_rev (X b) (X a)] at hp hm
    exact to_opposite hc hp (hm c b)
  exact to_opposite hc hp (hm c a)

omit [InnerProductSpace ℝ E] in
theorem farther (X : I → E) (x a b : I) :
    ∃ p, (p = a ∨ p = b) ∧ ‖X b - X a‖ ≤ 2 * ‖X x - X p‖ := by
  have ht := other_side (X b) (X x) (X a)
  rw [norm_sub_rev (X b) (X x),norm_sub_rev (X a) (X x)] at ht
  rcases le_total ‖X x-X a‖ ‖X x-X b‖ with h|h
  · exact ⟨b, Or.inr rfl, by linarith⟩
  exact ⟨a, Or.inl rfl, by linarith⟩

theorem sixth_product {u v : ℝ} (hw : 0 ≤ w) (hu : w/2 < u) (hv : w/3 < v) :
    w^2/6 < u*v := by
  nlinarith [mul_lt_mul_of_pos_left hv (show 0 < u by linarith), mul_le_mul_of_nonneg_right hu.le hw]

theorem tall_triple (hw : 0 ≤ w) (hc : w < ht X c a b)
    (hm : ∀ i j, ‖X i - X j‖ ≤ ‖X b-X a‖) (d : I) :
    w/6 < ht X d a b ∨ w/6 < ht X d a c ∨ w/6 < ht X d b c := by
  by_contra! hn
  obtain ⟨h1,h2,h3⟩ := hn
  have ha := corner_close hw hc (hm c a) h1 h2
  unfold ht at hc h1
  rw [altitude_flip] at hc h1
  have hb := corner_close hw hc (hm c b) h1 h3
  have hh := other_side (X b) (X d) (X a)
  rw [norm_sub_rev (X b) (X d),norm_sub_rev (X a) (X d)] at hh
  linarith

theorem single_sixth (hw : 0 ≤ w) (hu : w/6 < ht X a b c) (hv : w < ‖X a - X d‖) :
    w^2/6 < ht X a b c * ht X a d d := by
  have he : ht X a d d = ‖X a - X d‖ := by simp [ht,altitude,off]
  rw [he]
  nlinarith [mul_lt_mul_of_pos_left hv (show 0 < ht X a b c by linarith),
    mul_le_mul_of_nonneg_right hu.le hw]

end
end EpsNets3D.Transversals.Staircase
