module

public import EpsNetsAnalysis.Transversals.Halfplane.Upper
public import Mathlib.Analysis.Normed.Module.FiniteDimension
public import Mathlib.Analysis.Convex.Topology
public import Mathlib.Analysis.LocallyConvex.Separation

@[expose] public section

namespace EpsNets3D.Transversals.Energy
noncomputable section
open scoped Classical
open Finset

open Nav Module
variable {H I J : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  {A B P : Finset H} {u v q x : H} {R r : ℝ}

variable [Fintype I]

def pureVec (i : I) (r : ℝ) : I → ℝ := fun j => if j=i then r else 0

theorem linear_eval (f : StrongDual ℝ (I → ℝ)) (p : I → ℝ) :
    f p = ∑ i,p i * f (pureVec i 1) := by
  have e : ∑ i,p i • pureVec i 1 = p := by
    ext i
    simp [pureVec]
  calc
    _ = f (∑ i,p i • pureVec i 1) := congrArg f e.symm
    _ = _ := by rw [map_sum];simp only [map_smul,smul_eq_mul]

theorem diagonal (F : I → I → ℝ) (d : 0 ≤ r)
    (s : ∀ i, ∑ j,F i j = r) (g : ∀ i j, j ≠ i → F i j ≤ 0) (i : I) :
    pureVec i r ∈ convexHull ℝ (Set.range F) := by
  by_contra n
  obtain ⟨f,b,e,t⟩ := geometric_hahn_banach_closed_point
    (convex_convexHull ℝ _) ((Set.finite_range F).isCompact_convexHull ℝ).isClosed n
  let c := fun k => f (pureVec k 1)
  obtain ⟨k,_,m⟩ := exists_max_image univ c ⟨i,mem_univ i⟩
  have u : r*c k ≤ f (F k) := by
    rw [linear_eval,←s k,sum_mul]
    refine sum_le_sum fun j _ => ?_
    by_cases l : j=k
    · subst j;exact le_rfl
    exact mul_le_mul_of_nonpos_left (m _ (mem_univ j)) (g k j l)
  have l : f (pureVec i r) = r*c i := by
    rw [linear_eval]
    simp [pureVec,c]
  have w := e (F k) (subset_convexHull ℝ _ (Set.mem_range_self k))
  exact (w.trans t).not_ge (l.le.trans ((mul_le_mul_of_nonneg_left (m _ (mem_univ i)) d).trans u))

end
end EpsNets3D.Transversals.Energy
