module

public import EpsNetsAnalysis.Transversals.Radicals.Quadratic

@[expose] public section

namespace EpsNets3D.Transversals.Radicals
noncomputable section
open scoped Classical
open Finset

open Polynomial
variable {I J : Type} {K L : Subfield ℝ} {x y c r : ℝ}


/-- 每个根的平方在基域中，任何非空子积都不在基域中。 -/
structure Free (K : Subfield ℝ) (u : I → ℝ) (S : Finset I) : Prop where
  sq : ∀ i ∈ S,u i ^ 2 ∈ K
  avoid : ∀ T ⊆ S,T.Nonempty → (∏ i ∈ T,u i) ∉ K

variable {u : I → ℝ} {S T : Finset I} {i : I}

theorem Free.single (p : Free K u S) (e : i ∈ S) : u i ∉ K := by
  simpa using p.avoid {i} (singleton_subset_iff.mpr e) (singleton_nonempty _)

theorem Free.adjoin (p : Free K u S) (e : i ∈ S) :
    Free (quad K (u i) (p.sq i e) (p.single e)) u (S.erase i) := by
  have a := (pair (p.sq i e) (p.single e)).1
  refine ⟨fun j t => a (p.sq j (mem_of_mem_erase t)),?_⟩
  intro T h n m
  have f := Subset.trans h (erase_subset _ _)
  have g : (∏ j ∈ T,u j)^2 ∈ K := by
    rw [← Finset.prod_pow]
    exact K.prod_mem (fun j t => p.sq j (f t))
  rcases square (p.sq i e) (p.single e) m g with l|d
  · exact p.avoid T f n l
  apply p.avoid (insert i T) (insert_subset_iff.mpr ⟨e,f⟩) (insert_nonempty _ _)
  rwa [prod_insert (show i ∉ T from fun t => notMem_erase i S (h t))]

/-- 可以保留所有其他根而排除指定的一个根。 -/
theorem Free.exclusion (p : Free K u S) (e : i ∈ S) :
    ∃ L : Subfield ℝ,K ≤ L ∧ u i ∉ L ∧ ∀ j ∈ S,j ≠ i → u j ∈ L := by
  induction S using Finset.strongInductionOn generalizing K with
  | _ S ih =>
    by_cases f : ∃ j ∈ S,j ≠ i
    · obtain ⟨j,t,d⟩ := f
      obtain ⟨L,a,b,c⟩ := ih (S.erase j) (erase_ssubset t) (p.adjoin t)
        (mem_erase.mpr ⟨d.symm,e⟩)
      obtain ⟨l,m⟩ := pair (p.sq j t) (p.single t)
      refine ⟨L,le_trans l a,b,?_⟩
      intro k x y
      by_cases z : k=j
      · exact z.symm ▸ a m
      exact c k (mem_erase.mpr ⟨z,x⟩) y
    exact ⟨K,le_rfl,p.single e,fun j t d => False.elim (f ⟨j,t,d⟩)⟩

end
end EpsNets3D.Transversals.Radicals
