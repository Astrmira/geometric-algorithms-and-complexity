module

public import EpsNetsAnalysis.Transversals.ShortWindows.Labels

@[expose] public section

namespace EpsNets3D.Transversals.ShortWindows
noncomputable section
open scoped Classical
open Finset

open Real Occurrences
variable {I J : Type} {D L i j a b d s p : ℕ} {x y w t h r : ℝ}
  {X A : Finset I} {Y : Finset J} {S : J → Finset I}


theorem capacity {g : I → ℝ} {Z : Finset Tag} (x : I) (y : ℕ × ℕ) :
    ((through Z (strip X g) x).filter fun c => c.1=y).card ≤ count y.1 y.2 := by
  let u := addr (g x) y.1
  let n := count y.1 y.2
  let L := Ioc (u-n) u
  have a : ((through Z (strip X g) x).filter fun c => c.1=y) ⊆ L.image (Prod.mk y) := by
    rintro ⟨⟨i,j⟩,z⟩ m
    obtain ⟨h,rfl⟩ := mem_filter.mp m
    obtain ⟨p,q⟩ := (in_strip.mp (incident.mp h).2).2
    refine mem_image.mpr ⟨z,mem_Ioc.mpr ⟨?_,p⟩,rfl⟩
    exact sub_lt_iff_lt_add.mpr q
  apply ((card_le_card a).trans card_image_le).trans
  simp [L,n,Int.card_Ioc]

def tariff (D : ℕ) (y : ℕ × ℕ) := log ((D:ℝ)^2*count y.1 y.2)

theorem tariff_pos (p : 0 < D) (y : ℕ × ℕ) : 0 ≤ tariff D y := by
  apply log_nonneg
  exact_mod_cast (show 1 ≤ D^2*count y.1 y.2 by change 0 < _;unfold count;positivity)

theorem pay (p : 0 < D) (y : ℕ × ℕ) :
    count y.1 y.2*exp (-tariff D y) ≤ ((D:ℝ)^2)⁻¹ := by
  have q : 0 < count y.1 y.2 := by unfold count;positivity
  rw [exp_neg,tariff,exp_log (by positivity)]
  apply le_of_eq
  field_simp

theorem bound {Z : Finset Tag} (p : 0 < D) (u : ∀ c ∈ Z,c.1 ∈ range D ×ˢ range D)
    (X : Finset I) (g : I → ℝ) :
    ∑ c ∈ Z,exp (-tariff D c.1)*(strip X g c).card ≤ X.card := by
  apply le_trans _ (one_mul (X.card:ℝ)).le
  apply bill (fun _ _ => filter_subset ..)
  intro x _
  apply (charge (n:=fun y => count y.1 y.2) (g:=Prod.fst)
    (u:=fun y => exp (-tariff D y))
    (fun _ b => u _ (incident.mp b).1) (fun y _ => capacity x y)
    (fun _ _ => (exp_pos _).le) (fun y _ => pay p y)).trans
  rw [card_product,card_range,Nat.cast_mul,←sq,mul_inv_cancel₀ (by positivity)]

end
end EpsNets3D.Transversals.ShortWindows
