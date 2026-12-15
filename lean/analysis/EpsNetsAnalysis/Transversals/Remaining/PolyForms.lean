module

public import EpsNetsAnalysis.Transversals.Remaining.FeaturePrice

@[expose] public section
namespace EpsNets3D.Transversals.Parametric
open Finset
open scoped Classical
noncomputable section

variable {n k : ℕ} {g : Input n k} {x y u a H : ℤ}

def rail (n k : ℕ) := (n:ℤ)+k+2

theorem rail_pos (n k : ℕ) : 1 ≤ rail n k := by unfold rail;omega

theorem digit_box (i : Fin n) (h : (n:ℤ) ≤ H) : 0 ≤ num i ∧ num i ≤ H := by
  unfold num
  omega

theorem power_box (h : 1 ≤ H) (p : 0 ≤ x ∧ x ≤ H) {j : ℕ} (e : j ≤ 4) :
    |x^j| ≤ H^4 := by
  rw [abs_of_nonneg (pow_nonneg p.1 _)]
  exact (pow_le_pow_left₀ p.1 p.2 _).trans (pow_le_pow_right₀ h e)

theorem point_box (g : Input n k) (u : Fin n) (i : Fin 9) :
    |g.point u i| ≤ rail n k ^ 4 := by
  have a := rail_pos n k
  have b := digit_box (g.color u) (show (k:ℤ) ≤ rail n k by unfold rail;omega)
  have c := digit_box u (show (n:ℤ) ≤ rail n k by unfold rail;omega)
  have w : 1 ≤ rail n k ^ 4 := one_le_pow₀ a
  fin_cases i
  · change |(1:ℤ)| ≤ _
    simpa using w
  · have t := power_box a b (show 1 ≤ 4 by decide)
    rw [pow_one] at t
    exact t
  · exact power_box a b (show 2 ≤ 4 by decide)
  · exact power_box a b (show 3 ≤ 4 by decide)
  · exact power_box a b (show 4 ≤ 4 by decide)
  · have t := power_box a c (show 1 ≤ 4 by decide)
    rw [pow_one] at t
    exact t
  · exact power_box a c (show 2 ≤ 4 by decide)
  · exact power_box a c (show 3 ≤ 4 by decide)
  exact power_box a c (show 4 ≤ 4 by decide)

theorem quartet_bound (h : 1 ≤ H) (p : 0 ≤ x ∧ x ≤ H) (q : 0 ≤ y ∧ y ≤ H) :
    |quartic x y| ≤ 6*H^4 ∧ |first x y| ≤ 6*H^4 ∧
    |second x y| ≤ 6*H^4 ∧ |third x y| ≤ 6*H^4 := by
  obtain ⟨px,xh⟩ := p
  obtain ⟨py,yh⟩ := q
  have hp : 0 ≤ H := by omega
  have z : 1 ≤ H^4 := one_le_pow₀ h
  have l : H^2 ≤ H^4 := pow_le_pow_right₀ h (by decide)
  have m : H^3 ≤ H^4 := pow_le_pow_right₀ h (by decide)
  have r : H ≤ H^4 := by simpa only [pow_one] using pow_le_pow_right₀ h (show 1 ≤ 4 by decide)
  refine ⟨?_,?_,?_,?_⟩
  · unfold quartic
    rw [abs_of_nonneg (by positivity)]
    calc
      _ ≤ H^2*H^2 := by gcongr
      _ ≤ _ := by linarith
  · have w : 2*x*y*(x+y) ≤ 2*H*H*(H+H) := by gcongr
    rw [show first x y = -(2*x*y*(x+y)) by unfold first;ring,abs_neg,
      abs_of_nonneg (by positivity)]
    linarith
  · unfold second
    rw [abs_of_nonneg (by positivity)]
    calc
      _ ≤ H^2+4*H*H+H^2 := by gcongr
      _ ≤ _ := by linarith
  rw [show third x y = -(2*(x+y)) by unfold third;ring,abs_neg,abs_of_nonneg (by positivity)]
  linarith

end
end EpsNets3D.Transversals.Parametric
