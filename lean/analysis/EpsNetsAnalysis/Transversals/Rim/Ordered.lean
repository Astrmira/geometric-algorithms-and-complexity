module

public import EpsNetsAnalysis.Transversals.Rim.Neighbors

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

open CurveOrder Shallow
variable {G A₀ : J → Finset I} {X₀ Y₀ : I → ℝ} {times : J → I → ℕ}
  {o : J → ℝ} {z₀ : J → ℤ} {B B₁ : J → Branch b} {T : Finset J}
  {d P₀ L N : ℕ} {P : I → Test d} {M W H H₀ w K₀ h : ℝ} {Y₁ : ℕ → Finset J}


/-- 交换坐标后，纵轴底部只须在本查询的下端点之上有效。 -/
def Bottom (X S : Finset I) (X₀ Y : I → ℝ) (r : Branch b) (a : ℝ) :=
  ∀ x ∈ X,a < Y x → (r.accepts (X₀ x) (Y x) → x ∈ S) ∧
    ∀ y ∈ r.vert,Y x ≤ y → Y x ∈ r.vert

def Local (X : Finset I) (X₀ Y g : I → ℝ) (b : ℕ) (u : Offset b) (K : ℝ)
    (r : Branch b) (ξ : ℤ) (a : ℝ) (p : I) :=
  p ∈ X ∧ r.accepts (X₀ p) (Y p) ∧ Same b ξ u.1 (g p) a (Y p) ∧
    Link b ξ u (g p) a (Y p) ∧ ¬drop X Y u.1 b K ξ (g p) a

theorem tree [DecidableEq I] (e : 0 < b) (u : Offset b) (K : ℝ) (ξ : ℤ)
    (v : ∀ p ∈ X,∀ q ∈ X,X₀ p ≤ X₀ q → g p ≤ g q)
    (z : ∀ j ∈ T,Bottom X (G j) X₀ Y (B₁ j) (a₀ j)) :
    Raffle.Tree X₀ (route X g Y b ξ u a₀)
      (piece X₀ Y B₁ (active X Y g b u K ξ) (route X g Y b ξ u a₀))
      G T (active X Y g b u K ξ) (length b) := by
  apply Supports.tree _ e (route_paths v ..)
  intro j t p s
  obtain ⟨l,r⟩ := mem_filter.mp (mem_inter.mp s).2
  exact z _ t p l r.above

theorem marked [DecidableEq I] {j : J}
    (h : Local X X₀ Y g b u K (B₁ j) ξ (a₀ j) p) :
    p ∈ piece X₀ Y B₁ (active X Y g b u K ξ) (route X g Y b ξ u a₀) j := by
  obtain ⟨k,m,a,l,v⟩ := h
  exact in_piece.mpr ⟨mem_inter.mpr ⟨mem_filter.mpr ⟨k,_,a,l,v⟩,mem_filter.mpr ⟨k,l⟩⟩,m⟩

end
end EpsNets3D.Transversals.Rim
