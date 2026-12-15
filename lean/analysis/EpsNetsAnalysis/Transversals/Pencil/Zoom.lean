module

public import EpsNetsAnalysis.Transversals.Pencil.Hermite
public import Mathlib.Analysis.SpecialFunctions.Pow.Real

@[expose] public section

namespace EpsNets3D.Transversals.Pencil
noncomputable section
open scoped Classical
open Finset Real

variable {p q ε γ b g c δ s H : ℝ}

def compactPower (p : ℝ) := 8-16/p

def scale (p γ : ℝ) := γ^((compactPower p-4)/4)

theorem gain (hl : 4 < p) (hu : p < 6) :
    4 < compactPower p ∧ compactPower p < 16/3 ∧ compactPower p < p := by
  have hp : 0 < p := by linarith
  unfold compactPower
  refine ⟨?_,?_,?_⟩ <;> field_simp <;> nlinarith [sq_pos_of_pos (sub_pos.mpr hl)]

theorem match_power (hp : 0 < p) :
    compactPower p + (compactPower p-4)/4*(p-4) = p := by
  unfold compactPower
  field_simp
  ring

theorem scale_cost (hg : 0 < γ) :
    γ^4 * (scale p γ)^4 = γ^(compactPower p) := by
  unfold scale
  rw [← rpow_mul_natCast hg.le,← rpow_natCast (x := γ) (n := 4),← rpow_add hg]
  norm_num

theorem zoom_cost (hg : 0 < γ) (hp : 0 < p) (hd : δ ≤ c*γ^(compactPower p)) :
    δ*(scale p γ)^(p-4) ≤ c*γ^p := by
  have hs : 0 < scale p γ := by unfold scale; positivity
  refine (mul_le_mul_of_nonneg_right hd (rpow_nonneg hs.le _)).trans ?_
  unfold scale
  rw [mul_assoc,← rpow_mul hg.le,← rpow_add hg, match_power hp]

theorem gain_six (hg : 0 < γ) (hd : δ ≤ γ^((6:ℝ)-ε)) :
    δ*(γ^ε)^2 ≤ γ^6*γ^ε := by
  refine (mul_le_mul_of_nonneg_right hd (sq_nonneg _)).trans ?_
  rw [← rpow_mul_natCast hg.le,← rpow_add hg,← rpow_natCast (x := γ) (n := 6),← rpow_add hg]
  norm_num
  ring_nf
  exact le_rfl

theorem jet_diameter {a : ℕ → ℝ} (hb : 0 < b) (hg : 0 < γ) (ha : Good a b γ H)
    (hs : 0 < s) (h : 126*H < min (s^8) (γ^4*s^4) * |a 8|) : b < s := by
  by_contra! hn
  have he := min_le_min (pow_le_pow_left₀ hs.le hn 8)
    (mul_le_mul_of_nonneg_left (pow_le_pow_left₀ hs.le hn 4) (by positivity : 0 ≤ γ^4))
  exact (not_lt_of_ge ((mul_le_mul_of_nonneg_right he (abs_nonneg _)).trans (two_sites hb hg ha))) h

-- 缩放前仅需要一次双点插值。常数 1/2 反映球半径和直径的换算。
theorem compact_cluster {a : ℕ → ℝ} (hp : 4 < p) (hu : p < 6) (hb : 0 < b)
    (hg : 0 < γ) (hx : γ ≤ 1) (ha : Good a b γ H)
    (he : 256*126*H < γ^(compactPower p) * |a 8|) :
    b < scale p γ/2 := by
  have hs : 0 < scale p γ := by unfold scale; positivity
  have hk : γ ≤ scale p γ := by
    simpa only [rpow_one,scale] using rpow_le_rpow_of_exponent_ge hg hx
      (show (compactPower p-4)/4 ≤ 1 by linarith [(gain hp hu).2.1])
  apply jet_diameter hb hg ha (by positivity)
  rw [← scale_cost hg] at he
  have hv : γ^4*scale p γ^4 ≤ scale p γ^8 :=
    (mul_le_mul_of_nonneg_right (pow_le_pow_left₀ hg.le hk 4) (by positivity)).trans
      (by exact le_of_eq (by ring))
  rw [min_mul_of_nonneg _ _ (abs_nonneg _)]
  have hH := (abs_nonneg _).trans (show |a 0| ≤ H by simpa using ha.1 0 (by decide))
  exact lt_min (by linarith only [he,mul_le_mul_of_nonneg_right hv (abs_nonneg (a 8))])
    (by linarith only [he,hH])

end
end EpsNets3D.Transversals.Pencil
