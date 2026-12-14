module

public import EpsNetsAnalysis.Transversals.FiniteScale.Numbers

@[expose] public section

namespace EpsNets3D.Transversals.FiniteScale
noncomputable section
open scoped Classical
open Finset

open FiniteBallTables BridgeWitness

set_option maxHeartbeats 0
set_option maxRecDepth 10000

theorem distantA : farTest setA afterA beforeA 3 = true := by
  decide +kernel

theorem distantB : farTest setB afterB beforeB 6 = true := by
  decide +kernel

theorem middle : triplets setB 6 = true := by
  decide +kernel

theorem remote :
    (List.range 6).all (fun i => afterB.all fun r => r.geo setB i extra) = true := by
  decide +kernel

end
end EpsNets3D.Transversals.FiniteScale
