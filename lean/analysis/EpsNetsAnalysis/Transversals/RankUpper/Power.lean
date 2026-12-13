module

public import EpsNetsAnalysis.Transversals.RankUpper.Wave

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset


open Polynomial
variable {P Q : Polynomial ℝ} {x y z u M : ℝ}
  {a d j k l h n m t w D K : ℕ}

theorem scale_product (g : 1 ≤ u) (r : 0 < a) (q : (k:ℝ) ≤ a*(4:ℝ)^w)
    (p : 0 ≤ x) (b : x ≤ (16*u*4^w)^(4*a))
    (o : 0 ≤ y) (e : y ≤ (16*u*4^w)^(4*a)) :
    (k:ℝ)^2 * x^2 * y ≤ (16*u)^(16*a*(w+1)) := by
  let L := 16*u*4^w
  have f : (1:ℝ) ≤ 4^w := one_le_pow₀ (by norm_num)
  have l : 2 ≤ L := by unfold L;nlinarith
  have t : (4:ℝ)^w ≤ L := by unfold L;nlinarith
  have c : (a:ℝ) ≤ 2^a := by
    have z := one_add_mul_le_pow (show (-2:ℝ) ≤ 1 by norm_num) a
    norm_num at z
    linarith
  have i : (a:ℝ) ≤ L^a := c.trans (pow_le_pow_left₀ (by norm_num) l _)
  have j : (4:ℝ)^w ≤ L^a := t.trans (by
    simpa only [pow_one] using pow_le_pow_right₀ (show 1 ≤ L by linarith) r)
  have m : (k:ℝ) ≤ L^(2*a) := by
    rw [two_mul,pow_add]
    exact q.trans (mul_le_mul i j (by positivity) (by linarith))
  have h : L ≤ (16*u)^(w+1) := by
    rw [pow_succ',show L=16*u*4^w from rfl]
    gcongr
    linarith
  calc
    _ ≤ (L^(2*a))^2 * (L^(4*a))^2 * L^(4*a) := by gcongr
    _ = L^(16*a) := by rw [←pow_mul,←pow_mul,←pow_add,←pow_add];congr 1;ring
    _ ≤ ((16*u)^(w+1))^(16*a) := pow_le_pow_left₀ (by linarith) h _
    _ = _ := by rw [←pow_mul,mul_comm (w+1)]

end
end EpsNets3D.Transversals.Rank
