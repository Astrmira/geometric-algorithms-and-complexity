module

public import EpsNetsAnalysis.Transversals.Shell.Interior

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


structure Aligned (X S : Finset I) (Y g : I → ℝ)
    (b : ℕ) (ξ : ℤ) (t a : ℝ) (ι : ℤ) (σ τ : Bool) (i : ℕ) (p : I) : Prop
    extends Interior X S Y g b ξ t a i p where
  shift : close b ξ t i ι
  hor : col τ g i p=label τ ((i:ℤ)+5) t
  vert : row σ (rough b ι) Y i p=label σ (rough b ι i) a

theorem align (h : Interior X S Y g b ξ t a i p) (e : 0 < b) (r : close b ξ t i ι) :
    ∃ σ τ,Aligned X S Y g b ξ t a ι σ τ i p := by
  obtain ⟨σ,c⟩ := h.coarse e r.1
  obtain ⟨τ,d⟩ := side h.time
  exact ⟨σ,τ,h,r,d,c⟩

theorem Aligned.inner_part (h : Aligned X S Y g b ξ t a ι σ τ i p) (e : 0 < b) :
    Cross.inner X (row σ (deep b ι) Y) (thin τ g) g (fun x => -Y x) i p S := by
  by_cases m : label σ (deep b ι i) (Y p)=label σ (deep b ι i) a
  · right
    intro q v
    obtain ⟨s,c⟩ := mem_filter.mp v
    obtain ⟨k,l,n⟩ := Cross.inside.mp s
    exact h.vertical e h.shift.2 k n l m c
  left
  intro q v
  obtain ⟨s,c⟩ := mem_filter.mp v
  obtain ⟨k,l,n⟩ := Cross.inside.mp s
  exact h.horizontal e h.shift.2 k n l m c

theorem Aligned.common (h : Aligned X S Y g b ξ t a ι σ τ i p)
    (l : Aligned X S Y g b ξ t a ι σ τ j q) (u : i ≤ j) :
    row σ (rough b ι) Y i p=row σ (rough b ι) Y i q ∧ col τ g j p=col τ g j q := by
  have v : rough b ι j ≤ rough b ι i := by
    unfold rough;have := growing b u;omega
  exact ⟨h.vert.trans (nested v l.vert).symm,(nested (show (i:ℤ)+5 ≤ j+5 by omega)
    h.hor).trans l.hor.symm⟩

theorem block_qty (X : Finset I) (Y : I → ℝ) (s : Bool) (F : ℕ → ℤ) (i : ℕ) (p : I) :
    Cross.qty X (row s F Y i) p = ((block X Y s (F i) (Y p)).card:ℝ) := by
  unfold Cross.qty
  congr 2
  ext x
  rw [Cross.mem,member]
  rfl

theorem walk {K : ℝ} (e : 0 < b) (v : ∀ p ∈ A,f p < D)
    (h : ∀ p ∈ A,Aligned X S Y g b ξ t a ι σ τ (f p) p)
    (u : ∀ p ∈ A,¬small X Y σ (rough b ι) (deep b ι) K (Y p) (f p)) :
    Cross.Walk X (row σ (rough b ι) Y) (col τ g) (row σ (deep b ι) Y)
      (thin τ g) g (fun x => -Y x) D K f A S := by
  refine ⟨fun _ m => (h _ m).member,fun _ m => (h _ m).contains,v,?_,
    fun _ m _ n t => (h _ m).common (h _ n) t⟩
  intro x d
  refine ⟨?_,(h x d).inner_part e⟩
  rw [Cross.regular,block_qty,block_qty]
  exact not_lt.mp (u x d)

end
end EpsNets3D.Transversals.Shell
