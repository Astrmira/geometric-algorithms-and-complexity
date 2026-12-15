module

public import EpsNetsAnalysis.Transversals.WordPlane.Chords

public import EpsNetsAnalysis.Transversals.DHJ.Mean

@[expose] public section

namespace EpsNets3D.Transversals.WordPlane
noncomputable section
open scoped Classical
open Finset

open Real Polynomial DHJ
variable {A I J K : Type} {x y z : ℝ}


variable [Fintype J] {X Y : J → ℝ} {s : Finset J} {k : ℕ} {δ : ℝ}

def CommonLine (X Y : J → ℝ) (s : Finset J) :=
  ∃ a b : ℝ,∀ x,x ∈ s ↔ Y x=a*X x+b

def row (X Y : J → ℝ) (p q : J) := univ.filter fun r => turn X Y p q r=0

theorem in_row {p q r : J} : r ∈ row X Y p q ↔ turn X Y p q r=0 := by simp [row]

theorem row_line (e : Function.Injective X) {p q : J} (h : p ≠ q) :
    CommonLine X Y (row X Y p q) := by
  refine ⟨(Y p-Y q)/(X p-X q),Y p-(Y p-Y q)/(X p-X q)*X p,fun x => ?_⟩
  rw [in_row]
  have t := sub_ne_zero.mpr (e.ne h)
  unfold turn
  field_simp
  constructor <;> intro v <;> linarith only [v]

structure Cloud (X Y : J → ℝ) (k : ℕ) (δ : ℝ) : Prop where
  inj : Function.Injective X
  exact_size : ∀ p q r,Apart p q r → turn X Y p q r=0 → (row X Y p q).card=k
  cover : ∀ p,∃ s : Finset J,p ∈ s ∧ s.card=k ∧ CommonLine X Y s
  force : ∀ s : Finset J,δ*size J ≤ s.card → ∃ t : Finset J,t ⊆ s ∧ t.card=k ∧ CommonLine X Y t

variable [Fintype A] [Fintype I] {u : A → ℝ} {p q : I → ℝ} {l : I → Option A}

def chain (l : I → Option A) : Finset (I → A) := univ.image (fun a => fill a l)

theorem in_chain {x : I → A} : x ∈ chain l ↔ x ∈ Set.range (fun a => fill a l) := by
  simp [chain,Set.mem_range]

theorem count (h : Active l) : (chain l).card=Fintype.card A :=
  (card_image_of_injective _ (distinct h)).trans card_univ

theorem Accurate.size (e : Accurate u p q) {x y z : I → A} (a : Apart x y z)
    (h : turn (image u p) (image u q) x y z=0) :
    (row (image u p) (image u q) x y).card=Fintype.card A := by
  have w : row (image u p) (image u q) x y=chain (pattern x y) := by
    ext i
    rw [in_row,in_chain]
    exact (e.precise a h).2.2 i
  rw [w,count (active_pattern a.1)]

theorem Accurate.line (e : Accurate u p q) {a b : A} (v : a ≠ b)
    (h : Active l) : CommonLine (image u p) (image u q) (chain l) := by
  have w : chain l=row (image u p) (image u q) (fill a l) (fill b l) := by
    ext x
    rw [in_row,in_chain]
    exact (e.only h v x).symm
  rw [w]
  exact row_line e.inj ((distinct h).ne v)

end
end EpsNets3D.Transversals.WordPlane
