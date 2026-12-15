module

public import EpsNetsAnalysis.Transversals.Shell.Tariff
public import EpsNetsAnalysis.Transversals.Shell.Crossing
public import EpsNetsAnalysis.Transversals.TimeGrid.Assignment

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


open TimeGrid Occurrences

/-- 每条查询沿纵向首次跨过点数门限时确定新起点。起始层和格号由点与点数档确定。 -/
theorem restart (dim : 4 ≤ d) (e : 0 < b) (m : X.card ≤ 2^P₀)
    (r : Cross.Regime N D L M K W (w*4*3) h) (u : X.card ≤ N) (w₀ : 1 ≤ w)
    (c : ShortWindows.slack (length b) P₀ D ≤ h) (h₀ : 0 < h)
    (k₀ : 0 < K₀) (k₁ : K₀ ≤ K)
    (r₀ : 0 < R) (q₀ : P₀ < Q*R)
    (s : ∀ i ∈ range L,∀ j ∈ Y₁ i,Strict P (G j))
    (v : ∀ i ∈ range L,ShortWindows.Placement X (Y₁ i) G A₀ g X₀ Y₀ o times B D)
    (y : ∀ i ∈ range L,∀ j ∈ Y₁ i,2^i/w ≤ (A₀ j).card ∧ ((G j).card:ℝ) ≤ 2*2^i ∧
      ∀ p ∈ A₀ j,Interior X (G j) Y g b (z₀ j) (o j) (a₀ j) (times j p) p ∧
        p ∈ block X Y σ (start b (index b (z₀ j) (o j)) (times j p)) (a₀ j) ∧
        Last X Y σ R b (index b (z₀ j) (o j)) (a₀ j) (times j p)) :
    Budget G Y₁ L M (lateFee d b P₀ D L M w h K K₀*Q*X.card) := by
  let l := fun j => index b (z₀ j) (o j)
  have find (j) (z : j ∈ queries Y₁ L) : ∃ ι,
      Gate X Y σ (a₀ j) (threshold X Y σ R (l j) (a₀ j)) ι := by
    obtain ⟨i,t,d⟩ := query.mp z
    obtain ⟨x,hx⟩ := occupied (show 0 < w by linarith) (y _ t _ d).1
    obtain ⟨_,b,f⟩ := (y i t j d).2.2 x hx
    exact gate f (initial_room b _)
  choose! ι stop using find
  let k := fun j => tag Y σ X R (l j) (a₀ j) (ι j)
  have a (c) (z : c ∈ (queries Y₁ L).image k) : Active X Y σ R Q c := by
    obtain ⟨j,t,rfl⟩ := mem_image.mp z
    exact (stop j t).active r₀ q₀ m
  rw [mul_assoc]
  apply Budget.byKey k (nonnegative r.pos r.nonempty w₀ h₀.le k₀ k₁ ..) (share a)
  intro z _
  have sub : site X Y σ z ⊆ X := filter_subset ..
  have all (i) (t : i ∈ range L) (j) (h : j ∈ assigned (Y₁ i) k z)
      (p) (o₁ : p ∈ A₀ j) :
      p ∈ site X Y σ z ∧ close b (z₀ j) (o j) (times j p) z.2.1 := by
    obtain ⟨d,t₀⟩ := Occurrences.member.mp h
    obtain ⟨_,u,l⟩ := (y i t j d).2.2 _ o₁
    rw [←t₀]
    exact (stop j (query.mpr ⟨_,t,d⟩)).encloses u l
  apply late (ι:=z.2.1) (P:=P) (Y:=Y) (g:=g) (z₀:=z₀) (o:=o) (a₀:=a₀)
    (times:=times) (B:=B) (X₀:=X₀) (Y₀:=Y₀) (A₀:=A₀)
    dim e ((card_le_card sub).trans m) r ((card_le_card sub).trans u) w₀ c h₀ k₀ k₁
  · exact fun _ t _ n => s _ t _ (Occurrences.member.mp n).1
  · exact fun i t => narrow (v i t) (filter_subset ..) sub (fun _ _ => Subset.refl _)
      (fun _ h _ z => (all _ t _ h _ z).1)
  intro i t j n
  obtain ⟨q,l,v⟩ := y _ t _ (Occurrences.member.mp n).1
  exact ⟨q,l,fun _ g => ⟨(v _ g).1.restrict (all _ t _ n _ g).1 sub,(all _ t _ n _ g).2⟩⟩

end
end EpsNets3D.Transversals.Shell
