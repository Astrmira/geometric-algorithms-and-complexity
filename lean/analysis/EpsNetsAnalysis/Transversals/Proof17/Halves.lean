module

public import EpsNetsAnalysis.Transversals.Proof17.Accepted

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open MeasureTheory Real
variable {μ : Measure ℝ} [IsProbabilityMeasure μ] {s x l q : ℝ} {f g : ℝ → ℝ} {m n t : ℕ}
variable {j D lo hi : ℕ} {L : List (ℕ × ℕ)} {z : ℝ}
variable {i : ℕ}

theorem gateX_here (j i : ℕ) (l : 0 ≤ x) (r : x ≤ 1) :
    (gateX j i).val x = gate j ((i:ℝ)+x) := by
  unfold gateX
  rw [windowCode_val j i _ _ (by simpa) (by simpa)]
  simp

theorem bisect (h : 0 < j) (l : 0 ≤ x) (r : x ≤ 1) (i : ℕ) :
    (halfGate j i).val x = gate j (40 * (((i:ℝ)+x)/80)) := by
  have a : 1 ≤ 2 * j := by omega
  rw [halfGate,val_mul,val_add,val_frac,gateX_here _ _ l r,gateX_here _ _ l r]
  simp only [gate,Nat.cast_sub a,Nat.cast_one,Nat.cast_mul,Nat.cast_ofNat]
  rcases le_total (2*(j:ℝ)) (i+x) with b|b
  · rw [max_eq_left (by linarith),max_eq_left (by linarith),max_eq_left (by linarith)]
    norm_num
  rcases le_total (2*(j:ℝ)-1) (i+x) with c|c
  · rw [max_eq_right (by linarith),max_eq_left (by linarith),max_eq_right (by linarith),
        min_eq_right (by linarith),min_eq_right (by norm_num),min_eq_right (by linarith)]
    ring
  rw [max_eq_right (by linarith),max_eq_right (by linarith),max_eq_right (by linarith),
      min_eq_left (by linarith)]
  rcases le_total (2*(j:ℝ)-2) (i+x) with d|d
  · rw [min_eq_right (by linarith),min_eq_right (by linarith)];ring
  rw [min_eq_left (by linarith),min_eq_left (by linarith)];ring

theorem local_tent (h : 0 < j) (l : 0 ≤ x) (r : x ≤ 1) (i : ℕ) :
    let a := (acode j i).val x
    let b := (bcode j i).val x
    let z := ((i:ℝ)+x)/80
    canopy 40 j z = height 40 a b ∧ zeroth (canopy 40 j) z = area a b ∧
      first (canopy 40 j) z = moment 40 j a b := by
  simp only [acode,bcode,val_sub,val_const,Nat.cast_one]
  rw [bisect h l r,bisect (Nat.succ_pos _) l r]
  simpa only [Nat.cast_ofNat] using
    (canopy_values (z:=((i:ℝ)+x)/80) (by decide : 0 < 40) h (by positivity)).2

end
end EpsNets3D.Transversals.Records.Large
