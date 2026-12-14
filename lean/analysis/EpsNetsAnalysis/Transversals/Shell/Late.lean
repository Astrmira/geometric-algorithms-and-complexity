module

public import EpsNetsAnalysis.Transversals.Shell.Combined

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


open BandCover

def lateFee (d b P₀ D L : ℕ) (M w h K K₀ : ℝ) :=
  4*unitFee d b P₀ D L M (w*4) h K K₀

/-- 迟段的每个点可自由选择两个方向各自的网格，只需统一的起始层。 -/
theorem late (dim : 4 ≤ d) (e : 0 < b) (m : X.card ≤ 2^P₀)
    (r : Cross.Regime N D L M K W (w*4*3) h) (u : X.card ≤ N) (w₀ : 1 ≤ w)
    (c : ShortWindows.slack (length b) P₀ D ≤ h) (h₀ : 0 < h)
    (k₀ : 0 < K₀) (k₁ : K₀ ≤ K)
    (s : ∀ i ∈ range L,∀ j ∈ Y₁ i,Strict P (G j))
    (v : ∀ i ∈ range L,ShortWindows.Placement X (Y₁ i) G A₀ g X₀ Y₀ o times B D)
    (y : ∀ i ∈ range L,∀ j ∈ Y₁ i,2^i/w ≤ (A₀ j).card ∧ ((G j).card:ℝ) ≤ 2*2^i ∧
      ∀ p ∈ A₀ j,Interior X (G j) Y g b (z₀ j) (o j) (a₀ j) (times j p) p ∧
        close b (z₀ j) (o j) (times j p) ι) :
    TimeGrid.Budget G Y₁ L M (lateFee d b P₀ D L M w h K K₀*X.card) := by
  let C := unitFee d b P₀ D L M (w*4) h K K₀*X.card
  let Z := (univ : Finset (Bool × Bool))
  let U := fun (a : Bool × Bool) j => (A₀ j).filter fun p =>
    Aligned X (G j) Y g b (z₀ j) (o j) (a₀ j) ι a.1 a.2 (times j p) p
  have t : (Z.card:ℝ)=4 := by simp [Z]
  have d₀ : lateFee d b P₀ D L M w h K K₀*X.card = ∑ _ ∈ Z,C := by
    rw [sum_const,nsmul_eq_mul,t,lateFee,mul_assoc]
  rw [d₀]
  apply BandCover.split (Q:=U) (B:=fun _ => C) t.le (show 0 < w by linarith)
    (by norm_num) (fun i a j l => (y i a j l).1)
  · intro i a j l x p
    obtain ⟨u,r⟩ := (y i a j l).2.2 x p
    obtain ⟨σ,τ,h⟩ := align u e r
    exact ⟨(σ,τ),mem_univ _,mem_filter.mpr ⟨p,h⟩⟩
  rintro ⟨σ,τ⟩ _
  apply aligned_cost (B:=B) (times:=times) (g:=g) (Y:=Y) (o:=o) (z₀:=z₀) (a₀:=a₀)
    (X₀:=X₀) (Y₀:=Y₀) (ι:=ι) (σ:=σ) (τ:=τ)
    dim e m r u (by linarith) c h₀ k₀ k₁
  · exact fun i t j l => s i t j (meets.mp l).1
  · intro i t
    apply narrow (T':=heavy Y₁ (U (σ,τ)) (w*4) i) (A':=U (σ,τ)) (X':=X)
      (v i t) (fun _ q => (meets.mp q).1) (Subset.refl _) (fun _ _ _ a => (mem_filter.mp a).1)
    exact fun j l _ b => ((v i t).place _ (meets.mp l).1 _ (mem_filter.mp b).1).1
  intro i a j l
  obtain ⟨p,q⟩ := meets.mp l
  exact ⟨q,(y i a j p).2.1,fun _ m => (mem_filter.mp m).2⟩

end
end EpsNets3D.Transversals.Shell
