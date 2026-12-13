module

public import EpsNetsAnalysis.Transversals.RankUpper.OnSet
public import EpsNetsAnalysis.Transversals.RankUpper.Interval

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

theorem State.positive (e : State E t) (s : Interval (S.card:ℝ) (Fintype.card I:ℝ) P m)
    (h : OnSet S f) (g : Low d f) (l : d+m ≤ t) : 0 ≤ E (val I P * f^2) := by
  induction s generalizing d f with
  | @const c m hc =>
    rw [show val I (C c) * f^2=c • f^2 by ext;simp [val],map_smul,smul_eq_mul]
    exact mul_nonneg hc (e.psd (g.raise (by omega)))
  | @shift P m c hc _ ih =>
    rw [val_add,add_mul,map_add,show val I (C c) * f^2=c • f^2 by ext;simp [val],
      map_smul,smul_eq_mul]
    exact add_nonneg (mul_nonneg hc (e.psd (g.raise (by omega)))) (ih h g l)
  | @left P m _ ih =>
    rw [val_mul,mul_comm (val I (_-_)),mul_assoc,h.lower,mul_sum,map_sum]
    exact sum_nonneg fun i _ => ih (h.mul _) ((Low.bit i).mul g) (by omega)
  | @right P m _ ih =>
    rw [val_mul,mul_comm (val I (_-_)),mul_assoc,right_sum,mul_sum,map_sum]
    exact sum_nonneg fun i _ => ih (h.mul _) ((Low.lit i).mul g) (by omega)
  | @square P m y _ ih =>
    rw [val_mul,val_pow,mul_comm ((val I _)^2),mul_assoc,←mul_pow]
    exact ih (h.mul _) ((val_low (by rw [natDegree_X_sub_C])).mul g) (by omega)

theorem State.on_slice (e : State E t) (s : Nonneg (k:ℝ) (Fintype.card I:ℝ) P)
    (h : k < Fintype.card I) (u : k+P.natDegree ≤ t) :
    0 ≤ E (val I (choosePoly k*P)) := by
  rw [val_mul,val_choose,sum_mul,map_sum]
  apply sum_nonneg
  intro S l
  have i : S.card=k := (mem_powersetCard.mp l).2
  have g := interval_proof (a:=(k:ℝ)) (b:=(Fintype.card I:ℝ)) (by exact_mod_cast h) s le_rfl
  rw [←i] at g u
  rw [mul_comm,← X_idem S]
  exact e.positive g (OnSet.X _) (.monoX _ le_rfl) u

end
end EpsNets3D.Transversals.Rank
