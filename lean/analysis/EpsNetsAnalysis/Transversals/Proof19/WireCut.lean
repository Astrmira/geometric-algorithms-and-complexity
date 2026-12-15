module

public import EpsNetsAnalysis.Transversals.Proof19.ResidualMeaning

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Cut
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open EpsNets3D.Transversals.Lattice NetGraph

def corridor : List Pt :=
  ((List.range 11).flatMap fun i =>
    let x := 100*((i:ℤ)-1)
    ((List.range 5).map fun j => (x,100*(j:ℤ))).filter fun p =>
      !(p.2 == 200 && 100 ≤ p.1 && p.1 ≤ 700)) ++
    ((List.range 6).map fun i => (150+100*(i:ℤ),265))

def left : Pt := (300,100)
def tooth : Pt := (350,265)
def far : Pt := (450,265)

theorem corridor_size : corridor.length = 54 := by decide +kernel

set_option maxHeartbeats 2000000 in
theorem forward : live corridor left tooth := by
  unfold live optional improves
  decide +kernel

set_option maxHeartbeats 2000000 in
theorem backward : live corridor tooth left := by
  unfold live optional improves
  decide +kernel

set_option maxHeartbeats 2000000 in
theorem long_back : live corridor far left := by
  unfold live optional improves
  decide +kernel

end
end EpsNets3D.Transversals.Hard.Cut
