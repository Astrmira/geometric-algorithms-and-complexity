module

public import EpsNetsAnalysis.Transversals.Pairs.Reciprocal

@[expose] public section

namespace EpsNets3D.Transversals.Pairs
noncomputable section
open scoped Classical
open Finset

variable {P : Finset E} {a b x y z c u : E}

open Filter Topology

theorem promote (c : E) (h : x ≠ y) (l : 0 ≤ gap x y c) :
    ∀ᶠ t : ℝ in 𝓝[>] 0, 0 < gap x y (along c x t) := by
  rcases l.eq_or_lt with e|e
  · filter_upwards [eventually_mem_nhdsWithin] with t ht
    rw [gap_along, ← e, mul_zero, zero_add]
    exact mul_pos ht (pos_iff.mpr (by rw [dist_self];exact dist_pos.mpr h))
  exact strict_at e _

theorem edge_of_two (i : x ∈ P) (j : b ∈ P)
    (h : ∀ z ∈ Outside P x b, 0 < gap x z c ∧ 0 < gap b z c) :
    Exact P {x,b} := by
  obtain ⟨_,e,f⟩ := tied _ (fun _ r => (outside.mp r).2) h
  exact of_tie i j e f

/-- 真正的三点迹中，每个点都能和另一个点构成完整样本上的二点迹。 -/
theorem connected (xb : x ≠ b) (xa : x ≠ a) (ab : a ≠ b)
    (s : Exact P {x,b,a}) : Exact P {x,b} ∨ Exact P {x,a} := by
  have i : x ∈ P := s.1 (by simp)
  have j : b ∈ P := s.1 (by simp)
  have k : a ∈ P := s.1 (by simp)
  obtain ⟨w,e,g⟩ := witness (completion_iff.mpr
    ⟨outside.mpr ⟨k,xa.symm,ab⟩,s⟩)
  let F := (Outside P x b).erase a
  have p : ∀ᶠ t : ℝ in 𝓝[>] 0, ∀ z ∈ F, 0 < gap b z (along w x t) := by
    rw [eventually_all_finset]
    intro z l
    obtain ⟨n,r⟩ := mem_erase.mp l
    exact strict_at (by rw [trans b x z,flip x b,e,neg_zero,zero_add];exact g z r n) _
  obtain ⟨t,tb,q⟩ := ((promote w xb e.ge).and p).exists
  let c := along w x t
  have o (z) (l : z ∈ F) : 0 < gap x z c := by
    rw [trans x b z]
    exact add_pos tb (q z l)
  by_cases h : 0 < gap a b c
  · right
    refine edge_of_two (c:=c) i k (fun z l => ?_)
    by_cases d : z = b
    · exact d.symm ▸ (show 0 < gap x b c ∧ 0 < gap a b c from ⟨tb,h⟩)
    obtain ⟨hz,n,r⟩ := outside.mp l
    have m : z ∈ F := mem_erase.mpr ⟨r,outside.mpr ⟨hz,n,d⟩⟩
    exact ⟨o z m,by rw [trans a b z];exact add_pos h (q z m)⟩
  left
  have ba : 0 ≤ gap b a c := by rw [flip];linarith
  have v : ∀ᶠ r : ℝ in 𝓝[>] 0, ∀ z ∈ Outside P x b,
      0 < gap x z (along c b r) ∧ 0 < gap b z (along c b r) := by
    rw [eventually_all_finset]
    intro z l
    by_cases d : z = a
    · subst z
      exact (strict_at (by rw [trans x b a];exact add_pos_of_pos_of_nonneg tb ba) b).and
        (promote c ab.symm ba)
    have m : z ∈ F := mem_erase.mpr ⟨d,l⟩
    exact (strict_at (o z m) b).and (strict_at (q _ m) b)
  obtain ⟨_,g⟩ := v.exists
  exact edge_of_two i j g

end
end EpsNets3D.Transversals.Pairs
