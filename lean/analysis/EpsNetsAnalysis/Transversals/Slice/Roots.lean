module

public import Mathlib.Analysis.Calculus.Deriv.Polynomial
public import Mathlib.Analysis.Calculus.Deriv.MeanValue
public import Mathlib.Algebra.Polynomial.Roots
public import EpsNetsAnalysis.Transversals.Precision.Model

@[expose] public section

namespace EpsNets3D.Transversals.Slice
noncomputable section
open scoped Classical
open Finset

open Polynomial Real Precision
variable {I J : Type} [Fintype I] [DecidableEq I] [Fintype J] [DecidableEq J]
  {b d m n : ℕ} {x y z u v w a r l t : ℝ} {P Q : ℝ[X]}


/-- 根的横坐标自身也占一格。零多项式没有分隔点。 -/
def index (P : ℝ[X]) (x : ℝ) :=
  (P.roots.toFinset.filter (· < x)).card + (P.roots.toFinset.filter (· ≤ x)).card

theorem index_le (P : ℝ[X]) (x : ℝ) : index P x ≤ 2*P.natDegree := by
  have e := P.roots.toFinset_card_le.trans (card_roots' P)
  rw [two_mul]
  exact Nat.add_le_add ((card_filter_le ..).trans e) ((card_filter_le ..).trans e)

theorem index_mono (P : ℝ[X]) : Monotone (index P) := by
  intro x y l
  exact Nat.add_le_add
    (card_le_card (fun _ u => (mem_filter.mpr ⟨(mem_filter.mp u).1,lt_of_lt_of_le (mem_filter.mp u).2 l⟩)))
    (card_le_card (fun _ u => (mem_filter.mpr ⟨(mem_filter.mp u).1,le_trans (mem_filter.mp u).2 l⟩)))

theorem index_lt (p : P ≠ 0) (h : x < y) (v : x ≤ z) (w : z ≤ y) (e : eval z P=0) :
    index P x < index P y := by
  let V := P.roots.toFinset
  have a : z ∈ V := Multiset.mem_toFinset.mpr ((mem_roots p).mpr e)
  have f : V.filter (· < x) ⊆ V.filter (· < y) :=
    fun _ u => (mem_filter.mpr ⟨(mem_filter.mp u).1,(mem_filter.mp u).2.trans h⟩)
  have g : V.filter (· ≤ x) ⊆ V.filter (· ≤ y) :=
    fun _ u => (mem_filter.mpr ⟨(mem_filter.mp u).1,(mem_filter.mp u).2.trans h.le⟩)
  rcases w.eq_or_lt with rfl|w
  · exact Nat.add_lt_add_of_le_of_lt (card_le_card f)
      (card_lt_card ((ssubset_iff_of_subset g).mpr
        ⟨_,mem_filter.mpr ⟨a,le_rfl⟩,fun u => h.not_ge (mem_filter.mp u).2⟩))
  exact Nat.add_lt_add_of_lt_of_le (card_lt_card ((ssubset_iff_of_subset f).mpr
    ⟨_,mem_filter.mpr ⟨a,w⟩,fun u => v.not_gt (mem_filter.mp u).2⟩)) (card_le_card g)

theorem sign_mono (p : P ≠ 0) (h : x < y) (e : index P x=index P y) :
    0 < eval x P ↔ 0 < eval y P := by
  constructor
  · intro l
    by_contra! m
    obtain ⟨z,v,a⟩ := intermediate_value_Icc' h.le P.differentiable.continuous.continuousOn
      (show (0:ℝ) ∈ Set.Icc (eval y P) (eval x P) from ⟨m,l.le⟩)
    exact (index_lt p h v.1 v.2 a).ne e
  intro l
  by_contra! m
  obtain ⟨z,v,a⟩ := intermediate_value_Icc h.le P.differentiable.continuous.continuousOn
    (show (0:ℝ) ∈ Set.Icc (eval x P) (eval y P) from ⟨m,l.le⟩)
  exact (index_lt p h v.1 v.2 a).ne e

theorem sign_same (e : index P x=index P y) : 0 < eval x P ↔ 0 < eval y P := by
  by_cases p : P=0
  · simp [p]
  rcases lt_trichotomy x y with h|rfl|h
  · exact sign_mono p h e
  · rfl
  exact (sign_mono p h e.symm).symm


end
end EpsNets3D.Transversals.Slice
