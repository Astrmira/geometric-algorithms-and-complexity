module

public import EpsNetsAnalysis.Transversals.Matching.Route

@[expose] public section

namespace EpsNets3D.Transversals.NetGraph
noncomputable section
open scoped Classical
open Finset

variable {I : Type} {A F : Graph I} {a b c i j k s t x y z : I}

namespace Matching

variable {M N : Matching A} {l : List I}

theorem link_transfer (h : M.link s t l)
    (f : ∀ i ∈ l, N.p i = M.p i) : N.link s t l := by
  induction l generalizing s with
  | nil => exact h
  | cons i l ih =>
    rw [link] at h ⊢
    rw [f i List.mem_cons_self]
    exact ⟨h.1,ih h.2 (fun j m => f _ (List.mem_cons_of_mem _ m))⟩

theorem tail (r : M.Route s t (x :: l)) :
    (M.join r.free (show x ∈ A.adj s from (show x ∈ A.adj s ∧ M.link (M.p x) t l from r.chain).1)).Route (M.p x) t l := by
  have dx := r.used x List.mem_cons_self
  have e := (show x ∈ A.adj s ∧ M.link (M.p x) t l from r.chain).1
  have c := (show x ∈ A.adj s ∧ M.link (M.p x) t l from r.chain).2
  have pair := List.pairwise_cons.mp r.dis
  have change (i) (m : i ∈ l) : (M.join r.free e).p i = M.p i := by
    have hn := r.used i (List.mem_cons_of_mem _ m)
    have d := pair.1 i m
    exact join_else r.free e (fixed_diff r.free hn).symm d.1.symm d.2.symm
  refine ⟨released r.free e dx,?_,(fixed_diff r.last (opposite dx)).symm,?_,?_,
    link_transfer c change⟩
  · rw [join_else r.free e r.diff.symm (fixed_diff r.last dx) (fixed_diff r.last (opposite dx)),r.last]
  · intro i m
    rw [change i m]
    exact r.used i (List.mem_cons_of_mem _ m)
  · apply pair.2.imp_of_mem
    intro i j hi _ a
    exact ⟨a.1,by rw [change _ hi];exact a.2⟩

def applyPath (M : Matching A) (s t : I) (l : List I) (r : M.Route s t l) : Matching A :=
  match l with
  | [] => M.join r.free (show t ∈ A.adj s from r.chain)
  | x::l =>
    let e := (show x ∈ A.adj s ∧ M.link (M.p x) t l from r.chain).1
    (M.join r.free e).applyPath (M.p x) t l (tail r)
termination_by l.length

theorem gain (r : M.Route s t l) (i : I)
    (h : i=s ∨ i=t ∨ M.p i ≠ i) : (M.applyPath s t l r).p i ≠ i := by
  induction l generalizing M s with
  | nil =>
    have e : t ∈ A.adj s := r.chain
    rw [applyPath]
    by_cases a : i=s
    · subst i; rw [join_start];exact r.diff.symm
    by_cases b : i=t
    · subst i; rw [join_end];exact r.diff
    rw [join_else r.free e a b (by rw [r.last];exact b)]
    exact (h.resolve_left a).resolve_left b
  | cons x l ih =>
    have e := (show x ∈ A.adj s ∧ M.link (M.p x) t l from r.chain).1
    have n : x ≠ s := fun a => A.free s (a ▸ e)
    rw [applyPath]
    apply ih (tail r)
    by_cases a : i=M.p x
    · exact .inl a
    by_cases b : i=t
    · exact .inr (.inl b)
    right;right
    by_cases c : i=s
    · subst i; rw [join_start];exact n
    by_cases d : i=x
    · subst i; rw [join_end];exact n.symm
    rw [join_else r.free e c d a]
    exact (h.resolve_left c).resolve_left b

variable [Fintype I]

def paired (M : Matching A) : Finset I := univ.filter fun i => M.p i ≠ i

theorem paired_iff : i ∈ M.paired ↔ M.p i ≠ i := by simp [paired]

theorem more (r : M.Route s t l) : M.paired.card < (M.applyPath s t l r).paired.card := by
  apply card_lt_card
  constructor
  · exact fun i h => paired_iff.mpr (gain r i (.inr (.inr (paired_iff.mp h))))
  intro b
  exact (paired_iff.mp (b (paired_iff.mpr (gain r s (.inl rfl))))) r.free
end Matching

end
end EpsNets3D.Transversals.NetGraph
