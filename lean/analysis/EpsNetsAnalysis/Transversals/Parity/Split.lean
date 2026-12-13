module

public import EpsNetsAnalysis.Transversals.Parity.State

@[expose] public section

namespace EpsNets3D.Transversals.Parity
noncomputable section
open scoped Classical
open Finset

variable {I E : Type} {H : Hyper I E} {s R : ℕ} {A B J : Finset I} {F G : Finset E}
variable {K : Finset I} {b u : E → Bit} {x : I → Bit} {z : E → ℝ}
variable {k r T : ℕ} {cuts : Bool}

variable [Fintype I] [Fintype E]

def dot {D : Type} [Fintype D] (c : D → ℤ) (v : D → ℝ) : ℝ :=
  ∑ i, (c i:ℝ)*v i

def form (π : I → ℤ) (γ : E → ℤ) (w : Space I E) := dot π w.1 + dot γ w.2

def side (π : I → ℤ) (γ : E → ℤ) (d : ℤ) (w : Space I E) :=
  form π γ w ≤ d ∨ (d:ℝ)+1 ≤ form π γ w

def branch (C : Set (Space I E)) (π : I → ℤ) (γ : E → ℤ) (d : ℤ) :=
  convexHull ℝ {w | w ∈ C ∧ side π γ d w}

def SC (C : Set (Space I E)) : ℕ → Set (Space I E)
  | 0 => C
  | r+1 => {w | ∀ π γ d, w ∈ branch (SC C r) π γ d}

theorem int_side {π : I → ℤ} {γ : E → ℤ} {w : Space I E} {n : ℤ}
    (h : form π γ w = n) (d : ℤ) : side π γ d w := by
  unfold side
  rw [h]
  rcases le_or_gt n d with a|a
  · left;exact_mod_cast a
  · right;exact_mod_cast (show d+1 ≤ n by omega)

omit [Fintype E] in
theorem int_paint {π : I → ℤ} (even : (∑ i ∈ univ \ J, (π i:Bit)) = 0) (x : I → Bit) :
    ∃ n : ℤ, dot π (paint J x) = n := by
  have t : ((∑ i ∈ univ \ J, π i : ℤ) : Bit) = 0 := by rw [Int.cast_sum];exact even
  obtain ⟨c,hc⟩ := (ZMod.intCast_zmod_eq_zero_iff_dvd _ _).mp t
  refine ⟨c+∑ i ∈ J, π i*(x i).val,?_⟩
  unfold dot
  rw [← sum_sdiff (subset_univ J),Int.cast_add,Int.cast_sum]
  congr 1
  · have u : (∑ i ∈ univ \ J, (π i:ℝ)) = 2*(c:ℝ) := by
      rw [← Int.cast_sum,hc];push_cast;rfl
    have eq (i) (h : i ∈ univ \ J) : (π i:ℝ)*paint J x i = (π i:ℝ)*(1/2) := by
      rw [paint,ite_eq_right (mem_sdiff.mp h).2]
    rw [sum_congr rfl eq,← sum_mul,u];ring
  · apply sum_congr rfl
    intro i hi
    simp only [paint,ite_eq_left hi,val,Int.cast_mul,Int.cast_natCast]

omit [Fintype I] in
theorem int_residual {γ : E → ℤ} (fix : ∀ e, γ e ≠ 0 → Pin (z e)) :
    ∃ n : ℤ, dot γ z = n := by
  refine ⟨∑ e, if z e = 1 then γ e else 0,?_⟩
  unfold dot
  rw [Int.cast_sum]
  apply sum_congr rfl
  intro e _
  by_cases ne : γ e = 0
  · simp [ne]
  rcases fix e ne with t|t <;> simp [t]

theorem fixed_side {π : I → ℤ} {γ : E → ℤ}
    (even : (∑ i ∈ univ \ J, (π i:Bit)) = 0) (x : I → Bit)
    (fix : ∀ e, γ e ≠ 0 → Pin (z e)) (d : ℤ) : side π γ d (paint J x,z) := by
  obtain ⟨u,a⟩ := int_paint even x
  obtain ⟨v,t⟩ := int_residual fix
  exact int_side (n := u+v) (by simp only [form,a,t,Int.cast_add]) d

def active (γ : E → ℤ) (z : E → ℝ) :=
  univ.filter fun e => γ e ≠ 0 ∧ ¬ Pin (z e)

def extra (γ : E → ℤ) (G : Finset E) (z : E → ℝ) :=
  active γ z ∪ (G.filter fun e => ¬ Pin (z e))

omit [Fintype I] in
theorem extra_free {γ : E → ℤ} {e} (h : e ∈ extra γ G z) : ¬ Pin (z e) :=
  (mem_union.mp h).elim (fun a => (mem_filter.mp a).2.2) (fun a => (mem_filter.mp a).2)

omit [Fintype I] in
theorem extra_pin {γ : E → ℤ} {y : E → ℝ} (p : Choice (extra γ G z) z y)
    {e} (h : γ e ≠ 0 ∨ e ∈ G) : Pin (y e) := by
  by_cases a : e ∈ extra γ G z
  · exact p.1 e a
  rw [p.2 _ a]
  by_contra ne
  rcases h with c|c
  · exact a (mem_union_left _ (mem_filter.mpr ⟨mem_univ _,c,ne⟩))
  exact a (mem_union_right _ (mem_filter.mpr ⟨c,ne⟩))

end
end EpsNets3D.Transversals.Parity
