module

public import EpsNetsAnalysis.Transversals.Shell.Restart
public import EpsNetsAnalysis.Transversals.Shell.Early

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

def stageFee (d b P₀ D L Q : ℕ) (M w h H K K₀ : ℝ) :=
  earlyFee d L M (w*3) H + windowFee d b L M (w*3) h 9 +
    lateFee d b P₀ D L M (w*3) h K K₀*Q

theorem stages (dim : 4 ≤ d) (e : 0 < b) (m : X.card ≤ 2^P₀)
    (r : Cross.Regime N D L M K W (w*3*4*3) h) (u : X.card ≤ N) (w₀ : 1 ≤ w)
    (c : ShortWindows.slack (length b) P₀ D ≤ h) (h₀ : 0 < h)
    (k₀ : 0 < K₀) (k₁ : K₀ ≤ K)
    (r₀ : 0 < R) (q₀ : P₀ < Q*R)
    (a : 0 ≤ H) (h₁ : (P₀+1:ℝ)*(Q*((2^R : ℕ):ℝ)) ≤ exp H)
    (s : ∀ i ∈ range L,∀ j ∈ Y₁ i,Strict P (G j))
    (v : ∀ i ∈ range L,ShortWindows.Placement X (Y₁ i) G A₀ g X₀ Y₀ o times B D)
    (y : ∀ i ∈ range L,∀ j ∈ Y₁ i,2^i/w ≤ (A₀ j).card ∧ ((G j).card:ℝ) ≤ 2*2^i ∧
      Span X (G j) (A₀ j) Y g b (z₀ j) (a₀ j) ∧
      ∀ p ∈ A₀ j,Interior X (G j) Y g b (z₀ j) (o j) (a₀ j) (times j p) p ∧
        p ∈ block X Y σ (start b (index b (z₀ j) (o j)) (times j p)) (a₀ j)) :
    TimeGrid.Budget G Y₁ L M (stageFee d b P₀ D L Q M w h H K K₀*X.card) := by
  let l := fun j => index b (z₀ j) (o j)
  let I₁ := fun j p => First X Y σ R b (l j) (a₀ j) (times j p)
  let I₂ := fun j p => Last X Y σ R b (l j) (a₀ j) (times j p)
  let U := fun j => (A₀ j).filter (I₁ j)
  let V := fun j => (A₀ j).filter fun p => ¬I₁ j p ∧ ¬I₂ j p
  let Z := fun j => (A₀ j).filter (I₂ j)
  have cv (C : J → Finset I) (a : ∀ j,C j ⊆ A₀ j) (i) (t : i ∈ range L) :
      ShortWindows.Placement X (heavy Y₁ C (w*3) i) G C g X₀ Y₀ o times B D :=
    narrow (v i t) (filter_subset ..) (Subset.refl _) (fun j _ => a j)
      (fun j z _ b => ((v i t).place _ (meets.mp z).1 _ (a j b)).1)
  have sc (C : J → Finset I) (i) (t : i ∈ range L) (j) (n : j ∈ heavy Y₁ C (w*3) i) :=
    s i t j (meets.mp n).1
  unfold stageFee
  rw [add_mul,add_mul]
  apply three (F:=U) (G:=V) (H:=Z) (show 0 < w by linarith)
    (fun _ t _ z => (y _ t _ z).1)
  · intro _ _ j _ x d
    by_cases u : I₁ j x
    · exact .inl (mem_filter.mpr ⟨d,u⟩)
    by_cases v : I₂ j x
    · exact .inr (.inr (mem_filter.mpr ⟨d,v⟩))
    exact .inr (.inl (mem_filter.mpr ⟨d,u,v⟩))
  · apply early (Y:=Y) (g:=g) (z₀:=z₀) (o:=o) (a₀:=a₀) (σ:=σ) (times:=times)
      dim e m q₀ r₀ a h₁ (by linarith) (sc U)
    intro _ t _ z
    obtain ⟨f,k⟩ := meets.mp z
    obtain ⟨_,_,p,r⟩ := y _ t _ f
    refine ⟨k,p.shrink (filter_subset ..),?_⟩
    intro x d
    obtain ⟨b,g⟩ := mem_filter.mp d
    exact ⟨(r _ b).1,(r _ b).2,g⟩
  · apply few dim e m (by exact_mod_cast r.nonempty) (by linarith) h₀ c
      (by norm_num) (sc V) (cv V fun _ => filter_subset ..)
    intro i t j z
    exact ⟨(meets.mp z).2,transition (X:=X) (Y:=Y) (b:=b) (l:=l j) (σ:=σ)
      (R:=R) (a:=a₀ j) (fun _ d => (mem_filter.mp d).2)⟩
  apply restart (Y:=Y) (z₀:=z₀) (a₀:=a₀) (σ:=σ) dim e m r u (by linarith)
    c h₀ k₀ k₁ r₀ q₀ (sc Z) (cv Z fun _ => filter_subset ..)
  intro _ t _ z
  obtain ⟨f,k⟩ := meets.mp z
  obtain ⟨_,m,_,l⟩ := y _ t _ f
  refine ⟨k,m,?_⟩
  intro x d
  obtain ⟨b,g⟩ := mem_filter.mp d
  exact ⟨(l _ b).1,(l _ b).2,g⟩

end
end EpsNets3D.Transversals.Shell
