module

public import EpsNetsAnalysis.Transversals.ShortWindows.Slack

@[expose] public section

namespace EpsNets3D.Transversals.ShortWindows
noncomputable section
open scoped Classical
open Finset

open Real Occurrences
variable {I J : Type} {D L i j a b d s p : ℕ} {x y w t h r : ℝ}
  {X A : Finset I} {Y : Finset J} {S : J → Finset I}

open CurveOrder Shallow
variable {g t₀ : I → ℝ} {F : J → Finset I} {times : J → I → ℕ}
  {origin : J → ℝ} {B : J → Branch b} {X₀ Y₀ : I → ℝ} {P : I → Test d} {u : I} {c : J}


variable [DecidableEq I] [DecidableEq J] [Fintype I]
  {Z : Finset J} {l r₀ : J → ℕ} {A₀ : J → Finset I}

def rate (d b : ℕ) := factor (length b)*repair d (length b)

theorem rate_pos (d b : ℕ) : 0 < rate d b := mul_pos (factor_pos _) (repair_pos _ _)

theorem Placement.cover (v : Placement X Y S F g X₀ Y₀ origin times B D)
    (q : 0 < D) (e : 0 < b) (m : X.card ≤ 2^p) (dim : 4 ≤ d)
    (s : ∀ j ∈ Y,Shallow.Strict P (S j)) (u : Z ⊆ Y)
    (cost : slack (length b) p D ≤ h) (p₀ : 0 < w)
    (a : ∀ j ∈ Z,Witness (F j) (times j) D w h (l j) (r₀ j) (A₀ j)) :
    Raffle.Linear S Z (w/factor (length b)) (repair d (length b)*X.card) := by
  let k := fun j => tag (l j) (r₀ j) (origin j)
  have f₀ := factor_pos (length b)
  have y (c) (r : c ∈ Z.image k) : c.1 ∈ range D ×ˢ range D := by
    obtain ⟨j,t,rfl⟩ := mem_image.mp r
    have l := a j t
    exact mem_product.mpr ⟨mem_range.mpr (l.1.trans_lt l.2.1),mem_range.mpr l.2.1⟩
  apply groups (U:=strip X g) (F:=fun c => tariff D c.1) (k:=k) dim m
    (fun j z => s j (u z)) (fun _ _ => filter_subset ..)
    (fun _ _ => tariff_pos q _) (bound q y X g) (div_pos p₀ f₀)
  intro c _
  refine ⟨_,_,_,(v.works u l r₀ c).tree e (path ..),?_⟩
  intro j t
  obtain ⟨b₀,rfl⟩ := member.mp t
  have h := a j b₀
  apply le_trans _ (Nat.cast_le.mpr (card_le_card (v.pieces (u b₀) h)))
  rw [←mul_assoc,mul_div_cancel₀ _ f₀.ne']
  exact (mul_le_mul_of_nonneg_left (discount q h.1 cost) p₀.le).trans h.2.2.2.2

theorem Placement.windows (v : Placement X Y S F g X₀ Y₀ origin times B D)
    (q : 0 < D) (e : 0 < b) (m : X.card ≤ 2^p) (dim : 4 ≤ d)
    (s : ∀ j ∈ Y,Shallow.Strict P (S j)) (cost : slack (length b) p D ≤ h) :
    TimeGrid.Windows S Y F times (rate d b*X.card) h := by
  intro w a
  let Z := Y.filter fun j => ¬TimeGrid.Sparse (times j) (F j) w h
  have sub : Z ⊆ Y := filter_subset ..
  have p (j) (m : j ∈ Z) := witness a ((slack_pos _ _ q).trans cost)
    (fun x k => (v.place _ (sub m) x k).2.1) (mem_filter.mp m).2
  choose! l r A g using p
  obtain ⟨V,c,t⟩ := v.cover q e m dim s sub cost a g
  rw [div_mul_eq_mul_div,div_le_iff₀' (factor_pos _),←mul_assoc] at c
  refine ⟨V,c,?_⟩
  intro j k y
  by_contra b
  obtain ⟨x,h,l⟩ := t j (mem_filter.mpr ⟨k,b⟩)
  exact y x h l

end
end EpsNets3D.Transversals.ShortWindows
