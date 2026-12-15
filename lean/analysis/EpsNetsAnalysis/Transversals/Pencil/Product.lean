module

public import Mathlib.Algebra.Order.Archimedean.Real.Basic
public import Mathlib.Tactic.FieldSimp
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.Positivity
public import Mathlib.Tactic.Ring
public import Mathlib.Algebra.Ring.Hom.Defs

@[expose] public section

namespace EpsNets3D.Transversals.Pencil
noncomputable section
open scoped Classical
open Finset

-- 证书在齐次坐标环中成立，允许 κ、H、B 随参数改变。
theorem syzygy {R : Type} [CommRing R] (κ H U B f g : R) :
    B^2*(H*(κ*H+U)+f)-(κ*B*H+B*U-κ*g)*(H*B+g) =
    B^2*f-B*U*g+κ*g^2 := by ring

theorem evaluation {R : Type} [CommRing R] (κ H U B f g : R) (he : H*B+g = 0) :
    B^2*(H*(κ*H+U)+f) = B^2*f-B*U*g+κ*g^2 := by
  simpa only [he,mul_zero,sub_zero] using syzygy κ H U B f g

-- R 是对第一因子的商环，S 是再对 B 取商的环。三项归一化后的非消失分别对应三种可能的主项。
theorem survives {R S : Type} [CommRing R] [IsDomain R] [CommRing S] [IsDomain S]
    (π : R →+* S) {κ B f u g a b c : R} (hB : B ≠ 0) (hπ : π B = 0)
    (ha : a ≠ 0 → f ≠ 0)
    (hb : b ≠ 0 → π b ≠ 0 ∧ π u ≠ 0 ∧ π g ≠ 0)
    (hc : c ≠ 0 → π c ≠ 0 ∧ π κ ≠ 0 ∧ π g ≠ 0) (h : a ≠ 0 ∨ b ≠ 0 ∨ c ≠ 0) :
    B^2*(a*f)-B*(b*u*g)+c*κ*g^2 ≠ 0 := by
  intro hz
  have h₁ : c = 0 := by
    by_contra hn
    obtain ⟨h₁,h₂,h₃⟩ := hc hn
    have he := congrArg π hz
    simp only [map_add,map_sub,map_mul,map_pow,hπ,map_zero,ne_eq,OfNat.ofNat_ne_zero,
      not_false_eq_true,zero_pow,zero_mul,sub_zero,zero_add] at he
    exact mul_ne_zero (mul_ne_zero h₁ h₂) (pow_ne_zero 2 h₃) he
  rw [h₁,zero_mul,zero_mul,add_zero,sub_eq_zero,pow_two,mul_assoc] at hz
  have he := mul_left_cancel₀ hB hz
  have h₂ : b = 0 := by
    by_contra hn
    obtain ⟨hq,hr,hs⟩ := hb hn
    have hv := congrArg π he
    simp only [map_mul,hπ,zero_mul] at hv
    exact mul_ne_zero (mul_ne_zero hq hr) hs hv.symm
  have h₃ : a ≠ 0 := h.resolve_right (not_or.mpr ⟨not_not.mpr h₂,not_not.mpr h₁⟩)
  rw [h₂,zero_mul,zero_mul] at he
  exact mul_ne_zero hB (mul_ne_zero h₃ (ha h₃)) he

theorem product_scale {κ B f u g T : ℝ} (hB : |B| ≤ 1) (hc : |κ| ≤ 1)
    (hf : |f| ≤ T) (hu : |u| * |g| ≤ T) (hg : |g|^2 ≤ T) :
    |B^2*f-B*u*g+κ*g^2| ≤ 3*T := by
  apply (abs_add_le _ _).trans
  refine (add_le_add_left (abs_sub _ _) _).trans ?_
  simp only [abs_mul,abs_pow]
  rw [mul_assoc |B|]
  linarith only [mul_le_of_le_one_left (abs_nonneg f)
    (pow_le_one₀ (abs_nonneg B) hB (n := 2)),hf,
    mul_le_of_le_one_left (mul_nonneg (abs_nonneg u) (abs_nonneg g)) hB,hu,
    mul_le_of_le_one_left (sq_nonneg |g|) hc,hg]

end
end EpsNets3D.Transversals.Pencil
