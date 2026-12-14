module

public import EpsNetsAnalysis.Transversals.Saving.Walls

@[expose] public section

namespace EpsNets3D.Transversals.Saving
noncomputable section
open scoped Classical
open Finset

open Real Filter PowerSlice
variable {z L N b n : ℕ} {A C w : ℝ}


theorem Size.margin (e : Size z L) {i : ℕ} (v : i ≤ 2) :
    1000*(z:ℝ)^66 ≤ L/(z:ℝ)^i := by
  rw [le_div_iff₀ (pow_pos e.nz _),mul_assoc,←pow_add]
  exact (e.push (show 66+i < 70 by omega)).trans (e.pad (by decide))

theorem Size.early (e : Size z L) :
    ((L:ℝ)+1)*((↑(z^2 : ℕ):ℝ)*↑(2^steps (z^2) L : ℕ)) ≤ exp (4*L/(z:ℝ)^2) := by
  have g := e.nz
  have v := Nat.cast_pos.mp g
  have t := step_log (show 0 < z^2 by positivity) L
  push_cast at t ⊢
  rw [←log_le_iff_le_exp (by positivity),log_mul (by positivity) (by positivity),
    log_mul (by positivity) (by positivity),log_pow (z:ℝ) 2, mul_div_assoc]
  push_cast
  linarith only [e.add_log,e.spare,t,e.large 66,e.margin le_rfl]

theorem Size.fan_cost (e : Size z L) :
    (L:ℝ)+1 ≤ exp (price z L) ∧ ((z:ℝ)+1)*fan z L ≤ exp (price z L) := by
  have v := Nat.cast_pos.mp e.nz
  have g : log ((z:ℝ)+1) ≤ 2*(z:ℝ)^66 := by
    have t : (z:ℝ) ≤ L := by simpa using e.pad (show 1 ≤ 1000 by decide)
    exact (log_le_log (by positivity) (by linarith)).trans e.add_log
  have f := e.margin (show 1 ≤ 2 by decide)
  rw [pow_one] at f
  unfold price fan
  push_cast
  rw [mul_div_assoc,←log_le_iff_le_exp (by positivity),←log_le_iff_le_exp (by positivity),
    log_mul (by positivity) (by positivity)]
  exact ⟨by linarith only [e.add_log,e.large 66,f],
    by linarith only [g,e.large 66,step_log v L,f]⟩

theorem Size.reach (e : Size z L) (s : N < 2^L) : N ≤ (fan z L)^z := by
  unfold fan
  rw [←pow_mul,mul_comm (steps z L)]
  exact s.le.trans (Nat.pow_le_pow_right (by decide) (layers (Nat.cast_pos.mp e.nz) L).le)

end
end EpsNets3D.Transversals.Saving
