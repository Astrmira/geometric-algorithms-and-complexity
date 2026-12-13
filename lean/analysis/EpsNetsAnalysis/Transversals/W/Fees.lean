module

public import EpsNetsAnalysis.Transversals.W.Incidence

@[expose] public section

namespace EpsNets3D.Transversals.W
noncomputable section
open scoped Classical
open Finset

variable {I : Type} [Fintype I] {g : Scene I} {l : Labels g} {z : Stops l}

def covers (z : Stops l) (k j : ℕ) (S : I) (p : Kind) (T : I) :=
  hot z k S T ∨
  (k = j ∧ ∃ d, g.Cross d S T ∧ eligible z k T d S p) ∨
  ((k = j+1 ∨ k = j+2) ∧ ∃ d, eligible z k T d S p) ∨
  (j+3 ≤ k ∧ ∃ d, inner z k T d S p)

variable {S T : I} {k j r : ℕ} {p q : Kind}

theorem covers_lt (h : g.Touch S T) (s : j < k) (t : z.idx T ≤ j)
    (a : active l k S p r) (b : active l j T q r) : covers z k j S p T := by
  by_cases hst : spot z S T
  · exact Or.inl ⟨t.trans s.le,lit_close a b s.le,hst⟩
  obtain ⟨d,o⟩ := missed_over h hst
  by_cases f : j+3 ≤ k
  · exact Or.inr (Or.inr (Or.inr ⟨f,d,o,lit_band a b f,missed_mark o hst⟩))
  exact Or.inr (Or.inr (Or.inl ⟨by omega,d,o,lit_ahead a b s,missed_mark o hst⟩))

theorem covers_eq (h : g.Touch S T) (s : z.idx S ≤ k) (t : z.idx T ≤ k)
    (a : active l k S p r) (b : active l k T q r) :
    covers z k k S p T ∨ covers z k k T q S := by
  by_cases hst : spot z S T
  · exact Or.inl (Or.inl ⟨t,lit_close a b le_rfl,hst⟩)
  by_cases hts : spot z T S
  · exact Or.inr (Or.inl ⟨s,lit_close b a le_rfl,hts⟩)
  obtain ⟨d,c⟩ := missed_both h hst hts
  rcases lit_same a b (distinct l c) with e|e
  · exact Or.inl (Or.inr (Or.inl ⟨rfl,d,c,c.over,e,missed_mark c.over hst⟩))
  · exact Or.inr (Or.inr (Or.inl ⟨rfl,!d,c.rev,c.rev.over,e,missed_mark c.rev.over hts⟩))

theorem covers_pair (h : g.Touch S T) (s : z.idx S ≤ k) (t : z.idx T ≤ j)
    (a : active l k S p r) (b : active l j T q r) :
    covers z k j S p T ∨ covers z j k T q S := by
  rcases lt_trichotomy j k with e|e|e
  · exact Or.inl (covers_lt h e t a b)
  · subst j;exact covers_eq h s t a b
  · exact Or.inr (covers_lt h.symm e s b a)

def both (P : Bool → Prop) (a : ℝ) := ∑ d, gate (P d) a

theorem both_pos (P : Bool → Prop) {a : ℝ} (h : 0 ≤ a) : 0 ≤ both P a :=
  sum_nonneg fun _ _ => gate_nonneg _ h

theorem both_le {P : Bool → Prop} {a : ℝ} (h : 0 ≤ a) (u : ∃ d, P d) :
    a ≤ both P a := by
  obtain ⟨d,hd⟩ := u
  exact (gate_on hd a).ge.trans (single_le_sum (f := fun i => gate (P i) a)
    (fun _ _ => gate_nonneg _ h) (mem_univ d))

def fee (z : Stops l) (k j : ℕ) (S : I) (p : Kind) (T : I) (a : ℝ) :=
  gate (hot z k S T) a +
    gate (k = j) (both (fun d => g.Cross d S T ∧ eligible z k T d S p) a) +
    gate (k = j+1) (both (fun d => eligible z k T d S p) a) +
    gate (k = j+2) (both (fun d => eligible z k T d S p) a) +
    gate (j+3 ≤ k) (both (fun d => inner z k T d S p) a)

theorem fee_pos (z : Stops l) (k j : ℕ) (S : I) (p : Kind) (T : I) {a : ℝ} (h : 0 ≤ a) :
    0 ≤ fee z k j S p T a :=
  add_nonneg (add_nonneg (add_nonneg (add_nonneg (gate_nonneg _ h)
    (gate_nonneg _ (both_pos _ h))) (gate_nonneg _ (both_pos _ h)))
    (gate_nonneg _ (both_pos _ h))) (gate_nonneg _ (both_pos _ h))

theorem fee_le {a : ℝ} (h : 0 ≤ a) (c : covers z k j S p T) : a ≤ fee z k j S p T a := by
  have first := gate_nonneg (hot z k S T) h
  have second := gate_nonneg (k=j) (both_pos (fun d => g.Cross d S T ∧ eligible z k T d S p) h)
  have third := gate_nonneg (k=j+1) (both_pos (fun d => eligible z k T d S p) h)
  have fourth := gate_nonneg (k=j+2) (both_pos (fun d => eligible z k T d S p) h)
  have fifth := gate_nonneg (j+3≤k) (both_pos (fun d => inner z k T d S p) h)
  unfold fee
  rcases c with e|⟨e,u⟩|⟨e|e,u⟩|⟨e,u⟩
  · rw [gate_on e];linarith only [second,third,fourth,fifth]
  · rw [gate_on e];linarith only [first,both_le h u,third,fourth,fifth]
  · rw [gate_on e];linarith only [first,second,both_le h u,fourth,fifth]
  · rw [gate_on e];linarith only [first,second,third,both_le h u,fifth]
  · rw [gate_on e];linarith only [first,second,third,fourth,both_le h u]

end
end EpsNets3D.Transversals.W
