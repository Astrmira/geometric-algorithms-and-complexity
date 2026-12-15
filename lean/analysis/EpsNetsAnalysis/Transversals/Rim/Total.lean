module

public import EpsNetsAnalysis.Transversals.Rim.Boundary
public import EpsNetsAnalysis.Transversals.Shell.InteriorCost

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
variable {R Q : ℕ} {W : ℝ}

def totalFee (d b P₀ D L Q : ℕ) (M w h H H₀ K K₀ : ℝ) :=
  insideFee d b P₀ D L Q M (w*2) h H K K₀ + boundaryFee d b P₀ D L M (w*2) h H₀ K

/-- 固定横向原点与主项指数比，汇总可放大各时间层的真迹开销。 -/
theorem total (dim : 4 ≤ d) (e : 0 < b) (m : X.card ≤ 2^P₀)
    (r : Cross.Regime N D L M K W (w*2*2*3*4*3) h) (u : X.card ≤ N) (w₀ : 1 ≤ w)
    (c : ShortWindows.slack (length b) P₀ D ≤ h) (h₀ : 0 < h)
    (k₀ : 0 < K₀) (k₁ : K₀ ≤ K)
    (r₀ : 0 < R) (q₀ : P₀ < Q*R)
    (a : 0 ≤ H) (h₁ : (P₀+1:ℝ)*(Q*((2^R : ℕ):ℝ)) ≤ exp H)
    (h₂ : Drops.allowance (depth b) D (exp (-K)) ≤ exp H₀) (h₃ : 0 ≤ H₀)
    (mon : ∀ p ∈ X,∀ q ∈ X,Y₀ p ≤ Y₀ q → g p ≤ g q)
    (t : ∀ i ∈ range L,∀ j ∈ Y₁ i,Bottom X (G j) Y₀ Y (B₁ j) (a₀ j))
    (s : ∀ i ∈ range L,∀ j ∈ Y₁ i,Strict P (G j))
    (v : ∀ i ∈ range L,ShortWindows.Placement X (Y₁ i) G A₀ g X₀ Y₀ o times B D)
    (y : ∀ i ∈ range L,∀ j ∈ Y₁ i,2^i/w ≤ (A₀ j).card ∧ ((G j).card:ℝ) ≤ 2*2^i ∧
      Span X (G j) (A₀ j) Y g b (z₀ j) (a₀ j) ∧ ∀ p ∈ A₀ j,
        (B₁ j).accepts (Y₀ p) (Y p) ∧ Y p-a₀ j ≤ mass b (z₀ j) (g p) ∧
        (16*(Y p-a₀ j) ≤ size b (z₀ j) (g p) →
          Interior X (G j) Y g b (z₀ j) (o j) (a₀ j) (times j p) p)) :
    TimeGrid.Budget G Y₁ L M (totalFee d b P₀ D L Q M w h H H₀ K K₀*X.card) := by
  let F := fun j => (A₀ j).filter fun p => 16*(Y p-a₀ j) ≤ size b (z₀ j) (g p)
  let Z := fun j => (A₀ j).filter fun p => size b (z₀ j) (g p) < 16*(Y p-a₀ j)
  have cv (C : J → Finset I) (a : ∀ j,C j ⊆ A₀ j) (i) (t : i ∈ range L) :
      ShortWindows.Placement X (heavy Y₁ C (w*2) i) G C g X₀ Y₀ o times B D :=
    narrow (v i t) (filter_subset ..) (Subset.refl _) (fun j _ => a j)
      (fun j z _ b => ((v i t).place _ (meets.mp z).1 _ (a j b)).1)
  have sc (C : J → Finset I) (i) (t : i ∈ range L) (j) (n : j ∈ heavy Y₁ C (w*2) i) :=
    s i t j (meets.mp n).1
  rw [totalFee,add_mul]
  apply two (F:=F) (G:=Z) (show 0 < w by linarith) (fun _ t _ m => (y _ t _ m).1)
  · intro _ _ j _ p d
    exact (le_or_gt (16*(Y p-a₀ j)) (size b (z₀ j) (g p))).imp
      (fun l => mem_filter.mpr ⟨d,l⟩) (fun l => mem_filter.mpr ⟨d,l⟩)
  · apply inside_cost (Y:=Y) (z₀:=z₀) (a₀:=a₀) dim e m r u (by linarith)
      c h₀ k₀ k₁ r₀ q₀ a h₁ (sc F) (cv F fun _ => filter_subset ..)
    intro i t j n
    obtain ⟨f,z⟩ := meets.mp n
    obtain ⟨_,q,l,d⟩ := y _ t _ f
    exact ⟨z,q,l.shrink (filter_subset ..),fun _ b =>
      (d _ (mem_filter.mp b).1).2.2 (mem_filter.mp b).2⟩
  apply boundary (z₀:=z₀) dim e m (r.local u) (by linarith) h₂ h₃ mon (sc Z)
    (fun _ a _ d => t _ a _ (meets.mp d).1) (by exact_mod_cast r.nonempty) h₀
    (k₀.trans_le k₁) c (cv Z fun _ => filter_subset ..)
  intro i t j n
  obtain ⟨l,z⟩ := meets.mp n
  refine ⟨z,?_⟩
  intro p h
  obtain ⟨u,d⟩ := mem_filter.mp h
  obtain ⟨a,b,_⟩ := (y _ t _ l).2.2.2 _ u
  exact ⟨a,d,b⟩

end
end EpsNets3D.Transversals.Rim
