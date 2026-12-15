module

public import EpsNetsAnalysis.Transversals.Proof17.MatrixSound

@[expose] public section
namespace EpsNets3D.Transversals.Records.Assign
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

set_option maxRecDepth 16000
set_option maxHeartbeats 2000000

theorem count_matrix : allRows.rows = 186820 := by decide +kernel

/-- 此处只要求每个端点收到至多两条边，尚未施加圆心限制。 -/
theorem count_assignments : Nat.card {f // Admitted f} = 186820 := by
  rw [←Nat.card_congr (Equiv.ofBijective _ bijective), Nat.card_fin, count_matrix]

end
end EpsNets3D.Transversals.Records.Assign
