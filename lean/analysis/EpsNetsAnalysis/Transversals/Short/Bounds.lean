module

public import EpsNetsAnalysis.Transversals.Short.Coordinates

@[expose] public section

namespace EpsNets3D.Transversals.Short
noncomputable section
open scoped Classical
open Finset


open BinaryGrid Grid
variable {d i s t x : ℕ} {r : Label} {z : Cell}

open UnitBall (Point sqDist scale dist_scale Integral IntegerPoint box)

def limit (d : ℕ) := 8192*(E d:ℝ)^4*(U d d:ℝ)^2

theorem center_limit (d : ℕ) (z : Cell) : box (limit d) (query d z) := by
  have e := E_low d
  have p := E_pos d
  have u := U_pos d d
  have v : 2 ≤ B d := (by decide : 2 ≤ 4096).trans (B_low d)
  have b : (2:ℝ) ≤ B d := by exact_mod_cast v
  have t := (T_bds d z.2).2.le
  have tp := Nat.cast_nonneg (α := ℝ) (T d z.2)
  have h : (T d z.2:ℝ) ≤ 2*E d := by linarith
  rw [center_eval]
  simp only [box,abs_neg,abs_of_nonneg (by positivity : 0 ≤ (factor d:ℝ)*bits (B d) d z.1),
    abs_of_nonneg (by positivity : 0 ≤ 4096*(E d:ℝ)^2*(U d d:ℝ)^2*T d z.2),
    abs_of_nonneg (by positivity : 0 ≤ 2048*(E d:ℝ)^2*(U d d:ℝ)^2*(T d z.2:ℝ)^2)]
  have a : (bits (B d) d z.1:ℝ) ≤ U d d := by
    rw [U,Nat.cast_pow]
    exact (bits_tail v d z.1).le.trans (div_le_self (by positivity) (by linarith))
  unfold limit
  refine ⟨?_,?_,?_⟩
  · apply (mul_le_mul_of_nonneg_left a (Nat.cast_nonneg _)).trans
    rw [factor]
    push_cast
    have l : (E d:ℝ)^2 ≤ (E d:ℝ)^4 := pow_le_pow_right₀ e (by decide)
    linarith only [mul_le_mul_of_nonneg_right l (sq_nonneg (U d d:ℝ)),
      show 0 ≤ (E d:ℝ)^4*(U d d:ℝ)^2 by positivity]
  · apply (mul_le_mul_of_nonneg_left h (by positivity :
      0 ≤ 4096*(E d:ℝ)^2*(U d d:ℝ)^2)).trans
    have l : (E d:ℝ)^3 ≤ (E d:ℝ)^4 := pow_le_pow_right₀ e (by decide)
    linarith only [mul_le_mul_of_nonneg_right l (sq_nonneg (U d d:ℝ))]
  apply (mul_le_mul_of_nonneg_left (pow_le_pow_left₀ tp h 2) (by positivity :
    0 ≤ 2048*(E d:ℝ)^2*(U d d:ℝ)^2)).trans_eq
  ring

theorem rad_pos (d : ℕ) (z : Cell) : 0 < radius2 (query d z) := by
  have p := E_pos d
  have u := U_pos d d
  have t := p.trans_le (T_bds d z.2).1
  rw [center_eval]
  simp only [radius2]
  positivity

theorem rad_nat (d : ℕ) (z : Cell) : ∃ n : ℕ, radius2 (query d z) = n := by
  obtain ⟨_,g,h⟩ := center_integer d z
  obtain ⟨a,w⟩ := (g.pow 2).add (h.pow 2)
  have e : 0 ≤ a := by
    have l := (rad_pos d z).le
    unfold radius2 at l
    exact_mod_cast l.trans_eq w
  exact ⟨a.toNat,by rw [←Int.cast_natCast,Int.toNat_of_nonneg e];exact w⟩

theorem outside_box {b : ℝ} {p q : Point} (a : 0 < b) (h : box b q)
    (f : sqDist p q ≤ radius2 q) : box (3*b) p := by
  obtain ⟨x,y,z⟩ := h
  have g : sqDist p q ≤ 2*b^2 := by
    unfold radius2 at f
    nlinarith [sq_abs q.2.1,sq_abs q.2.2,pow_le_pow_left₀ (abs_nonneg _) y 2,
      pow_le_pow_left₀ (abs_nonneg _) z 2]
  unfold sqDist at g
  have r (u v : ℝ) (l : |v| ≤ b) (e : (u-v)^2 ≤ 2*b^2) : |u| ≤ 3*b := by
    have t : |u-v| ≤ 2*b := by nlinarith [sq_abs (u-v)]
    rw [abs_le] at t l ⊢
    constructor <;> linarith
  exact ⟨r _ _ x (by linarith [sq_nonneg (p.2.1-q.2.1),sq_nonneg (p.2.2-q.2.2)]),
    r _ _ y (by linarith [sq_nonneg (p.1-q.1),sq_nonneg (p.2.2-q.2.2)]),
    r _ _ z (by linarith [sq_nonneg (p.1-q.1),sq_nonneg (p.2.1-q.2.1)])⟩

end
end EpsNets3D.Transversals.Short
