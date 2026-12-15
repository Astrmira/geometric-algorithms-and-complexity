module

public import EpsNetsAnalysis.Transversals.Proof19.TowerBridge

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Tower
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Grid
variable {D I J K : Type} [Fintype D] {R : I → J → Prop}
  {v : Core I J → Vec D} {T : ℤ} {m : ℕ} {z : Signs.Matrix K (m^2)}

abbrev Total (D : Type) (m : ℕ) := D ⊕ Unit ⊕ Fin (m^2)

def ground (m : ℕ) (a : Vec D) : Vec (Total D m) :=
  Grid.join (scale (20*m) a) (Grid.join (head 0) 0)

def pole (D : Type) (m : ℕ) : Vec (Total D m) :=
  Grid.join 0 (Grid.join (head (10*m)) 0)

def lamp (D : Type) (z : Signs.Matrix K (m^2)) (r : K) : Vec (Total D m) :=
  Grid.join 0 (Grid.join (head (5*m)) (scale 8 (Signs.entry z r)))

def points (v : Core I J → Vec D) (z : Signs.Matrix K (m^2)) :
    Node I J K → Vec (Total D m)
  | .inl (.inl i) => ground m (v i)
  | .inl (.inr _) => pole D m
  | .inr r => lamp D z r

theorem lamp_product (D : Type) [Fintype D] (z : Signs.Matrix K (m^2)) (r s : K) :
    dot (lamp D z r) (lamp D z s) =
      25*(m:ℤ)^2 + 64*Signs.corr z r s := by
  simp [lamp,Signs.corr]
  unfold dot Signs.entry;ring

theorem lamp_norm (D : Type) [Fintype D] (z : Signs.Matrix K (m^2)) (r : K) :
    dot (lamp D z r) (lamp D z r) = 89*(m:ℤ)^2 := by
  rw [lamp_product,Signs.diag,Nat.cast_pow];ring

theorem lamp_pole (D : Type) [Fintype D] (z : Signs.Matrix K (m^2)) (r : K) :
    dis (lamp D z r) (pole D m) = 89*(m:ℤ)^2 := by
  rw [distance,lamp_norm]
  simp [lamp,pole];ring

theorem dis_comm (x y : Vec D) : dis x y = dis y x := by
  rw [distance,distance,Grid.comm x y,add_comm]

theorem away (c : Signs.Sparse z) (D : Type) [Fintype D] {r s : K} (e : r≠s) :
    89*(m:ℤ)^2 < dis (lamp D z r) (lamp D z s) := by
  rw [distance,lamp_norm,lamp_norm,lamp_product]
  have h := c r s e
  rw [Nat.cast_pow] at h
  linarith [sq_nonneg (m:ℤ)]

end
end EpsNets3D.Transversals.Hard.Tower
