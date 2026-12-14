module

public import EpsNetsAnalysis.Transversals.Exchange.Heat

@[expose] public section

namespace EpsNets3D.Transversals.Exchange
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Switch Switch.Mark Prob
variable {m n H k q r a b l d : ℕ} {p t u v : ℝ}


structure Scale (H : ℕ) (t : ℝ) : Prop where
  pos : 0 < t
  margin : 65536*exp t ≤ H

theorem Scale.big (g : Scale H t) : 65536 ≤ H := by
  have l : (65536:ℝ) ≤ H := by linarith only [g.margin,one_le_exp_iff.mpr g.pos.le]
  exact_mod_cast l

theorem Scale.basic (g : Scale H t) : 64 ≤ H := by have := g.big;omega

theorem Scale.light (g : Scale H t) : 256*exp t ≤ H := by
  linarith only [g.margin,exp_pos t]

theorem Scale.nz (g : Scale H t) : 0 < H := by have := g.basic;omega

theorem Scale.absorb (g : Scale H t) (u : 0 < k) (v : k ≤ H) :
    log ((H:ℝ)^4) ≤ temp H k t * (H:ℝ)^4/16 := by
  have a : 0 < (H:ℝ) := by exact_mod_cast g.nz
  have b : 0 < (k:ℝ) := by exact_mod_cast u
  rw [log_pow,temp]
  norm_num
  have r : 4*log (H:ℝ) ≤ 4*(H:ℝ) := by linarith only [log_le_sub_one_of_pos a]
  apply r.trans
  field_simp
  have w := mul_le_mul (show (k:ℝ) ≤ H by exact_mod_cast v) g.margin
    (by positivity) a.le
  linarith only [w,sq_nonneg (H:ℝ)]

def Keys (H k : ℕ) := 0 < k ∧ k ≤ H ∧ k ∣ H ∧ log H ≤ k

def lengthB (H : ℕ) := 4*H^2
def times (H k : ℕ) := H/k
def width (H : ℕ) := H^4

theorem Keys.boxes_eq (r : Keys H k) :
    times H k * (4*(H*k)) = lengthB H := by
  unfold times lengthB
  calc
    _ = 4*H*(H/k*k) := by ring
    _ = _ := by rw [Nat.div_mul_cancel r.2.2.1];ring

theorem width_pos (u : 0 < H) : 0 < width H := pow_pos u _

theorem width_large (u : 0 < H) : (H:ℝ) ≤ density H * width H := by
  have a : 1 ≤ (H:ℝ) := by exact_mod_cast u
  rw [density,width,Nat.cast_pow,div_mul_eq_mul_div,le_div_iff₀ (by positivity)]
  have r := pow_le_pow_right₀ a (by norm_num : 2 ≤ 4)
  linarith only [r,sq_nonneg (H:ℝ)]

end
end EpsNets3D.Transversals.Exchange
