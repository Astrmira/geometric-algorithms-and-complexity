module

public import EpsNetsAnalysis.Transversals.Rank.Padding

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

def push (p : Finset J → Finset I) (L : Exp J) : Exp I where
  toFun := fun f => L (fun T => f (p T))
  map_add' := fun f g => map_add L (fun T => f (p T)) (fun T => g (p T))
  map_smul' := fun a f => map_smul L a (fun T => f (p T))

omit [Fintype I] in
theorem push_apply (p : Finset J → Finset I) (L : Exp J) (f : Act I) :
    push p L f = L (fun T => f (p T)) := rfl

variable {A : Finset I} {L : Exp A}

theorem pad_state (g : State L t) : State (push (keep A) L) t :=
  ⟨g.unit,fun u => g.psd (u.keep A)⟩

theorem pad_cost (g : State L t) :
    push (keep A) L cost = L cost+((Fintype.card I:ℝ)-A.card) := by
  have a : (fun U => cost (keep A U)) = cost+((Fintype.card I:ℝ)-A.card) • (1:Act A) := by
    ext T
    simp [cost,keep_card,Nat.cast_sub (card_le_univ _)]
  rw [push_apply,a,map_add,map_smul,g.unit,smul_eq_mul,mul_one]

omit [Fintype I] in
theorem State.bounds (h : State E t) (i : I) : Local E t (bit i) ∧ Local E t (lit i) := by
  constructor
  · intro f d a b
    have g := h.psd (((Low.bit i).mul a).raise (by omega))
    rwa [mul_pow,bit_idem] at g
  intro f d a b
  have g := h.psd (((Low.lit i).mul a).raise (by omega))
  have u : lit i^2=lit i := by ext;simp [lit_apply]
  rwa [mul_pow,u] at g

theorem keep_miss (A : Finset I) (h : S ⊆ A) :
    (fun U => miss S (keep A U)) = miss (restrictTo A S) := by
  ext U
  simp only [miss_apply,disjoint_iff_inter_eq_empty,←card_eq_zero,keep_inter A U h]

theorem keep_demand (A : Finset I) (h : S ⊆ A) :
    (fun U => demand S (keep A U)) = demand (restrictTo A S) := by
  ext U
  simp only [demand_apply,keep_inter A U h]
  congr!

theorem pad_automatic (g : State L t) (h : i ∈ S) (e : i ∉ A) :
    Local (push (keep A) L) t (demand S) ∧ Clause (push (keep A) L) t S := by
  constructor
  · intro f d u v
    have y := line_le (pad_state g) (singleton_subset_iff.mpr h) u v
    rw [demand,sub_mul,map_sub,one_mul,sub_nonneg]
    have a : push (keep A) L (line {i}*f^2) = push (keep A) L (f^2) := by
      rw [push_apply,push_apply]
      congr 1
      ext U
      simp [line,bit_apply,keep_out A U e]
    rwa [a] at y
  intro f d _ _
  rw [push_apply]
  have a : (fun U => (miss S*f) (keep A U))=0 := by
    ext U
    have t : ¬Disjoint S (keep A U) := fun w => disjoint_left.mp w h (keep_out A U e)
    simp [miss_apply,t]
  rw [a,map_zero]

end
end EpsNets3D.Transversals.Rank
