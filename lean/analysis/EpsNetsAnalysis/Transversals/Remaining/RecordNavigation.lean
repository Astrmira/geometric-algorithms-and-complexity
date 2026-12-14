module

public import EpsNetsAnalysis.Transversals.Remaining.KissBound
public import EpsNetsAnalysis.Transversals.Remaining.RecordConclusion

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset IntervalCheck
open scoped Classical
noncomputable section

open Nav Terminal

/-- 在欧氏数据上直接应用两轮费用界。十二点上界由方向的多项式证书推出。 -/
theorem navigation {I : Type} [Fintype I] [Nonempty I] {v : I → Space 3} (ok : Valid v)
    (draws : Sampling (Eucl v) true)
    (res : ∀ S, Sampling (subtable (Eucl v) S) false) :
    gap (Eucl v) < 122/25 :=
  (spatial_eucl ok).upper (Kissing.small_budget ok) ok.solvable draws res

theorem navigation_all
    (h : ∀ {I J : Type} [Fintype I] [Fintype J] (R : I → J → Prop),
      Spatial R → ∀ z, Sampling R z) :
    ∀ {I : Type} [Fintype I] [Nonempty I] {v : I → Space 3}, Valid v → gap (Eucl v) < 122/25 :=
  fun ok => navigation ok (h _ (spatial_eucl ok) _)
    (fun S => h _ ((spatial_eucl ok).residual S) _)

end
end EpsNets3D.Transversals.Records
