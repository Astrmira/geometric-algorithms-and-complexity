module

public import EpsNetsAnalysis.Transversals.PowerSlice.Trim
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

open BandCover
variable [Fintype I] [DecidableEq I] [DecidableEq J] {c : Design}


/-- 每个主项组合只损失首尾各两个时间层，无需对分割点作一般位置假设。 -/
theorem stable (fit : Fit c b N w) (dim : 4 ≤ d) (n : X.card ≤ N)
    (mon : ∀ p ∈ X,∀ q ∈ X,Y₀ p ≤ Y₀ q → g p ≤ g q)
    (s : ∀ i ∈ range c.L,∀ j ∈ Y₁ i,Strict P (G j))
    (t : ∀ i ∈ range c.L,∀ j ∈ Y₁ i,Rim.Bottom X (G j) Y₀ Y (B₁ j) (a₀ j))
    (v : ∀ i ∈ range c.L,ShortWindows.Placement X (Y₁ i) G A₀ g X₀ Y₀ o times B c.D)
    (y : ∀ i ∈ range c.L,∀ j ∈ Y₁ i,2^i/w ≤ (A₀ j).card ∧ ((G j).card:ℝ) ≤ 2*2^i ∧
      Span X (G j) (A₀ j) Y g b (z₀ j) (a₀ j) ∧ ∀ p ∈ A₀ j,
        (B₁ j).accepts (Y₀ p) (Y p) ∧ a₀ j < Y p ∧ Y p-a₀ j ≤ Rim.mass b (z₀ j) (g p)) :
    TimeGrid.Budget G Y₁ c.L c.M (c.fee d b w*X.card) := by
  let F := fun j => (A₀ j).filter fun p => ¬middle (A₀ j) (times j) p
  let Z := fun j => (A₀ j).filter (middle (A₀ j) (times j))
  have cv (C : J → Finset I) (a : ∀ j,C j ⊆ A₀ j) (i) (t : i ∈ range c.L) :
      ShortWindows.Placement X (heavy Y₁ C (w*2) i) G C g X₀ Y₀ o times B c.D :=
    narrow (v i t) (filter_subset ..) (Subset.refl _) (fun j _ => a j)
      (fun j z _ b => ((v i t).place _ (meets.mp z).1 _ (a j b)).1)
  have sc (C : J → Finset I) (i) (t : i ∈ range c.L) (j) (n : j ∈ heavy Y₁ C (w*2) i) :=
    s i t j (meets.mp n).1
  rw [Design.fee,add_mul]
  apply two (F:=F) (G:=Z) fit.pos (fun _ t _ m => (y _ t _ m).1)
  · intro _ _ j _ p d
    exact (em (middle (A₀ j) (times j) p)).symm.imp
      (fun l => mem_filter.mpr ⟨d,l⟩) (fun l => mem_filter.mpr ⟨d,l⟩)
  · apply few dim fit.rad (n.trans fit.labels) fit.depth_pos
      (mul_pos fit.pos (by norm_num)) fit.slack_pos fit.slack (by norm_num)
      (sc F) (cv F fun _ => filter_subset ..)
    exact fun _ _ j m => ⟨(meets.mp m).2,edge_count (A:=A₀ j) (filter_subset ..)
      (fun _ h => (mem_filter.mp h).2)⟩
  apply Rim.total (z₀:=z₀) dim fit.rad (n.trans fit.labels) fit.regime n
    (by linarith [fit.threshold]) fit.slack fit.slack_pos fit.small fit.large fit.size
    fit.layers fit.early fit.early_bound fit.border_bound fit.border mon
    (fun _ a _ d => t _ a _ (meets.mp d).1) (sc Z) (cv Z fun _ => filter_subset ..)
  intro i r j m
  obtain ⟨l,z⟩ := meets.mp m
  obtain ⟨_,h,b,d⟩ := y _ r _ l
  refine ⟨z,h,b.shrink (filter_subset ..),?_⟩
  intro p k
  obtain ⟨u,f⟩ := mem_filter.mp k
  obtain ⟨e,a,y⟩ := d _ u
  exact ⟨e,y,inner b (fun _ h => ⟨((v i r).place _ l _ h).1,
    ((v i r).place _ l _ h).2.2.1⟩) u f a⟩

end
end EpsNets3D.Transversals.PowerSlice
