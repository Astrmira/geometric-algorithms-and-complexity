module

public import EpsNetsAnalysis.Transversals.Relay.Meridian
public import EpsNetsAnalysis.NoAlternation

@[expose] public section

namespace EpsNets3D.Transversals.Relay
noncomputable section
open scoped Classical
open Finset

variable {I J : Type} [Fintype I] [Fintype J]

theorem choose_scale (p q : I → ℝ) (hp : ∀ i, p i ≠ 0) :
    ∃ d : ℝ, 0 < d ∧ ∀ η, 0 < η → η < d → ∀ i, |η*q i| < |p i| := by
  let f i := |p i| / (1+|q i|)
  let T := insert (1:ℝ) (univ.image f)
  have ht : T.Nonempty := ⟨1,mem_insert_self ..⟩
  let d := T.min' ht
  have hd : 0 < d := by
    rcases mem_insert.mp (show d ∈ T from min'_mem _ _) with r|r
    · rw [r]; norm_num
    · obtain ⟨i,_,e⟩ := mem_image.mp r
      rw [← e]
      exact div_pos (abs_pos.mpr (hp i)) (by positivity)
  refine ⟨d,hd,?_⟩
  intro η hη h i
  have hi : η < f i := h.trans_le (min'_le T _ (mem_insert_of_mem (mem_image_of_mem f (mem_univ i))))
  have u := (lt_div_iff₀ (by positivity : 0 < 1+|q i|)).mp hi
  rw [abs_mul, abs_of_pos hη]
  linarith

/-- 一个共同的扰动量同时把整张有限表转到真实三维开球，并保证每个半径平方为正。 -/
theorem finite (x r z : I → ℝ) (b A D C : J → ℝ)
    (hs : ∀ i j, r i + b j*z i + quad (A j) (D j) (C j) (x i) ≠ 0) :
    ∃ d : ℝ, 0 < d ∧ ∀ η, 0 < η → η < d →
    (∀ j, 0 < radSq η (b j) (A j) (D j) (C j)) ∧
    (∀ i j, distSq η (b j) (A j) (D j) (C j) (x i) (r i) (z i) <
      radSq η (b j) (A j) (D j) (C j) ↔
      0 < r i + b j*z i + quad (A j) (D j) (C j) (x i)) := by
  obtain ⟨d,hd,good⟩ := choose_scale (I:=I × J)
    (fun p => r p.1 + b p.2*z p.1 + quad (A p.2) (D p.2) (C p.2) (x p.1))
    (fun p => err (A p.2) (D p.2) (C p.2) (x p.1) (r p.1) (z p.1)) (fun p => hs p.1 p.2)
  obtain ⟨e,he,rad⟩ := choose_scale (fun _ : J => 1) (fun j => A j+C j) (by simp)
  refine ⟨min d e,lt_min hd he,?_⟩
  intro η hp hi
  constructor
  · intro j
    have u := rad _ hp (lt_min_iff.mp hi).2 j
    rw [abs_one] at u
    unfold radSq
    linarith [(abs_lt.mp u).1,sq_nonneg (b j),sq_nonneg (η*((A j-C j)/2)),sq_nonneg (η*(D j/2))]
  · exact fun i j => trace hp (good _ hp (lt_min_iff.mp hi).1 (i,j))

end
end EpsNets3D.Transversals.Relay
