module

public import EpsNetsAnalysis.Transversals.Shell.Regular
public import EpsNetsAnalysis.Transversals.BandCover.Fractions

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

def unitFee (d b P₀ D L : ℕ) (M w h K K₀ : ℝ) :=
  windowFee d b L M (w*3) h (Drops.allowance 6 D K₀)+
  fee d b P₀ D M (w*3) K K₀+ShortWindows.lateFee d b (w*3)*D^2

theorem aligned_cost (dim : 4 ≤ d) (e : 0 < b) (m : X.card ≤ 2^P₀)
    (r : Cross.Regime N D L M K W (w*3) h) (u : X.card ≤ N) (w₀ : 1 ≤ w)
    (c : ShortWindows.slack (length b) P₀ D ≤ h) (h₀ : 0 < h)
    (k₀ : 0 < K₀) (k₁ : K₀ ≤ K)
    (s : ∀ i ∈ range L,∀ j ∈ Y₁ i,Strict P (G j))
    (v : ∀ i ∈ range L,ShortWindows.Placement X (Y₁ i) G A₀ g X₀ Y₀ o times B D)
    (y : ∀ i ∈ range L,∀ j ∈ Y₁ i,2^i/w ≤ (A₀ j).card ∧ ((G j).card:ℝ) ≤ 2*2^i ∧
      ∀ p ∈ A₀ j,Aligned X (G j) Y g b (z₀ j) (o j) (a₀ j) ι σ τ (times j p) p) :
    TimeGrid.Budget G Y₁ L M (unitFee d b P₀ D L M w h K K₀*X.card) := by
  let Q := fun j p => small X Y σ (rough b ι) (deep b ι) K₀ (a₀ j) (times j p)
  let R := fun j p => event X Y b ι σ K (times j p) p
  let F := fun j => (A₀ j).filter (Q j)
  let T := fun j => (A₀ j).filter (fun p => R j p ∧ ¬Q j p)
  let H := fun j => (A₀ j).filter (fun p => ¬R j p)
  have p₀ : 0 < D := by exact_mod_cast r.nonempty
  have cv (C : J → Finset I) (a : ∀ j,C j ⊆ A₀ j) (i) (t : i ∈ range L) :
      ShortWindows.Placement X (heavy Y₁ C (w*3) i) G C g X₀ Y₀ o times B D :=
    narrow (v i t) (filter_subset ..) (Subset.refl _) (fun j _ => a j)
      (fun j z _ b => ((v i t).place _ (meets.mp z).1 _ (a j b)).1)
  have sc (C : J → Finset I) (i) (t : i ∈ range L) (j) (m : j ∈ heavy Y₁ C (w*3) i) :=
    s i t j (meets.mp m).1
  unfold unitFee
  rw [add_mul,add_mul,mul_right_comm (ShortWindows.lateFee ..)]
  apply three (F:=F) (G:=T) (H:=H) (show 0 < w by linarith)
    (fun i z j a => (y i z j a).1)
  · intro i _ j _ x g
    by_cases a : Q j x
    · exact .inl (mem_filter.mpr ⟨g,a⟩)
    by_cases b : R j x
    · exact .inr (.inl (mem_filter.mpr ⟨g,b,a⟩))
    exact .inr (.inr (mem_filter.mpr ⟨g,b⟩))
  · apply irregular (a₀:=a₀) (σ:=σ) (ι:=ι) (Y:=Y) dim e m p₀ r.scale h₀ c k₀
      (r.local u) (sc F) (cv F fun _ => filter_subset ..)
    exact fun _ _ _ a => ⟨(meets.mp a).2,fun _ b => (mem_filter.mp b).2⟩
  · apply special (Y:=Y) (z₀:=z₀) (a₀:=a₀) (ι:=ι) (σ:=σ) (τ:=τ)
      dim e m p₀ (r.local u) r.pos.le (by linarith) k₀ k₁ (sc T) (cv T fun _ => filter_subset ..)
    intro i a j l
    refine ⟨(meets.mp l).2,?_⟩
    intro x q
    obtain ⟨v,f,g⟩ := mem_filter.mp q
    exact ⟨(y i a j (meets.mp l).1).2.2 _ v,f,g⟩
  apply regular (Y:=Y) (z₀:=z₀) (a₀:=a₀) (ι:=ι) (σ:=σ) (τ:=τ)
    dim e m r u c (sc H) (cv H fun _ => filter_subset ..)
  intro i a j l
  obtain ⟨z,f⟩ := meets.mp l
  obtain ⟨_,b,t⟩ := y i a j z
  exact ⟨f,b,fun x h => ⟨t x (mem_filter.mp h).1,(mem_filter.mp h).2⟩⟩

end
end EpsNets3D.Transversals.Shell
