module

public import EpsNetsAnalysis.Transversals.Remaining.RecordEstimate

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset IntervalCheck
open scoped Classical
noncomputable section

variable {p : Plan}

theorem total_append {ι : Type} (L R : List ι) (f : ι → ℝ) :
    total (L ++ R) f = total L f + total R f := by simp [total]

theorem total_congr {ι : Type} (L : List ι) {f g : ι → ℝ}
    (h : ∀ i ∈ L, f i = g i) : total L f = total L g := by
  unfold total
  rw [List.map_congr_left h]

theorem Plan.seq (ok : p.legal = true) :
    p.times = (p.m-1) :: (List.range' p.m (p.T-p.m) ++ [p.T]) := by
  obtain ⟨_,_,lo,hi,_⟩ := (Plan.parts ok).1
  rw [times,show p.T+2-p.m = p.T-p.m+1+1 by omega,List.range'_succ,
    show p.m - 1 + 1 = p.m by omega,List.range'_concat,one_mul,
    show p.m+(p.T-p.m) = p.T by omega]

theorem Plan.sum_cost (ok : p.legal = true) (U : ℕ → ℝ) :
    total p.times (fun t => p.cost t * U t) =
      p.m / (4:ℝ)*U (p.m-1) + total (List.range' p.m (p.T-p.m)) U + p.tail / p.q * U p.T := by
  obtain ⟨_,_,lo,hi,_⟩ := (Plan.parts ok).1
  have mid : total (List.range' p.m (p.T-p.m)) (fun t => p.cost t*U t) =
      total (List.range' p.m (p.T-p.m)) U := by
    apply total_congr
    intro t v
    obtain ⟨i,h,e⟩ := List.mem_range'.mp v
    simp [cost,show t ≠ p.m-1 by omega,show t ≠ p.T by omega]
  rw [Plan.seq ok]
  change p.cost (p.m-1) * U (p.m-1) +
    total (List.range' p.m (p.T-p.m) ++ [p.T]) (fun t => p.cost t*U t) = _
  rw [total_append,mid,← add_assoc]
  simp [total,cost,show p.T ≠ p.m-1 by omega]

end
end EpsNets3D.Transversals.Records
