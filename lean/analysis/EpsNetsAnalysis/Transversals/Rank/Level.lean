module

public import EpsNetsAnalysis.Transversals.Rank.Budget
public import EpsNetsAnalysis.Transversals.Rank.Complement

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

theorem codimension (s : Solvable R) (l : Fintype.card I - opt R + 2 ≤ t)
    (c : Bool) : Exact R t c := by
  intro E h
  let r := Fintype.card I - opt R
  have z (S : Finset I) (a : S.card = r+1) : turn E (X S)=0 := by
    rw [turn_X]
    exact no_large_miss h (by unfold r at a;omega) (by unfold r at a;omega)
  have b : r+2 ≤ t := l
  obtain ⟨w,g⟩ := decompose r (2*r+1) (E:=turn E) fun S u a =>
    h.toState.turn.propagateX z (by omega) (by omega) (by omega)
  have e : turn E cost ≤ (r:ℝ) := by
    rw [g.eq (Low.cost.raise (by omega))]
    calc
      _ ≤ ∑ S,w S*(r:ℝ) := by
        apply sum_le_sum
        intro S _
        rcases le_or_gt S.card r with d|d
        · exact mul_le_mul_of_nonneg_left (by unfold cost;exact_mod_cast d)
            (g.pos h.toState.turn (by omega) (by omega) S)
        rw [g.tail S d,zero_mul,zero_mul]
      _ = _ := by rw [←sum_mul,g.total h.toState.turn,one_mul]
  rw [subcost h.toState] at e
  unfold r at e
  rw [Nat.cast_sub s.cap] at e
  linarith

theorem Relax.reduce (h : Relax R t c E) (v : d ≤ t) : Relax R d c E where
  unit := h.unit
  psd := fun a => h.psd (a.raise v)
  cover := fun j {_ _} f g => h.cover j f (g.trans_le v)
  box := fun i => ⟨fun f g => (h.box i).1 f (g.trans_le v),
    fun f g => (h.box i).2 f (g.trans_le v)⟩
  clauses := fun b j {_ _} f g => h.clauses b j f (by omega)

theorem Exact.raise (h : Exact R d c) (v : d ≤ t) : Exact R t c := fun E f => h E (f.reduce v)

theorem level_spec (R : I → J → Prop) (c : Bool) :
    1 ≤ level R c ∧ Exact R (level R c) c :=
  Nat.sInf_mem (s:={t : ℕ | 1 ≤ t ∧ Exact R t c})
    ⟨Fintype.card I+1,by omega,all_exact le_rfl c R⟩

theorem Exact.bound (h : Exact R d c) (v : 1 ≤ d) : level R c ≤ d :=
  Nat.sInf_le (s:={t : ℕ | 1 ≤ t ∧ Exact R t c}) ⟨v,h⟩

theorem failure (h : Relax R t c E) (e : E cost < opt R) : t < level R c :=
  lt_of_not_ge fun v => e.not_ge ((level_spec _ _).2.raise v E h)

theorem bound (s : Solvable R) (c : Bool) : level R c ≤ Fintype.card I-opt R+2 :=
  (codimension s le_rfl c).bound (by omega)

end
end EpsNets3D.Transversals.Rank
