module

public import EpsNetsAnalysis.Transversals.ShortWindows.Placement
public import EpsNetsAnalysis.Transversals.TimeGrid.Budget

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


theorem single {f : I → ℕ} (s : TimeGrid.Sparse f A w h) :
    (A.card:ℝ) ≤ (A.image f).card*(w*h) := by
  have m : (A.card:ℝ) = ∑ t ∈ A.image f,∑ _x ∈ A.filter (fun x => f x=t),(1:ℝ) := by
    rw [sum_fiberwise_of_maps_to (show ∀ x ∈ A,f x ∈ A.image f from
      fun _ r => mem_image_of_mem _ r),sum_const,nsmul_eq_mul,mul_one]
  rw [m]
  apply (sum_le_sum (g:=fun _ => w*h) ?_).trans_eq
  · rw [sum_const,nsmul_eq_mul]
  intro t _
  rw [sum_const,nsmul_eq_mul,mul_one]
  simpa only [sub_self,zero_add] using s (A.filter fun x => f x=t) (filter_subset ..)
    t t le_rfl (fun _ b => ⟨(mem_filter.mp b).2.ge,(mem_filter.mp b).2.le⟩)

theorem few_times {q C : ℝ}
    (net : TimeGrid.Windows S Y F times C h) (a : 0 < q) (v : 0 < t) (e : 0 < h)
    (data : ∀ j ∈ Y,2^i/q ≤ (F j).card ∧ (((F j).image (times j)).card:ℝ) ≤ t) :
    Raffle.Linear S Y (2^i) (2*q*t*h*C) := by
  let w := (2:ℝ)^i/(2*q*t*h)
  have p : 0 < w := by unfold w;positivity
  obtain ⟨V,l,r⟩ := net w p
  apply TimeGrid.increase _ (by positivity : 0 < 2*q*t*h)
  refine ⟨V,l,?_⟩
  intro j m
  by_contra! y
  have u := ((data j m).1.trans (single (r j m y))).trans
    (mul_le_mul_of_nonneg_right (data j m).2 (by positivity))
  have d : t*(w*h) = 2^i/q/2 := by unfold w;field_simp
  rw [d] at u
  linarith only [u,show (0:ℝ) < 2^i/q by positivity]

end
end EpsNets3D.Transversals.ShortWindows
