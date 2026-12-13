module

public import EpsNetsAnalysis.Transversals.Rank.Push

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

variable {A : Finset I} {L : Exp A}

theorem pad_rows (g : Relax (sym A l) t c L) (e : Fintype.card I-k=A.card-l)
    (V : Layer I k) :
    Local (push (keep A) L) t (demand V.val) ∧ (c=true → Clause (push (keep A) L) t V.val) := by
  by_cases h : V.val ⊆ A
  · have a : (restrictTo A V.val).card=V.val.card := by rw [cut_card,inter_eq_left.mpr h]
    let T : Layer A l := ⟨restrictTo A V.val,by rw [a,V.property,Fintype.card_coe,e]⟩
    have z : req (sym A l) T=restrictTo A V.val := req_sym _
    constructor
    · intro f d u v
      have p := @g.cover T _ _ (u.keep A) v
      rw [z,←keep_demand A h] at p
      exact p
    intro b f d u v
    have p := @g.clauses b T _ _ (u.keep A) (by rw [z,a];exact v)
    rw [z,←keep_miss A h] at p
    exact p
  obtain ⟨i,a,b⟩ := not_subset.mp h
  have p := pad_automatic g.toState a b
  exact ⟨p.1,fun _ => p.2⟩

theorem extend (g : Relax (sym A l) t c L) (e : Fintype.card I-k=A.card-l) :
    Relax (sym I k) t c (push (keep A) L) := by
  have b := pad_state g.toState
  refine ⟨b,fun j => ?_,b.bounds,fun a j => ?_⟩
  · rw [req_sym];exact (pad_rows g e j).1
  rw [req_sym];exact (pad_rows g e j).2 a

theorem padding (c : Bool) (u : 1 ≤ l) (b : l ≤ A.card) (p : 1 ≤ k)
    (q : k ≤ Fintype.card I) (e : Fintype.card I-k=A.card-l) :
    level (sym A l) c ≤ level (sym I k) c := by
  obtain ⟨a,t⟩ := level_spec (sym I k) c
  apply Exact.bound _ a
  intro E g
  have v := t _ (extend g e)
  rw [pad_cost g.toState,sym_opt I p q] at v
  rw [sym_opt A u (by rwa [Fintype.card_coe])]
  have w : (Fintype.card I:ℝ)+l=A.card+(k:ℝ) := by
    exact_mod_cast (show Fintype.card I+l=A.card+k by omega)
  linarith

end
end EpsNets3D.Transversals.Rank
