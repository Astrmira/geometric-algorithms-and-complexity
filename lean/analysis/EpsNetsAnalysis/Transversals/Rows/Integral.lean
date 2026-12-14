module

public import EpsNetsAnalysis.Transversals.Rows.Cost
public import EpsNetsAnalysis.Transversals.Rows.Decompose

@[expose] public section

namespace EpsNets3D.Transversals.Rows
noncomputable section
open scoped Classical
open Finset

open Real
variable {I X T : Type} [LinearOrder T] {S U V W : Finset I} {F G : I → X → Prop}
  {w : I → ℝ} {f : X → T} {y : X → ℕ} {lo hi : I → ℕ} {s t a b c : ℝ} {m n r k p : ℕ}


variable [Fintype X]

def Work (I X : Type) (k : ℕ) :=
  ∀ {T : Type} [LinearOrder T] {S : Finset I} {w : I → ℝ} {F : I → X → Prop}
    {f : X → T} {y : X → ℕ} (lo hi : I → ℕ), Intervals F f → (∀ i ∈ S,0 ≤ w i) →
    (∀ x, y x < 2^(2^k)) → Bound S (rect F y lo hi) w (rate k*(∑ i ∈ S,w i))

theorem recurse (ih : Work I X k) : Work I X (k+1) := by
  intro T inst S w F f y lo hi h d u
  let m : ℕ := 2^(2^k)
  have v : 0 < m := by unfold m; positivity
  let U := S.filter (tied m lo hi)
  let V := S.filter (crosses m lo hi)
  have s : U ⊆ S := filter_subset _ _
  have t : V ⊆ S := filter_subset _ _
  have p : ∀ i ∈ V,crosses m lo hi i := fun _ z => (mem_filter.mp z).2
  have a := h.grouped (block m y) (block m lo)
  have b := h.grouped (block m y) (block m hi)
  have d₁ : ∀ i ∈ U,0 ≤ w i := fun i q => d _ (s q)
  have d₂ : ∀ i ∈ V,0 ≤ w i := fun i q => d _ (t q)
  have e (x : X) : block m y x < m := by
    apply Nat.div_lt_of_lt_mul
    have q := u x
    rw [pow_succ _ k,mul_two,pow_add] at q
    exact q
  have a₁ : Bound U (localRect m F y lo hi) w (rate k*(∑ i ∈ U,w i)) :=
    ih _ _ a d₁ (fun x => Nat.mod_lt _ v)
  have a₂ : Bound V (inner m F y lo hi) w (rate k*(∑ i ∈ V,w i)) :=
    ih _ _ h d₂ e
  have c₁ : Bound V (first m F y lo) w ((75+24*(2:ℝ)^k)*(∑ i ∈ V,w i)) := by
    have q := a.suffix_sum d₂ (p:=2^k) (lo:=offset m lo) (fun i _ => Nat.mod_lt _ v) (offset m y)
    push_cast at q
    exact q
  have c₂ : Bound V (last m F y hi) w ((75+24*(2:ℝ)^k)*(∑ i ∈ V,w i)) := by
    have z (i : I) (_ : i ∈ V) : rev m hi i < m := by unfold rev;omega
    have q := b.suffix_sum d₂ (p:=2^k) z (rev m y)
    push_cast at q
    exact q
  let R := rect F y lo hi
  have m₁ := a₁.control (F:=R) s (fun i z _ => local_sub ((mem_filter.mp z).2))
  have m₂ := a₂.control (F:=R) t (fun i z _ => inner_sub (p i z))
  have m₃ := c₁.control (F:=R) t (fun i z _ => first_sub (p i z))
  have m₄ := c₂.control (F:=R) t (fun i z _ => last_sub v (p i z))
  have q := Control.recursive (sum_nonneg d) m₁ m₂ (masses d m lo hi) m₃ m₄
    (sum_le_sum_of_subset_of_nonneg t (fun i z _ => d i z))
  exact q.finish (decompose d m F y lo hi) le_rfl

theorem all_rows (I X : Type) [Fintype X] (k : ℕ) : Work I X k := by
  induction k with
  | zero =>
    intro T inst S w F f y lo hi h d q
    exact h.two_rows lo hi d (by simpa using q)
  | succ k ih => exact recurse ih

theorem Intervals.integrated (h : Intervals F f) (lo hi : I → ℕ)
    (d : ∀ i ∈ S,0 ≤ w i) (e : ∀ x,y x < 2^(2^k)) (n : ℕ) :
    (∑ r ∈ Icc 1 n,(price S (rect F y lo hi) w r:ℝ)) ≤ rate k*(∑ i ∈ S,w i) := by
  simpa only [bill,one_mul] using all_rows I X k lo hi h d e 1 one_pos n


end
end EpsNets3D.Transversals.Rows
