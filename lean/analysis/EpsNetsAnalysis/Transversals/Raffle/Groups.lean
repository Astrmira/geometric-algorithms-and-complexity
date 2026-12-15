module

public import EpsNetsAnalysis.Transversals.Raffle.Group
public import EpsNetsAnalysis.Transversals.Raffle.Hits

@[expose] public section

namespace EpsNets3D.Transversals.Raffle
noncomputable section
open scoped Classical
open Finset

open Prob Shallow LocalSample Real
variable {I J C κ : Type} [Fintype I] [DecidableEq I]
  {d m p k s n : ℕ} {P : I → Test d} {X T : Finset I} {H : Finset (Finset I)}
  {w t u K : ℝ} {B A : Finset J} {F G : J → Finset I} {l : J → ℕ}


open Ordered
variable [DecidableEq C] [DecidableEq J] [LinearOrder κ]
  {Z : Finset C} {D : C → Finset J} {U : C → Finset I} {r : C → ℝ}

structure Groups (s : ℕ) (X : Finset I) (G : J → Finset I) (A : Finset J)
    (Z : Finset C) (D : C → Finset J) (U : C → Finset I) (r : C → ℝ)
    (p : ℕ) (w : ℝ) (κ : Type) [LinearOrder κ] : Prop where
  cover : ∀ j ∈ A,∃ c ∈ Z,j ∈ D c
  sub : ∀ c ∈ Z,U c ⊆ X
  pos : ∀ c ∈ Z,0 ≤ r c
  cap : X.card ≤ 2^p
  bill : ∑ c ∈ Z,exp (-r c)*(U c).card ≤ X.card
  data : ∀ c ∈ Z,∃ (f : I → κ) (E F : J → Finset I),
    Raffle.Tree f E F G (D c) (U c) s ∧ ∀ j ∈ D c,
      (4:ℝ)^(s+3)*(w*(2+log (price (s+2) p)+r c)) ≤ (F j).card

theorem Groups.net (v : Groups s X G A Z D U r p w κ) (dim : 4 ≤ d)
    (hi : ∀ i ∈ A,Strict P (G i)) (e : 0 < w) :
    Linear G A w (repairRate d (4^(s+3)) * X.card) := by
  apply enough dim (by positivity : 0 < 4^(s+3)) hi e
  · intro j m
    obtain ⟨c,a,b⟩ := v.cover j m
    obtain ⟨f,E,F,h,y⟩ := v.data c a
    have t := h.inside _ b
    have q := (y j b).trans (Nat.cast_le.mpr
      (card_le_card (subset_inter t.2.2 (t.2.1.trans (v.sub c a)))))
    have z := log_nonneg (show (1:ℝ) ≤ price (s+2) p by
      exact_mod_cast Nat.le_trans (by decide : 1 ≤ 4) (price_pos ..))
    have u : w ≤ w*(2+log (price (s+2) p)+r c) :=
      le_mul_of_one_le_right e.le (by linarith [v.pos c a])
    exact (u.trans (le_mul_of_one_le_left (e.le.trans u)
      (one_le_pow₀ (by norm_num)))).trans q
  intro a
  let S := fun c => (D c).image G
  let q := fun c => exp (-r c)*(U c).card/w
  have b (c) (m : c ∈ Z) : Covers X (S c) (4^(s+3)) w (q c) := by
    obtain ⟨f,E,F,h,y⟩ := v.data c m
    exact group h ((card_le_card (v.sub c m)).trans v.cap) a (v.pos c m) (v.sub c m) y
  refine (combine Z S q b).smaller ?_ ?_
  · intro B m
    obtain ⟨j,c,rfl⟩ := mem_image.mp m
    obtain ⟨u,y,z⟩ := v.cover _ c
    exact mem_biUnion.mpr ⟨u,y,mem_image_of_mem _ z⟩
  unfold q
  simp only [div_eq_mul_inv,←sum_mul]
  exact mul_le_mul_of_nonneg_right v.bill (by positivity)

end
end EpsNets3D.Transversals.Raffle
