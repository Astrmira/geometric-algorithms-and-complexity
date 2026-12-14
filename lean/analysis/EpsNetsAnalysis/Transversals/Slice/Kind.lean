module

public import EpsNetsAnalysis.Transversals.Slice.Curtain
public import EpsNetsAnalysis.Transversals.Slice.Columns

@[expose] public section

namespace EpsNets3D.Transversals.Slice
noncomputable section
open scoped Classical
open Finset

open Polynomial Real Precision
variable {I J : Type} [Fintype I] [DecidableEq I] [Fintype J] [DecidableEq J]
  {b d m n : ℕ} {x y z u v w a r l t : ℝ} {P Q : ℝ[X]}


inductive Kind
  | tiny (a : ℝ)
  | high (n : ℕ) (k : ℤ) (e : Bool)
  | low (n : ℕ) (k : ℤ) (e : Bool)

variable {f g : I → ℝ} {S T : Finset I} {j : Kind}

def Kind.valid (b : ℕ) : Kind → Prop
  | .tiny a => Short b a
  | .high n _ _ | .low n _ _ => n < 36*b

def Kind.zone (b : ℕ) (f g : I → ℝ) : Kind → Finset I
  | .tiny a => univ.filter fun i => |f i-a| < thin b
  | .high n k _ => univ.filter fun i => cell (step b n) (f i) = k
  | .low n k _ => univ.filter fun i =>
    wall (step b n) k - 8*step b n ≤ g i ∧ g i ≤ wall (step b n) k

def Kind.key (f g : I → ℝ) : Kind → I → ℝ
  | .tiny _ | .high .. => g
  | .low _ _ e => flip e ∘ f

def Kind.form (b : ℕ) (f g : I → ℝ) (S : Finset I) : Kind → Prop
  | .tiny a => ∃ A l u,Arc ((Kind.tiny a).zone b f g) S (fun i => |f i-a|) g A l u
  | .high n k e => ∃ A l u,Arc ((Kind.high n k e).zone b f g) S (flip e ∘ f) g A l u
  | .low n k e => ∃ A l,Curtain ((Kind.low n k e).zone b f g) S (flip e ∘ f) g A l (wall (step b n) k)

structure Good (b : ℕ) (f g : I → ℝ) (S : Finset I) (j : Kind) : Prop where
  valid : j.valid b
  sub : S ⊆ j.zone b f g
  form : j.form b f g S

omit [DecidableEq I] in
theorem Good.block (a : Good b f g S j) (c : Good b f g T j) :
    ¬Ordered.Alt (j.key f g) (j.zone b f g) S T 32 := by
  have h := a.form
  have w := c.form
  cases j <;> simp only [Kind.form] at h w
  · obtain ⟨_,_,_,v⟩ := h
    obtain ⟨_,_,_,r⟩ := w
    exact v.block r
  · obtain ⟨_,_,_,v⟩ := h
    obtain ⟨_,_,_,r⟩ := w
    exact v.block r
  obtain ⟨_,_,v⟩ := h
  obtain ⟨_,_,r⟩ := w
  exact v.block r

def Piece (b : ℕ) (f g : I → ℝ) (G : Finset I) (n : ℕ) :=
  ∃ S : Finset I,∃ j,S ⊆ G ∧ G.card ≤ n*S.card ∧ Good b f g S j


end
end EpsNets3D.Transversals.Slice
