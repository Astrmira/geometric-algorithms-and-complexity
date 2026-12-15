module

public import EpsNetsAnalysis.Transversals.Shared.Stars

@[expose] public section

namespace EpsNets3D.Transversals.Shared
noncomputable section
open scoped Classical
open Finset

open Prob Nav Shallow Real

variable {I V J Ω : Type} [DecidableEq I] [Fintype I] [Fintype V] [Fintype J] [DecidableEq Ω] [Fintype Ω]
  {d m : ℕ} {t K F p : ℝ} {R : I → J → Prop} {w : I → ℝ} {row : J → V} {A : V → Finset I}


def hit (f : Ω → Finset I) (i : I) (x : Ω) : ℝ := if i ∈ f x then 1 else 0
def free (f : Ω → Finset I) (S : Finset I) (x : Ω) := Disjoint (f x) S

omit [DecidableEq Ω] [Fintype I] in
theorem available (f : Ω → Finset I) (P : Law Ω) (S : Finset I) :
    1 ≤ P.pr (free f S) + ∑ i ∈ S, P.avg (hit f i) := by
  rw [Law.pr,← Law.avg_sum,← Law.avg_add]
  refine (P.avg_const 1).symm.le.trans (P.avg_le ?_)
  intro x
  have l (i : I) (_ : i ∈ S) : 0 ≤ hit f i x := by unfold hit;split <;> norm_num
  by_cases e : free f S x
  · rw [ite_eq_left e]
    exact le_add_of_nonneg_right (sum_nonneg l)
  obtain ⟨i,g,m⟩ := not_disjoint_iff.mp e
  rw [ite_eq_right e,zero_add]
  exact (show hit f i x = 1 by simp [hit,g]).symm.le.trans (single_le_sum l m)

def extend (f : Ω → Finset I) (S : Finset I) (i : I) (x : Ω × Bool) : Finset I :=
  if free f S x.1 ∧ x.2 = true then insert i (f x.1) else f x.1

omit [DecidableEq Ω] [Fintype I] in
theorem keep (P : Law Ω) (f : Ω → Finset I) (S : Finset I) {i j : I}
    (e : j ≠ i) (u : 0 ≤ p ∧ p ≤ 1) :
    (P.both (bern p u)).avg (hit (extend f S i) j) = P.avg (hit f j) := by
  rw [← P.avg_fst (bern p u) (hit f j)]
  congr 1
  funext x
  unfold hit extend
  split <;> simp [e]

omit [DecidableEq Ω] [Fintype I] in
theorem extra (P : Law Ω) (f : Ω → Finset I) (S : Finset I) {i : I}
    (e : i ∈ S) (u : 0 ≤ p ∧ p ≤ 1) :
    (P.both (bern p u)).avg (hit (extend f S i) i) =
      P.avg (hit f i)+p*P.pr (free f S) := by
  rw [Law.both_avg,Law.pr,← Law.avg_mul,← Law.avg_add]
  congr 1
  funext x
  rw [bern_avg]
  by_cases b : free f S x
  · have k : i ∉ f x := fun g => disjoint_left.mp b g e
    simp [hit,extend,b,k]
  simp only [hit,extend,b,false_and,ite_false]
  ring

omit [DecidableEq Ω] [Fintype Ω] [Fintype I] in
theorem allowed (f : Ω → Finset I) (h : ∀ x, Compatible A (f x)) (i : I) (x : Ω × Bool) :
    Compatible A (extend f (conflicts A i) i x) := by
  unfold extend
  split
  · rename_i e
    exact (h x.1).insert e.1
  exact h _

end
end EpsNets3D.Transversals.Shared
