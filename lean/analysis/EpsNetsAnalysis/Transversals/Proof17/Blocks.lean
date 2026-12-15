module

public import EpsNetsAnalysis.Transversals.Proof17.Compress

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open MeasureTheory Real
variable {μ : Measure ℝ} [IsProbabilityMeasure μ] {s x l q : ℝ} {f g : ℝ → ℝ} {m n t : ℕ}
variable {j D lo hi : ℕ} {L : List (ℕ × ℕ)} {z : ℝ}

def price (D : ℕ) (i : ℕ × ℕ) : ℝ := ((40*i.2:ℕ):ℝ)/(((40-i.1)*D:ℕ):ℝ)

def panel (D : ℕ) : List (ℕ × ℕ) → ℝ → ℝ
  | [] => fun _ => 0
  | i::L => fun x => price D i * canopy 40 i.1 x + panel D L x

theorem panel_ct (D : ℕ) (L : List (ℕ × ℕ)) : Continuous (panel D L) := by
  induction L with
  | nil => exact continuous_const
  | cons i _ h => exact (continuous_const.mul (canopy_ct 40 i.1)).add h

theorem outside_left (j : ℕ) (p : 40*z ≤ (j:ℝ)-1) : canopy 40 j z = 0 := by
  have h : (j:ℝ)-1 ≤ ↑(j-1:ℕ) := by
    rcases j with _|j <;> simp
  simp only [canopy,band_eq (by decide : 0 < 40),Nat.cast_ofNat,Nat.cast_add,Nat.cast_one,
    max_eq_left (by linarith : 40*z - ↑(j-1:ℕ) ≤ 0),
    max_eq_left (by linarith : 40*z - ((j:ℝ)+1) ≤ 0),
    max_eq_left (by linarith : 40*z - (j:ℝ) ≤ 0)]
  ring

theorem outside_right (j : ℕ) (a : 1 ≤ j) (p : (j:ℝ)+1 ≤ 40*z) : canopy 40 j z = 0 := by
  simp only [canopy,band_eq (by decide : 0 < 40),Nat.cast_ofNat,Nat.cast_add,Nat.cast_one,
    Nat.cast_sub a,max_eq_right (by linarith : 0 ≤ 40*z - ((j:ℝ)-1)),
    max_eq_right (by linarith : 0 ≤ 40*z - ((j:ℝ)+1)),
    max_eq_right (by linarith : 0 ≤ 40*z - (j:ℝ))]
  ring

theorem area_full (hj : 0 < j) (h : j < 40) :
    zeroth (canopy 40 j) 1 = 1 ∧ first (canopy 40 j) 1 = (j:ℝ)/40 := by
  obtain ⟨_,_,a,b⟩ := canopy_values (by decide : 0 < 40) hj zero_le_one
  have t : (j:ℝ)+1 ≤ 40 := by exact_mod_cast h
  rw [a,b]
  simp only [gate,Nat.cast_ofNat,Nat.cast_add,Nat.cast_one,mul_one,
    max_eq_left (by linarith : (j:ℝ)-40 ≤ 0),
    max_eq_left (by linarith : (j:ℝ)+1-40 ≤ 0),min_eq_right zero_le_one,area,moment]
  constructor <;> ring

end
end EpsNets3D.Transversals.Records.Large
