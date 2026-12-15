module

public import EpsNetsAnalysis.Transversals.Proof17.Panels

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

def startL : ℝ := 32/5
def splitL : ℝ := 38/5

def row0 : List (ℕ × ℕ) := [(25,393),(26,874),(27,1259),(28,1565),(29,1808),(30,2000),(31,2101)]
def f0 := panel 10000 row0

theorem window0 :
    Window (24/40) (32/40) f0 ∧ zeroth f0 1 ≤ 366/100 := by
  have e := window_of 10000 (L:=row0) (lo:=24) (hi:=32) (A:=366/100) (by unfold Valid;decide)
    (by decide) (by norm_num [row0,price]) (by norm_num [row0,price])
  simpa only [Nat.cast_ofNat,f0] using e

def row1 : List (ℕ × ℕ) := [(31,75),(32,4262),(33,4374),(34,1290)]
def f1 := panel 10001 row1

theorem window1 :
    Window (30/40) (35/40) f1 ∧ zeroth f1 1 ≤ 553/100 := by
  have e := window_of 10001 (L:=row1) (lo:=30) (hi:=35) (A:=553/100) (by unfold Valid;decide)
    (by decide) (by norm_num [row1,price]) (by norm_num [row1,price])
  simpa only [Nat.cast_ofNat,f1] using e

def row2 : List (ℕ × ℕ) := [(34,4133),(35,5867)]
def f2 := panel 10000 row2

theorem window2 :
    Window (33/40) (36/40) f2 ∧ zeroth f2 1 ≤ 746/100 := by
  have e := window_of 10000 (L:=row2) (lo:=33) (hi:=36) (A:=746/100) (by unfold Valid;decide)
    (by decide) (by norm_num [row2,price]) (by norm_num [row2,price])
  simpa only [Nat.cast_ofNat,f2] using e

end
end EpsNets3D.Transversals.Records.Large
