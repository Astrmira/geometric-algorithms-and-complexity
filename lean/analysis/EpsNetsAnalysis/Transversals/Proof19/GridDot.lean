module

public import EpsNetsAnalysis.Transversals.Proof19.SignWords

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Grid
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {A B D I J : Type} [Fintype A] [Fintype B] [Fintype D]
  [Fintype I] [Fintype J] {L k h : ℕ} {R : I → J → Prop} {T : ℤ}

abbrev Vec (D : Type) := D → ℤ

def dot (x y : Vec D) := ∑ i, x i * y i
def sqr (x : Vec D) := dot x x
def dis (x y : Vec D) := sqr (x-y)

def join (x : Vec A) (y : Vec B) : Vec (A ⊕ B) := Sum.elim x y
def head (n : ℤ) : Vec Unit := fun _ => n
def scale (n : ℤ) (x : Vec A) : Vec A := fun i => n*x i

theorem comm (x y : Vec D) : dot x y = dot y x := by simp [dot,mul_comm]

@[simp] theorem join_dot (x y : Vec A) (z w : Vec B) :
    dot (join x z) (join y w) = dot x y + dot z w := by
  simp [dot,join,Fintype.sum_sum_type]

@[simp] theorem head_dot (a b : ℤ) : dot (head a) (head b) = a*b := by
  simp [dot,head]

@[simp] theorem scale_left (c : ℤ) (x y : Vec D) : dot (scale c x) y = c*dot x y := by
  simp [dot,scale,mul_sum,mul_assoc]

@[simp] theorem scale_right (c : ℤ) (x y : Vec D) : dot x (scale c y) = c*dot x y := by
  rw [comm,scale_left,comm]

@[simp] theorem left_zero (x : Vec D) : dot 0 x = 0 := by simp [dot]
@[simp] theorem right_zero (x : Vec D) : dot x 0 = 0 := by simp [dot]

theorem nonneg (x : Vec D) : 0 ≤ dot x x :=
  sum_nonneg (fun i _ => mul_self_nonneg (x i))

theorem distance (x y : Vec D) : dis x y = dot x x + dot y y - 2*dot x y := by
  unfold dis sqr dot
  rw [←sum_add_distrib, mul_sum, ←sum_sub_distrib]
  apply sum_congr rfl
  intro i _
  simp only [Pi.sub_apply]
  ring

end
end EpsNets3D.Transversals.Hard.Grid
