module

public import EpsNetsAnalysis.Transversals.Rows.Actual
public import EpsNetsAnalysis.Transversals.Multi.Harmonic

@[expose] public section

namespace EpsNets3D.Transversals.Menu
noncomputable section
open scoped Classical
open Finset Rows Multi Real

variable {I X T : Type} [LinearOrder T] {S U V : Finset I} {F H : I → X → Prop}
  {w : I → ℝ} {f : X → T} {y : X → ℕ} {lo hi : I → ℕ} {a b c u v : ℝ}
  {m n r k p N d : ℕ} {G : Finset ℕ} {D E : X → ℝ}

/-- 只对指定的正整数门槛收费，允许全体门槛同时缩放。 -/
def Charge (G : Finset ℕ) (S : Finset I) (F : I → X → Prop) (D : X → ℝ) (c : ℝ) :=
  ∀ a : ℝ, 0 < a → ∃ W : ℕ → Finset I,
    (∀ r ∈ G, W r ⊆ S ∧ ∀ x, a*r ≤ D x → ∃ i ∈ W r, F i x) ∧
    a * (∑ r ∈ G, ((W r).card : ℝ)) ≤ c

theorem Charge.mono (q : Charge G S F D c) (z : c ≤ b) : Charge G S F D b := by
  intro a h
  obtain ⟨W,g,k⟩ := q a h
  exact ⟨W,g,k.trans z⟩

theorem Charge.lift (q : Charge G U H D c) (sub : U ⊆ S)
    (e : ∀ i ∈ U, ∀ x, H i x → F i x) : Charge G S F D c := by
  intro a h
  obtain ⟨W,g,k⟩ := q a h
  refine ⟨W,fun i t => ⟨(g i t).1.trans sub,?_⟩,k⟩
  intro x b
  obtain ⟨j,m,hj⟩ := (g i t).2 x b
  exact ⟨j,m,e _ ((g i t).1 m) _ hj⟩

theorem Charge.lower (q : Charge G S F D c) (z : ∀ x, E x ≤ D x) : Charge G S F E c := by
  intro a h
  obtain ⟨W,g,k⟩ := q a h
  exact ⟨W,fun i t => ⟨(g i t).1,fun x b => (g i t).2 _ (b.trans (z x))⟩,k⟩

theorem Charge.add (q : Charge G S F D u) (z : Charge G S F E v)
    (p₁ : 0 < b) (p₂ : 0 < c) (e : b+c=1) :
    Charge G S F (fun x => D x+E x) (u/b+v/c) := by
  intro a h
  obtain ⟨L,g,k⟩ := q _ (mul_pos h p₁)
  obtain ⟨R,m,l⟩ := z _ (mul_pos h p₂)
  refine ⟨fun i => L i ∪ R i,fun i t => ⟨union_subset (g i t).1 (m i t).1,?_⟩,?_⟩
  · intro x y
    by_cases w : a*b*i ≤ D x
    · obtain ⟨j,j₀,hj⟩ := (g i t).2 x w
      exact ⟨j,mem_union_left _ j₀,hj⟩
    obtain ⟨j,j₀,hj⟩ := (m i t).2 x (by linarith [congrArg (fun s => a*s*i) e])
    exact ⟨j,mem_union_right _ j₀,hj⟩
  have bound (i : ℕ) (_ : i ∈ G) :
      ((L i ∪ R i).card : ℝ) ≤ (L i).card+((R i).card : ℝ) := by
    exact_mod_cast card_union_le _ _
  apply (mul_le_mul_of_nonneg_left (sum_le_sum bound) h.le).trans
  rw [sum_add_distrib,mul_add]
  exact add_le_add ((le_div_iff₀ p₁).mpr (by rwa [mul_right_comm]))
    ((le_div_iff₀ p₂).mpr (by rwa [mul_right_comm]))

theorem Charge.finish (q : Charge G S F (depth S F w) c) (p : 0 < a) :
    a * (∑ r ∈ G, (price S F w (a*r) : ℝ)) ≤ c := by
  obtain ⟨W,g,k⟩ := q a p
  apply le_trans _ k
  apply mul_le_mul_of_nonneg_left _ p.le
  exact sum_le_sum fun r t => Nat.cast_le.mpr (Covers.le (g r t))

theorem restrict_full (p : ∀ r ∈ G, 0 < r) (q : Bound S F w c) :
    Charge G S F (depth S F w) c := by
  intro a h
  obtain ⟨W,g,k⟩ := q.control (Subset.refl _) (fun _ _ _ e => e) a h (G.sup id)
  have sub : G ⊆ Icc 1 (G.sup id) := fun r t => mem_Icc.mpr ⟨p _ t,le_sup (f:=id) t⟩
  exact ⟨W,fun i t => g i (sub t),
    (mul_le_mul_of_nonneg_left (sum_le_sum_of_subset_of_nonneg sub
      (fun _ _ _ => Nat.cast_nonneg _)) h.le).trans k⟩

/-- 两端的扫描代价只依赖门槛集合的调和质量。 -/
theorem sweep_charge [Fintype X] (h : Intervals F f) (lo : I → ℕ) (y : X → ℕ)
    (p : ∀ r ∈ G, 0 < r) (d : ∀ i ∈ S, 0 ≤ w i) :
    Charge G S (suffix F lo y) (depth S (suffix F lo y) w)
      (2*Multi.mass G*(∑ i ∈ S, w i)) := by
  intro a z
  have get (r : ℕ) : ∃ V : Finset I, r ∈ G → Rows.Covers S (suffix F lo y) w (a*r) V ∧
      a*r*V.card ≤ 2*∑ i ∈ S, w i := by
    by_cases j : r ∈ G
    · have e := p r j
      obtain ⟨V,u,v⟩ := h.sweep lo y (by positivity : 0 < a*r) d
      exact ⟨V,fun _ => ⟨u,v⟩⟩
    exact ⟨∅,fun t => (j t).elim⟩
  choose W b using get
  refine ⟨W,fun r t => (b r t).1,?_⟩
  rw [Multi.mass,mul_sum,mul_sum (s:=G),sum_mul]
  apply sum_le_sum
  intro r t
  have e := p r t
  have c := (b r t).2
  rw [← mul_div_assoc,mul_one,div_mul_eq_mul_div]
  rw [le_div_iff₀ (by positivity),mul_right_comm]
  exact c

end
end EpsNets3D.Transversals.Menu
