module

public import EpsNetsAnalysis.Transversals.Cross.Most

@[expose] public section

namespace EpsNets3D.Transversals.Cross
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J α β γ ζ : Type} {X A B Y : Finset I} {x y : I}
  {f : I → α} {g : I → β} {c : I → γ} {t : I → ζ}
  {d i j k l a b p n D : ℕ} {K M w u v : ℝ}


def qty (X : Finset I) (f : I → α) (x : I) := ((part X f x).card:ℝ)

theorem per_class {P : I → Prop} (f : I → α)
    (t : ∀ x ∈ X,exp K*qty (failSet X P) f x ≤ qty X f x) :
    Most X K X.card P := by
  let Y := failSet X P
  have p (x) (m : x ∈ Y) : ((part X f x).card:ℝ)*((part X f x).card:ℝ)⁻¹ = 1 :=
    mul_inv_cancel₀ (pos f (failure.mp m).1).ne'
  have q : (Y.card:ℝ) = ∑ y ∈ X, ∑ x ∈ part Y f y, ((part X f x).card:ℝ)⁻¹ := by
    rw [← exchange,sum_congr rfl p,sum_const,nsmul_eq_mul,mul_one]
  change exp K*(Y.card:ℝ) ≤ _
  rw [q,mul_sum]
  apply (sum_le_sum (g:=fun _ => (1:ℝ)) ?_).trans_eq
  · rw [sum_const,nsmul_eq_mul,mul_one]
  intro y u
  rw [sum_congr rfl (g:=fun _ => ((part X f y).card:ℝ)⁻¹)
    (fun x m => by rw [same X (mem.mp m).2]),sum_const,nsmul_eq_mul,←mul_assoc]
  exact (mul_le_mul_of_nonneg_right (t y u) (inv_nonneg.mpr (pos f u).le)).trans_eq
    (mul_inv_cancel₀ (pos f u).ne')

def initial (X : Finset I) (f : I → α) (z : I → ℝ) (x : I) :=
  (part X f x).filter fun y => z y ≤ z x

theorem ranks (X : Finset I) (f : I → α) (z : I → ℝ) (K : ℝ) :
    Most X K X.card (fun x => qty X f x ≤ exp K*(initial X f z x).card) := by
  apply per_class f
  intro x _
  let Y := failSet X (fun x => qty X f x ≤ exp K*(initial X f z x).card)
  change exp K*qty Y f x ≤ _
  rcases (part Y f x).eq_empty_or_nonempty with l|l
  · simp [qty,l]
  obtain ⟨y,m,u⟩ := exists_max_image _ z l
  have t := (mem.mp m).2
  have a := not_le.mp (failure.mp (mem.mp m).1).2
  rw [qty,same X t] at a
  apply le_trans _ a.le
  apply mul_le_mul_of_nonneg_left _ (exp_pos _).le
  apply Nat.cast_le.mpr
  apply card_le_card
  intro b v
  obtain ⟨s,g⟩ := mem.mp v
  exact mem_filter.mpr ⟨mem.mpr ⟨(failure.mp s).1,g.trans t.symm⟩,u b v⟩

end
end EpsNets3D.Transversals.Cross
