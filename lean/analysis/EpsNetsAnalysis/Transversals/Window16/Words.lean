module

public import EpsNetsAnalysis.Transversals.Window16.Capacity
public import EpsNetsAnalysis.Transversals.Fusion16.Hard

@[expose] public section

namespace EpsNets3D.Transversals.Window16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Filter Topology

variable {d D N k n r m h s j C T : ℕ} {w a x y z ξ δ γ A : ℝ}

open Polar16 Packet Fusion16 Tower Embedding16

variable {R : Rates ξ} {u : ℕ}


theorem radix_min (R : Rates ξ) : 1/2 ≤ log R.radix := by
  have t := log_le_log zero_lt_two (show (2:ℝ) ≤ R.radix by exact_mod_cast R.width)
  linarith only [t,log_two_gt_d9]

theorem radix_pos (R : Rates ξ) : 0 < R.radix := by linarith [R.width]

def volume (R : Rates ξ) (k : ℕ) := R.radix^k

theorem volume_pos (R : Rates ξ) (k : ℕ) : 0 < volume R k := pow_pos (radix_pos R) _

theorem volume_log (R : Rates ξ) (k : ℕ) :
    log (volume R k) = k*log R.radix := by rw [volume,Nat.cast_pow,log_pow]

structure Words (R : Rates ξ) (a : ℝ) (k : ℕ) : Prop where
  width : 2 ≤ k
  enough : 300 ≤ a
  long : 100 ≤ ξ*a
  first : (1-3*ξ)*a ≤ log (volume R k)
  last : log (volume R k) ≤ (1-2*ξ)*a
  expense : fee*R.h ≤ ξ*volume R k

theorem words (R : Rates ξ) (g : Setup ξ r) (T : ℕ) :
    ∀ᶠ a : ℝ in atTop, ∃ k, T ≤ k ∧ Words R a k := by
  have l : 0 < log R.radix := by linarith only [radix_min R]
  have t : 0 < 1-2*ξ := by linarith [g.tiny]
  have p : Tendsto (fun a : ℝ => ξ*a) atTop atTop := tendsto_id.const_mul_atTop g.pos
  have q : Tendsto (fun a : ℝ => (1-2*ξ)*a) atTop atTop := tendsto_id.const_mul_atTop t
  filter_upwards [eventually_ge_atTop (300:ℝ),p.eventually (eventually_ge_atTop 100),
    p.eventually (eventually_ge_atTop (log R.radix)),
    q.eventually (eventually_ge_atTop ((max T 2:ℕ)*log R.radix)),
    p.eventually (eventually_ge_atTop (2*(fee*R.h)))] with a b c d f e
  let k := ⌊(1-2*ξ)*a/log R.radix⌋₊
  have h : max T 2 ≤ k := Nat.le_floor ((le_div_iff₀ l).mpr f)
  have y : (k:ℝ)*log R.radix ≤ (1-2*ξ)*a :=
    (le_div_iff₀ l).mp (Nat.floor_le (div_nonneg (mul_nonneg t.le (by linarith)) l.le))
  have x : (1-2*ξ)*a < ((k:ℝ)+1)*log R.radix :=
    (div_lt_iff₀ l).mp (Nat.lt_floor_add_one _)
  have u : (1-3*ξ)*a ≤ log (volume R k) := by
    rw [volume_log]
    linarith only [x,d]
  refine ⟨k,le_trans (le_max_left ..) h,le_trans (le_max_right ..) h,b,c,u,
    (volume_log R k).le.trans y,?_⟩
  have v := log_le_sub_one_of_pos (Nat.cast_pos.mpr (volume_pos R k))
  have m : a/2 ≤ (volume R k:ℝ) := by
    linarith only [u,v,mul_le_mul_of_nonneg_right g.tiny (by linarith : 0 ≤ a),b]
  linarith only [e,mul_le_mul_of_nonneg_left m g.pos.le]

structure Run (R : Rates ξ) (r D N k : ℕ) (a w : ℝ) : Prop extends
    ReadyDim ξ r D, Fits D N a w, Words R a k where
  coeff : 4*log R.b ≤ D
  precision : 1/R.μ ≤ N
  points : 6 ≤ N
  positive : 0 < w

end
end EpsNets3D.Transversals.Window16
