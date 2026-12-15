module

public import EpsNetsAnalysis.Transversals.Cross.Part

@[expose] public section

namespace EpsNets3D.Transversals.Cross
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J α β γ ζ : Type} {X A B Y : Finset I} {x y : I}
  {f : I → α} {g : I → β} {c : I → γ} {t : I → ζ}
  {d i j k l a b p n D : ℕ} {K M w u v : ℝ}


theorem exchange (A B : Finset I) (f : I → α) (z : I → ℝ) :
    ∑ x ∈ A, ((part B f x).card:ℝ)*z x =
    ∑ y ∈ B,∑ x ∈ part A f y,z x := by
  have t : ∑ x ∈ A, ∑ _y ∈ part B f x,z x =
      ∑ y ∈ B,∑ x ∈ part A f y,z x := by
    simp only [part,sum_filter]
    rw [sum_comm]
    exact sum_congr rfl fun y _ => sum_congr rfl fun x _ => by
      simp only [show f y = f x ↔ f x = f y from eq_comm]
  simpa only [sum_const,nsmul_eq_mul] using t

theorem one_class (X : Finset I) (f : I → α) (x : I) :
    ∑ y ∈ part X f x,((part X f y).card:ℝ)⁻¹ ≤ 1 := by
  rw [sum_congr rfl (g:=fun _ => ((part X f x).card:ℝ)⁻¹)
      (fun y l => by rw [same X (mem.mp l).2]),sum_const,nsmul_eq_mul]
  by_cases e : (part X f x).card=0
  · simp [e]
  rw [mul_inv_cancel₀ (by exact_mod_cast e)]

theorem average (A B : Finset I) (f : I → α) :
    ∑ x ∈ A, ((part B f x).card:ℝ)*((part A f x).card:ℝ)⁻¹ ≤ B.card := by
  rw [exchange]
  exact (sum_le_sum (fun y _ => one_class A f y)).trans_eq
    (by rw [sum_const,nsmul_eq_mul,mul_one])

theorem localise (h : ∀ x ∈ X,∀ y ∈ X,f x = f y → g x = g y)
    (s : y ∈ part X g x) :
    part (part X g x) f y = part X f y := by
  obtain ⟨p,u⟩ := mem.mp s
  ext z
  rw [mem,mem,mem]
  exact ⟨fun ⟨⟨r,_⟩,t⟩ => ⟨r,t⟩,fun ⟨r,t⟩ => ⟨⟨r,(h z r y p t).trans u⟩,t⟩⟩

theorem split_cost (m : ∀ x ∈ X,∀ y ∈ X,f x = f y → g x = g y)
    (k : ∀ x ∈ X,(((part X g x).image f).card:ℝ) ≤ w) :
    ∑ x ∈ X, ((part X g x).card:ℝ)*((part X f x).card:ℝ)⁻¹ ≤ X.card*w := by
  rw [distribute]
  apply (sum_le_sum (g:=fun _ => w) ?_).trans_eq
  · rw [sum_const,nsmul_eq_mul]
  intro x h
  apply le_trans _ (k x h)
  rw [←units]
  exact le_of_eq (sum_congr rfl fun _ s => by rw [localise m s])

end
end EpsNets3D.Transversals.Cross
