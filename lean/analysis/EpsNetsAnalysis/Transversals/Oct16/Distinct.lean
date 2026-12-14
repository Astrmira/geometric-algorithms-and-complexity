module

public import EpsNetsAnalysis.Transversals.Oct16.Comparisons

@[expose] public section

namespace EpsNets3D.Transversals.Oct16
noncomputable section
open scoped Classical
open Finset

open Real Nav BinaryGrid Grid Embedding16 Fusion16
variable {k b d n i j : ℕ} {I J A : Type} {x y z u v t w : ℝ}

variable {R : ℝ}

open Dyadic16
variable {D V U F : ℝ} {p : 1 ≤ k}

theorem separated (h : 1 ≤ b) (p : 1 ≤ k) :
    Function.Injective (label (b:=b) (k:=k)) := by
  rintro ⟨i,e,r⟩ ⟨j,f,s⟩ u
  have w := tiny_pos (big_enough h p)
  let t := tiny (big b k)
  have a (l : Fin 2) :
      t*bent e (t*line r) l = if i=j then t*bent f (t*line s) l else 0 := by
    have q := congrFun u (.inr (i,l))
    simpa [label,pair,singleBlock,t] using q
  have c : i=j := by
    by_contra n
    apply bent_ne e (t*line r)
    funext l
    have m := a l
    rw [ite_eq_right n] at m
    exact (mul_eq_zero.mp m).resolve_left w.ne'
  subst j
  have q : bent e (t*line r) = bent f (t*line s) := by
    funext l
    exact mul_left_cancel₀ w.ne' ((a l).trans (ite_eq_left rfl))
  obtain ⟨m,d⟩ := recover (big_enough h p) (x:=line r) (y:=line s)
    (digit_abs h _ _) (digit_abs h _ _) q
  have z : -t^2*factor k r.val.1= -t^2*factor k s.val.1 := congrFun u (.inl 2)
  have a' : 2*t^2*factor k r.val.1*col r = 2*t^2*factor k s.val.1*col s :=
    congrFun u (.inl 1)
  have v := mul_left_cancel₀ (show -(t^2)≠0 from neg_ne_zero.mpr (pow_ne_zero 2 w.ne')) z
  have n := factor_unique (mem_labels.mp (full r)).1 (mem_labels.mp (full s)).1 v
  rw [v] at a'
  have w' : 0 < t := w
  have l := mul_left_cancel₀ (show 2*t^2*factor k s.val.1≠0 by have := factor_pos k s.val.1; positivity) a'
  have r₀ := mem_cells.mp (corner_mem (full r))
  have s₀ := mem_cells.mp (corner_mem (full s))
  have e₁ := digit_unique r₀.1 s₀.1 l
  have e₂ := digit_unique r₀.2 s₀.2 d
  have g : r=s := by
    simp only [corner,n] at e₁ e₂
    apply Subtype.ext
    refine Prod.ext n (Prod.ext ?_ ?_)
    · exact Nat.eq_of_mul_eq_mul_left (by decide) (Nat.eq_of_mul_eq_mul_right (by positivity) e₁)
    exact Nat.eq_of_mul_eq_mul_left (by decide) (Nat.eq_of_mul_eq_mul_right (by positivity) e₂)
  rw [m,g]

theorem first_pos (h : 1 ≤ b) (p : 1 ≤ k) (a : Data b k) : 0 < query a (.inl 0) :=
  mul_pos (by linarith [large h p] : 0 < scale b k) (tiny_pos (big_enough h p))

theorem apart (h : 1 ≤ b) (p : 1 ≤ k) (i : Row b k) (a : Data b k) : label i ≠ query a :=
  fun e => ((first_neg h p i).trans (first_pos h p a)).ne (congrFun e (.inl 0))

theorem inj (h : 1 ≤ b) (p : 1 ≤ k) : Function.Injective (vector (b:=b) p) := by
  rintro (i|a) (j|c) e
  · exact congrArg Sum.inl (separated h p e)
  · exact (apart h p i c.val e).elim
  · exact (apart h p j a.val e.symm).elim
  apply congrArg Sum.inr
  apply Subtype.ext
  apply identify h p
  funext l
  have v : scale b k*ask a.val l = scale b k*ask c.val l := congrFun e l
  exact mul_left_cancel₀ (by linarith [large h p]) v

end
end EpsNets3D.Transversals.Oct16
