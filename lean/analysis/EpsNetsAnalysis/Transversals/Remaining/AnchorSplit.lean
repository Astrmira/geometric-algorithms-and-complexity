module

public import EpsNetsAnalysis.Transversals.FiniteLaw.Joint
public import EpsNetsAnalysis.Transversals.Remaining.AnchorChoice

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset Prob Nav Terminal FreeSites Filter Topology
open scoped Classical
noncomputable section

open scoped RealInnerProductSpace
variable {I A B : Type} {D : Trial I} {S T : Finset I} {u : E}

variable {t k : ℕ}

theorem sep_trial [Fintype I] (p : Law I) (w : I → E) (q : ℝ) (h : 0 < t)
    (x : Fin t → I) (y : Fin (k+1) → I) (i : Fin (k+1)) :
    Separates (w ∘ x) (w ∘ y) ↔
    (setupTrial w p q h x (y i)).runs (support (y ∘ i.succAbove)) := by
  rw [Trial.by_score]
  constructor
  · rintro ⟨a,r⟩
    refine ⟨a,fun j (e : j ∈ support x) => ?_,fun b f j (e : j ∈ support x) => ?_⟩
    · obtain ⟨l,rfl⟩ := seen.mp e
      exact r l i
    obtain ⟨l,rfl⟩ := seen.mp e
    obtain ⟨c,rfl⟩ := seen.mp f
    exact r l (i.succAbove c)
  rintro ⟨a,r,u⟩
  refine ⟨a,fun l j => ?_⟩
  by_cases e : j = i
  · subst j
    exact r _ (seen.mpr ⟨l,rfl⟩)
  exact u (y j) (survives.mpr ⟨j,e,rfl⟩) _ (seen.mpr ⟨l,rfl⟩)

def trials [Fintype I] (w : I → E) (p : Law I) (q : ℝ) (h : 0 < t)
    (f : Trial I → ℝ) :=
  (iid p (Fin t)).avg fun x => p.avg fun i => f (setupTrial w p q h x i)

theorem separation_mean [Fintype I] (p : Law I) (w : I → E) (q : ℝ) (h : 0 < t) (k : ℕ) :
    separation p w t (k+1) = trials w p q h (fun D =>
      (iid p (Fin k)).avg (fun y => flag (D.runs (support y)))) := by
  unfold separation trials
  rw [Law.avg_swap]
  apply congrArg (iid p (Fin t)).avg
  funext x
  let F (i : I) (y : Fin k → I) := flag ((setupTrial w p q h x i).runs (support y))
  let z : Fin (k+1) := 0
  change _ = p.avg (fun i => (draws p k).avg (F i))
  rw [Law.avg_swap,← marginal p z F]
  exact congrArg (draws p (k+1)).avg (funext fun y => congrArg flag (propext (sep_trial p w q h x y z)))

end
end EpsNets3D.Transversals.Records
