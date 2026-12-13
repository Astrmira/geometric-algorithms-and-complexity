module

public import EpsNetsAnalysis.Transversals.Slots.Sample
public import EpsNetsAnalysis.Transversals.Nodes.Small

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

variable {D M : ℕ} {A : Finset ℕ} {q : ℕ → ℕ}

variable (L : Slots R m M D) (e : Checkpoints m D A q)

theorem Checkpoints.square (l : 2 ≤ D) (h : 0 < B) (r : 1+B*t^2 ≤ m) :
    Checkpoints m D (Icc 0 t) (grid 1 B) where
  active := ⟨0,by simp⟩
  big := l
  pos := by intro i _;unfold grid;positivity
  fit := by
    intro i g
    rw [grid,one_mul]
    apply le_trans _ r
    have := (mem_Icc.mp g).2
    gcongr
  dist := (grid_inj (by decide) h).injOn

include L in
theorem Slots.square (l : 2 ≤ D) (h : 0 < B) (r : 1+B*t^2 ≤ m)
    (g : 2*(t+1) < D*m) (c : Bool) :
    ∃ E,Law E ∧ Relax R (t+1) c E ∧ E cost ≤ ((M:ℝ)/D)*Real.exp (12/B) := by
  have k := Checkpoints.square l h r
  have a : (Icc 0 t).card=t+1 := by rw [Nat.card_Icc];omega
  refine ⟨_,L.law k,by rw [←a];exact L.pseudo k (by rw [a];exact g) c,?_⟩
  apply (L.small k).trans
  apply mul_le_mul_of_nonneg_left _ (by positivity)
  rw [sq,show (12:ℝ)/B=6/B+6/B by ring,Real.exp_add]
  have p : 0 ≤ totalL (Icc 0 t) (grid 1 B) := zero_le_one.trans k.unit
  have q := simple_bound (D:=1) (by decide) h t
  exact mul_le_mul q q p (Real.exp_pos _).le

theorem Slots.seven (L : Slots R m 7 3) (r : 1+64*t^2 ≤ m) (c : Bool) :
    ∃ E,Law E ∧ Relax R (t+1) c E ∧ E cost < 3 := by
  obtain ⟨E,u,v,a⟩ := L.square (by decide) (by decide : 0 < 64) r
    (by nlinarith [show t ≤ t^2 by nlinarith [Nat.zero_le t]]) c
  refine ⟨E,u,v,a.trans_lt ?_⟩
  rw [show (12:ℝ)/↑(64:ℕ)=6/64+6/64 by norm_num,Real.exp_add]
  push_cast
  nlinarith [exp_small,Real.exp_pos (6/64)]

end
end EpsNets3D.Transversals.Rank
