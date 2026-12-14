module

public import EpsNetsAnalysis.Transversals.Remaining.Reduction
public import EpsNetsAnalysis.Transversals.Remaining.BothCover
public import EpsNetsAnalysis.Transversals.Remaining.OneCover

@[expose] public section
namespace EpsNets3D.Transversals.GreedyCap
open Nav Cube Finset
noncomputable section

/-- 两个方向图排除分别给出五个和六个后续目标的局部上界。 -/
theorem local_cap : Cube.LocalCap := reduce Mutual.limit Single.limit

variable {I : Type} [Fintype I] {x : I → V}

theorem exists_run (ok : Valid x) : ∃ G, Run x G := by
  obtain ⟨G,_,a,b⟩ := Nav.greedy (A := Eucl x) (fun i => edge_self (ok i))
    (fun i => ‖x i‖) univ
  exact ⟨G,fun j => a j (mem_univ _),b⟩

theorem upper_bound (ok : Valid x) (G : Finset I) (run : Run x G) :
    (G.card : ℝ) ≤ 6*lp (Eucl x) ∧ G.card ≤ 6*opt (Eucl x) :=
  greedy_bound ok run local_cap

/-- 相同的取整过程同时达到两个最坏比值，且七点样本的取值不依赖平局顺序。 -/
theorem sharp :
    (∀ (J : Type) [Fintype J] (y : J → V), Valid y →
        (∃ G, Run y G) ∧
        ∀ G, Run y G → (G.card : ℝ) ≤ 6*lp (Eucl y) ∧ G.card ≤ 6*opt (Eucl y)) ∧
    Valid Six.pts ∧ Function.Injective Six.pts ∧
    opt (Eucl Six.pts) = 1 ∧ lp (Eucl Six.pts) = 1 ∧
    (∃ G, Run Six.pts G) ∧ ∀ G, Run Six.pts G → G.card = 6 :=
  ⟨fun _ _ _ ok => ⟨exists_run ok,upper_bound ok⟩,Six.geometry.1,Six.geometry.2,Six.sharp⟩

end
end EpsNets3D.Transversals.GreedyCap
