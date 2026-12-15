module

public import EpsNetsAnalysis.Transversals.Polar16.Project

@[expose] public section

namespace EpsNets3D.Transversals.Polar16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Embedding16

variable {X Y I J U A B V W : Type} {n d h m k q r s : ℕ} {x y z a b t H : ℝ}


variable [Fintype I] [Fintype J] [Fintype W]

theorem change_dot (e : I ≃ J) (v w : J → ℝ) :
    dot (v ∘ e) (w ∘ e) = dot v w :=
  Equiv.sum_comp e (fun i => v i*w i)

theorem change_margin (e : I ≃ J) (v w : J → ℝ) :
    margin (v ∘ e) (w ∘ e) = margin v w := by
  rw [margin,change_dot,change_dot];rfl

theorem directions [Nonempty W] (J : Type) [Fintype J] (p : 0 < r)
    (c : d ≤ r * Fintype.card J)
    (g : Fintype.card I = (r-1)*Fintype.card J)
    (b : r*((1+8*r)^Fintype.card J * Fintype.card W) ≤ kiss (Space d)) :
    ∃ P : W → I → ℝ,(∀ v i,|P v i| ≤ 1) ∧
      ∀ v w,v ≠ w → margin (P v) (P w) ≤ -(3/(4*r)) := by
  obtain ⟨P,u,v⟩ := project J p c b
  let e : I ≃ Fin (r-1) × J := Fintype.equivOfCardEq (by simpa)
  exact ⟨fun w => P w ∘ e,fun w i => u _ _,fun x y h =>
    (change_margin e _ _).le.trans (v x y h)⟩

theorem reinforce {v w : I → ℝ} (h : 0 < r) (p : 4*r ≤ d) (n : Fintype.card I ≤ d)
    (a : ∀ i,|v i| ≤ 1) (b : ∀ i,|w i| ≤ 1)
    (t : margin v w ≤ -(3/(4*r))) :
    margin (approximation d v) (approximation d w) ≤ -1 := by
  have g : (2:ℝ) ≤ d := by exact_mod_cast (show 2 ≤ d by omega)
  have l : (1:ℝ) ≤ d := by linarith
  have x : small d 132 v := fun i => (a _).trans (one_le_pow₀ l)
  have y : small d 132 w := fun i => (b _).trans (one_le_pow₀ l)
  have u := dominate (n:=299) g (by decide) (deviation g (Nat.cast_le.mpr n) x y).neg
  have k : (4:ℝ)*r ≤ d := by exact_mod_cast p
  have c : 1 ≤ (d:ℝ) * (3/(4*r)) := by
    rw [←mul_div_assoc,le_div_iff₀ (by positivity)]
    linarith
  have z : (d:ℝ)^300 * margin v w ≤ -(d:ℝ)^299 := by
    rw [pow_succ,mul_assoc]
    have e := mul_le_mul_of_nonneg_left t (Nat.cast_nonneg d)
    rw [mul_neg] at e
    exact le_trans (mul_le_mul_of_nonneg_left (show (d:ℝ)*margin v w ≤ -1 by linarith)
      (by positivity : (0:ℝ) ≤ (d:ℝ)^299)) (by simp)
  linarith only [z,u]

def digits (d : ℕ) := Icc (-((d:ℤ)^150)) ((d:ℤ)^150)

theorem digits_size (d : ℕ) : (digits d).card = 2*d^150+1 := by
  unfold digits
  rw [Int.card_Icc,show (d:ℤ)^150+1-(-(d:ℤ)^150)=((2*d^150+1:ℕ):ℤ) by push_cast;ring,
    Int.toNat_natCast]

theorem inside_digits (d : ℕ) (h : |x| ≤ 1) : ⌊(d:ℝ)^150*x⌋ ∈ digits d := by
  have z := mul_le_mul_of_nonneg_left (abs_le.mp h).1 (show (0:ℝ) ≤ (d:ℝ)^150 by positivity)
  have t := mul_le_mul_of_nonneg_left (abs_le.mp h).2 (show (0:ℝ) ≤ (d:ℝ)^150 by positivity)
  rw [digits,mem_Icc,Int.le_floor]
  constructor
  · push_cast
    linarith
  have u : (⌊(d:ℝ)^150*x⌋:ℝ) ≤ (d:ℝ)^150 := by linarith [Int.floor_le ((d:ℝ)^150*x)]
  exact_mod_cast u

end
end EpsNets3D.Transversals.Polar16
