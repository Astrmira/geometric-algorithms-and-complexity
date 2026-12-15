module

public import EpsNetsAnalysis.Transversals.Pairs.Bisector

@[expose] public section

namespace EpsNets3D.Transversals.Pairs
noncomputable section
open scoped Classical
open Finset

variable {P A F : Finset E} {a b x y z c d u v : E} {r t : ℝ}

open Filter Topology

theorem cap (s : A ⊆ P) (h : A.Nonempty) (k : ∀ x ∈ A, 0 ≤ gap x b c)
    (l : ∀ z ∈ P, z ∉ A → 0 < gap b z c) : Exact P A := by
  refine of_separate s h (c:=c) ?_
  intro x i z j v
  rw [trans x b z]
  exact add_pos_of_nonneg_of_pos (k x i) (l z j v)

/-- 同距处沿着背离被删点的方向移动，严格保持所有外点。 -/
theorem drop_contact (s : A ⊆ P) (h : A.Nonempty) (e : b ∉ A)
    (k : ∀ x ∈ A, 0 ≤ gap x b c)
    (l : ∀ z ∈ P, z ∉ A → z ≠ b → 0 < gap b z c) : Exact P A := by
  have q : ∀ᶠ t : ℝ in 𝓝[>] 0, ∀ z ∈ P \ insert b A, 0 < gap b z (along c b (-t)) := by
    rw [eventually_all_finset]
    intro z v
    obtain ⟨i,w⟩ := mem_sdiff.mp v
    simp only [mem_insert,not_or] at w
    have p : ContinuousAt (fun t : ℝ => (1 - -t)*gap b z c + -t*gap b z b) 0 := by fun_prop
    have d := p.continuousWithinAt (s:=Set.Ioi 0)
    have f : 0 < (1 - -(0:ℝ))*gap b z c + -(0:ℝ)*gap b z b := by simpa using l z i w.2 w.1
    simpa only [gap_along] using d.eventually (lt_mem_nhds f)
  obtain ⟨t,m,u⟩ := (eventually_mem_nhdsWithin.and q).exists
  change 0 < t at m
  refine of_separate s h (c:=along c b (-t)) ?_
  intro x i z j v
  have g : 0 < gap x b (along c b (-t)) := by
    rw [gap_along]
    have diff : b ≠ x := fun r => e (r.symm ▸ i)
    have o : gap x b b < 0 := by
      rw [flip]
      exact neg_lt_zero.mpr (pos_iff.mpr (by rw [dist_self]; exact dist_pos.mpr diff))
    exact add_pos_of_nonneg_of_pos (mul_nonneg (by linarith) (k x i))
      (mul_pos_of_neg_of_neg (neg_neg_of_pos m) o)
  by_cases a : z = b
  · exact a.symm ▸ g
  rw [trans x b z]
  exact add_pos g (u z (by simp [j,a,v]))

end
end EpsNets3D.Transversals.Pairs
