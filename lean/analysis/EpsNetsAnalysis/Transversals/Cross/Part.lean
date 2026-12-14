module

public import EpsNetsAnalysis.Transversals.TimeGrid.Slow

@[expose] public section

namespace EpsNets3D.Transversals.Cross
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J α β γ ζ : Type} {X A B Y : Finset I} {x y : I}
  {f : I → α} {g : I → β} {c : I → γ} {t : I → ζ}
  {d i j k l a b p n D : ℕ} {K M w u v : ℝ}


/-- 以标号确定分区中的一块，允许不同标号代表同一位置。 -/
def part (X : Finset I) (f : I → α) (x : I) := X.filter fun y => f y = f x

def pair (f : I → α) (g : I → β) (x : I) := (f x,g x)

theorem mem : y ∈ part X f x ↔ y ∈ X ∧ f y = f x := mem_filter

theorem here (f : I → α) (h : x ∈ X) : x ∈ part X f x := mem.mpr ⟨h,rfl⟩

theorem sub (f : I → α) (x : I) : part X f x ⊆ X := filter_subset ..

theorem pos (f : I → α) (h : x ∈ X) : (0:ℝ) < (part X f x).card :=
  Nat.cast_pos.mpr (card_pos.mpr ⟨x,here f h⟩)

theorem same (X : Finset I) (h : f x = f y) : part X f x = part X f y := by
  unfold part;rw [h]

theorem refine (h : ∀ x ∈ X,∀ y ∈ X,f x = f y → g x = g y) (m : x ∈ X) :
    part X f x ⊆ part X g x := by
  intro y p
  obtain ⟨u,v⟩ := mem.mp p
  exact mem.mpr ⟨u,h y u x m v⟩

theorem inside : y ∈ part X (pair f g) x ↔ y ∈ X ∧ f y = f x ∧ g y = g x := by
  simp [mem,pair]

theorem nested : part (part X f x) g x = part X (pair f g) x := by
  ext;rw [mem,mem,inside,and_assoc]

theorem swap (f : I → α) (z : I → I → ℝ) (X : Finset I) :
    ∑ x ∈ X, ∑ y ∈ part X f x,z x y = ∑ y ∈ X, ∑ x ∈ part X f y,z x y := by
  simp only [part,sum_filter]
  rw [sum_comm]
  exact sum_congr rfl fun y _ => sum_congr rfl fun x _ => by simp only [eq_comm (a := f y)]

theorem distribute (f : I → α) (z : I → ℝ) (X : Finset I) :
    ∑ x ∈ X,((part X f x).card:ℝ)*z x = ∑ y ∈ X,∑ x ∈ part X f y,z x := by
  simpa only [sum_const,nsmul_eq_mul] using swap f (fun x _ => z x) X

theorem units (X : Finset I) (f : I → α) :
    ∑ x ∈ X,((part X f x).card:ℝ)⁻¹ = ((X.image f).card:ℝ) := by
  rw [←sum_fiberwise_of_maps_to (show ∀ x ∈ X,f x ∈ X.image f from
    fun x m => mem_image_of_mem _ m)]
  have h : ∀ a ∈ X.image f,
      ∑ y ∈ X.filter (fun y => f y=a),((part X f y).card:ℝ)⁻¹ = 1 := by
    intro a t
    obtain ⟨x,m,rfl⟩ := mem_image.mp t
    change ∑ y ∈ part X f x,((part X f y).card:ℝ)⁻¹ = 1
    rw [sum_congr rfl (g:=fun _ => ((part X f x).card:ℝ)⁻¹)
      (fun y l => by rw [same X (mem.mp l).2]),sum_const,nsmul_eq_mul,
      mul_inv_cancel₀ (pos f m).ne']
  rw [sum_congr rfl h,sum_const,nsmul_eq_mul,mul_one]

end
end EpsNets3D.Transversals.Cross
