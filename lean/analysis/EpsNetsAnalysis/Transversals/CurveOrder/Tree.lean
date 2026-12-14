module

public import EpsNetsAnalysis.Transversals.CurveOrder.Short
public import EpsNetsAnalysis.Transversals.Raffle.Groups

@[expose] public section

namespace EpsNets3D.Transversals.CurveOrder
noncomputable section
open scoped Classical
open Finset

open Polynomial
variable {I J : Type} {b d k l n s : ℕ} {P Q R T : ℝ[X]}
  {x y z a c u v w : ℝ}

variable {X₀ Y₀ F G : I → ℝ} {A B S U : Finset I} {i j : I}

variable {r t : Branch b} {ε : ℝ}

open TreePack
variable [DecidableEq I] {E Z S₀ : J → Finset I}
  {H : Finset J} {B₀ : J → Branch b}


def piece (X₀ Y₀ : I → ℝ) (B₀ : J → Branch b) (U : Finset I) (E : J → Finset I) (j : J) :=
  (U ∩ E j).filter fun i => (B₀ j).accepts (X₀ i) (Y₀ i)

theorem in_piece {j : J} :
    i ∈ piece X₀ Y₀ B₀ U E j ↔ i ∈ U ∩ E j ∧ (B₀ j).accepts (X₀ i) (Y₀ i) := mem_filter

def Supports (X₀ Y₀ : I → ℝ) (B₀ : J → Branch b) (U : Finset I)
    (E S₀ : J → Finset I) (H : Finset J) :=
  ∀ j ∈ H,∀ x ∈ U ∩ E j,
    ((B₀ j).accepts (X₀ x) (Y₀ x) → x ∈ S₀ j) ∧
      ∀ y ∈ (B₀ j).vert,Y₀ x ≤ y → Y₀ x ∈ (B₀ j).vert

theorem Supports.restrict (g : Supports X₀ Y₀ B₀ U E S₀ H) {j : J}
    (h : j ∈ H) (a : A ⊆ U ∩ E j) :
    (B₀ j).shows X₀ Y₀ A (piece X₀ Y₀ B₀ U E j) :=
  fun x m => ⟨⟨fun k => (in_piece.mp k).2,fun u => in_piece.mpr ⟨a m,u⟩⟩,
    (g j h x (a m)).2⟩

theorem Supports.tree (g : Supports X₀ Y₀ B₀ U E S₀ H)
    (e : 0 < b) (p : Paths X₀ E) :
    Raffle.Tree X₀ E (piece X₀ Y₀ B₀ U E) S₀ H U (length b) := by
  refine ⟨p,?_,?_⟩
  · intro j m
    exact ⟨fun _ t => (mem_inter.mp (in_piece.mp t).1).2,
      fun _ t => (mem_inter.mp (in_piece.mp t).1).1,
      fun _ t => (g j m _ (in_piece.mp t).1).1 (in_piece.mp t).2⟩
  intro i m j n _
  have a : common E U i j ⊆ U ∩ E i := inter_subset_left
  have c : common E U i j ⊆ U ∩ E j :=
    subset_inter (a.trans inter_subset_left) inter_subset_right
  exact short (g.restrict m a) (g.restrict n c) e (fun _ _ _ _ u => u)

def full (U : Finset I) (_ : J) := U

omit [DecidableEq I] in
theorem path (X₀ : I → ℝ) (U : Finset I) : Paths X₀ (full (J:=J) U) :=
  fun _ _ _ _ a _ _ _ => a

end
end EpsNets3D.Transversals.CurveOrder
