module

public import EpsNetsAnalysis.Transversals.Slice.Roots

@[expose] public section

namespace EpsNets3D.Transversals.CurveOrder
noncomputable section
open scoped Classical
open Finset

open Polynomial
variable {I J : Type} {b d k l n s : ℕ} {P Q R T : ℝ[X]}
  {x y z a c u v w : ℝ}


/-- 在闭区间上连续严格递增的函数，其像上的连续选择可用紧性得到。 -/
theorem select {f g : ℝ → ℝ} (a : x ≤ y) (p : Continuous f)
    (m : StrictMonoOn f (Set.Icc x y)) (q : Continuous g)
    (s : ∀ t ∈ Set.Icc u v,g t ∈ Set.Icc (f x) (f y)) :
    ∃ r : ℝ → ℝ,ContinuousOn r (Set.Icc u v) ∧
      ∀ t ∈ Set.Icc u v,r t ∈ Set.Icc x y ∧ f (r t)=g t := by
  let T := Set.Icc x y
  let F : T → ℝ := fun z => f z.val
  have j : Function.Injective F := fun z w e => Subtype.ext (m.injOn z.property w.property e)
  have ct : Continuous F := p.comp continuous_subtype_val
  have e := (ct.isClosedEmbedding j).isEmbedding
  have h (t) (b : t ∈ Set.Icc u v) : ∃ z : T, F z=g t := by
    obtain ⟨z,c,d⟩ := intermediate_value_Icc a p.continuousOn (s t b)
    exact ⟨⟨z,c⟩,d⟩
  let : Nonempty T := ⟨⟨x,le_rfl,a⟩⟩
  choose! r l using h
  have w : ContinuousOn r (Set.Icc u v) :=
    e.continuousOn_iff.mpr (q.continuousOn.congr (fun _ b => l _ b))
  exact ⟨fun t => (r t).val,continuous_subtype_val.comp_continuousOn w,
    fun t b => ⟨(r t).property,l t b⟩⟩

end
end EpsNets3D.Transversals.CurveOrder
