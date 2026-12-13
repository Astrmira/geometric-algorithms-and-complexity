module

public import EpsNetsAnalysis.Transversals.Congruent.Directions
public import EpsNetsAnalysis.Transversals.Grid.Horizontal

@[expose] public section

namespace EpsNets3D.Transversals.UnitBall
noncomputable section
open scoped Classical
open Finset


open BinaryGrid
variable {K d i s t : ℕ}

open Grid
variable {z : Cell} {r : Label}

def base (K d : ℕ) := 4096*(den K d)^2
def rad (K d : ℕ) := den K d * (base K d)^d
def theta (K d i : ℕ) := (base K d:ℝ)^i / 16
def shiftX (h : ℝ) := 1-h^2/4
def residue (K d i : ℕ) := (theta K d i)^2 / (4*(rad K d:ℝ)^2)

theorem base_ge (k : 1 ≤ K) (d : ℕ) : 4096 ≤ base K d := base_lo (den_lo k _)

theorem base_pos (k : 1 ≤ K) (d : ℕ) : 0 < (base K d:ℝ) :=
  by exact_mod_cast (show 0 < base K d from lt_of_lt_of_le (by decide) (base_ge k _))

theorem rad_pos (k : 1 ≤ K) (d : ℕ) : 0 < (rad K d:ℝ) := by
  have b := base_pos k d
  have g := den_lo k d
  rw [rad,Nat.cast_mul,Nat.cast_pow]
  positivity

theorem theta_pos (k : 1 ≤ K) (d i : ℕ) : 0 < theta K d i := by
  have b := base_pos k d
  unfold theta
  positivity

theorem theta_hi (k : 1 ≤ K) (m : i ≤ d) :
    theta K d i ≤ (base K d:ℝ)^d/16 := by
  have p : 1 ≤ (base K d:ℝ) := by exact_mod_cast le_trans (by decide : 1 ≤ 4096) (base_ge k _)
  exact div_le_div_of_nonneg_right (pow_le_pow_right₀ p m) (by norm_num)

theorem residue_le (k : 1 ≤ K) (m : i ≤ d) :
    0 ≤ residue K d i ∧ residue K d i ≤ gap K i^2/1024 := by
  have a := theta_pos k d i
  have b := base_pos k d
  have l := rad_pos k d
  have t : 0 < (den K d:ℝ) := by exact_mod_cast (den_lo k d : 0 < den K d)
  unfold residue
  refine ⟨by positivity,?_⟩
  apply le_trans _ (div_le_div_of_nonneg_right (pow_le_pow_left₀ (gap_lo k _).le
    (gap_anti k m) 2) (by norm_num : (0:ℝ) ≤ 1024))
  apply (div_le_div_of_nonneg_right (pow_le_pow_left₀ a.le (theta_hi k m) 2)
    (by positivity : (0:ℝ) ≤ 4*(rad K d:ℝ)^2)).trans
  rw [gap,rad,Nat.cast_mul,Nat.cast_pow]
  field_simp
  norm_num

theorem grid_x (k : 1 ≤ K) (m : r ∈ labels d) (e : z ∈ cells d) :
    let X := scaledBits (base K d) d r.1 z.1 (2*r.2.1)
    (z.1/2^r.1 = 2*r.2.1 → 0 ≤ X ∧ X < (gap K r.1)^2/128) ∧
    (z.1/2^r.1 ≠ 2*r.2.1 → 15 < |X|) := by
  have f := horizontal (den_lo k d) (B := base K d) rfl (mem_labels.mp m).1
    (mem_cells.mp e).1 (x := 2*r.2.1) (mem_cells.mp (corner_mem m)).1
  refine ⟨fun h => ⟨(f.1 h).1,(f.1 h).2.trans_le ?_⟩,f.2⟩
  apply le_trans _ (div_le_div_of_nonneg_right (pow_le_pow_left₀ (gap_lo k _).le
    (gap_anti k (mem_labels.mp m).1) 2) (by norm_num : (0:ℝ) ≤ 128))
  rw [gap,div_pow,one_pow,div_div,mul_comm (128:ℝ)]

theorem grid_y (k : 1 ≤ K) (m : r ∈ labels d) (e : z ∈ cells d) :
    let L := ‖dir K d z.2 - dir K d (corner d r).2‖
    (z.2/2^(d-r.1) = 2*r.2.2 → L ≤ 2/7*gap K r.1) ∧
    (z.2/2^(d-r.1) ≠ 2*r.2.2 → 3/2*gap K r.1 < L) := by
  have h := chord_test k (mem_labels.mp m).1 (mem_cells.mp e).2 (mem_cells.mp (corner_mem m)).2
  unfold head at h
  rw [(corner_hit d r).2] at h
  exact h

end
end EpsNets3D.Transversals.UnitBall
