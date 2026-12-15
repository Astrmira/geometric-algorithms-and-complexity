module

public import EpsNetsAnalysis.Transversals.Darboux.Rows
public import EpsNetsAnalysis.Transversals.Darboux.Slab

@[expose] public section

namespace EpsNets3D.Transversals.Darboux
noncomputable section
open scoped Classical
open Finset

variable {H : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
    {A : H →ₗ[ℝ] H} {x z v b : H} {d δ h γ D : ℝ}

variable {P : Finset H} {r : ℝ}

theorem estimate (hr : 0 < r) (hq : r ≤ 1) (hd : r/2 ≤ D)
    (hδ : 0 ≤ δ) (hb : 2^32*δ ≤ r^5) :
    24*δ/(r^2/8) + δ + (32*δ/D^2 + 384*δ/(r^2/8*D)) ≤ r^2/1000 := by
  have h₁ := div_le_div_of_nonneg_left (by positivity : 0 ≤ 32*δ) (by positivity)
    (pow_le_pow_left₀ (by positivity) hd 2)
  have h₂ := div_le_div_of_nonneg_left (by positivity : 0 ≤ 384*δ) (by positivity)
    (mul_le_mul_of_nonneg_left hd (show 0 ≤ r^2/8 by positivity))
  apply le_trans (add_le_add_right (add_le_add h₁ h₂) _)
  field_simp
  have h₃ := mul_le_of_le_one_right hδ hq
  have h₄ := mul_le_of_le_one_right hδ (pow_le_one₀ hr.le hq (n := 3))
  linarith only [h₃,h₄,hb,hδ]

theorem scalar_row (hs : A.IsSymmetric) (hr : 0 < r) (hq : r ≤ 1) (hd : r/2 ≤ D)
    (hx : Flat A b d δ (r^2/8) x) (hz : Flat A b d δ (r^2/8) z)
    (hv : Flat A b d δ (r^2/8) v) (he : ‖v-z‖ = D)
    (hb : 2^32*δ ≤ r^5) (u : H) (hu : ‖u‖ ≤ 1) (t : ℝ)
    (ht : |t| ≤ 1) (ha : |inner ℝ x u - t| ≤ 1) :
    |inner ℝ (row A b z u t) x + offset A b z u d t| ≤ r^2/1000 := by
  have hδ := (abs_nonneg _).trans hx.2.1
  have hp : 0 < D := by linarith
  refine (row_bound hs (by positivity) hx u hu t ht).trans ?_
  exact (add_le_add_right ((mul_le_of_le_one_right (abs_nonneg _) ha).trans
    (anchored hs (by positivity) hp hx hz hv he)) _).trans (estimate hr hq hd hδ hb)

theorem witness (hz : Flat A b d δ h z) (hx : ‖x‖ = 1) (he : 1 ≤ |form A b d x|)
    (hδ : δ ≤ 1/4) : 1/8 ≤ ‖b‖ ∨ 1/8 ≤ ‖row A b z x 0‖ := by
  by_contra! hg
  have hw := abs_real_inner_le_norm (row A b z x 0) x
  have hu := abs_real_inner_le_norm b x
  have hv := abs_real_inner_le_norm b z
  rw [hx,mul_one] at hw hu
  rw [hz.1,mul_one] at hv
  have e : form A b d x =
      inner ℝ (row A b z x 0) x + 2*inner ℝ b x + (form A b d z - inner ℝ b z) := by
    unfold row form level
    rw [inner_add_left,inner_sub_left,real_inner_smul_left,real_inner_smul_left,
      real_inner_self_eq_norm_sq,hx,inner_add_left]
    ring
  rcases le_abs.mp he with h|h <;> linarith only [e,h,hg.1,hg.2,hδ,abs_le.mp hz.2.1,
    abs_le.mp hw,abs_le.mp hu,abs_le.mp hv]

-- 用 r² 表示间隔，主条件正是 δ ≤ 2⁻³² γ^(5/2)。
theorem uniform_slab (hs : A.IsSymmetric) (hr : 0 < r) (hq : r ≤ 1)
    (hn : ∃ w : H, ‖w‖ = 1 ∧ 1 ≤ |form A b d w|)
    (hp : P.Nonempty) (hf : ∀ x ∈ P, Flat A b d δ (r^2/8) x)
    (hb : 2^32*δ ≤ r^5) : Slab P (r^2/8) := by
  obtain ⟨v,hv,z,hz,hh⟩ := farthest hp
  by_cases hd : ‖v-z‖^2 ≤ r^2/4
  · exact narrow (hf z hz).1 (fun x hx => (hf x hx).1) hh hd
  have hg : r/2 ≤ ‖v-z‖ := by nlinarith [norm_nonneg (v-z)]
  obtain ⟨u,hu,he⟩ := hn
  have hδ : δ ≤ 1/4 := by linarith [pow_le_one₀ hr.le hq (n := 5)]
  have q (x : H) (hx : x ∈ P) := scalar_row hs hr hq hg (hf x hx)
    (hf z hz) (hf v hv) rfl hb
  have bound (w : H) (hw : 1/8 ≤ ‖w‖) : r^2/1000 ≤ r^2/8*‖w‖ := by
    linarith [mul_le_mul_of_nonneg_left hw (sq_nonneg r),sq_nonneg r]
  rcases witness (hf z hz) hu he hδ with h|h
  · refine ⟨b,d+level A b z,by linarith,?_⟩
    intro x hx
    have hq' := q x hx 0 (by simp) 1 (by simp) (by simp)
    simp only [row,offset,map_zero,smul_zero,sub_zero,one_smul,zero_add,inner_zero_right,
      one_mul] at hq'
    exact hq'.trans (bound b h)
  refine ⟨_,offset A b z u d 0,lt_of_lt_of_le (by norm_num) h,?_⟩
  intro x hx
  have hi := abs_real_inner_le_norm x u
  rw [(hf x hx).1,hu,mul_one] at hi
  exact (q x hx u hu.le 0 (by simp) (by rwa [sub_zero])).trans (bound _ h)

end
end EpsNets3D.Transversals.Darboux
