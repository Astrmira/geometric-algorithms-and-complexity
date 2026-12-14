module

public import EpsNetsAnalysis.Transversals.Remaining.RecordTable

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset IntervalCheck
open scoped Classical
noncomputable section

set_option maxHeartbeats 45000000
set_option maxRecDepth 24000

theorem second12_checked : second12.checked (2^2048) = true := by
  decide +kernel

end
end EpsNets3D.Transversals.Records
