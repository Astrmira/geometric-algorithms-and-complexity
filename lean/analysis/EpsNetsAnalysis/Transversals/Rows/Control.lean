module

public import EpsNetsAnalysis.Transversals.Rows.Price

@[expose] public section

namespace EpsNets3D.Transversals.Rows
noncomputable section
open scoped Classical
open Finset

open Real
variable {I X T : Type} [LinearOrder T] {S U V W : Finset I} {F G : I → X → Prop}
  {w : I → ℝ} {f : X → T} {y : X → ℕ} {lo hi : I → ℕ} {s t a b c : ℝ} {m n r k p : ℕ}


/-- 子问题在自己的位置上达到门槛时，只要求选出的原始标签覆盖该位置。 -/
def Control (S : Finset I) (F : I → X → Prop) (D : X → ℝ) (c : ℝ) :=
  ∀ a : ℝ,0 < a → ∀ n : ℕ, ∃ V : ℕ → Finset I,
    (∀ r ∈ Icc 1 n,V r ⊆ S ∧ ∀ x,a*r ≤ D x → ∃ i ∈ V r,F i x) ∧
    a*(∑ r ∈ Icc 1 n, ((V r).card:ℝ)) ≤ c

theorem Bound.control (h : Bound U G w c) (v : U ⊆ S)
    (g : ∀ i ∈ U,∀ x,G i x → F i x) : Control S F (depth U G w) c := by
  intro a t n
  have e (r : ℕ) : ∃ V : Finset I,0 < r → Covers U G w (a*r) V ∧ V.card=price U G w (a*r) := by
    by_cases p : 0 < r
    · obtain ⟨V,h,q⟩ := attain (by positivity : 0 < a*r) U G w
      exact ⟨V,fun _ => ⟨h,q⟩⟩
    exact ⟨∅,fun l => (p l).elim⟩
  choose V z using e
  refine ⟨V,fun i y => ?_,?_⟩
  · have u := (z i (mem_Icc.mp y).1).1
    refine ⟨u.1.trans v,fun x p => ?_⟩
    obtain ⟨j,m,b⟩ := u.2 x p
    exact ⟨j,m,g j (u.1 m) x b⟩
  apply le_trans _ (h a t n)
  exact mul_le_mul_of_nonneg_left (sum_le_sum fun i m =>
    Nat.cast_le.mpr (z i (mem_Icc.mp m).1).2.le) t.le

variable {D E : X → ℝ}

theorem Control.combine (h : Control S F D s) (g : Control S F E t)
    (u : 0 < b) (v : 0 < c) (e : b+c=1) :
    Control S F (fun x => D x+E x) (s/b+t/c) := by
  intro a p n
  obtain ⟨L,f,q⟩ := h _ (mul_pos p u) n
  obtain ⟨R,l,d⟩ := g _ (mul_pos p v) n
  refine ⟨fun r => L r ∪ R r,fun r m => ⟨union_subset (f _ m).1 (l _ m).1,?_⟩,?_⟩
  · intro x y
    by_cases z : a*b*r ≤ D x
    · obtain ⟨i,i0,h⟩ := (f _ m).2 x z
      exact ⟨i,mem_union_left _ i0,h⟩
    obtain ⟨i,i0,h⟩ := (l _ m).2 x (by linarith [congrArg (fun w => a*w*r) e])
    exact ⟨i,mem_union_right _ i0,h⟩
  have bound (r : ℕ) (_ : r ∈ Icc 1 n) :
      ((L r ∪ R r).card:ℝ) ≤ (L r).card+((R r).card:ℝ) := by exact_mod_cast card_union_le _ _
  apply (mul_le_mul_of_nonneg_left (sum_le_sum bound) p.le).trans
  rw [sum_add_distrib,mul_add]
  exact add_le_add ((le_div_iff₀ u).mpr (by rwa [mul_right_comm]))
    ((le_div_iff₀ v).mpr (by rwa [mul_right_comm]))

theorem Control.finish (h : Control S F D s) (e : ∀ x,depth S F w x ≤ D x) (q : s ≤ c) :
    Bound S F w c := by
  intro a p n
  obtain ⟨V,u,v⟩ := h a p n
  apply le_trans _ (v.trans q)
  apply mul_le_mul_of_nonneg_left _ p.le
  apply sum_le_sum
  intro r m
  have g : Covers S F w (a*r) (V r) :=
    ⟨(u r m).1,fun x z => (u r m).2 x (z.trans (e x))⟩
  exact Nat.cast_le.mpr g.le


end
end EpsNets3D.Transversals.Rows
