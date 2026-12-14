module

public import EpsNetsAnalysis.Transversals.Rim.Offset

@[expose] public section

namespace EpsNets3D.Transversals.Rim
noncomputable section
open scoped Classical
open Finset

open Real Ladder Shell
variable {I J : Type} {X A S : Finset I} {x y z t a : ℝ}
  {l r ξ δ ι : ℤ} {b i j n m D : ℕ} {σ τ : Bool}
  {g Y : I → ℝ} {p q : I} {f : I → ℕ} {K v : ℝ}

variable {u : Offset b} {Z : Finset ℤ} {a₀ : J → ℝ}

theorem Link.above (h : Link b ξ u x a y) : a < y := by
  by_contra! e
  have := increasing u.1 (scale b ξ x) e
  unfold Link at h
  omega

theorem Link.share (h : Link b ξ u x a y) (v : Link b ξ u x t y) :
    label u.1 (scale b ξ x) a=label u.1 (scale b ξ x) t := by
  unfold Link at *
  omega

theorem Link.before {r₀ : ℝ} (h : Link b ξ u x a y) (v : Link b ξ u z a r₀)
    (w : Link b ξ u z t r₀) (e : x ≤ z) : Link b ξ u x t y := by
  have q : scale b ξ z ≤ scale b ξ x := by
    have := Shell.base b e
    unfold scale index
    omega
  unfold Link
  rw [←nested q (v.share w)]
  exact h

def route (X : Finset I) (g Y : I → ℝ) (b : ℕ) (ξ : ℤ)
    (u : Offset b) (a₀ : J → ℝ) (j : J) :=
  X.filter fun p => Link b ξ u (g p) (a₀ j) (Y p)

theorem route_paths {X₀ : I → ℝ}
    (v : ∀ p ∈ X,∀ q ∈ X,X₀ p ≤ X₀ q → g p ≤ g q)
    (Y : I → ℝ) (ξ : ℤ) (u : Offset b) (a₀ : J → ℝ) :
    TreePack.Paths X₀ (route X g Y b ξ u a₀) := by
  intro i j p q h s e r
  obtain ⟨a,f⟩ := mem_filter.mp h
  obtain ⟨d,t⟩ := mem_filter.mp s
  exact mem_filter.mpr ⟨a,f.before t (mem_filter.mp r).2 (v _ a _ d e)⟩

end
end EpsNets3D.Transversals.Rim
