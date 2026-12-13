module

public import EpsNetsAnalysis.Transversals.RankUpper.Balanced
public import EpsNetsAnalysis.Transversals.RankUpper.Filter
public import EpsNetsAnalysis.Transversals.Nodes.Lower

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

theorem upper_square (g : 1 ≤ opt R) (s : Solvable R) (c : Bool) :
    level R c ^ 2 ≤ 2068^2 * (Fintype.card I * opt R) := by
  obtain ⟨l,D,p,h,f,q⟩ := balanced g s.cap
  have e : opt R ≤ D*4^l := h.trans (Nat.le_mul_of_pos_left _ p)
  have y : level R c ≤ 517*(D*4^l) := by
    rcases s.cap.eq_or_lt with u|u
    · have := bound s c;omega
    have w := wave_damped p f h
    have m := certificate (wave (Fintype.card I) D l) (wave_zero _ _ p) (w.nonneg g)
      (R:=R) (c:=c) rfl u le_rfl
    have t := wave_deg (Fintype.card I) D l
    rw [mul_assoc] at t
    have := m.bound (by omega)
    omega
  refine (Nat.pow_le_pow_left y _).trans ?_
  rw [mul_pow]
  apply (Nat.mul_le_mul_left _ q).trans_eq
  ring

theorem upper (g : 1 ≤ opt R) (s : Solvable R) (c : Bool) :
    level R c ^ 2 ≤ 2068^2 * min (Fintype.card I * opt R)
      ((Fintype.card I-opt R+1)^2) := by
  rcases le_total (Fintype.card I*opt R) ((Fintype.card I-opt R+1)^2) with u|u
  · rw [min_eq_left u];exact upper_square g s c
  rw [min_eq_right u,←mul_pow]
  exact Nat.pow_le_pow_left (by have := bound s c;omega) _

/-- 任意可行的单位代价覆盖都由对称实例控制。上下界的常数同时适用于两个参数和两种子句模式。 -/
theorem rank_complete (g : 2 ≤ opt R) (s : Solvable R) (c : Bool) :
    level R c ≤ level (sym I (opt R)) c ∧
    min (Fintype.card I*opt R) ((Fintype.card I-opt R+1)^2) ≤
      (131072 * level (sym I (opt R)) c)^2 ∧
    level (sym I (opt R)) c ^ 2 ≤ 2068^2 *
      min (Fintype.card I*opt R) ((Fintype.card I-opt R+1)^2) := by
  have a : 1 ≤ opt R := by omega
  refine ⟨worst a s c,lower I g s.cap c,?_⟩
  have e := sym_opt I a s.cap
  have h := upper (e.symm ▸ a : 1 ≤ opt (sym I (opt R))) (sym_solves I (opt R)) c
  rwa [e] at h

end
end EpsNets3D.Transversals.Rank
