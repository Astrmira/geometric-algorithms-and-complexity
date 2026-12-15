module

public import EpsNetsAnalysis.Transversals.Polar16.Groups

@[expose] public section

namespace EpsNets3D.Transversals.Polar16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Embedding16

variable {X Y I J U A B V W : Type} {n d h m k q r s : ℕ} {x y z a b t H : ℝ}


variable [Fintype I] [Fintype J] [Fintype X] [Nonempty X] [Fintype W]

theorem concentrated [Nonempty W] (P : X → Fin r × J → ℝ) (p : 0 < r)
    (c : ∀ x,dot (P x) (P x) = 1)
    (b : r*((1+8*r)^Fintype.card J * Fintype.card W) ≤ Fintype.card X) :
    ∃ (i : Fin r) (f : W ↪ X),∀ v w,3/(4*(r:ℝ)) ≤
      margin (slice (P (f v)) i) (slice (P (f w)) i) := by
  let _ : NeZero r := ⟨p.ne'⟩
  let Z := Fin ((1+8*r)^Fintype.card J * Fintype.card W)
  have a : Fintype.card (Fin r) * Fintype.card Z ≤ Fintype.card X := by simpa [Z]
  choose j t using fun x => heavy (P x) (c x)
  obtain ⟨g,e⟩ := many_copies j a
  let _ : Nonempty Z := by
    have : 0 < Fintype.card W := Fintype.card_pos
    exact Fin.pos_iff_nonempty.mp (by positivity)
  obtain ⟨z⟩ := (inferInstance : Nonempty Z)
  let i := j (g z)
  have k (x : Z) : 1/(r:ℝ) ≤ dot (slice (P (g x)) i) (slice (P (g x)) i) := by
    have o := t (g x)
    rw [Fintype.card_fin,e x z] at o
    exact o
  let u := (Fintype.equivFin J).toEmbedding
  let Q (x : Z) := Fusion16.place u (slice (P (g x)) i)
  have m (x : Z) : ‖Q x‖ ≤ 1 := by
    apply (sq_le_sq₀ (norm_nonneg _) zero_le_one).mp
    rw [one_pow,Fusion16.place_sq]
    exact (slice_le _ _).trans_eq (c _)
  obtain ⟨l,h⟩ := cluster (W:=W) Q m p (by rw [Fintype.card_fin])
  refine ⟨i,l.trans g,?_⟩
  intro v w
  have s := h v w
  unfold Q at s
  rw [Fusion16.place_dist] at s
  rw [show 3/(4*(r:ℝ))=1/r-1/(4*r) by field_simp;ring]
  change _ ≤ margin (slice (P (g (l v))) i) (slice (P (g (l w))) i)
  linarith only [k (l w),s]

def omitRow (e : Option I ≃ Fin r) (P : Fin r × J → ℝ) (i : I × J) := P (e (some i.1),i.2)

theorem row_dot (e : Option I ≃ Fin r) (P Q : Fin r × J → ℝ) :
    dot P Q = dot (slice P (e none)) (slice Q (e none)) + dot (omitRow e P) (omitRow e Q) := by
  rw [slice_dot,←Equiv.sum_comp e (fun i => dot (slice P i) (slice Q i)),
    Fintype.sum_option,slice_dot]
  rfl

theorem project [Nonempty W] (J : Type) [Fintype J] (p : 0 < r)
    (c : d ≤ r * Fintype.card J)
    (b : r*((1+8*r)^Fintype.card J * Fintype.card W) ≤ kiss (Space d)) :
    ∃ P : W → Fin (r-1) × J → ℝ,(∀ v i,|P v i| ≤ 1) ∧
      ∀ v w,v ≠ w → margin (P v) (P w) ≤ -(3/(4*r)) := by
  obtain ⟨X,o,Q,h,u,l⟩ := unit_cloud (Fin r × J) (by simpa using c)
  have a : 0 < Fintype.card X := by
    have g := Fintype.card_pos (α:=W)
    exact (show 0 < r*((1+8*r)^Fintype.card J * Fintype.card W) by positivity).trans_le (b.trans_eq h.symm)
  let _ := Fintype.card_pos_iff.mp a
  obtain ⟨i,f,t⟩ := concentrated Q p u (b.trans_eq h.symm)
  let e : Option (Fin (r-1)) ≃ Fin r := Fintype.equivOfCardEq (by simp;omega)
  let E := e.trans (Equiv.swap (e none) i)
  have v : E none=i := by simp [E]
  refine ⟨fun x => omitRow E (Q (f x)),fun x j => coordinate_norm (u (f x)).le _,?_⟩
  intro x y n
  have g := l (f x) (f y) (f.injective.ne n)
  rw [margin,row_dot E,row_dot E,v] at g
  have j := t x y
  rw [margin] at j ⊢
  linarith

end
end EpsNets3D.Transversals.Polar16
