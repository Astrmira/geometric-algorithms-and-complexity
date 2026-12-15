module

public import EpsNetsAnalysis.Transversals.Vander.Labels

@[expose] public section

namespace EpsNets3D.Transversals.Vander
noncomputable section
open scoped Classical
open Finset

open Real Polynomial
variable {b k n i j : ℕ} {P Q : ℝ[X]} {x y z t u v a d s : ℝ}

open PowerSlice CurveOrder
variable {I J : Type} {U S A : Finset I} {p q : I} {V Y : I → ℝ}
  {l r c o : ℝ} {D : ℕ}

variable {F : Panel b}


open BandCover Shallow
variable [Fintype I] [DecidableEq I] [DecidableEq J]
  {G A₀ : J → Finset I} {Y₁ : ℕ → Finset J} {Z : Finset I}
  {m N : ℕ} {w : ℝ} {P₀ : I → Test m} {C : Design}


def price (C : Design) (m b n : ℕ) (w : ℝ) :=
  b*(b:ℝ)*C.allFee m n (w*(b*b)) (margin b n)

theorem budget (e : Thick b n) (pos : 0 < b) (fit : Fit C n N (w*(b*b)*2))
    (u : 1 ≤ w) (dim : 4 ≤ m) (v : U.card ≤ N)
    (a : Spread Z V C.D) (z : p ∈ Z) (l : U ⊆ Z) (g : ∀ x ∈ U,V x < V p)
    (s : ∀ i ∈ range C.L,∀ j ∈ Y₁ i,Strict P₀ (G j))
    (y : ∀ i ∈ range C.L,∀ j ∈ Y₁ i,2^i/w ≤ (A₀ j).card ∧ ((G j).card:ℝ) ≤ 2*2^i ∧
      Region U (G j) (A₀ j) V Y (V p) b) :
    TimeGrid.Budget G Y₁ C.L C.M (price C m b n w*U.card) := by
  have t (j) (r : j ∈ TimeGrid.queries Y₁ C.L) :
      ∃ T : ℕ × ℕ → Finset I,(∀ x ∈ A₀ j,∃ k ∈ labels b,x ∈ T k) ∧
      ∀ k,(T k).Nonempty → Charted U (G j) (T k) V Y (axis n k.1 k.2 V (V p)) (margin b n) n := by
    obtain ⟨i,a,f⟩ := TimeGrid.query.mp r
    exact (y i a j f).2.2.split e g
  choose! T k h using t
  let F := fun a j => T j a
  let B := C.allFee m n (w*(b*b)) (margin b n)*U.card
  have r : price C m b n w*U.card=∑ _ ∈ labels b,B := by
    rw [sum_const,nsmul_eq_mul,number,price,mul_assoc]
  rw [r]
  have p₁ : 1 ≤ (b:ℝ) := by exact_mod_cast pos
  have w₁ := one_le_mul_of_one_le_of_one_le u (one_le_mul_of_one_le_of_one_le p₁ p₁)
  apply BandCover.split (Q:=F) (B:=fun _ => B) (number b).le (zero_lt_one.trans_le u)
    (by positivity) (fun _ i _ t => (y _ i _ t).1)
  · exact fun _ i _ d => k _ (TimeGrid.query.mpr ⟨_,i,d⟩)
  intro k t
  obtain ⟨i,j⟩ := mem_product.mp t
  have q : 0 < slope k.1 k.2 := div_pos (Nat.cast_pos.mpr (mem_Icc.mp i).1)
    (Nat.cast_pos.mpr (mem_Icc.mp j).1)
  apply collate (A₀:=F k) (Y:=Y) fit w₁ dim v (margin_pos b e.pos)
    (diameter a e (mem_Icc.mp i).2 (mem_Icc.mp j).1 z l g)
    (fun _ _ _ f => monotone e.pos q (g _ f)) (fun _ t _ r => s _ t _ (meets.mp r).1)
  intro i t j r
  obtain ⟨d,b⟩ := meets.mp r
  exact ⟨b,(y i t j d).2.1,h j (TimeGrid.query.mpr ⟨_,t,d⟩) k
    (TimeGrid.occupied (A:=F k) (j:=j) (zero_lt_one.trans_le w₁) b)⟩

end
end EpsNets3D.Transversals.Vander
