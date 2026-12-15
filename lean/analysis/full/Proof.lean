import FourColor.FourColorThm
import Maps
import EpsNetsAnalysis.Transversals.Proof17.Halfspaces

namespace EpsNets3D.Transversals.Records.Proved
open Finset Nav FreeSites Large Prob
open scoped Classical

variable {I J : Type} [Fintype I]
  {R : I → J → Prop} {p : Law I} {v : I → Space 3} {q : ℝ}

/-- 用有限简单平面地图的四色定理消去最后的几何输入。 -/
theorem plane : Atlas.Plane4 :=
  Atlas.Port.transport FourColor.RealPlane.four_color_finite

theorem halfspaces (h : Halfspaces R v) (z : 0 < q) (r : Rich R p q) :
    ∃ T : Finset I, Cover R T ∧ T.card = opt R ∧ q * (T.card:ℝ) < 599/100 ∧
      (points v univ = univ → q * (T.card:ℝ) < 744/125) ∧
      (T.card ≤ 12 → q * (T.card:ℝ) < 122/25) :=
  halfspace_bounds plane h z r

theorem disks {y : I → Space 2} (i : Function.Injective y)
    (h : Disks R y) (z : 0 < q) (r : Rich R p q) :
    ∃ T : Finset I, Cover R T ∧ T.card = opt R ∧ q * (T.card:ℝ) < 744/125 :=
  disks_all plane i h z r

end EpsNets3D.Transversals.Records.Proved

#print axioms FourColor.RealPlane.four_color_finite
#print axioms EpsNets3D.Transversals.Records.Atlas.Port.fromPair
#print axioms EpsNets3D.Transversals.Records.Atlas.Port.coords
#print axioms EpsNets3D.Transversals.Records.Atlas.Port.chart
#print axioms EpsNets3D.Transversals.Records.Atlas.Port.opens
#print axioms EpsNets3D.Transversals.Records.Atlas.Port.link
#print axioms EpsNets3D.Transversals.Records.Atlas.Port.contact
#print axioms EpsNets3D.Transversals.Records.Atlas.Port.table
#print axioms EpsNets3D.Transversals.Records.Atlas.Port.section_at
#print axioms EpsNets3D.Transversals.Records.Atlas.Port.simple
#print axioms EpsNets3D.Transversals.Records.Atlas.Port.side
#print axioms EpsNets3D.Transversals.Records.Atlas.Port.transport
#print axioms EpsNets3D.Transversals.Records.Proved.plane
#print axioms EpsNets3D.Transversals.Records.Proved.halfspaces
#print axioms EpsNets3D.Transversals.Records.Proved.disks
#check EpsNets3D.Transversals.Records.Proved.halfspaces
#check EpsNets3D.Transversals.Records.Proved.disks
