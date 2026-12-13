module

public import EpsNetsAnalysis.Transversals.Grid.Offsets

@[expose] public section

namespace EpsNets3D.Transversals.Grid
noncomputable section
open scoped Classical
open Finset


variable {D B d i s x : ℕ}

def scaledBits (B d i s x : ℕ) :=
  ((bits B d s:ℝ) - bits B d (x*2^i)) / ((B:ℝ)^i / 16)

theorem base_lo (g : 1 ≤ D) : 4096 ≤ 4096*D^2 := by
  have : 1 ≤ D^2 := one_le_pow₀ g
  omega

theorem horizontal (g : 1 ≤ D) (e : B = 4096*D^2) (m : i ≤ d)
    (p : s < 2^d) (t : x*2^i < 2^d) :
    (s/2^i = x → 0 ≤ scaledBits B d i s x ∧ scaledBits B d i s x < 1/(128*(D:ℝ)^2)) ∧
    (s/2^i ≠ x → 15 < |scaledBits B d i s x|) := by
  have k := base_lo g
  have b : 2 ≤ B := by omega
  have bp : 4096 ≤ (B:ℝ) := by exact_mod_cast (show 4096 ≤ B by omega)
  have v : 0 < (B:ℝ) := by linarith
  have z : 0 < (B:ℝ)-1 := by linarith
  have u : 1 ≤ (D:ℝ) := by exact_mod_cast g
  have a : 0 < (D:ℝ) := by linarith
  have c : (B:ℝ) = 4096*(D:ℝ)^2 := by exact_mod_cast e
  unfold scaledBits
  constructor
  · intro h
    obtain ⟨j,f⟩ := within b m h
    refine ⟨div_nonneg j (by positivity),?_⟩
    rw [div_lt_iff₀ (by positivity)]
    apply f.trans_le
    have w : 2048*(D:ℝ)^2 ≤ (B:ℝ)-1 := by nlinarith
    apply (div_le_div_of_nonneg_left (by positivity) (by positivity) w).trans_eq
    field_simp
    ring
  intro h
  rw [abs_div,abs_of_pos (by positivity : 0 < (B:ℝ)^i/16),lt_div_iff₀ (by positivity)]
  apply lt_of_le_of_lt _ (across b m p t h)
  have l : 1/(B-1:ℝ) ≤ 1/16 := (div_le_iff₀ z).mpr (by linarith)
  linarith [mul_le_mul_of_nonneg_left l (show 0 ≤ (B:ℝ)^i by positivity)]

end
end EpsNets3D.Transversals.Grid
