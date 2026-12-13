module

public import EpsNetsAnalysis.Transversals.RankUpper.Positivity

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

open Nav
variable {I J U : Type} {d k l t m B n : ℕ} {a b : ℝ}
  {S T V : Finset I} {i : I} {j : J}

variable {f g : Act I} {E : Exp I}

variable [Fintype I] {R : I → J → Prop} {c : Bool}

open Polynomial
variable {P Q : Polynomial ℝ} {x y : ℝ}

theorem desc_pos (h : (k:ℝ) ≤ x) : 0 < (descPochhammer ℝ k).eval x := by
  rw [descPochhammer_eval_eq_prod_range]
  exact prod_pos fun i e => sub_pos.mpr ((Nat.cast_lt.mpr (mem_range.mp e)).trans_le h)

theorem choose_pos (h : (k:ℝ) ≤ x) : 0 < (choosePoly k).eval x := by
  rw [choosePoly,eval_mul,eval_C]
  exact mul_pos (by positivity) (desc_pos h)

theorem factors (u : ∀ i : ℕ,i < k → P.eval (i:ℝ)=0) : descPochhammer ℝ k ∣ P := by
  induction k with
  | zero => simp
  | succ k ih =>
    obtain ⟨Q,e⟩ := ih fun i w => u i (by omega)
    have l := u k k.lt_succ_self
    rw [e,eval_mul] at l
    have s := dvd_iff_isRoot.mpr (show IsRoot Q (k:ℝ) from
      (mul_eq_zero.mp l).resolve_left (desc_pos le_rfl).ne')
    rw [descPochhammer_succ_right,e,←map_natCast (C : ℝ →+* Polynomial ℝ)]
    exact mul_dvd_mul_left _ s

theorem remainder (u : ∀ i : ℕ,i < k → P.eval (i:ℝ)=0) (v : Nonneg (k:ℝ) b P) :
    ∃ Q, P = choosePoly k*Q ∧ Q.natDegree ≤ P.natDegree ∧ Nonneg (k:ℝ) b Q := by
  by_cases c : P=0
  · exact ⟨0,by simp [c],by simp,by intro x _; simp⟩
  have m : choosePoly k ∣ P := by
    obtain ⟨Q,e⟩ := factors u
    refine ⟨C (k.factorial:ℝ)*Q,?_⟩
    have l : C (k.factorial:ℝ)⁻¹*C (k.factorial:ℝ) = 1 := by
      rw [←map_mul,inv_mul_cancel₀ (by positivity),map_one]
    rw [e,choosePoly]
    linear_combination -(descPochhammer ℝ k * Q)*l
  obtain ⟨Q,e⟩ := m
  refine ⟨Q,e,natDegree_le_of_dvd (by rw [e];exact dvd_mul_left ..) c,fun x g => ?_⟩
  have w := v x g
  rw [e,eval_mul] at w
  exact nonneg_of_mul_nonneg_right w (choose_pos g.1)

theorem State.remainder (e : State E t) (u : ∀ i : ℕ,i < k → P.eval (i:ℝ)=0)
    (v : Nonneg (k:ℝ) (Fintype.card I:ℝ) P) (h : k < Fintype.card I)
    (a : k+P.natDegree ≤ t) : 0 ≤ E (val I P) := by
  obtain ⟨Q,l,g,i⟩ := Rank.remainder u v
  rw [l]
  exact e.on_slice i h (by omega)

end
end EpsNets3D.Transversals.Rank
