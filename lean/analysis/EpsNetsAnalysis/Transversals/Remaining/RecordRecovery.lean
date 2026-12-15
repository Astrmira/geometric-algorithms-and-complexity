module

public import EpsNetsAnalysis.Transversals.Remaining.RecordSample
public import EpsNetsAnalysis.Transversals.Remaining.RecordApply

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset IntervalCheck
open scoped Classical
noncomputable section

open Prob Nav Terminal

variable {I J : Type} [Fintype I] {p : Law I} {R : I → J → Prop}

variable {q : ℝ}

def Rich (R : I → J → Prop) (p : Law I) (q : ℝ) := ∀ j, q ≤ load R p.mass j

def Complete (R : I → J → Prop) (p : Law I) (q c : ℝ) :=
  ∀ S : Finset I, (opt R:ℝ) ≤ visited R S + c / q * mass R p.mass S

theorem preliminary (a : 0 < q) (b : Rich R p q) : Complete R p q (opt R) := by
  intro S
  have x : 0 ≤ mass R p.mass S := sum_nonneg fun i _ => p.nonneg i
  obtain ⟨A,h,u,_⟩ := attained R S
  by_cases k : ∃ j, missed R S j
  · obtain ⟨j,v⟩ := k
    have r : q ≤ mass R p.mass S := by
      refine (b j).trans (sum_le_sum_of_subset_of_nonneg ?_ (fun i _ _ => p.nonneg i))
      intro i e
      exact mem_filter.mpr ⟨mem_univ _,j,v,(mem_filter.mp e).2⟩
    have e : (opt R:ℝ) ≤ opt R / q * mass R p.mass S := by
      rw [div_mul_eq_mul_div,le_div_iff₀ a]
      exact mul_le_mul_of_nonneg_left r (by positivity)
    exact e.trans (le_add_of_nonneg_left (by positivity))
  · have c : Cover R A := by
      intro j
      exact u j (by_contra fun v => k ⟨j,not_met.mp v⟩)
    exact (show (opt R:ℝ) ≤ visited R S by exact_mod_cast c.opt_le.trans_eq h).trans
      (le_add_of_nonneg_right (by positivity))

def FirstBound (R : I → J → Prop) : Prop :=
  ∀ P : Law I, opt R ≤ 12 → ∀ t : ℝ, 0 < t → Rich R P t → (opt R:ℝ)*t < 49/10

theorem completion (s : Solvable R) (cap : opt R ≤ 12) (a : 0 < q) (b : Rich R p q)
    (fst : ∀ S, FirstBound (subtable R S)) : Complete R p q (49/10) := by
  intro S
  obtain ⟨A,h,_,d⟩ := attained R S
  have z := terminal_cost s cap p.nonneg a b A (fun w nonneg one =>
    fst A ⟨w,nonneg,one⟩)
  rw [h] at z
  exact z.trans (add_le_add_right (mul_le_mul_of_nonneg_left
    (sum_le_sum_of_subset_of_nonneg d (fun i _ _ => p.nonneg i))
    (by positivity)) _)

theorem Complete.recover {c : ℝ} (h : Complete R p q c) (T : ℕ) :
    (opt R:ℝ) ≤ paid R p T + c/q * usefulMass R p T := by
  have e := sample_le p T h
  rw [sample_const,sample_add,sample_scale] at e
  exact e

end
end EpsNets3D.Transversals.Records
