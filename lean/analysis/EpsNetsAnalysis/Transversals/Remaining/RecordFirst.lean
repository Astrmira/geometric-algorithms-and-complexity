module

public import EpsNetsAnalysis.Transversals.Remaining.RecordTable

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset IntervalCheck
open scoped Classical
noncomputable section

set_option maxHeartbeats 45000000
set_option maxRecDepth 24000

theorem first6_checked : first6.checked (2^2048) = true := by
  decide +kernel

theorem first7_checked : first7.checked (2^2048) = true := by
  decide +kernel

theorem first8_checked : first8.checked (2^2048) = true := by
  decide +kernel

theorem first9_checked : first9.checked (2^2048) = true := by
  decide +kernel

theorem first10_checked : first10.checked (2^2048) = true := by
  decide +kernel

theorem first11_checked : first11.checked (2^2048) = true := by
  decide +kernel

theorem first12_checked : first12.checked (2^2048) = true := by
  decide +kernel

end
end EpsNets3D.Transversals.Records
