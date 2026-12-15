module

public import EpsNetsAnalysis.Transversals.Roster.Data

@[expose] public section

namespace EpsNets3D.Transversals.Roster
noncomputable section
open scoped Classical
open Finset FiniteBallTables

def slack (p : IntPt3) (b : ScaledBall3) (yes : Bool) : ℤ :=
  let x := b.1*p.1-b.2.1
  let y := b.1*p.2.1-b.2.2.1
  let z := b.1*p.2.2-b.2.2.2.1
  let v := b.2.2.2.2-(x^2+y^2+z^2)
  10000*(if yes then v else -v) - 200*98*b.1*(|x|+|y|+|z|) - 3*(98*b.1)^2

set_option maxRecDepth 8192
set_option maxHeartbeats 5200000

/-- 三个坐标分别移动不超过百分之九十八时的整数余量。 -/
theorem margins : ∀ i j, 0 < (ball i j).1 → ∀ a,
    15493149548796000000000 ≤ slack (site a) (ball i j) (decide (hit i j a)) := by
  decide +kernel

def Can (P : Fin 21 → ℝ × ℝ × ℝ) (i j : Fin 7) :=
  ∃ B : ContinuousBall3 ℝ, ∀ a, B.contains (P a) ↔ hit i j a

theorem good (i j : Fin 7) (d : 0 < (ball i j).1) :
    Can (embed ∘ site) i j := by
  refine ⟨scaledToContinuousBall _ d (valid i j d), fun a => ?_⟩
  exact (scaledToContinuousBall_iff (F:=ℝ) _ d (valid i j d) (site a)).trans
    (encounters i j d a)

end
end EpsNets3D.Transversals.Roster
