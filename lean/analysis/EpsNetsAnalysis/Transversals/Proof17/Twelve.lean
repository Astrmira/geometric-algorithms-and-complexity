module

public import EpsNetsAnalysis.Transversals.Proof17.Hulls

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Prob Terminal MeasureTheory
variable {I J : Type} [Fintype I]
  {R : I → J → Prop} {p : Law I} {v : I → Space 3} {V : Finset I} {μ : Measure ℝ}
  {q : ℝ} {f : ℝ → ℝ} {t m n : ℕ}

def slice (R : I → J → Prop) (S : Finset J) (i : I) (j : S) := R i j.val

omit [Fintype I] in
theorem solvable (s : Solvable R) (S : Finset J) : Solvable (slice R S) := fun j => s j.val

/-- 逐项删去测试，最小覆盖数每次至多减少一。 -/
theorem trim (s : Solvable R) (S : Finset J) (l : n ≤ opt (slice R S)) :
    ∃ T : Finset J, opt (slice R T) = n := by
  induction S using Finset.induction_on with
  | empty =>
    have h : Cover (slice R ∅) ∅ := fun j => False.elim (notMem_empty _ j.property)
    exact ⟨∅,le_antisymm (h.opt_le.trans (Nat.zero_le n)) l⟩
  | @insert j S _ ih =>
    by_cases b : n ≤ opt (slice R S)
    · exact ih b
    obtain ⟨A,c,d⟩ := (solvable s S).attains
    obtain ⟨i,h⟩ := s j
    have t : Cover (slice R (insert j S)) (insert i A) := by
      intro k
      rcases mem_insert.mp k.property with u|u
      · exact ⟨i,mem_insert_self ..,show R i k.val by rw [u];exact h⟩
      obtain ⟨a,g,r⟩ := c ⟨k.val,u⟩
      exact ⟨a,mem_insert_of_mem g,r⟩
    have z := t.opt_le.trans (card_insert_le ..)
    exact ⟨_,le_antisymm (by omega) l⟩

theorem few [Fintype J] (s : Spatial R) (a : 0 < q) (b : Rich R p q) (hi : 12 ≤ opt R) :
    q < 61/150 := by
  have h := b.solvable a
  obtain ⟨A,c,d⟩ := (solvable h univ).attains
  have e : Cover R A := fun j => c ⟨j,mem_univ _⟩
  obtain ⟨S,k⟩ := trim h univ (hi.trans (e.opt_le.trans_eq d))
  have w : Spatial (slice R S) := by
    obtain ⟨v,u,y,t⟩ := s
    exact ⟨v,fun j => u j.val,fun j => y j.val,fun i j => t i j.val⟩
  have u := (w.weighted (by omega) a (show Rich (slice R S) p q from fun j => b j.val)).1
  rw [k] at u
  norm_num at u
  linarith

theorem useful_one (R : I → J → Prop) (p : Law I) (m : ℕ) : usefulMass R p m ≤ 1 := by
  apply le_trans _ (sample_const p m 1).le
  exact sample_le p m (fun S => (sum_le_sum_of_subset_of_nonneg
    (subset_univ _) (fun i _ _ => p.nonneg i)).trans_eq p.total)

theorem paid_zero (R : I → J → Prop) (p : Law I) : paid R p 0 = 0 := by
  have k : opt (targets R ∅) = 0 := Nat.eq_zero_of_le_zero (hits_targets (R:=R) ∅).opt_le
  simp [paid,sample,visited,k]

theorem paid_nn (R : I → J → Prop) (p : Law I) (m : ℕ) : 0 ≤ paid R p m :=
  (sample_const p m 0).symm.le.trans (sample_le _ _ (fun _ => Nat.cast_nonneg _))

theorem paid_budget (R : I → J → Prop) (p : Law I) (m : ℕ) : paid R p m ≤ m := by
  induction m with
  | zero => simp [paid_zero]
  | succ m h =>
    rw [Nat.cast_succ]
    exact (paid_step R p m).trans (add_le_add h (useful_one ..))

end
end EpsNets3D.Transversals.Records.Large
