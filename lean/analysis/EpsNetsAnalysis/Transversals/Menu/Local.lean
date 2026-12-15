module

public import EpsNetsAnalysis.Transversals.Menu.Charge

@[expose] public section

namespace EpsNets3D.Transversals.Menu
noncomputable section
open scoped Classical
open Finset Rows Multi Real

variable {I X T : Type} [LinearOrder T] {S U V : Finset I} {F H : I → X → Prop}
  {w : I → ℝ} {f : X → T} {y : X → ℕ} {lo hi : I → ℕ} {a b c u v : ℝ}
  {m n r k p N d : ℕ} {G : Finset ℕ} {D E : X → ℝ}

def tariff (G : Finset ℕ) (k : ℕ) := 2*rate k + 16*Multi.mass G

theorem mass_nonneg (G : Finset ℕ) : 0 ≤ Multi.mass G :=
  sum_nonneg (fun _ _ => by positivity)

theorem tariff_nonneg (G : Finset ℕ) (k : ℕ) : 0 ≤ tariff G k :=
  add_nonneg (mul_nonneg (by norm_num) (rate_pos k)) (mul_nonneg (by norm_num) (mass_nonneg G))

theorem cross_charge [Fintype X] (h : Intervals F f) (z : ∀ i ∈ V, 0 ≤ w i)
    (m₀ : 0 < m) (u : ∀ x, block m y x < 2^(2^k))
    (p : ∀ r ∈ G, 0 < r) (s : V ⊆ S) (v : ∀ i ∈ V, crosses m lo hi i) :
    Charge G S (rect F y lo hi)
      (fun x => depth V (inner m F y lo hi) w x +
        (depth V (first m F y lo) w x + depth V (last m F y hi) w x))
      (tariff G k * (∑ i ∈ V, w i)) := by
  have a := h.grouped (block m y) (block m lo)
  have b := h.grouped (block m y) (block m hi)
  have l := (sweep_charge a (offset m lo) (offset m y) p z).lift
    (F:=rect F y lo hi) s (fun i t _ => first_sub (v i t))
  have r := (sweep_charge b (rev m hi) (rev m y) p z).lift
    (F:=rect F y lo hi) s (fun i t _ => last_sub m₀ (v i t))
  have q : Bound V (inner m F y lo hi) w (rate k*(∑ i ∈ V,w i)) :=
    all_rows I X k _ _ h z u
  have e := (restrict_full p q).lift (F:=rect F y lo hi) s (fun i t _ => inner_sub (v i t))
  have half : (0:ℝ) < 1/2 := by norm_num
  have two : (1:ℝ)/2+1/2=1 := by norm_num
  apply (e.add (l.add r half half two) half half two).mono
  unfold tariff
  exact le_of_eq (by ring)

theorem join_cost {x y z : ℝ} (d₀ : 0 < d) (c₀ : 0 ≤ c) (u : x+y ≤ z) :
    d*c*x/((d:ℝ)/(d+1)) + c*y/(1/((d:ℝ)+1)) ≤ ((d:ℝ)+1)*c*z := by
  have t : 0 < (d:ℝ) := by positivity
  apply le_trans _ (mul_le_mul_of_nonneg_left u (show 0 ≤ ((d:ℝ)+1)*c by positivity))
  apply le_of_eq
  field_simp

/-- 固定分支数的树。每个矩形只在首次分开的节点支付一次两端和中段。 -/
def Regional (I X : Type) (G : Finset ℕ) (k d : ℕ) :=
  ∀ {T : Type} [LinearOrder T] {S : Finset I} {w : I → ℝ} {F : I → X → Prop}
    {f : X → T} {y : X → ℕ} (lo hi : I → ℕ), Intervals F f → (∀ i ∈ S, 0 ≤ w i) →
    (∀ x, y x < (2^(2^k))^d) → Charge G S (rect F y lo hi)
      (depth S (rect F y lo hi) w) (d * tariff G k * (∑ i ∈ S,w i))

theorem grow [Fintype X] (p : ∀ r ∈ G, 0 < r) (a : 0 < d)
    (h₀ : Regional I X G k d) : Regional I X G k (d+1) := by
  intro T inst S w F f y lo hi h g u
  let m : ℕ := (2^(2^k))^d
  have v : 0 < m := by unfold m; positivity
  let U := S.filter (tied m lo hi)
  let V := S.filter (crosses m lo hi)
  have s : U ⊆ S := filter_subset _ _
  have t : V ⊆ S := filter_subset _ _
  have gs : ∀ i ∈ U, 0 ≤ w i := fun i j => g _ (s j)
  have gt : ∀ i ∈ V, 0 ≤ w i := fun i j => g _ (t j)
  have e (x : X) : block m y x < 2^(2^k) := by
    apply Nat.div_lt_of_lt_mul
    have q := u x
    rw [pow_succ] at q
    exact q
  have left := (h₀ (offset m lo) (offset m hi) (h.grouped (block m y) (block m lo)) gs
    (fun x => Nat.mod_lt (y x) v)).lift (F:=rect F y lo hi)
    s (fun _ j _ => local_sub ((mem_filter.mp j).2))
  have right := cross_charge h gt v e p t (lo:=lo) (hi:=hi) (fun _ j => (mem_filter.mp j).2)
  have t₁ : 0 < (d:ℝ)/(d+1) := by positivity
  have t₂ : 0 < 1/((d:ℝ)+1) := by positivity
  refine ((left.add right t₁ t₂ (by rw [←add_div,div_self (by positivity)])).lower ?_).mono ?_
  · intro x
    exact (decompose g m F y lo hi x).trans_eq (add_assoc _ _ _)
  rw [Nat.cast_succ]
  exact join_cost a (tariff_nonneg G k) (masses g m lo hi)

theorem local_rows (I X : Type) [Fintype X] (p : ∀ r ∈ G, 0 < r)
    (k : ℕ) (a : 0 < d) : Regional I X G k d := by
  induction d with
  | zero => omega
  | succ d ih =>
    rcases d.eq_zero_or_pos with rfl|z
    · intro T inst S w F f y lo hi h g u
      simp only [zero_add,pow_one] at u
      apply (restrict_full p (all_rows I X k lo hi h g u)).mono
      simp only [zero_add,Nat.cast_one,one_mul]
      apply mul_le_mul_of_nonneg_right _ (sum_nonneg g)
      unfold tariff
      linarith [mass_nonneg G,rate_pos k]
    exact grow p z (ih z)

end
end EpsNets3D.Transversals.Menu
