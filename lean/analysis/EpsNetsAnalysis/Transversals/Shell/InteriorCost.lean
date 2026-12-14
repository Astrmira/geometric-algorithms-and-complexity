module

public import EpsNetsAnalysis.Transversals.Shell.Stages

@[expose] public section

namespace EpsNets3D.Transversals.Shell
noncomputable section
open scoped Classical
open Finset

open Real Ladder
variable {I J : Type} {X A : Finset I} {x y z t a : ℝ}
  {l r ξ δ ι : ℤ} {b i j n m D : ℕ} {s σ τ : Bool}
  {g Y : I → ℝ}

variable {S : Finset I} {p q : I} {f : I → ℕ}

variable {K W h L₀ : ℝ}

variable {k : Key} {K₀ : ℝ}

open CurveOrder Shallow
variable {G A₀ : J → Finset I} {X₀ Y₀ : I → ℝ} {times : J → I → ℕ}
  {o a₀ : J → ℝ} {z₀ : J → ℤ} {B : J → Branch b} {T : Finset J}
  {d P₀ L N : ℕ} {P : I → Test d} {M W₀ w : ℝ} {Y₁ : ℕ → Finset J}

variable [Fintype I] [DecidableEq I] [DecidableEq J]

variable {R Q : ℕ} {H : ℝ}


open BandCover

def insideFee (d b P₀ D L Q : ℕ) (M w h H K K₀ : ℝ) :=
  2*stageFee d b P₀ D L Q M (w*2) h H K K₀

/-- 在同一横向坐标组内，纵向起始层和网格都可随查询或命中改变。 -/
theorem inside_cost (dim : 4 ≤ d) (e : 0 < b) (m : X.card ≤ 2^P₀)
    (r : Cross.Regime N D L M K W (w*2*3*4*3) h) (u : X.card ≤ N) (w₀ : 1 ≤ w)
    (c : ShortWindows.slack (length b) P₀ D ≤ h) (h₀ : 0 < h)
    (k₀ : 0 < K₀) (k₁ : K₀ ≤ K)
    (r₀ : 0 < R) (q₀ : P₀ < Q*R)
    (a : 0 ≤ H) (h₁ : (P₀+1:ℝ)*(Q*((2^R : ℕ):ℝ)) ≤ exp H)
    (s : ∀ i ∈ range L,∀ j ∈ Y₁ i,Strict P (G j))
    (v : ∀ i ∈ range L,ShortWindows.Placement X (Y₁ i) G A₀ g X₀ Y₀ o times B D)
    (y : ∀ i ∈ range L,∀ j ∈ Y₁ i,2^i/w ≤ (A₀ j).card ∧ ((G j).card:ℝ) ≤ 2*2^i ∧
      Span X (G j) (A₀ j) Y g b (z₀ j) (a₀ j) ∧
      ∀ p ∈ A₀ j,Interior X (G j) Y g b (z₀ j) (o j) (a₀ j) (times j p) p) :
    TimeGrid.Budget G Y₁ L M (insideFee d b P₀ D L Q M w h H K K₀*X.card) := by
  let F := fun σ j => (A₀ j).filter fun p =>
    p ∈ block X Y σ (start b (index b (z₀ j) (o j)) (times j p)) (a₀ j)
  let C := stageFee d b P₀ D L Q M (w*2) h H K K₀*X.card
  have t : ((univ : Finset Bool).card:ℝ)=2 := by simp
  have u₀ : insideFee d b P₀ D L Q M w h H K K₀*X.card = ∑ _ : Bool,C := by
    rw [sum_const,nsmul_eq_mul,t,insideFee,mul_assoc]
  rw [u₀]
  apply BandCover.split (Q:=F) (B:=fun _ => C) t.le (show 0 < w by linarith)
    (by norm_num) (fun _ r _ n => (y _ r _ n).1)
  · intro _ r _ n _ d
    obtain ⟨σ,u⟩ := ((y _ r _ n).2.2.2 _ d).initial e
    exact ⟨σ,mem_univ _,mem_filter.mpr ⟨d,u⟩⟩
  intro σ _
  apply stages (σ:=σ) (Y:=Y) (g:=g) (z₀:=z₀) (o:=o) (a₀:=a₀)
    (B:=B) (X₀:=X₀) (Y₀:=Y₀) (times:=times) dim e m r u (by linarith)
    c h₀ k₀ k₁ r₀ q₀ a h₁
  · exact fun _ t _ n => s _ t _ (meets.mp n).1
  · intro i t
    exact narrow (T':=heavy Y₁ (F σ) (w*2) i) (A':=F σ) (v i t) (filter_subset ..) (Subset.refl _) (fun _ _ => filter_subset ..)
      (fun _ n _ d => ((v i t).place _ (meets.mp n).1 _ (mem_filter.mp d).1).1)
  intro i t j n
  obtain ⟨p,l⟩ := meets.mp n
  obtain ⟨_,h,s,v⟩ := y _ t _ p
  exact ⟨l,h,s.shrink (filter_subset ..),fun _ d =>
    ⟨v _ (mem_filter.mp d).1,(mem_filter.mp d).2⟩⟩

end
end EpsNets3D.Transversals.Shell
