module

public import EpsNetsAnalysis.Transversals.Proof19.GridArity

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Grid
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {A B D I J : Type} [Fintype A] [Fintype B] [Fintype D]
  [Fintype I] [Fintype J] {L k h : ℕ} {R : I → J → Prop} {T : ℤ}
variable {w : Signs.Matrix J L} {g : Frame R D T}

structure Room (I D : Type) [Fintype I] [Fintype D] (T : ℤ) : Prop where
  dim : (1:ℤ) + Fintype.card D ≤ T
  ids : (Fintype.card I : ℤ) ≤ T

theorem Room.one (a : Room I D T) : 1 ≤ T := by have := a.dim;omega

abbrev Inner (D : Type) := Unit ⊕ D
abbrev Arena (D : Type) (L : ℕ) := Unit ⊕ Inner D ⊕ Fin L
abbrev Core (I J : Type) := I ⊕ J

def wide (T : ℤ) := 4*T^2
def gain (T : ℤ) := 20*T^4
def weight (T : ℤ) := 100*T^6

def arm (g : Frame R D T) (i : I) : Vec (Inner D) :=
  join (head (Curve.label i)) (g.left i)

def tip (g : Frame R D T) (j : J) : Vec (Inner D) :=
  join (head 0) (g.right j)

def seller (g : Frame R D T) (L : ℕ) (i : I) : Vec (Arena D L) :=
  join (head (wide T)) (join (arm g i) 0)

def target (g : Frame R D T) (w : Signs.Matrix J L) (j : J) : Vec (Arena D L) :=
  join (head 0) (join (scale (gain T) (tip g j)) (scale (weight T) (Signs.entry w j)))

def sites (g : Frame R D T) (w : Signs.Matrix J L) : Core I J → Vec (Arena D L) :=
  Sum.elim (seller g L) (target g w)

omit [Fintype J] in
theorem arm_bound (a : Room I D T) (i : I) : Small (arm g i) T := by
  refine Small.joined (fun _ => ?_) (g.left_le i)
  rw [head,abs_of_pos (Curve.label_pos i)]
  exact (Curve.label_le _).trans a.ids

omit [Fintype I] [Fintype J] in
theorem tip_bound (a : 0 ≤ T) (j : J) : Small (tip g j) T :=
  Small.joined (fun _ => by simpa [head]) (g.right_le j)

theorem Room.inner (a : Room I D T) : (Fintype.card (Inner D) : ℤ) ≤ T := by
  simpa [Inner] using a.dim

end
end EpsNets3D.Transversals.Hard.Grid
