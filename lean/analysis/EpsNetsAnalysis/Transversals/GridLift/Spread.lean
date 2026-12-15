module

public import EpsNetsAnalysis.Transversals.GridLift.Sidon
public import EpsNetsAnalysis.Transversals.Lattice.Grid

@[expose] public section

namespace EpsNets3D.Transversals.GridLift
noncomputable section
open scoped Classical
open Finset

open NetGraph _root_.EpsNets3D.Transversals.Lattice

variable {n B : ℕ} {i j k l : Fin n} {P : Fin n → ℤ × ℤ}

structure Box (P : Fin n → ℤ × ℤ) (B : ℕ) : Prop where
  inj : Function.Injective P
  x : ∀ i, |(P i).1| ≤ (B:ℤ)
  y : ∀ i, |(P i).2| ≤ (B:ℤ)

def mix (A : ℤ) (p : ℤ × ℤ) (d : ℤ) := (2*A*p.1+d,2*A*p.2)

def move (P : Fin n → ℤ × ℤ) (B : ℕ) (i : Fin n) :=
  mix (scale n B) (P i) (label i)

theorem expand (A : ℤ) (p q : ℤ × ℤ) (a b : ℤ) :
    sq (mix A p a) (mix A q b) =
      A * (4*A*sq p q + 4*(p.1-q.1)*(a-b)) + (a-b)^2 := by
  unfold mix Lattice.sq
  dsimp only
  ring

theorem room {a b : ℤ} (ea : 0 ≤ a ∧ a ≤ cap n) (eb : 0 ≤ b ∧ b ≤ cap n) :
    (a-b)^2 < scale n B := by
  have h : |a-b| ≤ cap n := abs_le.mpr ⟨by omega,by omega⟩
  have l := pow_le_pow_left₀ (abs_nonneg _) h 2
  rw [sq_abs] at l
  exact l.trans_lt (scale_room n B).2.1

theorem trailing {p q r s : ℤ × ℤ} {a b c d : ℤ}
    (ea : 0 ≤ a ∧ a ≤ cap n) (eb : 0 ≤ b ∧ b ≤ cap n)
    (ec : 0 ≤ c ∧ c ≤ cap n) (ed : 0 ≤ d ∧ d ≤ cap n)
    (g : sq (mix (scale n B) p a) (mix (scale n B) q b) =
      sq (mix (scale n B) r c) (mix (scale n B) s d)) :
    (a-b)^2 = (c-d)^2 := by
  rw [expand,expand] at g
  have q₁ := room (B:=B) ea eb
  have q₂ := room (B:=B) ec ed
  have v := sq_nonneg (a-b)
  have w := sq_nonneg (c-d)
  exact (radix g (by omega) (by omega)).2

theorem pair_unique (a : i ≠ j)
    (e : sq (move P B i) (move P B j) = sq (move P B k) (move P B l)) :
    (i=k ∧ j=l) ∨ (i=l ∧ j=k) :=
  sidon_sq a (trailing (label_range i) (label_range j) (label_range k) (label_range l) e)

theorem radial_unique (e : sq (move P B i) (0,0) = sq (move P B j) (0,0)) : i=j := by
  have z : 0 ≤ (0:ℤ) ∧ 0 ≤ cap n := ⟨le_rfl,cap_nonneg n⟩
  have q : mix (scale n B) (0,0) 0 = (0,0) := by simp [mix]
  rw [← q] at e
  have a := trailing (label_range i) z (label_range j) z e
  rw [sub_zero,sub_zero] at a
  apply label_inj
  rcases sq_eq_sq_iff_eq_or_eq_neg.mp a with h|h
  · exact h
  have := (label_range i).1
  have := (label_range j).1
  omega

theorem move_inj (P : Fin n → ℤ × ℤ) (B : ℕ) : Function.Injective (move P B) :=
  fun _ _ e => radial_unique (congrArg (fun p => sq p (0,0)) e)

theorem distortion (h : Box P B) (i j : Fin n) :
    |sq (move P B i) (move P B j)-4*scale n B^2*sq (P i) (P j)| < scale n B^2 := by
  let A := scale n B
  let x := (P i).1-(P j).1
  let d := label i-label j
  have p : 0 < A := scale_pos n B
  have hx : |x| ≤ 2*(B:ℤ) := (abs_sub _ _).trans
    ((add_le_add (h.x i) (h.x j)).trans_eq (two_mul _).symm)
  have hd : |d| ≤ cap n := by
    have a := label_range i
    have b := label_range j
    unfold d
    rw [abs_le]
    omega
  have z : d^2 < A := room (label_range i) (label_range j)
  have m : 4*(2*(B:ℤ))*cap n+1 < A := by
    have t := (scale_room n B).1
    unfold A
    linarith only [t,cap_nonneg n]
  have f : sq (move P B i) (move P B j)-4*scale n B^2*sq (P i) (P j) =
      A*(4*x*d)+d^2 := by
    unfold move
    rw [expand]
    unfold x d A
    ring
  rw [f]
  refine (abs_add_le _ _).trans_lt ?_
  rw [abs_mul,abs_of_pos p,abs_mul,abs_mul,abs_of_pos (show (0:ℤ) < 4 by decide),
    abs_of_nonneg (sq_nonneg d)]
  have b := mul_le_mul (mul_le_mul_of_nonneg_left hx (show (0:ℤ) ≤ 4 by decide)) hd
    (abs_nonneg d) (by positivity)
  have t := mul_le_mul_of_nonneg_left b p.le
  have u := mul_lt_mul_of_pos_left m p
  change _ < A^2
  linarith only [t,u,z]

end
end EpsNets3D.Transversals.GridLift
