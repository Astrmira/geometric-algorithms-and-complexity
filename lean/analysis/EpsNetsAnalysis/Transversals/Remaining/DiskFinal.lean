module

public import EpsNetsAnalysis.Transversals.Remaining.DiskScores
public import EpsNetsAnalysis.Transversals.Progress.Rounding

@[expose] public section
namespace EpsNets3D.Transversals.Choice
open Finset Stars
open scoped Classical
noncomputable section

variable {I : Type} [Fintype I] {P : I → ℂ}

def DiskSites.graph (s : DiskSites P) :=
  solve s.model.loyal s.model.pinned (NetGraph.diagramGraph s.model.chart) s.model.respond

-- 给定整套站点即构造一张图，允许其余候选之间有任意距离平局。
theorem DiskSites.approximation (s : DiskSites P) :
    NetGraph.good (hypCost P) s.graph ∧
    ∀ G : NetGraph.Graph I, NetGraph.good (hypCost P) G →
      3*NetGraph.cost s.graph ≤ 5*NetGraph.cost G := s.model.valid

open Real

theorem strictly_better :
    5/3 < 12/(7 + 3*(1-exp (-1))/(9 + 2*(1-exp (-1)))) := by
  have e : exp 1 < 3 := by
    have q := Real.exp_bound_div_one_sub_of_interval (x:=1/6) (by norm_num) (by norm_num)
    have t := pow_le_pow_left₀ (exp_pos _).le q 6
    rw [← exp_nat_mul,show (6:ℕ)*(1/6 : ℝ) = 1 by norm_num] at t
    linarith
  have a : 0 ≤ 1-exp (-1) := by
    linarith [Real.exp_le_one_iff.mpr (by norm_num : (-1:ℝ) ≤ 0)]
  have b : 1-exp (-1) < 2/3 := by
    rw [exp_neg]
    have p := one_div_lt_one_div_of_lt (exp_pos _) e
    rw [one_div (exp 1)] at p
    linarith
  have z : 3*(1-exp (-1))/(9 + 2*(1-exp (-1))) < 1/5 :=
    (div_lt_iff₀ (by linarith)).mpr (by linarith)
  rw [lt_div_iff₀ (by positivity)]
  linarith

end
end EpsNets3D.Transversals.Choice
