module

public import EpsNetsAnalysis.Transversals.Proof19.DegreeTwo

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Affine
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Grid Guard
variable {m d : ℕ} {p : ℝ}

abbrev Site (m : ℕ) := Fin m → ZMod 3

def IsLine (S : Finset (Site m)) :=
  ∃ x y z, x ≠ y ∧ x+z = y+y ∧ S = {x,y,z}

abbrev Line (m : ℕ) := {S : Finset (Site m) // IsLine S}

def through (x : Site m) (j : Line m) := x ∈ j.val

theorem size (m : ℕ) : Fintype.card (Site m) = 3^m := by
  simp [Site,ZMod.card]

theorem doubles {x y : Site m} (e : x+x=y+y) : x=y := by
  ext i
  have := congrFun e i
  exact (by decide : ∀ a b : ZMod 3, a+a=b+b → a=b) _ _ this

theorem line_points {x y z : Site m} (a : x ≠ y) (e : x+z=y+y) : x ≠ z ∧ y ≠ z := by
  constructor
  · rintro rfl; exact a (doubles e)
  rintro rfl; exact a (add_right_cancel e)

theorem length (j : Line m) : j.val.card = 3 := by
  obtain ⟨x,y,z,a,e,h⟩ := j.property
  obtain ⟨b,c⟩ := line_points a e
  rw [h,card_insert_of_notMem (by simp [a,b]),card_insert_of_notMem (by simp [c])]
  rfl

theorem row (j : Line m) : req through j = j.val := by
  ext; simp [through]

theorem rows_injective (m : ℕ) : Function.Injective (req (through (m:=m))) := by
  intro i j h
  rw [row,row] at h
  exact Subtype.ext h

theorem feasible (m : ℕ) : Solvable (through (m:=m)) := by
  intro j
  exact card_pos.mp (show 0 < j.val.card by rw [length]; decide)

def dir (m : ℕ) : Site m := fun _ => 1

theorem diff (h : 0 < m) (x : Site m) : x ≠ x + dir m := by
  intro e
  have a : dir m = 0 := add_left_cancel (e.symm.trans (add_zero x).symm)
  have b : (1 : ZMod 3) = 0 := congrFun a ⟨0,h⟩
  exact one_ne_zero b

def axial (h : 0 < m) (x : Site m) : Line m :=
  ⟨{x,x+dir m,x+(dir m+dir m)},x,_,_,diff h x,by abel,rfl⟩

theorem on_axis (h : 0 < m) (x : Site m) : through x (axial h x) := by
  simp [through,axial]

end
end EpsNets3D.Transversals.Hard.Affine
