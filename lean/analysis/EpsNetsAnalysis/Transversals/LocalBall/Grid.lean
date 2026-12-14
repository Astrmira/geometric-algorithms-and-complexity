module

public import EpsNetsAnalysis.Transversals.LocalBall.Space

@[expose] public section

namespace EpsNets3D.Transversals.LocalBall
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology
variable {k m n : ℕ} {x y t u a b g : ℝ}

def Grid (e : ℕ) (p : Space) := ∀ j, ∃ a : ℤ, p j = a / 2^e

theorem Grid.extend {p : Space} (u : Grid n p) (v : n ≤ m) : Grid m p := by
  intro j
  obtain ⟨a,h⟩ := u j
  obtain ⟨r,rfl⟩ := Nat.exists_eq_add_of_le v
  refine ⟨a*2^r,?_⟩
  rw [h,pow_add]
  push_cast
  field_simp

theorem Grid.small {p : Space} (h : Grid n p) (v : ‖p‖ ≤ 1) (j : Fin 4) :
    ∃ a : ℤ, a.natAbs ≤ 2^n ∧ p j = a / 2^n := by
  obtain ⟨a,u⟩ := h j
  refine ⟨a,?_,u⟩
  have r := (PiLp.norm_apply_le p j).trans v
  rw [Real.norm_eq_abs,u,abs_div,abs_of_pos (by positivity : (0:ℝ)<2^n),
    div_le_iff₀ (by positivity),one_mul] at r
  have l : |a| ≤ (2:ℤ)^n := by exact_mod_cast r
  rw [←Int.natCast_natAbs] at l
  exact_mod_cast l

def snap (e : ℕ) (p : Space) : Space :=
  WithLp.toLp 2 (fun j => (⌊p j * 2^e⌋ : ℤ) / (2^e:ℝ))

theorem snap_grid (e : ℕ) (p : Space) : Grid e (snap e p) := fun _ => ⟨_,rfl⟩

theorem snap_err (e : ℕ) (p : Space) : dist (snap e p) p ≤ 2 * (1 / 2^e : ℝ) := by
  have v (i : Fin 4) : dist (snap e p i) (p i) ≤ (1 / 2^e : ℝ) := by
    rw [Real.dist_eq,abs_le]
    change -(1/2^e : ℝ) ≤ (⌊p i * 2^e⌋ : ℤ) / (2^e:ℝ) - p i ∧ _
    constructor
    · rw [le_sub_iff_add_le,le_div_iff₀ (by positivity),add_mul,neg_mul,
        one_div_mul_cancel (by positivity)]
      linarith [Int.lt_floor_add_one (p i * (2:ℝ)^e)]
    change (⌊p i * 2^e⌋ : ℤ) / (2^e:ℝ) - p i ≤ _
    rw [sub_le_iff_le_add,div_le_iff₀ (by positivity),add_mul,
      one_div_mul_cancel (by positivity)]
    linarith [Int.floor_le (p i * (2:ℝ)^e)]
  have w (i : Fin 4) := pow_le_pow_left₀ dist_nonneg (v i) 2
  apply le_of_sq_le_sq _ (by positivity)
  rw [EuclideanSpace.dist_sq_eq,Fin.sum_univ_four]
  linarith only [w 0,w 1,w 2,w 3]

end
end EpsNets3D.Transversals.LocalBall
