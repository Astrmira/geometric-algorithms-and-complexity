module

public import EpsNetsAnalysis.Transversals.Embedding16.Slot
public import EpsNetsAnalysis.Transversals.Embedding16.Factors

@[expose] public section

namespace EpsNets3D.Transversals.Embedding16
noncomputable section
open scoped Classical
open Finset

open Real Packet Tower Nav

variable {A B U X L I J W V Y Z : Type} {k d n m l : ℕ} {H s t p q ξ : ℝ} {r : Rates ξ}

variable [Fintype A] [Fintype B] [Fintype U] [Fintype J] [Fintype W]


abbrev Piece (A : Type) := A × Fin 2
abbrev Part (A B : Type) := B × A
abbrev Block (A B U : Type) := U ⊕ (B × Piece A)
abbrev Coordinates (A B U : Type) := Fin 3 ⊕ U ⊕ (B × Slot (Piece A))

structure Layout (A B U J W : Type) where
  use : W → B → J
  outside : W → U → ℝ
  center : B → J → Piece A → ℝ

namespace Layout

variable (D : Layout A B U J W)

def view (w : W) (b : B) := D.center b (D.use w b)
def part (w : W) (i : Part A B) := D.use w i.1
def line (w : W) : Block A B U → ℝ := pair (D.outside w) (fun i => D.view w i.1 i.2)
def spread := ∀ w w',w ≠ w' → margin (D.line w) (D.line w') ≤ -1
def axisPart (w : W) : Coordinates A B U → ℝ :=
  pair 0 (pair (D.outside w) (fun i => axis (D.view w i.1) i.2))

structure Sized (H : ℝ) : Prop where
  high : 4 ≤ H
  places : (Fintype.card J:ℝ) ≤ H
  slots : (Fintype.card (Piece A):ℝ) ≤ H
  total : (Fintype.card (Coordinates A B U):ℝ) ≤ H
  out : ∀ w,small H 1 (D.outside w)
  pos : ∀ b j, small H 1 (D.center b j)

omit [Fintype J] [Fintype W] in
theorem same (w w' : W) : dot (D.axisPart w) (D.axisPart w') = dot (D.line w) (D.line w') := by
  rw [axisPart,axisPart,line,line,dot_pair,dot_pair,dot_pair,zero_left,zero_add]
  congr 1
  unfold dot
  rw [Fintype.sum_prod_type,Fintype.sum_prod_type]
  exact sum_congr rfl fun i _ => axis_dot (D.view w i) (D.view w' i)

omit [Fintype W] in
theorem axis_bound (s : D.Sized H) (w : W) : small H 1 (D.axisPart w) := by
  have p : 0 ≤ H := by linarith [s.high]
  apply small.pair (fun _ => zero_budget p 1)
  exact (s.out w).pair (fun i => axis_small (s.pos _ _) p _)

end Layout

variable [DecidableEq A]

def place (i : A) (e : Fin 2 → ℝ) : Piece A → ℝ := fun j => if j.1=i then e j.2 else 0

theorem dot_place (i : A) (e : Fin 2 → ℝ) (v : Piece A → ℝ) :
    dot (place i e) v = dot e (fun j => v (i,j)) := by
  rw [dot,Fintype.sum_prod_type,sum_eq_single_of_mem i (mem_univ _)]
  · simp [dot,place]
  intro j _ n
  simp [place,n]

omit [Fintype A] in
theorem small_place (h : 0 ≤ H) {e : Fin 2 → ℝ} (m : small H n e) (i : A) :
    small H n (place i e) := by
  intro j
  rw [place]
  split
  · exact m _
  exact zero_budget h _

end
end EpsNets3D.Transversals.Embedding16
