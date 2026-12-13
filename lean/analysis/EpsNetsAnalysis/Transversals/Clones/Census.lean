module

public import EpsNetsAnalysis.Transversals.Clones.Table

@[expose] public section

namespace EpsNets3D.Transversals.Clone
noncomputable section
open scoped Classical
open Finset


open Nav Moment
variable {I : Type} [Fintype I] {a b c p q d m : ℝ} {i j : I}

variable {w : V I → ℝ} {Y : V I → V I → ℝ}

def A (Y : V I → V I → ℝ) := ∑ i, X (Y (false,i))
def B (Y : V I → V I → ℝ) := ∑ i, Z (Y (false,i))

theorem cross (h : SA (Table I) w Y) : ∑ i,X (Y (true,i)) = B Y := by
  unfold X B Z
  rw [sum_comm]
  exact sum_congr rfl fun i _ => sum_congr rfl fun j _ => h.symm _ _

theorem negative_u (h : SA (Table I) w Y) (u : V I) :
    1-w u ≤ X w-X (Y u) := by
  have t := h.exc u (false,u.2)
  rwa [base,X,sum_sub_distrib] at t

theorem positive_t (h : SA (Table I) w Y) (i : I) :
    w (false,i) ≤ X (Y (false,i)) + Z (Y (false,i)) - w (false,i) := by
  have g := h.inc (false,i) (true,i)
  rwa [top,h.diag] at g

theorem negative_t (h : SA (Table I) w Y) (u : V I) (j : I) :
    1-w u ≤ X w-X (Y u)+(Z w-Z (Y u)) - (w (false,j)-Y u (false,j)) := by
  have g := h.exc u (true,j)
  rwa [top,X,Z,sum_sub_distrib,sum_sub_distrib] at g

theorem without_self (h : SA (Table I) w Y) (i : I) (e : m = Fintype.card I) :
    (m-1)*(1-w (false,i)) ≤
      (m-1)*(X w-X (Y (false,i))+(Z w-Z (Y (false,i))))-(X w-X (Y (false,i))) := by
  have v := sum_le_sum (s:=univ.erase i) fun j _ => negative_t h (false,i) j
  rw [sum_erase_eq_sub (mem_univ _),sum_erase_eq_sub (mem_univ _),h.diag,sub_self,sub_zero] at v
  simp only [sum_add_distrib,sum_sub_distrib,sum_const,card_univ,nsmul_eq_mul] at v
  rw [e]
  unfold X at *
  linarith only [v]

structure Totals (x z a b m : ℝ) : Prop where
  u : m ≤ (m+1)*x-a
  t : m ≤ m*x-b+z
  missed : 2*x ≤ a+b
  other : 0 ≤ (m-1)*m*(x+z-1)-(m-2)*a-x-(m-1)*b

theorem totals (h : SA (Table I) w Y) (e : m = Fintype.card I) :
    Totals (X w) (Z w) (A Y) (B Y) m := by
  subst m
  constructor
  · have v := sum_le_sum (s:=univ) (fun i _ => negative_u h (false,i))
    rw [sum_sub_distrib,sum_sub_distrib,sum_const,sum_const,card_univ,
      nsmul_eq_mul,nsmul_eq_mul] at v
    unfold A X at *
    linarith
  · have v := sum_le_sum (s:=univ) (fun i _ => negative_u h (true,i))
    rw [sum_sub_distrib,sum_sub_distrib,sum_const,sum_const,card_univ,
      nsmul_eq_mul,nsmul_eq_mul,cross h] at v
    unfold Z
    linarith
  · have v := sum_le_sum (s:=univ) (fun i _ => positive_t h i)
    rw [sum_sub_distrib,sum_add_distrib] at v
    unfold A B X
    unfold X at v
    linarith
  · have v := sum_le_sum (s:=univ) (fun i _ => without_self h i rfl)
    simp only [←mul_sum,sum_add_distrib,sum_sub_distrib,sum_const,card_univ,nsmul_eq_mul] at v
    unfold A B X
    unfold X at v
    linarith

end
end EpsNets3D.Transversals.Clone
