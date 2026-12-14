module

public import EpsNetsAnalysis.Transversals.Vander.Growth

@[expose] public section

namespace EpsNets3D.Transversals.Vander
noncomputable section
open scoped Classical
open Finset

open Real Polynomial
variable {b k n i j : ℕ} {P Q : ℝ[X]} {x y z t u v a d s : ℝ}

def Active (b : ℕ) (P : ℝ[X]) (i : ℕ) := 0 < i ∧ i ≤ b ∧ P.coeff i ≠ 0

theorem Active.has (h : Active b P i) (u : 0 < x) : 0 < term P i x :=
  mul_pos (abs_pos.mpr h.2.2) (pow_pos u _)

theorem Growth.off (h : Growth b P a) (u : i ≤ b) (r : ¬Active b P i) (x : ℝ) :
    term P i x=0 := by
  have t : P.coeff i=0 := by
    by_cases z : i=0
    · rw [z,h.coeff_zero]
    exact not_ne_iff.mp (fun e => r ⟨Nat.pos_of_ne_zero z,u,e⟩)
  simp [term,t]

theorem Growth.total (h : Growth b P a) (v : 0 ≤ x) (p : 0 ≤ d)
    (w : ∀ i,Active b P i → term P i x ≤ d) : P.eval x ≤ bound b*d := by
  have s : ∀ i : Fin (b+1),P.coeff i.val*x^i.val ≤ d := by
    intro i
    have t : P.coeff i.val*x^i.val ≤ term P i.val x :=
      mul_le_mul_of_nonneg_right (le_abs_self _) (pow_nonneg v _)
    by_cases r : Active b P i.val
    · exact t.trans (w _ r)
    exact (t.trans_eq (h.off (Nat.le_of_lt_succ i.isLt) r x)).trans p
  rw [expansion h.deg]
  apply (sum_le_sum (s:=univ) (fun i _ => s i)).trans
  rw [sum_const,nsmul_eq_mul,card_univ,Fintype.card_fin]
  push_cast
  exact mul_le_mul_of_nonneg_right (length b) p

theorem Growth.leading (h : Growth b P a) (v : 0 < x) (t : x ≤ a) :
    ∃ i,Active b P i ∧ P.eval x ≤ bound b*term P i x := by
  obtain ⟨i,e,m⟩ := exists_max_image (range (b+1)) (fun j => term P j x)
    ⟨0,mem_range.mpr (by omega)⟩
  have l := h.total v.le (show 0 ≤ term P i x by unfold term;positivity)
    (fun j r => m _ (mem_range.mpr (Nat.lt_succ_of_le r.2.1)))
  refine ⟨i,?_,l⟩
  by_contra d
  rw [h.off (Nat.le_of_lt_succ (mem_range.mp e)) d,mul_zero] at l
  exact (h.positive v t).not_ge l

end
end EpsNets3D.Transversals.Vander
