module

public import EpsNetsAnalysis.Transversals.Remaining.RoundWord

@[expose] public section
namespace EpsNets3D.Transversals.Parametric
open Finset
open scoped Classical
noncomputable section

variable {R : ℕ}

abbrev Track := Unit ⊕ Unit ⊕ Fin 4

def power (R : ℕ) : ℤ := 3*(R:ℤ)^2

def bead (i : Fin R) := four (R^4-i.val^4)

def link (i : Fin R) : Vec Track :=
  join (one ((power R)^2 - 2*(i.val:ℤ)^2))
    (join (one (2*power R*i.val)) (times 2 (bead i)))

def base (R : ℕ) := (power R)^4 + 4*(R:ℤ)^4
def lower (R d : ℕ) := 4*(power R)^2*(d:ℤ)^2

theorem bead_sq (i : Fin R) : sq (bead i) = (R:ℤ)^4 - (i.val:ℤ)^4 := by
  rw [bead,four_size,Nat.cast_sub (Nat.pow_le_pow_left i.isLt.le 4),Nat.cast_pow,Nat.cast_pow]

theorem link_sq (i : Fin R) : sq (link i) = base R := by
  simp only [link,join_sq,one_sq,times_sq,bead_sq,base];ring

theorem delta_sq (i j : Fin R) :
    (delta i j:ℤ)^2 = ((i.val:ℤ)-j.val)^2 := by
  unfold delta
  rcases le_total i.val j.val with a|a
  · rw [Nat.sub_eq_zero_of_le a,zero_add,Nat.cast_sub a]
    ring
  rw [Nat.sub_eq_zero_of_le a,add_zero,Nat.cast_sub a]

theorem link_dist (i j : Fin R) :
    diff (link i) (link j) = lower R (delta i j) +
      4*((i.val:ℤ)^2 - (j.val:ℤ)^2)^2 + 4*diff (bead i) (bead j) := by
  simp only [link,join_diff,times_diff,one_dist,lower,delta_sq]
  ring

theorem link_bounds (i j : Fin R) :
    lower R (delta i j) ≤ diff (link i) (link j) ∧
      diff (link i) (link j) ≤ lower R (delta i j) + 20*(R:ℤ)^4 := by
  rw [link_dist]
  have a : (i.val:ℤ)^2 ≤ (R:ℤ)^2 := by exact_mod_cast Nat.pow_le_pow_left i.isLt.le 2
  have b : (j.val:ℤ)^2 ≤ (R:ℤ)^2 := by exact_mod_cast Nat.pow_le_pow_left j.isLt.le 2
  have c : ((i.val:ℤ)^2 - (j.val:ℤ)^2)^2 ≤ ((R:ℤ)^2)^2 :=
    sq_le_sq' (by linarith [_root_.sq_nonneg (i.val:ℤ)]) (by linarith [_root_.sq_nonneg (j.val:ℤ)])
  have y := diff_upper (bead i) (bead j)
  rw [bead_sq,bead_sq] at y
  constructor
  · linarith only [_root_.sq_nonneg ((i.val:ℤ)^2 - (j.val:ℤ)^2),
      show 0 ≤ diff (bead i) (bead j) from sq_nonneg _]
  linarith only [c,y,show 0 ≤ (i.val:ℤ)^4 by positivity,show 0 ≤ (j.val:ℤ)^4 by positivity]

end
end EpsNets3D.Transversals.Parametric
