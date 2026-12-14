module

public import EpsNetsAnalysis.Transversals.Vander.Lead

@[expose] public section

namespace EpsNets3D.Transversals.Vander
noncomputable section
open scoped Classical
open Finset

open Real Polynomial
variable {b k n i j : ℕ} {P Q : ℝ[X]} {x y z t u v a d s : ℝ}

def slope (i j : ℕ) : ℝ := i/(j:ℝ)
def shift (P Q : ℝ[X]) (i j : ℕ) : ℝ := (log |P.coeff i|-log |Q.coeff j|)/(j:ℝ)
def line (P Q : ℝ[X]) (i j : ℕ) (u : ℝ) := shift P Q i j+slope i j*u
def weight (P : ℝ[X]) (i : ℕ) (u : ℝ) := log |P.coeff i| + (i:ℝ)*u

theorem Active.slope_pos (p : Active b P i) (q : Active b Q j) : 0 < slope i j :=
  div_pos (Nat.cast_pos.mpr p.1) (Nat.cast_pos.mpr q.1)

theorem Active.log_term (p : Active b P i) (v : 0 < x) :
    log (term P i x)=weight P i (log x) := by
  rw [term,log_mul (abs_pos.mpr p.2.2).ne' (pow_pos v _).ne',log_pow,weight]

theorem Active.on_line (q : Active b Q j) (P : ℝ[X]) (i : ℕ) (x : ℝ) :
    weight Q j (line P Q i j x)=weight P i x := by
  have a : 0 < (j:ℝ) := Nat.cast_pos.mpr q.1
  unfold weight line shift slope
  field_simp
  ring

theorem weight_mono (Q : ℝ[X]) (j : ℕ) (v : x ≤ y) :
    weight Q j x ≤ weight Q j y :=
  add_le_add_right (mul_le_mul_of_nonneg_left v (Nat.cast_nonneg _)) _

theorem Active.close (q : Active b Q j) (v : weight Q j x ≤ 2*log (bound b)+weight Q j y) :
    x ≤ 2*log (bound b)+y := by
  have l : 1 ≤ (j:ℝ) := by exact_mod_cast q.1
  have p := log_nonneg (lower b)
  unfold weight at v
  by_contra! e
  nlinarith only [v,l,p,e]

def Best (b : ℕ) (P Q : ℝ[X]) (i j : ℕ) (x : ℝ) :=
  ∀ k,Active b Q k → weight Q k (line P Q i j x) ≤ weight P i x

/-- 两个标记选中同一主项对，则中间的对数横坐标也保留右侧主项不等式。 -/
theorem between (l : Best b P Q i j x) (r : Best b P Q i j y) (a : x ≤ t) (c : t ≤ y) :
    Best b P Q i j t := by
  intro k h
  have m := l k h
  have n := r k h
  unfold weight line at *
  rcases le_total ((k:ℝ)*slope i j) (i:ℝ) with e|e
  · linarith only [m,mul_nonneg (sub_nonneg.mpr e) (sub_nonneg.mpr a)]
  linarith only [n,mul_nonneg (sub_nonneg.mpr e) (sub_nonneg.mpr c)]

end
end EpsNets3D.Transversals.Vander
