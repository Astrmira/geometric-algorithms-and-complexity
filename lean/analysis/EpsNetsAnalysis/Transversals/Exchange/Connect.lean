module

public import EpsNetsAnalysis.Transversals.Exchange.Zone
public import EpsNetsAnalysis.Transversals.Exchange.Ready

@[expose] public section

namespace EpsNets3D.Transversals.Exchange
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Switch Switch.Mark Prob
variable {m n H k q r a b l d : ℕ} {p t u v : ℝ}

variable (Z : Zone n l)

def column (y : Layer H n → Bool) (x : Fin H × Fin H) (i : Fin n) := y (x.1,i,x.2)

def quiet (y : Layer H n → Bool) (x : Fin H × Fin H) :=
  ∀ i ∈ Z.span, column y x i = false

def fails (y : Layer H n → Bool) :=
  ∃ U V : Finset (Fin H), H ≤ 2*U.card ∧ H ≤ 2*V.card ∧
    ((U ×ˢ V).filter (quiet Z y)).card < H

def weakCols (y : Layer H n → Bool) (k : ℕ) :=
  univ.filter fun x : Fin H × Fin H => (Z.mid.filter (fun i => column y x i = true)).card < k

def stocked (y : Layer H n → Bool) (k : ℕ) := (weakCols Z y k).card < H

variable {Z} {c : Ink H n} {s : Scores H n} {i j : Fin n}

theorem connect (u : ¬fails Z (flag c)) (v : stocked Z (active c) k)
    (a : i ∈ Z.left) (b : j ∈ Z.right) (h : rich (active c) i) (w : rich (active c) j)
    (d : sliceCost c s k i < (H:ℝ)*k/16) (e : sliceCost c s k j < (H:ℝ)*k/16) :
    False := by
  obtain ⟨_,V,_,p,_,left⟩ := ready h d
  obtain ⟨U,_,r,_,right,_⟩ := ready w e
  have g : ¬ (U ×ˢ V).filter (quiet Z (flag c)) ⊆ weakCols Z (active c) k :=
    fun f => u ⟨U,V,r,p,(card_le_card f).trans_lt v⟩
  obtain ⟨⟨a₁,z₀⟩,m,l⟩ := not_subset.mp g
  obtain ⟨y,t⟩ := mem_filter.mp m
  obtain ⟨a₀,⟨u₀,f₀⟩⟩ := left z₀ (mem_product.mp y).2
  obtain ⟨z₁,⟨u₁,f₁⟩⟩ := right a₁ (mem_product.mp y).1
  obtain ⟨lt,me,inc⟩ := Z.inside i a j b
  have clear : cleanB c a₁ z₀ i j := by
    intro d r
    simpa [column,flag] using (t d (inc r))
  have mass : k ≤ gain (fun r => c (a₁,r,z₀)) (Ioc i j) := by
    have o := le_of_not_gt (fun f => l (mem_filter.mpr ⟨mem_univ _,f⟩))
    refine o.trans (card_le_card ?_)
    intro d r
    obtain ⟨p,m⟩ := mem_filter.mp r
    refine mem_filter.mpr ⟨me p,?_⟩
    have non : c (a₁,d,z₀) ≠ blank := of_decide_eq_true m
    have blank' : c (a₁,d,z₀) ≠ red := clear d (me p)
    change c (a₁,d,z₀)=green
    cases h : c (a₁,d,z₀) <;> first | rfl | exact (non h).elim | exact (blank' h).elim
  have result := (Nat.cast_le (α:=ℝ) |>.mpr mass).trans (exchange s u₀ u₁ lt clear)
  linarith only [result,f₀,f₁]

theorem zone_cost (Z : Zone n l) (c : Ink H n) (s : Scores H n)
    (h : ∀ i, rich (active c) i) (w : stocked Z (active c) k) (p : ¬fails Z (flag c)) :
    (l:ℝ) * (H*k/16:ℝ) ≤ ∑ j ∈ Z.span, sliceCost c s k j := by
  by_cases a : ∀ i ∈ Z.left, (H:ℝ)*k/16 ≤ sliceCost c s k i
  · have r := sum_le_sum a
    rw [sum_const,Z.left_size,nsmul_eq_mul] at r
    exact r.trans (sum_le_sum_of_subset_of_nonneg Z.begin_in fun _ _ _ => slice_pos ..)
  push Not at a
  obtain ⟨i,u,l⟩ := a
  have z := sum_le_sum (s:=Z.right) (fun j v => le_of_not_gt (connect p w u v (h i) (h j) l))
  rw [sum_const,Z.right_size,nsmul_eq_mul] at z
  exact z.trans (sum_le_sum_of_subset_of_nonneg Z.end_in fun _ _ _ => slice_pos ..)

end
end EpsNets3D.Transversals.Exchange
