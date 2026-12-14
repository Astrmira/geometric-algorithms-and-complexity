module

public import EpsNetsAnalysis.Transversals.Remaining.RecordTable

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset IntervalCheck
open scoped Classical
noncomputable section

set_option maxHeartbeats 45000000
set_option maxRecDepth 24000

theorem second6_checked : second6.checked (2^2048) = true := by
  decide +kernel

theorem second7_checked : second7.checked (2^2048) = true := by
  decide +kernel

theorem second8_checked : second8.checked (2^2048) = true := by
  decide +kernel

theorem second9_checked : second9.checked (2^2048) = true := by
  decide +kernel

theorem second10_checked : second10.checked (2^2048) = true := by
  decide +kernel

theorem second11_checked : second11.checked (2^2048) = true := by
  decide +kernel

end
end EpsNets3D.Transversals.Records
