module

public import EpsNetsAnalysis.Transversals.Rim.Net
public import EpsNetsAnalysis.Transversals.Shell.Late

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

def columnFee (d b P₀ D L : ℕ) (M w h H₀ K : ℝ) :=
  windowFee d b L M (w*2) h (Drops.allowance 2 D K) + netFee d b P₀ L M (w*2) H₀

theorem column (dim : 4 ≤ d) (e : 0 < b) (m : X.card ≤ 2^P₀)
    (c : log X.card ≤ D) (u₀ : 0 < w)
    (h₁ : Drops.allowance (depth b) D (exp (-K)) ≤ exp H₀) (h₂ : 0 ≤ H₀)
    (mon : ∀ p ∈ X,∀ q ∈ X,Y₀ p ≤ Y₀ q → g p ≤ g q)
    (s : ∀ i ∈ range L,∀ j ∈ Y₁ i,Strict P (G j))
    (t : ∀ i ∈ range L,∀ j ∈ Y₁ i,Bottom X (G j) Y₀ Y (B₁ j) (a₀ j))
    (p₀ : 0 < D) (h₀ : 0 < h) (k : 0 < K)
    (sl : ShortWindows.slack (length b) P₀ D ≤ h)
    (v : ∀ i ∈ range L,ShortWindows.Placement X (Y₁ i) G A₀ g X₀ Y₀ o times B D)
    (y : ∀ i ∈ range L,∀ j ∈ Y₁ i,2^i/w ≤ (A₀ j).card ∧
      ∀ p ∈ A₀ j,(B₁ j).accepts (Y₀ p) (Y p) ∧
        Same b (z₀ j) u.1 (g p) (a₀ j) (Y p) ∧ Link b (z₀ j) u (g p) (a₀ j) (Y p)) :
    TimeGrid.Budget G Y₁ L M (columnFee d b P₀ D L M w h H₀ K*X.card) := by
  let Q := fun j p => drop X Y u.1 b K (z₀ j) (g p) (a₀ j)
  let F := fun j => (A₀ j).filter (Q j)
  let Z := fun j => (A₀ j).filter fun p => ¬Q j p
  have sc (C : J → Finset I) (i) (t : i ∈ range L) (j) (n : j ∈ heavy Y₁ C (w*2) i) :=
    s i t j (meets.mp n).1
  rw [columnFee,add_mul]
  apply two (F:=F) (G:=Z) u₀ (fun _ t _ m => (y _ t _ m).1)
  · intro _ _ j _ x r
    exact (em (Q j x)).imp (fun a => mem_filter.mpr ⟨r,a⟩) (fun a => mem_filter.mpr ⟨r,a⟩)
  · have cv (i) (r : i ∈ range L) :
        ShortWindows.Placement X (heavy Y₁ F (w*2) i) G F g X₀ Y₀ o times B D :=
      narrow (A':=F) (T':=heavy Y₁ F (w*2) i) (v i r) (filter_subset ..)
        (Subset.refl _) (fun _ _ => filter_subset ..)
        (fun _ n _ d => ((v i r).place _ (meets.mp n).1 _ (mem_filter.mp d).1).1)
    apply few dim e m p₀ (by positivity) h₀ sl (by unfold Drops.allowance;positivity)
      (sc F) cv
    intro i r j n
    refine ⟨(meets.mp n).2,?_⟩
    apply query_drops (Y:=Y) (σ:=u.1) (ξ:=z₀ j) (a:=a₀ j) (g:=g) (t:=o j)
      e (Nat.cast_nonneg _) c k
    exact fun _ d => ⟨((cv _ r).place _ n _ d).2.2.1,(mem_filter.mp d).2⟩
  apply net (z₀:=z₀) (u:=u) dim e m c (by positivity) h₁ h₂ mon (sc Z)
    (fun _ r _ n => t _ r _ (meets.mp n).1)
  intro i r j n
  obtain ⟨l,d⟩ := meets.mp n
  refine ⟨d,?_⟩
  intro x a
  obtain ⟨m₁,m₂⟩ := mem_filter.mp a
  obtain ⟨g,s,t⟩ := (y _ r _ l).2 _ m₁
  exact ⟨((v _ r).place _ l _ m₁).1,g,s,t,m₂⟩

end
end EpsNets3D.Transversals.Rim
