module

public import EpsNetsAnalysis.Transversals.Rim.Column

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

variable [Fintype I] [DecidableEq I] [DecidableEq J]


open BandCover

def choices (b : ℕ) : ℝ := (univ : Finset (Offset b)).card

theorem choices_pos (b : ℕ) : 0 < choices b :=
  Nat.cast_pos.mpr (card_pos.mpr ⟨(false,⟨0,count_pos b⟩),mem_univ _⟩)

def boundaryFee (d b P₀ D L : ℕ) (M w h H₀ K : ℝ) :=
  choices b*columnFee d b P₀ D L M (w*choices b) h H₀ K

/-- 边界命中按两层网格之间的相对格号分组，格号数仅依赖固定的次数参数。 -/
theorem boundary (dim : 4 ≤ d) (e : 0 < b) (m : X.card ≤ 2^P₀)
    (c : log X.card ≤ D) (u₀ : 0 < w)
    (h₁ : Drops.allowance (depth b) D (exp (-K)) ≤ exp H₀) (h₂ : 0 ≤ H₀)
    (mon : ∀ p ∈ X,∀ q ∈ X,Y₀ p ≤ Y₀ q → g p ≤ g q)
    (s : ∀ i ∈ range L,∀ j ∈ Y₁ i,Strict P (G j))
    (t : ∀ i ∈ range L,∀ j ∈ Y₁ i,Bottom X (G j) Y₀ Y (B₁ j) (a₀ j))
    (p₀ : 0 < D) (h₀ : 0 < h) (k : 0 < K)
    (sl : ShortWindows.slack (length b) P₀ D ≤ h)
    (v : ∀ i ∈ range L,ShortWindows.Placement X (Y₁ i) G A₀ g X₀ Y₀ o times B D)
    (y : ∀ i ∈ range L,∀ j ∈ Y₁ i,2^i/w ≤ (A₀ j).card ∧
      ∀ p ∈ A₀ j,(B₁ j).accepts (Y₀ p) (Y p) ∧ Gap b (z₀ j) (g p) (a₀ j) (Y p)) :
    TimeGrid.Budget G Y₁ L M (boundaryFee d b P₀ D L M w h H₀ K*X.card) := by
  let F := fun (u : Offset b) j => (A₀ j).filter fun p =>
    Same b (z₀ j) u.1 (g p) (a₀ j) (Y p) ∧ Link b (z₀ j) u (g p) (a₀ j) (Y p)
  let C := columnFee d b P₀ D L M (w*choices b) h H₀ K*X.card
  have b₀ : boundaryFee d b P₀ D L M w h H₀ K*X.card=∑ _ : Offset b,C := by
    rw [sum_const,nsmul_eq_mul,boundaryFee,mul_assoc]
    rfl
  rw [b₀]
  apply BandCover.split (Z:=univ) (Q:=F) (B:=fun _ => C) le_rfl u₀ (choices_pos b)
    (fun _ l _ m => (y _ l _ m).1)
  · intro i r j n p a
    obtain ⟨u,l,d⟩ := locate ((y i r j n).2 p a).2
    exact ⟨u,mem_univ _,mem_filter.mpr ⟨a,l,d⟩⟩
  intro u _
  apply column (u:=u) (z₀:=z₀) (Y:=Y) (a₀:=a₀) (B:=B) (B₁:=B₁) (o:=o)
    (X₀:=X₀) (times:=times) dim e m c (mul_pos u₀ (choices_pos b)) h₁ h₂ mon
    (fun _ r _ n => s _ r _ (meets.mp n).1) (fun _ r _ n => t _ r _ (meets.mp n).1)
    p₀ h₀ k sl
  · intro i r
    exact narrow (T':=heavy Y₁ (F u) (w*choices b) i) (A':=F u) (v i r)
      (filter_subset ..) (Subset.refl _) (fun _ _ => filter_subset ..)
      (fun _ n _ d => ((v i r).place _ (meets.mp n).1 _ (mem_filter.mp d).1).1)
  intro i r j n
  obtain ⟨l,z⟩ := meets.mp n
  exact ⟨z,fun _ d => ⟨((y i r j l).2 _ (mem_filter.mp d).1).1,(mem_filter.mp d).2⟩⟩

end
end EpsNets3D.Transversals.Rim
