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

variable {P : Finset H} {μ : ℝ}

def Away (A : H →ₗ[ℝ] H) (b : H) (d μ : ℝ) : Prop :=
  ∀ z : H, ‖z‖ = 1 → ∀ t : ℝ, ∃ u : H, ‖u‖ = 1 ∧
    μ ≤ |form A b d u - t*(1-inner ℝ z u)^2|

theorem recover (hz : ‖z‖ = 1) (hx : ‖x‖ = 1)
    (hr : |inner ℝ (row A b z x (inner ℝ z x)) z + offset A b z x d (inner ℝ z x)| ≤ h) :
    |form A b d x - (d+level A b z)*(1-inner ℝ z x)^2| ≤
      4*‖row A b z x (inner ℝ z x)‖ + 3*h := by
  let w := row A b z x (inner ℝ z x)
  have hm : |2-inner ℝ z x| ≤ 3 := by
    have q := abs_real_inner_le_norm z x
    rw [hz,hx,mul_one] at q
    exact abs_le.mpr (by constructor <;> linarith [abs_le.mp q])
  have hz' := abs_real_inner_le_norm w z
  have hx' := abs_real_inner_le_norm w x
  rw [hz,mul_one] at hz'
  rw [hx,mul_one] at hx'
  have hq : |offset A b z x d (inner ℝ z x)| ≤ ‖w‖ + h := by
    change |inner ℝ w z + _| ≤ h at hr
    exact abs_le.mpr (by constructor <;> linarith [abs_le.mp hr,abs_le.mp hz'])
  rw [reconstruct hx]
  refine (abs_add_le _ _).trans ?_
  rw [abs_mul]
  exact (add_le_add hx' (mul_le_mul hm hq (abs_nonneg _) (by norm_num))).trans
    (by change ‖w‖ + 3*(‖w‖+h) ≤ 4*‖w‖+3*h; linarith)

-- 这里的远离条件直接作用于原二次式，可在任何实内积空间使用。
theorem square_slab (hs : A.IsSymmetric) (hγ : 0 < γ) (hc : γ ≤ 1)
    (hm : 0 < μ) (ha : Away A b d μ) (hp : P.Nonempty)
    (hf : ∀ x ∈ P, Flat A b d δ (γ/8) x) (hb : 2^32*δ ≤ μ*γ^2) :
    Slab P (γ/8) := by
  obtain ⟨v,hv,z,hz,hh⟩ := farthest hp
  by_cases hd : ‖v-z‖^2 ≤ γ/4
  · exact narrow (hf z hz).1 (fun x hx => (hf x hx).1) hh hd
  have hg := dimensionless hγ hc (lt_of_not_ge hd)
  obtain ⟨u,hu,he⟩ := ha z (hf z hz).1 (d+level A b z)
  have q (x : H) (hx : x ∈ P) := projected_row hs hγ hc hg (hf x hx)
    (hf z hz) (hf v hv) rfl (hh x hx) u hu
  have hδ := (abs_nonneg _).trans (hf z hz).2.1
  have hr : 3329*δ/γ ≤ μ*γ/1000 := by
    apply (div_le_iff₀ hγ).mpr
    linarith only [hb,hδ]
  have hw : μ/5 ≤ ‖row A b z u (inner ℝ z u)‖ := by
    have hq := recover (hf z hz).1 hu ((q z hz).trans hr)
    linarith only [he,hq,hm,mul_le_of_le_one_right hm.le hc]
  refine ⟨_,offset A b z u d (inner ℝ z u),lt_of_lt_of_le (by positivity) hw,?_⟩
  intro x hx
  exact ((q x hx).trans hr).trans (by
    nlinarith only [mul_le_mul_of_nonneg_left hw hγ.le,mul_pos hm hγ])

end
end EpsNets3D.Transversals.Darboux
