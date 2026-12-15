module

public import EpsNetsAnalysis.Transversals.Remaining.IntegerWords

@[expose] public section
namespace EpsNets3D.Transversals.Parametric
open Finset
open scoped Classical
noncomputable section

variable {s D L R Q : ℕ}

def magnitude (s D : ℕ) := 1+s*(D+1)^s

theorem num_lt (p : 0 < L) (a : Digits s L) (d : Fin D) : reading a d < magnitude s D * L := by
  have m (j : Fin s) : (a j).val * (d.val+1)^j.val ≤ L*(D+1)^s :=
    Nat.mul_le_mul (a j).isLt.le ((Nat.pow_le_pow_left (by omega : d.val+1 ≤ D+1) _).trans
      (Nat.pow_le_pow_right (by omega) j.isLt.le))
  have b := sum_le_sum (s:=univ) fun j _ => m j
  rw [sum_const,card_univ,Fintype.card_fin,smul_eq_mul] at b
  unfold magnitude reading
  linarith

structure Palette (R D Q : ℕ) where
  color : Fin R → Fin D → Fin Q
  few : ∀ i j, i ≠ j →
    (univ.filter fun d => color i d = color j d).card ≤ D/2
  near : ∀ i j, i ≠ j → delta i j ≤ 2 → ∀ d, color i d ≠ color j d

def encoded (p : 0 < L) (i : Fin (L^s)) (d : Fin D) :
    Fin (3*magnitude s D*L) :=
  ⟨3*reading (digits s L i) d+i.val%3,by
    rw [mul_assoc]
    have t := num_lt p (digits s L i) d
    omega⟩

theorem color_components (p : 0 < L) {i j : Fin (L^s)} {d : Fin D}
    (b : encoded p i d = encoded p j d) :
    reading (digits s L i) d = reading (digits s L j) d ∧ i.val%3 = j.val%3 := by
  have t := congrArg Fin.val b
  simp only [encoded] at t
  omega

def selected (h : ℕ) (p : 0 < L) :
    Palette (L^(4*h)) (8*h) (3*magnitude (4*h) (8*h)*L) where
  color := encoded p
  few i j ne := by
    refine (few_same ((digits _ _).injective.ne ne) ?_).trans (by omega)
    intro d w
    exact (color_components p (mem_filter.mp w).2).1
  near i j ne dist d eq := by
    have e := (color_components p eq).2
    unfold delta at dist
    omega

end
end EpsNets3D.Transversals.Parametric
