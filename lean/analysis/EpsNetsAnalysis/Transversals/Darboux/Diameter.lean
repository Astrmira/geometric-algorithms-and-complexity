module

public import EpsNetsAnalysis.Transversals.Darboux.Square

@[expose] public section

namespace EpsNets3D.Transversals.Darboux
noncomputable section
open scoped Classical
open Finset

variable {H : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
    {A : H →ₗ[ℝ] H} {x z v b : H} {d δ h γ D : ℝ}

variable {P : Finset H}

theorem leverage (hz : ‖z‖ = 1) (hx : ‖x‖ = 1) :
    1-inner ℝ z x = ‖z-x‖^2/2 := by
  rw [norm_sub_sq_real,hz,hx]
  ring

theorem pole_error {t : ℝ} (hz : ‖z‖ = 1) (hx : ‖x‖ = 1)
    (hf : |form A b d x| ≤ δ) (ht : 1/8 ≤ |t|) (hd : 1/8 ≤ ‖z-x‖)
    (he : δ ≤ 1/2^18) :
    1/2^18 ≤ |form A b d x - t*(1-inner ℝ z x)^2| := by
  have h₁ := pow_le_pow_left₀ (by norm_num) hd 2
  have h₂ : (1/128:ℝ) ≤ 1-inner ℝ z x := by rw [leverage hz hx]; linarith
  have h₃ : (1:ℝ)/2^17 ≤ |t*(1-inner ℝ z x)^2| := by
    rw [abs_mul,abs_of_nonneg (sq_nonneg (1-inner ℝ z x))]
    exact le_trans (by norm_num) (mul_le_mul ht (pow_le_pow_left₀ (by norm_num) h₂ 2)
      (by norm_num) (abs_nonneg _))
  have h₄ := abs_sub (form A b d x) (form A b d x - t*(1-inner ℝ z x)^2)
  rw [sub_sub_cancel] at h₄
  linarith

theorem diameter (hn : ∃ w : H, ‖w‖ = 1 ∧ 1 ≤ |form A b d w|)
    (hx : ‖x‖ = 1) (hv : ‖v‖ = 1) (hd : 1/4 ≤ ‖x-v‖)
    (hf : |form A b d x| ≤ δ) (hg : |form A b d v| ≤ δ) (he : δ ≤ 1/2^18) :
    Away A b d (1/2^18) := by
  intro z hz t
  by_cases ht : 1/8 ≤ |t|
  · by_cases hu : 1/8 ≤ ‖z-x‖
    · exact ⟨x,hx,pole_error hz hx hf ht hu he⟩
    have hq := dist_triangle x z v
    simp only [dist_eq_norm] at hq
    rw [norm_sub_rev x z] at hq
    exact ⟨v,hv,pole_error hz hv hg ht (by linarith) he⟩
  obtain ⟨w,hw,hs⟩ := hn
  refine ⟨w,hw,?_⟩
  have hi := abs_real_inner_le_norm z w
  rw [hz,hw,mul_one] at hi
  have ha : |1-inner ℝ z w| ≤ 2 := abs_le.mpr (by constructor <;> linarith [abs_le.mp hi])
  have hu : |t*(1-inner ℝ z w)^2| ≤ 1/2 := by
    rw [abs_mul,abs_pow]
    exact (mul_le_mul (le_of_not_ge ht) (pow_le_pow_left₀ (abs_nonneg _) ha 2)
      (sq_nonneg _) (by norm_num)).trans (by norm_num)
  have hq := abs_add_le (form A b d w - t*(1-inner ℝ z w)^2) (t*(1-inner ℝ z w)^2)
  rw [sub_add_cancel] at hq
  linarith

theorem diameter_slab (hs : A.IsSymmetric) (hγ : 0 < γ) (hc : γ ≤ 1)
    (hn : ∃ w : H, ‖w‖ = 1 ∧ 1 ≤ |form A b d w|)
    (hx : ‖x‖ = 1) (hv : ‖v‖ = 1) (hd : 1/4 ≤ ‖x-v‖)
    (hf : |form A b d x| ≤ δ) (hg : |form A b d v| ≤ δ)
    (hp : P.Nonempty) (hP : ∀ x ∈ P, Flat A b d δ (γ/8) x) (hb : 2^50*δ ≤ γ^2) :
    Slab P (γ/8) := by
  have he : δ ≤ 1/2^18 := by linarith [pow_le_pow_left₀ hγ.le hc 2]
  exact square_slab hs hγ hc (by norm_num : (0:ℝ) < 1/2^18)
    (diameter hn hx hv hd hf hg he) hp hP (by linarith)

theorem near_square {t : ℝ} (hz : ‖z‖ = 1) (ht : 1/5 ≤ |t|) (hγ : 0 < γ)
    (hf : ∀ x ∈ P, |form A b d x| ≤ γ^2/256)
    (ha : ∀ x ∈ P, |form A b d x - t*(1-inner ℝ z x)^2| ≤ γ^2/256) :
    Slab P (γ/4) := by
  refine ⟨z,-1,by simp [hz],?_⟩
  intro x hx
  rw [hz,mul_one]
  have hq := abs_sub (form A b d x) (form A b d x - t*(1-inner ℝ z x)^2)
  rw [sub_sub_cancel,abs_mul,abs_of_nonneg (sq_nonneg (1-inner ℝ z x))] at hq
  apply abs_le_of_sq_le_sq _ (by positivity)
  linarith [hf x hx,ha x hx,mul_le_mul_of_nonneg_right ht (sq_nonneg (1-inner ℝ z x)),
    sq_nonneg γ]

end
end EpsNets3D.Transversals.Darboux
