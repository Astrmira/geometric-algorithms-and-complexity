module

public import EpsNetsAnalysis.Transversals.PowerSlice.Design

@[expose] public section

namespace EpsNets3D.Transversals.PowerSlice
noncomputable section
open scoped Classical
open Finset

open Real Shell
variable {I J : Type} {X A U S : Finset I} {p q : I} {f : I → ℕ}
  {x t z a : ℝ} {ξ : ℤ} {i j b D : ℕ} {Y g : I → ℝ}

open CurveOrder Shallow
variable {G A₀ : J → Finset I} {X₀ Y₀ : I → ℝ} {times : J → I → ℕ}
  {o a₀ : J → ℝ} {z₀ : J → ℤ} {B B₁ : J → Branch b} {T : Finset J}
  {d N : ℕ} {P : I → Test d} {w H τ : ℝ} {Y₁ : ℕ → Finset J}


def SupportsRight (X S : Finset I) (Y V : I → ℝ) (B : Branch b) :=
  ∀ x ∈ X,(B.accepts (Y x) (V x) → x ∈ S) ∧
    ∀ y ∈ B.vert,V x ≤ y → V x ∈ B.vert

structure Chart (X S A : Finset I) (V Y g : I → ℝ) (τ : ℝ) (b : ℕ)
    (r s : Branch b) (o a : ℝ) (ξ : ℤ) : Prop where
  right : ∀ x ∈ X,o < g x → (r.accepts (Y x) (V x) → x ∈ S) ∧
    ∀ y ∈ r.vert,V x ≤ y → V x ∈ r.vert
  bottom : Rim.Bottom X S V Y s a
  inside : Span X S A Y g b ξ a
  mark : ∀ p ∈ A,p ∈ X ∧ o+τ ≤ g p ∧ r.accepts (Y p) (V p) ∧
    s.accepts (V p) (Y p) ∧ a < Y p ∧ Y p-a ≤ Rim.mass b ξ (g p)

variable {V : I → ℝ} {r s : Branch b}

theorem Chart.shrink (h : Chart X S A V Y g τ b r s t a ξ) (e : U ⊆ A) :
    Chart X S U V Y g τ b r s t a ξ :=
  ⟨h.right,h.bottom,h.inside.shrink e,fun _ m => h.mark _ (e m)⟩

theorem Chart.supports (h : Chart X S A V Y g τ b r s t a ξ)
    (c : U ⊆ X) (p : ∀ x ∈ U,t < g x) : SupportsRight U S Y V r :=
  fun _ m => h.right _ (c m) (p _ m)

def localPart (X : Finset I) (g : I → ℝ) (t : ℝ) (p : I) :=
  (∀ x ∈ X,t < g x) ∨ g p-t < 1

def Diameter (X : Finset I) (g : I → ℝ) (D : ℕ) :=
  ∀ p ∈ X,∀ q ∈ X,g p-g q < (2:ℝ)^D

theorem time_exists (h : Diameter X g D) (u : p ∈ X) (e : ¬localPart X g t p) :
    ∃ i < D,ShortWindows.time t (g p) i := by
  unfold localPart at e
  push Not at e
  obtain ⟨⟨q,v,z⟩,f⟩ := e
  obtain ⟨i,r,b⟩ := exists_nat_pow_near f (by norm_num : (1:ℝ)<2)
  refine ⟨i,?_,r,b⟩
  by_contra! d
  have l := pow_le_pow_right₀ (by norm_num : (1:ℝ) ≤ 2) d
  linarith only [z,r,l,h _ u _ v]

theorem assign (h : Diameter X g D) (o : J → ℝ) (A : J → Finset I) :
    ∃ f : J → I → ℕ,∀ j,∀ p ∈ A j,p ∈ X → ¬localPart X g (o j) p →
      f j p < D ∧ ShortWindows.time (o j) (g p) (f j p) := by
  have r (j) (p) (_ : p ∈ A j) (u : p ∈ X) (v : ¬localPart X g (o j) p) :=
    time_exists h u v
  choose! f a d using r
  exact ⟨f,fun _ _ t u v => ⟨a _ _ t u v,d _ _ t u v⟩⟩

end
end EpsNets3D.Transversals.PowerSlice
