module

public import EpsNetsAnalysis.Transversals.Rank.Support
public import EpsNetsAnalysis.Transversals.Rank.Missed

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

omit [Fintype I] in
theorem budget_eq (B : ℕ) : budget I B = (B:ℝ) • (1:Act I)-cost := by
  ext T;simp [budget_apply,cost]

theorem budget_moment (h : Local E t (budget I B)) (v : S.card < t) :
    E (cost*X S) ≤ (B:ℝ)*E (X S) := by
  have a := h (Low.monoX S le_rfl) v
  rw [budget_eq,X_idem,sub_mul,smul_mul_assoc,one_mul,map_sub,map_smul,smul_eq_mul] at a
  exact sub_nonneg.mp a

theorem budget_total (h : WithBudget R t B c E) (v : 0 < t) : E cost ≤ B := by
  have e := budget_moment h.2 (S:=∅) (by simpa using v)
  simpa [h.1.unit] using e

theorem terminal (a : Relax R t c E) (k : B < t)
    (z : ∀ S : Finset I,S.card=B → E (X S)=0) :
    (opt R:ℝ) ≤ E cost := by
  obtain ⟨w,h⟩ := decompose B (2*B+1) (E:=E) fun _ g e =>
    a.toState.propagateX z k.le g.le (by omega)
  exact h.exact a k le_rfl

theorem refute (d : B < opt R) (l : B < t) (c : Bool) :
    ¬ ∃ E, WithBudget R t B c E := by
  rintro ⟨E,h⟩
  have z (S : Finset I) (u : S.card=B) : E (X S)=0 := by
    have b : S.card < t := by omega
    have a := h.1.missed b (fun e => by have := e.opt_le;omega)
    rw [u] at a
    linarith [budget_moment h.2 b,h.1.toState.X_pos b.le]
  have g := (terminal h.1 l z).trans (budget_total h (by omega))
  exact d.not_ge (by exact_mod_cast g)

theorem budget_exact (h : WithBudget R t B c E) (l : B+2 ≤ t) :
    (opt R:ℝ) ≤ E cost := by
  apply terminal h.1 (B:=B+1) l
  intro S u
  have b : S.card < t := by omega
  have a := h.1.toState.internal_le b
  rw [u,Nat.cast_add,Nat.cast_one] at a
  linarith [budget_moment h.2 b,h.1.toState.X_pos b.le]

theorem all_exact (l : Fintype.card I + 1 ≤ t) (c : Bool) (R : I → J → Prop) :
    Exact R t c := by
  intro E h
  let D := Fintype.card I
  obtain ⟨w,g⟩ := decompose D (2*D+1) (E:=E) fun S u _ => (u.not_ge (card_le_univ S)).elim
  exact g.exact h l le_rfl

end
end EpsNets3D.Transversals.Rank
