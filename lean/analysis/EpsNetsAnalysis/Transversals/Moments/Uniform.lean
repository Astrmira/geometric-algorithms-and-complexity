module

public import EpsNetsAnalysis.Transversals.Moments.Model

@[expose] public section

namespace EpsNets3D.Transversals.Moment
noncomputable section
open scoped Classical
open Finset


open Nav
variable {I J : Type} [Fintype I] {R : I → J → Prop}
  {w : I → ℝ} {Y : I → I → ℝ} {a b p q x y : ℝ} {m k : ℕ}

def iso (p q : ℝ) (i j : I) := if i=j then p else q

theorem lin_const (p : ℝ) (z : I → ℝ) : lin (fun _ => p) z = p*(∑ i,z i) :=
  (mul_sum ..).symm

theorem sq_bound (z : I → ℝ) :
    (∑ i,z i)^2 ≤ (Fintype.card I:ℝ) * ∑ i,(z i)^2 := by
  have h : 0 ≤ ∑ i,∑ j,(z i-z j)^2 := sum_nonneg fun _ _ => sum_nonneg fun _ _ => sq_nonneg _
  simp only [sub_sq,sum_add_distrib,sum_sub_distrib,sum_const,card_univ,nsmul_eq_mul,
    ←mul_sum,←sum_mul] at h
  linarith

theorem iso_row (p q : ℝ) (z : I → ℝ) (i : I) :
    (∑ j, iso p q i j*z j) = (p-q)*z i + q*(∑ j,z j) := by
  have h (j : I) :
      iso p q i j*z j = (if i=j then (p-q)*z i else 0) + q*z j := by
    unfold iso
    by_cases e : i=j
    · rw [e,ite_eq_left rfl,ite_eq_left rfl];ring
    simp [e]
  simp_rw [h]
  rw [sum_add_distrib,sum_ite_eq,ite_eq_left (mem_univ _),mul_sum]

theorem iso_form (p q : ℝ) (z : I → ℝ) :
    quad (iso p q) z = (p-q)*(∑ i,(z i)^2) + q*(∑ i,z i)^2 := by
  rw [quad]
  simp_rw [iso_row]
  have e (i : I) : z i * ((p-q)*z i + q*(∑ j,z j)) =
      (p-q)*(z i)^2 + z i * (q * ∑ j,z j) := by ring
  simp_rw [e]
  rw [sum_add_distrib,←mul_sum,←sum_mul]
  ring

theorem iso_psd (l : q ≤ p) (h : (Fintype.card I:ℝ)*p^2 ≤ p+((Fintype.card I:ℝ)-1)*q) :
    PSD (I:=I) (fun _ => p) (iso p q) := by
  intro z
  rw [lin_const,iso_form]
  by_cases f : Nonempty I
  · apply le_of_mul_le_mul_left _ (show (0:ℝ)<Fintype.card I by positivity)
    linarith only [mul_le_mul_of_nonneg_left (sq_bound z) (sub_nonneg.mpr l),
      mul_le_mul_of_nonneg_right h (sq_nonneg (∑ i,z i))]
  have : IsEmpty I := not_nonempty_iff.mp f
  simp

end
end EpsNets3D.Transversals.Moment
