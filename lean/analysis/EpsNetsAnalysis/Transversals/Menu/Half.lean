module

public import EpsNetsAnalysis.Transversals.Menu.Threshold

@[expose] public section

namespace EpsNets3D.Transversals.Menu
noncomputable section
open scoped Classical
open Finset Multi Real RectDual

variable {N r n k d u v p r₀ r₁ : ℕ} {η a b c : ℝ} {G : Finset ℕ}

/-- 在对数长度的前半段，剩余宽度至少保留一半。 -/
theorem half_interval (h : 0 < r₀) (e : r₀ ≤ v) (q : v ≤ N) :
    ∃ r₁ : ℕ, r₀ ≤ r₁ ∧ r₁ ≤ v ∧ width N r₀ ≤ 2*width N r₁ ∧
      log ((v:ℝ)/r₀) ≤ 2*Multi.mass (Icc r₀ r₁) := by
  let t := Real.sqrt ((r₀:ℝ)*v)
  have a := h.trans_le e
  have n := a.trans_le q
  have t₀ : 0 < t := by unfold t; positivity
  have b : (r₀:ℝ) ≤ v := by exact_mod_cast e
  have f : t^2 = (r₀:ℝ)*v := Real.sq_sqrt (by positivity)
  have l : (r₀:ℝ) ≤ t := by
    nlinarith [mul_le_mul_of_nonneg_left b (Nat.cast_nonneg (α:=ℝ) r₀)]
  have u : t ≤ (v:ℝ) := by
    nlinarith [mul_le_mul_of_nonneg_right b (Nat.cast_nonneg (α:=ℝ) v)]
  let r₁ := ⌊t⌋₊
  have x : r₀ ≤ r₁ := (Nat.le_floor l)
  have x₀ := h.trans_le x
  have y : (r₁:ℝ) ≤ t := Nat.floor_le t₀.le
  have z : r₁ ≤ v := Nat.cast_le.mp (y.trans u)
  have s := congrArg Real.log f
  rw [log_pow,log_mul (by positivity) (by positivity),Nat.cast_ofNat] at s
  refine ⟨r₁,x,z,?_,?_⟩
  · have j := log_le_log (by positivity) y
    have o := log_le_log (by positivity : (0:ℝ)<v) (Nat.cast_le.mpr q)
    unfold width
    rw [log_div (by positivity) (by positivity),log_div (by positivity) (by positivity)]
    linarith only [s,j,o]
  have g := log_le_log t₀ (Nat.lt_floor_add_one t).le
  rw [log_div (by positivity) (by positivity)]
  linarith only [s,g,harmonic h r₁]

end
end EpsNets3D.Transversals.Menu
