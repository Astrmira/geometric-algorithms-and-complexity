module

public import EpsNetsAnalysis.Transversals.Resolution.Case6.Step43
public import EpsNetsAnalysis.Transversals.Resolution.Case6.Step44
public import EpsNetsAnalysis.Transversals.Resolution.Case6.Step42

@[expose] public section
open Lean Lean.Elab Lean.Elab.Command
open EpsNets3D.Transversals.Resolution
set_option maxHeartbeats 0
set_option maxRecDepth 262144
set_option Elab.async false

run_cmd do liftCoreM <| assemble 6
