module

public import EpsNetsAnalysis.Transversals.Energy.Balance

@[expose] public section

namespace EpsNets3D.Transversals.Energy
noncomputable section
open scoped Classical
open Finset

open Nav Module
variable {H I J : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  {A B P : Finset H} {u v q x : H} {R r : ℝ}

variable [Fintype I] {p : I → H} {w : I → ℝ} {y : I → H}
variable {z : I → H × ℝ}

def prob (p : I → H) (w : I → ℝ) (R : ℝ) (i : I) := w i*‖p i‖^2/R

theorem Balance.normed (h : Balance p w R) :
    ∑ i,prob p w R i=1 := by
  simp only [prob,←sum_div,h.energy,div_self h.high.ne']

theorem Balance.zero_avg (h : Balance p w R)
    (e : ∀ i, coord p w r (z i).1 = pureVec i (r*R)) :
    (∑ i, prob p w R i • z i).1 = 0 := by
  apply h.full
  intro j
  have l : ∑ i, prob p w R i * coord p w r (z i).1 j =
      prob p w R j * (r*R) := by
    simp [e,pureVec,mul_ite]
  have a : ∑ i, prob p w R i * coord p w r (z i).1 j =
      w j * (r*‖p j‖^2-2*inner ℝ (p j) (∑ i,prob p w R i • z i).1) := by
    have s : (∑ i,prob p w R i • z i).1 = ∑ i,prob p w R i • (z i).1 := by
      rw [Prod.fst_sum]
      rfl
    rw [s,inner_sum,mul_sum,mul_sub,mul_sum]
    nth_rw 1 [← one_mul (w j*(r*‖p j‖^2)),←h.normed,sum_mul]
    rw [←sum_sub_distrib]
    refine sum_congr rfl fun i _ => ?_
    rw [real_inner_smul_right,coord]
    ring
  rw [a,prob] at l
  have k := h.high
  field_simp at l
  have b : w j * inner ℝ (p j) (∑ i,prob p w R i • z i).1 = 0 := by linarith
  exact (mul_eq_zero.mp b).resolve_left (h.pos j).ne'

end
end EpsNets3D.Transversals.Energy
