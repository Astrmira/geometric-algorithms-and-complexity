module

public import EpsNetsAnalysis.Transversals.Resolution.Worker
public import EpsNetsAnalysis.Transversals.Resolution.Case9.Shape

@[expose] public section
open Lean Lean.Elab Lean.Elab.Command
open EpsNets3D.Transversals.Resolution
set_option maxHeartbeats 0
set_option maxRecDepth 262144
set_option Elab.async false

run_cmd do liftCoreM <| batch 9 1 0
