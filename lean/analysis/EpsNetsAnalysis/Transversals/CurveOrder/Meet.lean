module

public import EpsNetsAnalysis.Transversals.CurveOrder.Select

@[expose] public section

namespace EpsNets3D.Transversals.CurveOrder
noncomputable section
open scoped Classical
open Finset

open Polynomial
variable {I J : Type} {b d k l n s : ℕ} {P Q R T : ℝ[X]}
  {x y z a c u v w : ℝ}


/-- 在一对相反的严格命中之间，先沿第二条边界连续选择，再对第一式用介值定理。 -/
theorem meet (a : x ≤ y) (e : v ≤ u)
    (q : MonotoneOn (fun t => Q.eval t) (Set.Icc v u))
    (r : MonotoneOn (fun t => R.eval t) (Set.Icc x y))
    (g : StrictMonoOn (fun t => T.eval t) (Set.Icc v u))
    (h₀ : P.eval x+Q.eval u < 0) (h₁ : 0 < P.eval y+Q.eval v)
    (b₀ : 0 < R.eval x+T.eval u) (b₁ : R.eval y+T.eval v < 0) :
    ∃ z ∈ Set.Ioo x y,∃ w,P.eval z+Q.eval w=0 ∧ R.eval z+T.eval w=0 := by
  have X : x ∈ Set.Icc x y := ⟨le_rfl,a⟩
  have Y : y ∈ Set.Icc x y := ⟨a,le_rfl⟩
  have U : u ∈ Set.Icc v u := ⟨e,le_rfl⟩
  have V : v ∈ Set.Icc v u := ⟨le_rfl,e⟩
  have h (t : ℝ) (m : t ∈ Set.Icc x y) :
      -R.eval t ∈ Set.Icc (T.eval v) (T.eval u) := by
    constructor
    · linarith only [b₁,show R.eval t ≤ R.eval y from r m Y m.2]
    linarith only [b₀,show R.eval x ≤ R.eval t from r X m m.1]
  obtain ⟨f,c,d⟩ := select e T.differentiable.continuous g R.differentiable.continuous.neg h
  let A := fun t => P.eval t+Q.eval (f t)
  have l : ContinuousOn A (Set.Icc x y) :=
    P.differentiable.continuous.continuousOn.add
      (Q.differentiable.continuous.comp_continuousOn c)
  have s : A x < 0 := lt_of_le_of_lt (add_le_add_right
    (q (d x X).1 U (d x X).1.2) _) h₀
  have t : 0 < A y := lt_of_lt_of_le h₁ (add_le_add_right
    (q V (d y Y).1 (d y Y).1.1) _)
  obtain ⟨z,m,b⟩ := intermediate_value_Icc a l (show 0 ∈ Set.Icc (A x) (A y) from ⟨s.le,t.le⟩)
  refine ⟨z,⟨m.1.lt_of_ne ?_,m.2.lt_of_ne ?_⟩,f z,b,?_⟩
  · rintro rfl;exact s.ne b
  · rintro rfl;exact t.ne b.symm
  rw [(d z m).2,Pi.neg_apply,add_neg_cancel]

end
end EpsNets3D.Transversals.CurveOrder
